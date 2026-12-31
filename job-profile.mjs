// Local extraction works without a model. Match explicit skills first, then
// derive additional topics from the responsibilities in the description.
const catalog=[
 ['RAG',['rag','retrieval augmented generation','retrieval-augmented generation']],
 ['LLM evaluation',['llm evaluation','llm evals','llm eval']],['Tokenization',['tokenization','tokenisation','tokenizer']],
 ['Guardrails',['guardrails','guardrail','prompt injection']],['Transformer architecture',['transformer architecture','llm internals']],
 ['Embeddings',['embeddings','vector search','vector database']],
 ['React',['react','react.js']],['JavaScript',['javascript']],['TypeScript',['typescript']],
 ['Frontend development',['frontend','front-end','front end','user interfaces','ui development']],
 ['Backend development',['backend','back-end','back end','server-side']],
 ['API development',['rest api','rest apis','apis','api development','graphql']],
 ['Node.js',['node.js','nodejs','node js']],['Python',['python']],['SQL',['sql','postgresql','mysql']],
 ['Database design',['database design','databases','mongodb']],['Testing',['unit testing','automated testing','testing','test automation']],
 ['Deployment and CI/CD',['ci/cd','deployment','devops','continuous integration']],['Cloud infrastructure',['aws','azure','gcp','cloud infrastructure']],
 ['SEO',['seo','search engine optimization']],['Content marketing',['content marketing','content creation','copywriting']],
 ['Campaign management',['campaign management','marketing campaigns','campaigns']],['Social media',['social media','social networks']],
 ['Marketing analytics',['marketing analytics','google analytics','conversion tracking']],['Paid advertising',['paid advertising','ppc','paid ads']],
 ['Customer service',['customer service','customer support','client support']],['Sales',['sales','selling','lead generation']],
 ['Project management',['project management','project planning']],['Stakeholder communication',['stakeholder management','stakeholder communication']],
 ['Accounting',['accounting','bookkeeping']],['Financial reporting',['financial reporting','financial analysis']],
 ['Recruitment',['recruitment','recruiting','talent acquisition']],['Data analysis',['data analysis','data analytics','data visualization']],
 ['Operations',['operations management','process improvement']],['Teaching',['teaching','lesson planning','classroom management']],
 ['Lesson planning',['plan lessons','lesson planning']],['Student assessment',['student assessment','assess student progress']],
 ['Design',['graphic design','visual design','ui design','ux design','user experience']],['Research',['user research','market research']]
];
const escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const matches=(text,term)=>new RegExp('(?:^|[^a-z0-9])'+escape(term)+'(?:$|[^a-z0-9])','i').test(text);
function idFor(text){
 let hash=2166136261;
 for(let i=0;i<text.length;i++)hash=Math.imul(hash^text.charCodeAt(i),16777619);
 return (hash>>>0).toString(36);
}
export function detectJobSkills(title,description){
 const text=title+'\n'+description;
 const found=catalog.map(([label,terms])=>({label,at:Math.min(...terms.map(t=>{
  const m=new RegExp('(?:^|[^a-z0-9])'+escape(t)+'(?:$|[^a-z0-9])','i').exec(text);
  return m?m.index:Infinity;
 }))})).filter(x=>Number.isFinite(x.at)).sort((a,b)=>a.at-b.at).map(x=>x.label);
 const clauses=description.split(/[\n;•]+|[.!?](?:\s|$)|\s+and\s+(?=(?:build|develop|manage|create|design|lead|coordinate|support|maintain|analy[sz]e|prepare|deliver|oversee|improve|conduct|handle|ensure|assess|communicate|plan)\b)/i).map(s=>s.trim().replace(/^[-*\d.)\s]+/,'')
  .replace(/^(?:responsibilities|requirements|qualifications|skills|duties)\s*:?\s*/i,'')
  .replace(/^(?:you(?:'|’)ll|you will|responsible for|ability to|experience (?:with|in)|proficiency in)\s+/i,''))
  .filter(s=>s.split(/\s+/).length>=3&&s.length<=140);
 for(const clause of clauses){
  if(found.some(label=>matches(clause,label))||catalog.some(([label,terms])=>found.includes(label)&&terms.some(t=>matches(clause,t))))continue;
  const gerunds={build:'Building',develop:'Developing',manage:'Managing',create:'Creating',design:'Designing',lead:'Leading',coordinate:'Coordinating',support:'Supporting',maintain:'Maintaining',analyze:'Analyzing',analyse:'Analysing',prepare:'Preparing',deliver:'Delivering',oversee:'Overseeing',improve:'Improving',conduct:'Conducting',handle:'Handling',ensure:'Ensuring',assess:'Assessing',communicate:'Communicating',plan:'Planning'};
  const phrase=clause.replace(/^([a-z]+)\s+/i,(all,verb)=>gerunds[verb.toLowerCase()]?gerunds[verb.toLowerCase()]+' ':all)
   .replace(/\s+(?:using|while)\s+.*$/i,'').trim();
  if(phrase.length>=5&&phrase.length<=65&&!found.some(x=>x.toLowerCase()===phrase.toLowerCase()))
   found.push(phrase[0].toUpperCase()+phrase.slice(1));
 }
 return found.slice(0,8).length?found.slice(0,8):[title.trim()||'Role responsibilities'];
}
export function createJobQuestions(title,description,labels){
 const key=idFor(title+'\n'+description);
 const scenarios={
  React:'a page becomes slow after the number of components grows',
  JavaScript:'an application behaves differently when several requests finish at once',
  TypeScript:'a change to shared types breaks several parts of an application',
  'Frontend development':'a page works on desktop but fails on mobile',
  'Backend development':'a service becomes slow during a traffic spike',
  'API development':'an API starts returning errors to its clients',
  SQL:'a database query becomes slow as the data grows',
  'Database design':'a data model no longer supports a new reporting need',
  Testing:'a release passes automated tests but fails for users',
  'Deployment and CI/CD':'a deployment causes a production regression',
  SEO:'organic search traffic drops after a site update',
  'Content marketing':'a content series gets views but few qualified leads',
  'Campaign management':'a campaign spends its budget without reaching its goal',
  'Marketing analytics':'two reports disagree about campaign conversions',
  'Paid advertising':'ad costs rise while conversions fall',
  'Customer service':'a customer reports a recurring issue and is frustrated',
  Sales:'a promising lead stops responding',
  'Project management':'a project is behind schedule with competing priorities',
  Accounting:'a reconciliation reveals an unexpected difference',
  Teaching:'students understand a lesson at very different speeds',
  Recruitment:'a team struggles to attract suitable applicants'
 };
 const foundations={
  React:'How would you organize a React application into components and manage shared state?',
  'Node.js':'How does Node.js handle concurrent requests, and what can block its event loop?',
  JavaScript:'How do promises and the event loop work in JavaScript?',
  'API development':'How would you design a clear, reliable API for a new feature?',
  SQL:'How would you use SQL to retrieve and aggregate data from related tables?',
  SEO:'What factors would you consider when improving a page’s organic search visibility?',
  'Campaign management':'How would you define the goal, audience and success metrics for a campaign?',
  'Content marketing':'How would you plan content for a specific audience and business goal?',
  'Marketing analytics':'How would you measure whether a marketing campaign is successful?'
 };
 const focus=label=>{
  const term=label.toLowerCase();
  const sentences=description.split(/[\n;.!?]+/).map(s=>s.trim().replace(/^[-*•\d.)\s]+/,''));
  return sentences.find(s=>matches(s,term))?.slice(0,180)||'';
 };
 return labels.flatMap((label,i)=>[
  ['Foundation',foundations[label]||`For the ${title} role, how would you approach the responsibility “${label}”, and what makes it successful?`],
  ['Applied',`Tell me about a time you handled a responsibility related to “${label}”. What was the situation, what did you do, and what happened?`],
  ['Advanced',scenarios[label]?`Imagine ${scenarios[label]}. As a ${title}, how would you investigate and respond?`:
   `In the ${title} role, imagine the work related to “${label}” falls short of expectations. How would you investigate and improve the situation?`]
 ].map(([level,question],levelIndex)=>({
  id:`job-${key}-${i}-${levelIndex}`,topic:`job-${key}-${i}`,label,level,question,dynamic:true,
  reference:`Explain ${label}, your approach and the outcome.`,
  concepts:[['because','important','purpose','help'],['first','approach','did','would','process'],['result','measure','outcome','improve']],
  guide:{points:[
   {label:'Context and purpose',explanation:`Explain why ${label} matters for this role and describe the situation.${focus(label)?' The job description mentions “'+focus(label)+'”.':''}`},
   {label:'Your actions',explanation:'Describe the steps you took or would take, including why you chose them.'},
   {label:'Results and learning',explanation:'Explain how you would measure success and what you learned or would change.'}
  ],example:`For ${label}, I would first clarify the goal and the constraints. I would choose an approach, explain my reasoning and check the results against the goal. For a real example, I would describe the specific outcome and what I learned.`}
 })));
}
