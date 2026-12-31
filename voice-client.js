import {PipecatClient} from '@pipecat-ai/client-js';
import {createVoqalizeTransport,VoqalizeMediaManager} from '@voqalize/client-transport';
import {createAvatar} from '@voqalize/avatar';
import {normalizeVoiceParams} from './voice-params.mjs';
import {voiceFailure} from './voice-failure.mjs';

let client=null,mediaManager=null,voiceTransport=null,established=false,avatar=null,detachOutput=null;
const audio=()=>document.getElementById('agentAudio');
const emit=(name,detail)=>window.dispatchEvent(new CustomEvent('interviewloop-'+name,{detail}));
async function playAudio(){
 try{await audio().play();emit('audio-blocked',false)}
 catch{emit('audio-blocked',true)}
}
function clearMedia(){
 if(avatar){avatar.destroy();avatar=null}
 if(detachOutput){detachOutput();detachOutput=null}
 const mount=document.getElementById('liveAvatar');
 mount.hidden=true;mount.style.visibility='';mount.parentElement.classList.remove('has-live-avatar');
 const el=audio();el.pause();el.srcObject=null;
 emit('audio-blocked',false);emit('speaker-state','offline');
}
window.InterviewLoopVoice={
 async prepare(){
  if(client)return;
  if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia||typeof RTCPeerConnection!=='function')
   throw Error('This browser cannot access voice. Open InterviewLoop in Chrome or Edge on localhost.');
  window.speechSynthesis?.cancel();
  const manager=new VoqalizeMediaManager();
  const transport=createVoqalizeTransport({mediaManager:manager,keepAcrossPageLoads:true});
  detachOutput=manager.bindOutputElement(audio());
  const c=new PipecatClient({
   transport,enableMic:true,enableCam:false,
   callbacks:{
    onTrackStarted(track,participant){
     if(track.kind!=='audio'||participant?.local)return;
     audio().srcObject=new MediaStream([track]);void playAudio();
    },
    onTrackStopped(track,participant){
     if(track.kind==='audio'&&participant&&!participant.local){
      audio().pause();audio().srcObject=null;
     }
    },
    onBotStartedSpeaking(){emit('speaker-state','speaking')},
    onBotStoppedSpeaking(){emit('speaker-state','listening')},
    onUserStartedSpeaking(){emit('user-speaking',true)},
    onUserStoppedSpeaking(){emit('user-speaking',false)},
    onUICommand(data){
     if(data?.command==='show_answer_draft'){
      emit('answer-draft',data.payload.text);return;
     }
     if(data?.command!=='show_coach_feedback')return;
     try{emit('coach',JSON.parse(data.payload.feedback_json))}catch{}
    },
    onDisconnected(){
     if(client!==c||!established)return;
     client=null;mediaManager=null;voiceTransport=null;established=false;
     clearMedia();void manager.destroy();emit('disconnected');
    }
   }
  });
  client=c;mediaManager=manager;voiceTransport=transport;
  try{
   // Acquire the microphone before asking the server to allocate a session.
   await c.initDevices();
   if(c.mediaState.mic.state!=='granted'){
    const reason=c.mediaState.mic.reason;
    throw Error('Microphone unavailable'+(reason?' ('+reason+')':'')+'. Check browser microphone permissions and your input device.');
   }
  }catch(err){
   await this.releasePrepared();
   throw err;
  }
 },
 async releasePrepared(){
  if(established)return;
  const c=client,manager=mediaManager;
  client=null;mediaManager=null;voiceTransport=null;
  try{if(c)await c.disconnect()}catch{}
  try{if(manager)await manager.destroy()}catch{}
  clearMedia();
 },
 async connect(params,character='emily'){
  await this.prepare();
  const c=client,transport=voiceTransport;
  if(!params&&!transport.hasLiveCall){
   await this.releasePrepared();
   throw Object.assign(Error('The previous voice session has ended. Start a new interview.'),{canResume:false});
  }
  try{
   const p=normalizeVoiceParams(params);
   const mount=document.getElementById('liveAvatar');
   mount.hidden=false;mount.style.visibility='hidden';
   try{avatar=createAvatar({mount,client:c,character})}catch{clearMedia()}
   emit('speaker-state','listening');
   if(p)await c.connect(p);else await c.connect();
   established=true;
   mount.parentElement.classList.add('has-live-avatar');mount.style.visibility='';
  }catch(err){
   const failure=await voiceFailure(err,transport.hasLiveCall);
   await this.releasePrepared();
   throw failure;
  }
 },
 enableAudio(){return playAudio()},
 async finishAnswer(){
  if(!client)throw Error('Voice session is disconnected.');
  await client.sendText('[InterviewLoop: finish answer]');
 },
 async disconnect(){
  const c=client,manager=mediaManager;client=null;mediaManager=null;voiceTransport=null;established=false;
  try{
   if(c){
    try{c.disconnectBot();await new Promise(resolve=>setTimeout(resolve,250))}catch{}
    await c.disconnect();
   }
  }finally{try{if(manager)await manager.destroy()}catch{} clearMedia()}
 }
};
