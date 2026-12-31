import test from 'node:test';
import assert from 'node:assert/strict';
import {getQuestion,makePlan,assessAnswer} from '../core.mjs';

test('every interview question has a plain-language guide and example',()=>{
 const questions=[...makePlan(['rag','tokenization','evals','guardrails','internals','python','embeddings','dsa','general']),
  ...['intro','project','project-detail'].map(getQuestion)];
 for(const q of questions){
  const guide=assessAnswer(q,'').guide;
  assert.ok(guide?.example,q.id);
  assert.equal(guide.points.length,q.concepts.length,q.id);
  assert.ok(guide.points.every(p=>p.label&&p.explanation&&p.mentioned===false),q.id);
 }
});
test('feedback quotes actual transcript and identifies undetected points',()=>{
 const answer='I would set a timeout and use a queue.';
 const guide=assessAnswer(getQuestion('python-2'),answer).guide;
 assert.deepEqual(guide.points.map(p=>p.mentioned),[true,true,false]);
 assert.ok(guide.points[0].evidence.includes('timeout'));
 assert.equal(guide.points[2].evidence,'');
});
test('follow-up coaching gives general guidance without scoring unrelated concepts',()=>{
 const guide=assessAnswer(getQuestion('python-2'),'I would measure latency.',{followup:true}).guide;
 assert.equal(guide.followup,true);
 assert.ok(guide.points.every(p=>p.mentioned===undefined));
});
test('short terms do not match inside unrelated words',()=>{
 const result=assessAnswer(getQuestion('python-2'),'A barbecue is enjoyable.');
 assert.equal(result.coverage[1].mentioned,false);
});
