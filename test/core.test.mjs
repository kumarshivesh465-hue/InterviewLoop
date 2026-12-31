import test from 'node:test';
import assert from 'node:assert/strict';
import {extractProfile,makePlan,getQuestion,assessAnswer,fallbackFollowup} from '../core.mjs';

test('extracts role skills and orders questions by difficulty',()=>{
 const p=extractProfile('AI Engineer','Build RAG systems with Python and evaluate LLM guardrails.');
 assert.deepEqual(p.topics.map(t=>t.id),['rag','guardrails','python']);
 const plan=makePlan(p.topics.map(t=>t.id));
 assert.equal(plan.length,9);assert.equal(plan[0].level,'Foundation');assert.equal(plan[8].level,'Advanced');
});
test('unknown roles get general practice and storage does not match RAG',()=>{
 const p=extractProfile('Designer','Design layouts and manage storage for creative projects.');
 assert.deepEqual(p.topics.map(t=>t.id),['general']);
});
test('coaching reports observed text evidence',()=>{
 const q=getQuestion('rag-0');
 const a=assessAnswer(q,'Um, first retrieve relevant documents, then use the context to generate an answer with the model.');
 assert.equal(a.fillers,1);assert.equal(a.structure,true);assert.equal(a.coverage.length,3);
 assert.ok(a.coverage.every(c=>c.mentioned));assert.ok(fallbackFollowup(q,a));
});
test('all curated questions have reference points and unique IDs',()=>{
 const p=makePlan(['rag','tokenization','evals','guardrails','internals','python','embeddings','dsa','general']);
 assert.equal(new Set(p.map(q=>q.id)).size,p.length);
 assert.ok(p.every(q=>q.reference&&q.concepts.length&&getQuestion(q.id)));
});
