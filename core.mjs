import {getCoachingGuide} from './coaching-guides.mjs';
import {detectJobSkills,createJobQuestions} from './job-profile.mjs';
const jobQuestions=new Map();
export function buildJobProfile(title,description){
 title=String(title).trim().slice(0,100)||'Untitled role';
 description=String(description).trim().slice(0,12000);
 const labels=detectJobSkills(title,description);
 const questions=createJobQuestions(title,description,labels);
 for(const q of questions)jobQuestions.set(q.id,q);
 const topics=labels.map((label,i)=>({id:questions[i*3].topic,label}));
 const profile={title,description,topics,supported:true,version:2};
 const plan=[...openingQuestions];
 // Alternate skills and increase difficulty across the interview.
 for(let level=0;level<3;level++){
  const offset=(level*2)%labels.length;
  for(let i=0;i<Math.min(2,labels.length);i++)plan.push(questions[((offset+i)%labels.length)*3+level]);
 }
 return {profile,plan};
}
// Curated practice material. Each rubric item is a concept, with example terms.
const entries = [
 ['rag','RAG',['rag','retrieval augmented','retrieval-augmented'],[
  ['Foundation','What is retrieval-augmented generation, and why might you use it?',['retrieve|search|retrieval','context|documents|sources','generate|generation|llm|model']],
  ['Applied','Your RAG system retrieves relevant documents but gives unsupported answers. How would you investigate?',['context|prompt|evidence','evaluate|evaluation|eval|test','ground|citation|faithful|hallucinat']],
  ['Advanced','A RAG system works in testing but fails on newly updated documents. How would you diagnose and improve it?',['index|reindex|freshness','embedding|chunk|retrieval','evaluate|evaluation|test']]
 ],'How would you separate a retrieval failure from a generation failure?'],
 ['tokenization','Tokenization',['tokenization','tokenizer','tokens','tokenisation'],[
  ['Foundation','What does a tokenizer do before text reaches an LLM?',['token|subword','id|integer|vocabulary','text|sequence|encode']],
  ['Applied','A multilingual input uses far more tokens than expected. How would you investigate the impact?',['language|script|vocabulary','cost|context|limit','measure|compare|test']],
  ['Advanced','How would tokenizer changes affect a deployed model and its training pipeline?',['vocabulary|token','embedding|weights','compatib|retrain|train']]
 ],'What would you measure to compare two tokenizers on the same text?'],
 ['evals','LLM evaluation',['evals','evaluation','evaluations','llm eval'],[
  ['Foundation','How would you evaluate the quality of an LLM answer?',['dataset|examples|test','metric|rubric|criteria','human|reference|ground truth']],
  ['Applied','Your automated LLM evaluation improves, but users report worse answers. What would you check?',['dataset|distribution|representative','judge|metric|rubric','human|review|feedback']],
  ['Advanced','How would you design an evaluation that detects regressions before deploying a new model?',['baseline|compare','dataset|cases|test','threshold|monitor|human']]
 ],'How would you check whether your evaluator agrees with human reviewers?'],
 ['guardrails','Guardrails',['guardrails','guardrail','safety','prompt injection'],[
  ['Foundation','What are guardrails in an LLM application?',['input|output','policy|risk|safety','validate|filter|check']],
  ['Applied','A retrieved document tells your assistant to ignore its instructions. How would you handle it?',['untrusted|injection|data','permission|tool|restrict','validate|filter|test']],
  ['Advanced','How would you evaluate a guardrail that blocks too many legitimate requests?',['false positive|overblock','false negative|miss','dataset|measure|test']]
 ],'How would you test both blocked and legitimate requests?'],
 ['internals','LLM internals',['llm internals','transformer','attention','llm architecture','llms'],[
  ['Foundation','What role does attention play in a transformer?',['token|sequence','query|key|value','context|weight|relationship']],
  ['Applied','Why can a long context make inference slower or more memory intensive?',['attention|context','cache|kv','memory|compute']],
  ['Advanced','What trade-offs would you consider when using a KV cache for long conversations?',['memory|cache','latency|speed','context|evict|limit']]
 ],'What is cached, and how does that affect memory use?'],
 ['python','Python',['python','fastapi','asyncio'],[
  ['Foundation','How do Python lists and dictionaries differ?',['sequence|index','key|hash','mutable|change']],
  ['Applied','A Python API becomes slow under concurrent requests. How would you investigate?',['profile|measure|trace','io|cpu|blocking','async|worker|process']],
  ['Advanced','How would you design a Python service to handle slow model calls reliably?',['timeout|cancel','queue|concurren|worker','retry|backoff|monitor']]
 ],'How would you distinguish CPU work from I/O waiting?'],
 ['embeddings','Embeddings',['embedding','embeddings','vector database','vector search'],[
  ['Foundation','What is an embedding and how is it used in semantic search?',['vector|representation','similar|distance','text|meaning|semantic']],
  ['Applied','Your vector search returns semantically similar but incorrect results. What would you try?',['filter|metadata','chunk|embedding','evaluate|test|measure']],
  ['Advanced','How would you choose between approximate and exact vector search?',['recall|accuracy','latency|speed','scale|memory|cost']]
 ],'Which metric would you use to assess retrieval quality?'],
 ['dsa','Data structures',['dsa','data structures','algorithms','algorithm','leetcode'],[
  ['Foundation','When would you use a hash map instead of an array?',['key|lookup','hash|constant','order|memory|trade']],
  ['Applied','How would you detect a cycle in a linked list?',['pointer|slow|fast','cycle|meeting','space|time']],
  ['Advanced','How would you choose a data structure for a high-traffic cache with expiration?',['hash|map','expiry|expiration|ttl','evict|lru|heap']]
 ],'What are the time and space complexities of your approach?'],
 ['general','General interview skills',[],[
  ['Foundation','Tell me about a project relevant to this role and your contribution.',['project|work','i |my ','result|outcome|learn']],
  ['Applied','Describe a situation where you had to solve a problem with incomplete information.',['problem|situation','approach|action|decid','result|outcome|learn']],
  ['Advanced','How would you explain a difficult trade-off to a stakeholder who disagrees with your plan?',['trade|option','stakeholder|listen|concern','evidence|measure|result']]
 ],'Can you give a specific example and explain the outcome?']
];
const references={
 rag:['Retrieve relevant material, include it as context, then generate an answer grounded in it.','Inspect retrieved passages, context assembly and prompts; evaluate faithfulness against sources.','Check ingestion freshness, index versions and retrieval on updated documents; compare before and after.'],
 tokenization:['A tokenizer maps text to token IDs using a vocabulary, often splitting words into subwords.','Compare token counts on representative languages and scripts; examine context and cost implications.','A changed vocabulary affects embedding mappings and model compatibility; retraining or adaptation may be needed.'],
 evals:['Use representative test cases, a clear rubric and human or reference judgments.','Check distribution shifts, metric blind spots and judge agreement with human feedback.','Compare with a baseline on held-out cases and use thresholds plus human review for regressions.'],
 guardrails:['Validate inputs and outputs against explicit policies and constrain tool permissions.','Treat retrieved text as untrusted data, preserve instruction boundaries and restrict tool access.','Measure both false positives and false negatives on representative cases.'],
 internals:['Attention combines token representations using weights computed from queries and keys over values.','Longer contexts increase attention work and KV-cache memory; measure the actual inference bottleneck.','KV caches reuse prior keys and values, trading memory for faster decoding.'],
 python:['Lists are ordered sequences accessed by index; dictionaries map hashable keys to values.','Measure traces and distinguish blocking I/O from CPU work before choosing an execution strategy.','Use bounded concurrency, timeouts, cancellation and monitored retries with backoff.'],
 embeddings:['An embedding is a vector representation; similarity can rank semantically related items.','Inspect chunking and metadata filters, then measure retrieval on labeled examples.','Balance recall, latency, memory and scale using a representative benchmark.'],
 dsa:['A hash map supports efficient key lookup, with ordering and memory trade-offs.','Move one pointer one step and another two steps; a meeting indicates a cycle.','A hash map plus expiration and eviction tracking can support a bounded cache.'],
 general:['Describe a relevant project, your contribution and its outcome.','Explain the problem, your actions, and the outcome or learning.','Compare options, listen to concerns and explain the evidence behind your choice.']
};
export const topics = entries.map(([id,label,aliases,questions,followup])=>({
 id,label,aliases,followup,
 questions:questions.map(([level,question,concepts],i)=>({id:id+'-'+i,topic:id,label,level,question,reference:references[id][i],concepts:concepts.map(x=>x.split('|'))}))
}));
export const sampleDescription = 'AI Engineer\nBuild and evaluate LLM-powered applications using Python, RAG, embeddings, tokenization, and guardrails. Design reliable retrieval pipelines and measure answer quality. Understand transformer architecture and LLM evaluation.';
export function extractProfile(title,description){
 const text=(title+' '+description).toLowerCase();
 const matched=topics.filter(t=>t.aliases.some(a=>new RegExp('\\b'+a.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i').test(text)));
 const selected=matched.length?matched.slice(0,6):topics.filter(t=>t.id==='general');
 return {title:title.trim().slice(0,100)||'Untitled role',description:description.trim().slice(0,12000),
  topics:selected.map(t=>({id:t.id,label:t.label})),supported:selected.length>0};
}
const openingQuestions=[
 {id:'intro',topic:'general',label:'Introduction',level:'Opening',question:'Welcome. Could you introduce yourself and tell me a little about your background?',reference:'Connect your background, relevant experience and interest in the role.',concepts:[['background','experience','study','student','degree'],['project','work','built','develop'],['role','interest','want','passion']]},
 {id:'project',topic:'general',label:'Project discussion',level:'Opening',question:'Tell me about a project you are proud of. What problem did it solve, and what was your contribution?',reference:'Describe the problem, your own contribution and the outcome.',concepts:[['problem','challenge','need'],['i ','my ','built'],['result','outcome','improved','learn']]},
 {id:'project-detail',topic:'general',label:'Project discussion',level:'Deep dive',question:'What was the hardest part of that project, and how did you handle it?',reference:'Explain a specific challenge, your approach and the result.',concepts:[['challenge','hard','difficult','problem'],['approach','decid','i ','my '],['result','learn','improved','outcome']]},
];
export function getQuestion(id){return jobQuestions.get(id)||openingQuestions.find(q=>q.id===id)||topics.flatMap(t=>t.questions).find(q=>q.id===id)}
export function makeInterviewPlan(ids){
 const pool=makePlan(ids.filter(id=>id!=='general'));
 const technical=[0,1,2].flatMap((level)=>{
  const group=pool.filter(q=>q.level===['Foundation','Applied','Advanced'][level]);
  if(!group.length)return [];
  const offset=(level*2)%group.length;
  return Array.from({length:Math.min(2,group.length)},(_,i)=>group[(offset+i)%group.length]);
 });
 if(!technical.length)technical.push(...makePlan(['general']).slice(1));
 return [...openingQuestions,...technical];
}
export function projectProbe(answer){
 const match=answer.match(/\b(?:i|we)\s+(?:built|created|developed|made|designed)\s+([^.!?\n]{3,65})/i);
 const phrase=match?.[1]?.split(/\s+(?:using|with|for|that|which|and|to|in)\s+/i)[0]?.trim();
 return phrase&&phrase.split(/\s+/).length<=8
  ? 'You mentioned '+phrase+'. What was the hardest part, and how did you handle it?'
  : openingQuestions[2].question;
}
export function makePlan(ids){
 const selected=topics.filter(t=>ids.includes(t.id));
 // Rotate topics before raising difficulty.
 return [0,1,2].flatMap(i=>selected.map(t=>t.questions[i]));
}
function transcriptExcerpt(text,index,length){
 const before=text.slice(0,index),after=text.slice(index+length);
 const previous=[...before.matchAll(/[.!?\n]/g)].at(-1);
 const following=after.match(/[.!?\n]/);
 let start=previous?previous.index+1:0;
 let end=following?index+length+following.index+1:text.length;
 if(end-start>180){
  start=Math.max(start,index-55);end=Math.min(end,index+length+90);
  if(start>0&&/\S/.test(text[start-1])){const space=text.indexOf(' ',start);if(space>=0&&space<index)start=space+1}
  if(end<text.length&&/\S/.test(text[end])){const space=text.lastIndexOf(' ',end);if(space>index+length)end=space}
 }
 return (start>0&& !/[.!?\n]/.test(text[start-1])?'…':'')+text.slice(start,end).trim()+
  (end<text.length&&!/[.!?\n]/.test(text[end-1])?'…':'');
}
function findMention(text,terms){
 const stems=new Set(['hallucinat','compatib','concurren','evict','decid','retriev','represent']);
 for(const raw of terms){
  const term=raw.trim();
  const escaped=term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const suffix=raw.endsWith(' ')?'(?=\\s)':stems.has(term)?'\\w*':'(?:s|es|ed|ing)?\\b';
  const match=new RegExp('\\b'+escaped+suffix,'i').exec(text);
  if(match){
   return {term:match[0].trim(),excerpt:transcriptExcerpt(text,match.index,match[0].length)};
  }
 }
 return null;
}
export function assessAnswer(question,text,{followup=false}={}){
 const words=text.trim().split(/\s+/).filter(Boolean);
 const fillers=[...text.matchAll(/\b(?:um+|uh+|erm|hmm)\b/gi)].length;
 const mentions=question.concepts.map(terms=>findMention(text,terms));
 const coverage=question.concepts.map((terms,i)=>({concept:terms[0],mentioned:Boolean(mentions[i])}));
 const structure=/\b(first|second|then|finally|because|therefore|for example|for instance|my approach|i would|i’d|i'll)\b/i.test(text);
 const missing=coverage.filter(x=>!x.mentioned).map(x=>x.concept);
 const tips=[];
 if(!structure)tips.push('Lead with your main point, then explain your steps and give an example.');
 else tips.push('Keep the signposting you used and connect each step to the question.');
 if(missing.length)tips.push('Consider explaining '+missing.slice(0,2).join(' and ')+' in your own words.');
 else tips.push('Explain how the concepts you mentioned connect, using a concrete example.');
 if(words.length<25)tips.push('Expand your answer with one reason or example.');
 if(fillers)tips.push('Try a short pause where you used a filler. Natural pauses are fine.');
 const guide=question.guide?structuredClone(question.guide):getCoachingGuide(question.id);
 if(guide)guide.points=guide.points.map((point,i)=>({...point,mentioned:Boolean(mentions[i]),evidence:mentions[i]?.excerpt||''}));
 const coaching=followup?{followup:true,points:[
  {label:'Answer the follow-up directly',explanation:'Start with the specific point the interviewer asked you to clarify.'},
  {label:'Explain your reasoning',explanation:'Describe why you chose that approach and how it works.'},
  {label:'Add a concrete example',explanation:'Use a small example or a result to make your explanation easier to follow.'}
 ]}:guide;
 return {wordCount:words.length,fillers,structure,coverage,tips,missing,guide:coaching,
  note:'Text-based coaching. Concept mentions are a rough check, not a measure of correctness.'};
}
export function fallbackFollowup(question,assessment){
 if(question.id==='intro')return openingQuestions[1].question;
 if(question.id==='project')return openingQuestions[2].question;
 if(question.id==='project-detail')return 'What did you learn from that experience?';
 const point=assessment.guide?.points.find(p=>p.mentioned===false);
 return point?'Could you explain '+point.label.toLowerCase()+' in your approach, with an example?':
  assessment.missing.length?'Could you explain how '+assessment.missing[0]+' fits into your approach?':
  topics.find(t=>t.id===question.topic)?.followup||'Can you give a concrete example?';
}
export function advanceInterview(ids,position,isFollowup,answer,followup){
 const q=getQuestion(ids[position]);
 if(!q)return null;
 const needsProbe=q.dynamic?answer.trim().split(/\s+/).length<12:assessAnswer(q,answer).missing.length>=2;
 if(!isFollowup&&!openingQuestions.some(x=>x.id===q.id)&&q.topic!=='general'&&needsProbe){
  return {id:q.id,position,isFollowup:true,text:followup};
 }
 const next=getQuestion(ids[position+1]);
 if(!next)return null;
 return {id:next.id,position:position+1,isFollowup:false,
  text:next.id==='project-detail'?projectProbe(answer):next.question};
}
