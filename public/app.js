import {buildJobProfile,sampleDescription,getQuestion} from './practice-core.js';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=id=>`<svg aria-hidden="true"><use href="#i-${id}"/></svg>`;
let profile,plan=[],index=0,attempts=[],started=false,followup=null,promptOverride=null,latest=null,busy=false;
let status={local:{ready:false},voiceConfigured:false},useModel=false,voiceConnected=false,toastTimer;
let userSpeaking=false,answerDraft='',finishPending=false,settleTimer;
const RESUME_KEY='interviewloop-voice-resume-v1';
let voiceResume=null,connecting=false,lastAutoReconnect=0,voiceRetryAfter=0;
function setDefaultPlan(){
 let saved;
 try{saved=JSON.parse(localStorage.getItem('interviewloop-job-profile')||'null')}catch{}
 const result=buildJobProfile(saved?.title||'AI Engineer',saved?.description||sampleDescription);
 profile=result.profile;plan=result.plan;index=0;followup=null;promptOverride=null;
}
function ensurePlan(){
 if(!profile?.topics?.length||!Array.isArray(plan)||!plan.length||plan.some(q=>!getQuestion(q?.id))){
  clearVoiceResume();setDefaultPlan();
 }
 if(!Number.isInteger(index)||!plan[index]){index=0;followup=null;promptOverride=null}
 return Boolean(plan[index]?.id);
}
function saveVoiceResume(){
 if(!voiceResume)return;
 Object.assign(voiceResume,{profile,plan,index,followup,promptOverride,useModel});
 try{sessionStorage.setItem(RESUME_KEY,JSON.stringify(voiceResume))}catch{}
}
function clearVoiceResume(){
 voiceResume=null;
 try{sessionStorage.removeItem(RESUME_KEY)}catch{}
}
function restoreVoiceResume(){
 try{
  const saved=JSON.parse(sessionStorage.getItem(RESUME_KEY)||'null');
  if(saved?.profile?.version===2)buildJobProfile(saved.profile.title,saved.profile.description);
  if(saved?.version!==1||!saved.connectedOnce||!Array.isArray(saved.plan)||!saved.plan.length||!saved.profile?.topics?.length||!saved.plan.every(q=>getQuestion(q?.id))||!saved.plan[saved.index]){
   clearVoiceResume();return false;
  }
  voiceResume=saved;profile=saved.profile;plan=saved.plan;index=saved.index;
  followup=saved.followup;promptOverride=saved.promptOverride;useModel=saved.useModel===true;
  return true;
 }catch{return false}
}
function describeError(error,fallback='The connection could not be completed.'){
 if(typeof error==='string'&&error.trim())return error;
 if(error&&typeof error==='object'){
  for(const value of [error.message,error.error,error.detail,error.reason]){
   if(typeof value==='string'&&value.trim()&&value!=='[object Object]')return value;
   if(value&&typeof value==='object'&&value!==error){const nested=describeError(value,'');if(nested)return nested}
  }
  if(typeof error.code==='string')return error.code;
 }
 return fallback;
}
async function api(url,data){
 const r=await fetch(url,data===undefined?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
 const result=await r.json();if(!r.ok)throw Object.assign(Error(describeError(result.error,'Request failed ('+r.status+').')),{status:r.status,code:result.code});return result;
}
function toast(message){$('toast').textContent=message;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),3200)}
function current(){return plan[index]}
function questionText(){return followup||promptOverride||current()?.question||getQuestion('intro').question}
function render(){
 const q=current();if(!q)return;
 $('roleTitle').textContent=profile.title;$('detailTitle').textContent=profile.title;
 $('detailDescription').textContent=profile.description;
 const chips=profile.topics.map(t=>`<span class="chip">${esc(t.label)}</span>`).join('');
 $('skillChips').innerHTML=chips;$('detailSkills').innerHTML=chips;
 $('roomIndex').textContent='QUESTION '+String(index+1).padStart(2,'0')+(followup?' · FOLLOW-UP':'');
 $('questionMeta').textContent=q.label+' · '+(followup?'Follow-up':q.level);
 $('questionText').textContent=questionText();
 $('startBtn').innerHTML=status.voiceConfigured?icon('mic')+'<span>'+(voiceResume?'Resume voice interview':'Start voice interview')+'</span>':icon(started?'retry':'play')+'<span>'+(started?'Replay question':'Start practice')+'</span>';
 $('readBtn').hidden=status.voiceConfigured||voiceConnected;
 const done=new Set(attempts.filter(a=>a.kind==='answer').map(a=>a.questionId)).size;
 $('progressText').textContent=done+' / '+plan.length;
 $('progressBar').style.width=(done/plan.length*100)+'%';
 $('pathPill').textContent=done?'In progress':'Ready';
 const stage=index===0?0:index<=2?1:2;
 [...$('levels').children].forEach((el,i)=>{el.className='level'+(stage===i?' current':stage>i?' done':'')});
 $('followupBtn').hidden=Boolean(followup)||!latest?.followup||index<3;
}
function updateWords(){
 const n=$('answer').value.trim().split(/\s+/).filter(Boolean).length;$('wordCount').textContent=n+' word'+(n===1?'':'s');
}
function showView(view){
 for(const name of ['studio','profile','review'])$(name+'View').hidden=name!==view;
 document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===view));
 $('crumb').textContent={studio:'Practice studio',profile:'Job profile',review:'Session review'}[view];
 if(view==='review')renderReview();
 window.scrollTo(0,0);
}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=e=>{e.preventDefault();showView(b.dataset.view)});
$('backStudio').onclick=()=>showView('studio');
function openJob(){
 $('jobTitle').value=profile?.title||'';$('jobDescription').value=profile?.description||'';
 $('jobError').textContent='';$('jobFile').value='';$('jobDialog').showModal();
}
for(const id of ['editJob','profileEdit','profileViewEdit'])$(id).onclick=openJob;
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>{
 if(b.dataset.close==='voiceDialog'&&connecting)return;
 $(b.dataset.close).close();
});
$('jobFile').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;
 if(f.size>50000){$('jobError').textContent='Please choose a smaller text file.';return}
 try{$('jobDescription').value=(await f.text()).slice(0,12000);$('jobError').textContent=''}catch{$('jobError').textContent='Could not read that file.'}
};
$('jobForm').onsubmit=async e=>{
 e.preventDefault();if(busy)return;
 try{
  const r=await api('/api/profile',{title:$('jobTitle').value,description:$('jobDescription').value});
  await disconnectVoice();profile=r.profile;plan=r.plan;index=0;attempts=[];started=false;followup=null;promptOverride=null;latest=null;
   try{localStorage.setItem('interviewloop-job-profile',JSON.stringify({title:profile.title,description:profile.description}))}catch{}
  $('answer').value='';$('feedbackCard').hidden=true;updateWords();render();$('jobDialog').close();showView('studio');
  toast('Practice path updated');
 }catch(err){$('jobError').textContent=err.message}
};
function speakQuestion(){
 if(voiceConnected)return;
 if(!('speechSynthesis' in window)){toast('Read-aloud is unavailable in this browser.');return}
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(questionText());u.rate=.95;speechSynthesis.speak(u);
}
$('readBtn').onclick=speakQuestion;
$('startBtn').onclick=()=>{
 ensurePlan();render();
 if(status.voiceConfigured){$('voiceBtn').click();return}
 if(started)speakQuestion();else{started=true;render();speakQuestion();toast('Practice started. Answer below.')}
 $('answer').focus({preventScroll:true});
};
$('answer').oninput=updateWords;
function feedbackHTML(a){
 const s=a.assessment;
 if(s.guide){
  const guide=s.guide,points=guide.points;
  const mentioned=points.filter(p=>p.mentioned===true);
  const next=points.find(p=>p.mentioned===false);
  let summary=guide.followup?'Use these steps to make your follow-up answer clear.':
   mentioned.length?'Your transcript contains words related to '+mentioned.map(p=>p.label.toLowerCase()).join(', ')+'.':'Your transcript does not clearly mention the main points for this question yet.';
  if(next)summary+=' Your next step is to explain '+next.label.toLowerCase()+'.';
  else if(!guide.followup)summary+=' Check that you explained how the ideas connect.';
  const cards=points.map((p,i)=>`<li class="coaching-point">
   <div class="coaching-point-heading"><strong>${i+1}. ${esc(p.label)}</strong>
   ${typeof p.mentioned==='boolean'?`<span class="coaching-badge ${p.mentioned?'found':'missing'}">${p.mentioned?'Related words found':'Not detected'}</span>`:''}</div>
   <p>${esc(p.explanation)}</p>
   ${p.evidence?`<p class="coaching-evidence">From your transcript: “${esc(p.evidence)}”</p>`:''}
  </li>`).join('');
  let html=`<div class="feedback-block coaching-summary"><h3>What to improve</h3><p>${esc(summary)}</p></div>
   <div class="feedback-block"><h3>${guide.followup?'How to structure your follow-up':'How to build your answer'}</h3>
   <p class="form-note">Use these points as a checklist for your next attempt.</p>
   <ol class="coaching-points">${cards}</ol></div>
   <div class="feedback-block"><h3>Speaking and structure</h3>
   <p>${s.structure?'Your transcript includes a phrase that signals a step or reason. Keep using clear transitions where helpful.':'Try stating your main answer first, then explain the steps and give an example.'}</p>
   <p>Your transcript has ${s.wordCount} words and ${s.fillers} detected filler${s.fillers===1?'':'s'} such as “um” or “hmm”. ${s.fillers?'A short pause can help you collect your thoughts.':'The transcript may omit pauses and fillers.'}</p>
   <p class="form-note">These observations use transcript words. They cannot reliably judge fluency or whether a technical explanation is correct.</p></div>
   ${guide.example?`<div class="feedback-block"><details class="coaching-example" open><summary>Example of a clear answer</summary><p>${esc(guide.example)}</p><p class="form-note">An illustrative answer. Adapt it to your own understanding and experience.</p></details></div>`:''}`;
  if(a.ai)html+=`<div class="feedback-block"><h3>Additional coaching suggestion</h3><p>${esc(a.ai.feedback)}</p>${a.ai.evidence?`<p class="coaching-evidence">From your answer: “${esc(a.ai.evidence)}”</p>`:''}</div>`;
  return html;
 }
 const coverage=s.coverage.map(c=>`<span class="chip">${c.mentioned?'✓':'○'} ${esc(c.concept)}</span>`).join('');
 let html=`<div class="feedback-block"><h3>Delivery and structure</h3><ul>${s.tips.map(t=>'<li>'+esc(t)+'</li>').join('')}</ul></div>
 <div class="feedback-block"><h3>Concept check</h3><div class="chips">${coverage}</div><p class="form-note">Based on words in your transcript. Mentioning a concept does not establish correctness.</p></div>
 <div class="feedback-block"><h3>Transcript observations</h3><p>${s.wordCount} words · ${s.fillers} explicit filler${s.fillers===1?'':'s'} (“um”, “uh”, “erm”, “hmm”)</p></div>`;
 if(a.ai){html+=`<div class="feedback-block"><h3>Local model suggestion</h3><p>${esc(a.ai.feedback)}</p>${a.ai.evidence?'<p class="form-note">From your answer “'+esc(a.ai.evidence)+'”</p>':''}</div>`}
 if(a.reference){html+=`<div class="feedback-block"><details><summary>Reference points</summary><p>${esc(a.reference)}</p></details></div>`}
 return html;
}
function presentFeedback(r,answer,questionId,question,kind){
 const previous=[...attempts].reverse().find(a=>a.questionId===questionId&&a.questionText===question);
 latest={...r,reference:plan.find(q=>q.id===questionId)?.reference,questionId,questionText:question,answer,kind,timestamp:new Date().toISOString()};
 attempts.push(latest);
 const modelKind=status.local?.provider==='cloud'?'Cloud AI':'Local model';
 $('feedbackSource').textContent=r.ai?modelKind+' and transcript checks':r.modelError?modelKind+' unavailable · transcript checks':'Transcript-based coaching';
 $('feedbackContent').innerHTML=feedbackHTML(latest)+(previous?`<div class="feedback-block"><h3>Compare attempts</h3><p>Explicit fillers: ${previous.assessment.fillers} → ${r.assessment.fillers} · Concept terms: ${previous.assessment.coverage.filter(c=>c.mentioned).length} → ${r.assessment.coverage.filter(c=>c.mentioned).length}</p><div class="comparison"><div class="attempt"><strong>Previous · ${previous.assessment.wordCount} words</strong><p>${esc(previous.answer)}</p></div><div class="attempt"><strong>Current · ${r.assessment.wordCount} words</strong><p>${esc(answer)}</p></div></div></div>`:'')+
  (r.followup?`<div class="feedback-block"><h3>Suggested follow-up</h3><p>${esc(r.followup)}</p></div>`:'');
 $('feedbackCard').hidden=false;render();if(!voiceConnected)$('feedbackCard').scrollIntoView({behavior:'smooth',block:'nearest'});
}
$('submitBtn').onclick=async()=>{
 const answer=$('answer').value.trim(),q=current();if(!answer){toast('Add an answer first.');$('answer').focus();return}
 if(busy||!q)return;busy=true;$('submitBtn').disabled=true;$('submitBtn').textContent='Reviewing…';started=true;
 try{
  const r=await api('/api/coach',{questionId:q.id,answer,useModel,planIds:plan.map(p=>p.id),position:index,isFollowup:Boolean(followup)});
  presentFeedback(r,answer,q.id,questionText(),followup?'followup':'answer');
 }catch(err){toast(err.message)}
 finally{busy=false;$('submitBtn').disabled=false;$('submitBtn').innerHTML='Get feedback'+icon('arrow')}
};
function clearAnswer(){latest=null;$('answer').value='';$('feedbackCard').hidden=true;updateWords();render();$('answer').focus({preventScroll:true})}
$('retryBtn').onclick=async()=>{await disconnectVoice();clearAnswer();toast('Try the same question again.');$('answer').scrollIntoView({behavior:'smooth',block:'center'})};
$('followupBtn').onclick=async()=>{if(!latest?.followup)return;const next=latest.followup;await disconnectVoice();followup=next;clearAnswer();toast('Follow-up ready.');$('questionText').scrollIntoView({behavior:'smooth',block:'center'})};
$('nextBtn').onclick=async()=>{
 await disconnectVoice();
 const next=latest?.next;
 if(next){index=next.position;followup=next.isFollowup?next.text:null;promptOverride=next.isFollowup?null:next.text;started=true;clearAnswer();toast('Next question');$('questionText').scrollIntoView({behavior:'smooth',block:'center'})}
 else if(index<plan.length-1){index++;followup=null;promptOverride=null;started=true;clearAnswer()}
 else{showView('review');toast('Practice path complete.')}
};
function renderReview(){
 if(!attempts.length){$('reviewContent').innerHTML='<div class="card empty">No answers yet. Start a practice session to build your review.</div>';return}
 $('reviewContent').innerHTML=[...attempts].reverse().map((a,i)=>`<article class="card review-entry"><div class="eyebrow">Attempt ${attempts.length-i} · ${esc(a.kind)}</div><h2>${esc(a.questionText)}</h2><p class="description">${esc(a.answer)}</p>${feedbackHTML(a)}</article>`).join('');
}
$('exportBtn').onclick=()=>{
 if(!attempts.length){toast('There are no attempts to export.');return}
 const blob=new Blob([JSON.stringify({role:profile.title,attempts},null,2)],{type:'application/json'});
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='interviewloop-review.json';a.click();URL.revokeObjectURL(url);
};
for(const id of ['settingsBtn','statusBtn'])$(id).onclick=()=>$('settingsDialog').showModal();
$('modelToggle').onchange=e=>{useModel=e.target.checked&&status.local.ready;const kind=status.local?.provider==='cloud'?'Cloud AI':'Local model';toast(useModel?kind+' coaching enabled.':'Transcript coaching enabled.')};
async function loadStatus(){
 try{status=await api('/api/status')}catch{}
 const ready=status.local.ready,isCloud=status.local.provider==='cloud';
 if(isCloud&&ready)useModel=true;
 $('statusText').textContent=ready?(isCloud?'Cloud AI ready':'Local model ready'):'Practice mode';
 $('statusBtn').classList.toggle('ready',ready);
 $('sideStatus').textContent=ready?(isCloud?'Cloud AI ready':'Ollama ready'):'Transcript coaching';
 $('modelStatus').textContent=ready?(status.local.model+(isCloud?' is available (cloud API).':' is available.')):status.local.reachable?'Model not installed. See README for setup.':'Ollama is not running. Transcript coaching is available.';
 $('modelToggle').disabled=!ready;$('modelToggle').checked=useModel;
 $('voiceStatus').textContent=status.voiceConfigured?'Configured · connect from the practice room':'Not configured · see Voqalize setup in README';
 render();
}
async function disconnectVoice(){
 if(window.InterviewLoopVoice){try{await window.InterviewLoopVoice.disconnect()}catch{}}
 clearVoiceResume();
 resetVoicePresentation();
}
function resetVoicePresentation(){
 voiceConnected=false;$('voiceBtn').innerHTML=icon('mic')+'Voice session';
 $('avatarName').textContent='Emily';$('avatarCaption').textContent=' / Interviewer preview';
 $('startBtn').hidden=false;$('readBtn').hidden=status.voiceConfigured;$('soundBtn').hidden=true;
 $('finishAnswerBtn').hidden=true;$('finishAnswerBtn').disabled=true;$('finishAnswerBtn').textContent='Finish answer';
 $('answer').readOnly=false;$('submitBtn').hidden=false;$('voiceNotice').hidden=true;
 userSpeaking=false;answerDraft='';finishPending=false;clearTimeout(settleTimer);
 document.querySelector('.room').classList.remove('agent-speaking');
 if(profile&&plan.length)render();
}
$('soundBtn').onclick=()=>window.InterviewLoopVoice?.enableAudio();
window.addEventListener('interviewloop-audio-blocked',e=>{$('soundBtn').hidden=!e.detail});
window.addEventListener('interviewloop-speaker-state',e=>{
 const state=e.detail;
 document.querySelector('.room').classList.toggle('agent-speaking',state==='speaking');
 if(state!=='offline')$('avatarCaption').textContent=state==='speaking'?' / Speaking':' / Listening';
});
$('finishAnswerBtn').onclick=async()=>{
 const button=$('finishAnswerBtn');if(!voiceConnected||button.disabled)return;
 finishPending=true;button.disabled=true;button.textContent='Finishing…';
 try{await window.InterviewLoopVoice.finishAnswer()}
 catch(err){finishPending=false;button.disabled=false;button.textContent='Finish answer';toast(err.message)}
};
window.addEventListener('interviewloop-answer-draft',e=>{
 if(!e.detail)return;
 answerDraft=e.detail;$('answer').value=e.detail;updateWords();
 if(!userSpeaking&&!finishPending){$('finishAnswerBtn').disabled=false;$('finishAnswerBtn').textContent='Finish answer'}
});
window.addEventListener('interviewloop-user-speaking',e=>{
 userSpeaking=e.detail;clearTimeout(settleTimer);
 if(userSpeaking){$('finishAnswerBtn').disabled=true;return}
 settleTimer=setTimeout(()=>{
  if(answerDraft&&!finishPending&&!userSpeaking)$('finishAnswerBtn').disabled=false;
 },1200);
});
$('voiceBtn').onclick=async()=>{
 if(voiceConnected){await disconnectVoice();toast('Voice session ended.');return}
 $('connectVoice').disabled=!status.voiceConfigured||!window.InterviewLoopVoice;
 $('voiceConsentText').textContent=status.voiceConfigured?(voiceResume?'Reconnect to the existing voice session. If it has expired, the app will offer a fresh start.':'Start a new interview from the introduction. Voqalize will process your microphone audio and transcript. Voice usage consumes credits. The avatar loads from Voqalize. Recording is disabled in the session request.'):'Voqalize is not configured yet. Add the agent credentials to the local .env file and run the voice brain as described in README. Text practice is ready now.';
 $('connectVoice').textContent=voiceResume?'Reconnect voice':'Connect voice';
 $('voiceDialog').showModal();
};
async function connectVoiceSession(){
 if(connecting)return;
 if(!ensurePlan()){toast('Could not initialize the interview plan.');return}
 render();
 if(!voiceResume&&Date.now()<voiceRetryAfter){
  $('voiceConsentText').textContent='Please wait for unfinished Voqalize sessions to expire before starting another.';
  return;
 }
 connecting=true;$('connectVoice').disabled=true;$('connectVoice').textContent='Connecting…';$('voiceBtn').disabled=true;$('startBtn').disabled=true;
 try{
  await window.InterviewLoopVoice.prepare();
  let params=null;
  const resuming=Boolean(voiceResume);
  const retainedDraft=resuming?$('answer').value:'';
  if(!resuming){
   params=await api('/api/voice/start',{consent:true,questionId:plan[0].id,useModel,planIds:plan.map(p=>p.id),position:0});
   index=0;followup=null;promptOverride=null;latest=null;$('answer').value='';$('feedbackCard').hidden=true;updateWords();
   voiceResume={version:1,connectedOnce:false};saveVoiceResume();
  }
  await window.InterviewLoopVoice.connect(params,status.avatar);
  voiceResume.connectedOnce=true;saveVoiceResume();
  $('avatarName').textContent=status.avatar.charAt(0).toUpperCase()+status.avatar.slice(1);$('avatarCaption').textContent=' / Voqalize interviewer';
  voiceConnected=true;started=true;render();$('voiceBtn').innerHTML=icon('mic')+'End voice session';if($('voiceDialog').open)$('voiceDialog').close();toast('Voice session connected.');
  $('startBtn').hidden=true;$('readBtn').hidden=true;
  $('finishAnswerBtn').hidden=false;$('finishAnswerBtn').disabled=true;
  $('answer').readOnly=true;$('submitBtn').hidden=true;
  if(retainedDraft){answerDraft=retainedDraft;$('finishAnswerBtn').disabled=false}
  $('voiceNotice').hidden=false;$('voiceNotice').textContent='Take your time. Your transcript appears after a pause. Select Finish answer when you are ready for the next question.';
 }catch(err){
  await window.InterviewLoopVoice.releasePrepared();
  if(err?.canResume===false)clearVoiceResume();
  const limit=err?.status===429||/concurrent session limit/i.test(describeError(err,''));
  if(limit)voiceRetryAfter=Date.now()+15000;
  const message=limit?'Voqalize has reached its concurrent session limit. Close other voice sessions and wait for unfinished sessions to expire before trying again.':describeError(err,'Check your internet connection and try again.');
  $('voiceConsentText').textContent='Voice connection failed. '+message;
  if(!$('voiceDialog').open)toast(message);
  render();
 }finally{connecting=false;$('voiceBtn').disabled=false;$('startBtn').disabled=false;$('connectVoice').disabled=false;$('connectVoice').textContent=voiceResume?'Reconnect voice':'Connect voice'}
}
$('connectVoice').onclick=connectVoiceSession;
$('voiceDialog').addEventListener('cancel',e=>{if(connecting)e.preventDefault()});
window.addEventListener('interviewloop-transcript',e=>{
 if(e.detail?.text){$('answer').value=($('answer').value+' '+e.detail.text).trim().slice(0,12000);updateWords()}
});
window.addEventListener('interviewloop-coach',e=>{
 const r=e.detail;
 if(!r?.assessment||r.questionId!==current()?.id)return;
 answerDraft='';finishPending=false;clearTimeout(settleTimer);
 $('finishAnswerBtn').disabled=true;$('finishAnswerBtn').textContent='Finish answer';
 presentFeedback(r,r.answer,r.questionId,r.questionText,r.kind);
 if(r.next){index=r.next.position;followup=r.next.isFollowup?r.next.text:null;promptOverride=r.next.isFollowup?null:r.next.text;$('answer').value='';updateWords();render();saveVoiceResume()}
});
window.addEventListener('interviewloop-disconnected',()=>{
 const wasConnected=voiceConnected;resetVoicePresentation();
 if(wasConnected&&voiceResume?.connectedOnce&&!connecting&&Date.now()-lastAutoReconnect>30000){
  lastAutoReconnect=Date.now();toast('Connection lost. Rejoining the existing session…');void connectVoiceSession();
 }else if(wasConnected)toast('Voice disconnected. Use Resume voice interview to reconnect.');
});
async function init(){
 try{
  setDefaultPlan();restoreVoiceResume();ensurePlan();render();await loadStatus();
  // A page load must not acquire the microphone. Resume only on a user action.
 }catch(err){toast('Could not load the workspace. '+err.message)}
}
init();
