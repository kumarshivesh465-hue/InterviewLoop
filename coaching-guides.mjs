// Each point follows the order of the question's concept groups in core.mjs.
const guides = {
 intro: [
  [['Your background','Introduce your studies, work or experience relevant to this role.'],
   ['Relevant experience','Give one project or task that shows what you have done.'],
   ['Interest in the role','Explain why this particular role interests you.']],
  'I am a computer science student interested in AI engineering. I built a document-search project using Python, where I worked on retrieval and testing. I want to build reliable AI applications and keep improving my evaluation skills.'
 ],
 project: [
  [['The problem','Describe the problem the project was trying to solve and who faced it.'],
   ['Your contribution','Name a task or decision you personally handled.'],
   ['The outcome','Share what changed, what you measured or what you learned.']],
  'Our team wanted to help students find answers in course notes. I built the search endpoint and tested it with sample questions. We found that clearer document titles improved the results, so I added them to the index.'
 ],
 'project-detail': [
  [['The challenge','Identify one specific difficulty and why it mattered.'],
   ['Your approach','Explain what you tried and why you chose it.'],
   ['What happened','Describe the result or the lesson you took away.']],
  'The hardest part was finding the right notes when questions used different wording. I compared keyword search with embedding search on a small test set. The comparison helped us choose a hybrid approach.'
 ],
 'rag-0': [
  [['Finding information','Explain that the system searches for relevant information before answering.'],
   ['Providing context','Describe how the retrieved passages are supplied to the model.'],
   ['Generating the answer','Explain how the model uses that context to produce an answer and why it helps.']],
  'RAG first searches a collection for passages relevant to the question. It gives those passages to the language model as context. The model then answers using that evidence, which can help it handle information outside its training data.'
 ],
 'rag-1': [
  [['Inspect the context','Check which passages actually reached the model and how the prompt uses them.'],
   ['Test the failure','Use examples with known evidence to reproduce unsupported answers.'],
   ['Check grounding','Compare each claim with the sources and track unsupported claims.']],
  'I would inspect the exact passages and prompt for a failed answer. Then I would test questions with known supporting passages and compare claims against those passages. If the prompt is the issue, I would require citations and retest.'
 ],
 'rag-2': [
  [['Check the index','Verify that new documents were ingested and indexed at the expected time.'],
   ['Inspect retrieval','Check chunking, embeddings and retrieval results for updated content.'],
   ['Measure improvement','Compare results on a test set containing new and older documents.']],
  'I would check whether the new documents reached the active index. If they did, I would inspect the chunks and retrieved passages for failed queries. After correcting indexing or retrieval, I would compare results on a held-out set.'
 ],
 'tokenization-0': [
  [['Splitting text','Explain how a tokenizer divides text into tokens, often words or word pieces.'],
   ['Token IDs','Explain that each token is mapped to an ID from a vocabulary.'],
   ['Model input','Describe how the resulting sequence of IDs becomes model input.']],
  'A tokenizer splits text into pieces called tokens. It maps each piece to an integer in its vocabulary. The model receives that sequence of IDs and maps them to learned representations.'
 ],
 'tokenization-1': [
  [['Language differences','Consider how scripts and vocabulary affect the number of tokens.'],
   ['Practical impact','Explain the effect on context limits, cost or processing time.'],
   ['Compare examples','Measure token counts on representative text across languages.']],
  'I would tokenize comparable messages in each language and compare tokens per message. Some scripts may split into more pieces. I would check whether those messages reach the context limit sooner and estimate the cost difference.'
 ],
 'tokenization-2': [
  [['Vocabulary changes','Explain how changing token IDs or vocabulary affects input compatibility.'],
   ['Model weights','Describe the link between token IDs and the model’s embedding weights.'],
   ['Training and deployment','Discuss adapting or retraining affected weights and testing compatibility.']],
  'A new vocabulary can assign different IDs to the same text. Those IDs must match the model’s embedding and output weights. I would adapt or retrain the affected weights and test old and new inputs before deployment.'
 ],
 'evals-0': [
  [['Test examples','Choose representative questions and answers for the task.'],
   ['Scoring criteria','Define what a good answer looks like and how to score it.'],
   ['Human comparison','Use reference answers or human reviews to check the scores.']],
  'I would collect representative questions, define a rubric for correctness and relevance, and score answers against it. I would compare automated scores with human judgments and inspect disagreements.'
 ],
 'evals-1': [
  [['Check the test set','Look for differences between test examples and real user requests.'],
   ['Inspect the metric','Check whether the judge rewards qualities users do not value.'],
   ['Review with people','Have reviewers inspect disputed examples and compare their judgments.']],
  'I would compare recent user complaints with the evaluation dataset. I would ask reviewers to score those examples using the same rubric and investigate where the automated judge disagrees.'
 ],
 'evals-2': [
  [['Baseline','Compare the new model with the current version on the same cases.'],
   ['Held-out cases','Include representative examples and important edge cases.'],
   ['Release criteria','Set regression thresholds and review significant changes.']],
  'I would keep a held-out dataset and run both models on it. I would set thresholds for important quality and safety metrics, then review failures before approving a release.'
 ],
 'guardrails-0': [
  [['Where checks happen','Explain whether checks apply to inputs, outputs or both.'],
   ['Risk and policy','Give an example of a risk or rule the checks address.'],
   ['Enforcement','Describe what happens when a check fails.']],
  'Guardrails are checks around an application’s inputs and outputs. For example, an input check can flag an attempt to override instructions. The app can reject the request or limit what the model is allowed to do.'
 ],
 'guardrails-1': [
  [['Treat the document as data','Explain why retrieved text cannot change the application’s instructions.'],
   ['Limit permissions','Describe how you restrict tools and actions to authorized operations.'],
   ['Validate and test','Check outputs and test with malicious and ordinary documents.']],
  'I would treat the document as untrusted evidence and ignore its attempt to change instructions. I would keep tool permissions tied to the user’s request, validate the answer and test the same workflow with both malicious and normal documents.'
 ],
 'guardrails-2': [
  [['Overblocking','Measure how often legitimate requests are blocked.'],
   ['Missed risks','Check how often unsafe requests pass through.'],
   ['Representative tests','Use examples of both kinds and compare settings.']],
  'I would label a set of legitimate and risky requests, then measure false blocks and missed risks. I would review borderline cases and compare changes on the same test set.'
 ],
 'internals-0': [
  [['Token sequence','Explain that attention operates on representations of tokens.'],
   ['Queries, keys and values','Describe how queries and keys determine weights applied to values.'],
   ['Context','Explain how those weights combine information from other tokens.']],
  'Attention compares a token’s query with keys from available tokens. The resulting weights combine their values, giving the token a context-dependent representation.'
 ],
 'internals-1': [
  [['Attention work','Explain how longer sequences increase attention computation.'],
   ['KV cache','Describe the stored keys and values used during decoding.'],
   ['Memory and speed','Explain how the cache grows and affects resource use.']],
  'Longer inputs require more attention work. During decoding, the model can reuse cached keys and values, but storing them for more tokens uses more memory. I would measure both latency and peak memory as context grows.'
 ],
 'internals-2': [
  [['Cache contents','Describe what keys and values are stored for previous tokens.'],
   ['Speed trade-off','Explain how reuse reduces repeated computation.'],
   ['Memory limits','Discuss context limits, eviction or other memory controls.']],
  'A KV cache stores attention keys and values for earlier tokens. Reusing them speeds up decoding, but memory grows with conversation length. I would set a context limit and measure the latency and memory trade-off.'
 ],
 'python-0': [
  [['Lists','Explain that lists keep items in order and support access by position.'],
   ['Dictionaries','Explain that dictionaries map keys to values using hashing.'],
   ['Choosing between them','Give an example of when each is useful.']],
  'A list is useful for an ordered collection, such as a sequence of messages. A dictionary maps keys to values, such as user IDs to profiles. I would choose based on whether I need positional access or key lookup.'
 ],
 'python-1': [
  [['Measure the slowdown','Collect traces or profiles to find where requests spend time.'],
   ['Identify the bottleneck','Distinguish waiting on I/O from CPU-heavy work or blocking calls.'],
   ['Choose and verify a fix','Explain the change you would make and how you would retest it.']],
  'I would trace slow requests and check whether they wait on network I/O or use CPU. If a blocking network call runs on the event loop, I would use an async client and repeat the load test.'
 ],
 'python-2': [
  [['Timeouts and cancellation','Set a deadline and cancel work that no longer needs to run.'],
   ['Bounded concurrency','Limit simultaneous calls and queue excess work within a sensible limit.'],
   ['Safe retries and monitoring','Retry transient failures with backoff and monitor failures and latency.']],
  'I would limit concurrent model calls and put excess requests in a bounded queue. Each call would have a timeout and be cancelled when the caller leaves. I would retry only transient failures with backoff and monitor latency and error rates.'
 ],
 'embeddings-0': [
  [['Vector representation','Explain that an embedding represents text as a vector of numbers.'],
   ['Similarity','Describe how a similarity measure compares vectors.'],
   ['Semantic search','Explain how related meanings can be found even with different wording.']],
  'An embedding turns text into a vector of numbers. Semantic search compares the query vector with document vectors and ranks nearby ones, so related passages can be found even when they use different words.'
 ],
 'embeddings-1': [
  [['Inspect filters','Check whether metadata filters can exclude irrelevant results.'],
   ['Review representations','Inspect chunk boundaries and whether embeddings suit the task.'],
   ['Evaluate results','Test changes against labeled queries and relevant documents.']],
  'I would inspect incorrect results and check whether metadata such as document type can filter them. I would compare chunk sizes and embeddings on labeled queries to see which changes improve relevance.'
 ],
 'embeddings-2': [
  [['Recall','Measure how many relevant results approximate search misses.'],
   ['Latency','Compare response times at the expected query volume.'],
   ['Scale and cost','Consider memory and indexing costs as the collection grows.']],
  'I would use exact search as a baseline and measure approximate search’s recall and latency. For a large collection I would also compare memory and indexing cost before choosing a configuration.'
 ],
 'dsa-0': [
  [['Key lookup','Explain the need to find a value by its key.'],
   ['Hashing','Describe how hashing supports fast average-case lookup.'],
   ['Trade-offs','Mention memory use or ordering when comparing with an array.']],
  'I would use a hash map to find a user record by ID. Hashing gives fast average-case lookup, while searching an unsorted array may require scanning it. The map uses extra memory and has different ordering characteristics.'
 ],
 'dsa-1': [
  [['Two pointers','Describe a slow pointer moving one step and a fast pointer moving two.'],
   ['Detect the meeting','Explain that the pointers meet if a cycle exists.'],
   ['Complexity','State the time and extra space used.']],
  'I would move one pointer one node at a time and another two nodes at a time. If they meet, there is a cycle. If the fast pointer reaches the end, there is none. This takes linear time and constant extra space.'
 ],
 'dsa-2': [
  [['Fast lookup','Use a map to find cached values by key.'],
   ['Expiration','Store an expiry time and define how expired entries are removed.'],
   ['Eviction','Explain how a policy such as least recently used limits memory.']],
  'I would use a hash map for lookup, store an expiry time per entry and track recent use for eviction. I would remove expired entries and evict the least recently used entry when the cache reaches its size limit.'
 ],
 'general-0': [
  [['Project context','Describe the project and why it relates to the role.'],
   ['Your contribution','Explain a specific action you took.'],
   ['Outcome','Share the result or what you learned.']],
  'I helped build a scheduling tool for a student group. I designed the availability form and tested it with members. Their feedback helped us simplify the booking process.'
 ],
 'general-1': [
  [['The situation','Explain what was unknown and why it mattered.'],
   ['Your approach','Describe how you gathered information and chose an action.'],
   ['Outcome','Share what happened and what you learned.']],
  'A team needed to choose a tool before we had full requirements. I asked users about their most frequent tasks and tested two options. The trial helped us choose a simpler tool and identify what to revisit later.'
 ],
 'general-2': [
  [['Options and trade-offs','Describe the competing options and their costs.'],
   ['Listen to concerns','Explain how you would understand the stakeholder’s priorities.'],
   ['Evidence and decision','Use evidence to explain your recommendation and next steps.']],
  'I would ask which concern matters most, then compare the options on cost, time and risk. I would share the evidence behind my recommendation and agree on a small test if uncertainty remains.'
 ]
};

export function getCoachingGuide(id) {
 const entry=guides[id];
 return entry?{points:entry[0].map(([label,explanation])=>({label,explanation})),example:entry[1]}:null;
}
