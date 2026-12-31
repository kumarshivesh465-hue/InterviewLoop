import test from 'node:test';
import assert from 'node:assert/strict';
import {buildJobProfile,getQuestion,assessAnswer,advanceInterview} from '../core.mjs';

test('full stack profile drives skills and questions',()=>{
 const r=buildJobProfile('Full Stack Engineer','Build React interfaces, Node.js APIs and SQL databases. Maintain CI/CD pipelines and automated testing.');
 const labels=r.profile.topics.map(t=>t.label);
 assert.ok(labels.includes('React')&&labels.includes('Node.js')&&labels.includes('SQL'));
 assert.ok(!labels.includes('RAG')&&!labels.includes('LLM evaluation'));
 assert.ok(r.plan.some(q=>q.question.includes('React')));
 assert.ok(r.plan.every(q=>getQuestion(q.id)));
});
test('marketing and unfamiliar responsibilities produce role-specific plans',()=>{
 const marketing=buildJobProfile('Marketing Manager','Manage marketing campaigns and SEO. Create content marketing strategies.');
 assert.ok(marketing.profile.topics.some(t=>t.label==='SEO'));
 assert.ok(marketing.plan.some(q=>q.question.includes('organic search')));
 const other=buildJobProfile('Museum Registrar','Coordinate object provenance reviews. Maintain collection lending records.');
 assert.ok(other.profile.topics.some(t=>/provenance|collection/i.test(t.label)));
 assert.ok(other.plan.some(q=>/provenance|collection/i.test(q.question)));
});
test('dynamic questions have coaching and stable IDs across reconstruction',()=>{
 const a=buildJobProfile('Teacher','Plan lessons. Assess student progress.');
 const b=buildJobProfile('Teacher','Plan lessons. Assess student progress.');
 assert.deepEqual(a.plan.map(q=>q.id),b.plan.map(q=>q.id));
 assert.ok(assessAnswer(a.plan[3],'I would plan a lesson.').guide.example);
 assert.ok(advanceInterview(a.plan.map(q=>q.id),3,false,'I would start with the goal and check student understanding throughout the lesson.','Tell me more.'));
});
