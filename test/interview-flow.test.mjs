import test from 'node:test';
import assert from 'node:assert/strict';
import {makeInterviewPlan,advanceInterview,projectProbe,getQuestion} from '../core.mjs';

test('interview starts with background and a project discussion',()=>{
 const plan=makeInterviewPlan(['rag','python','evals','guardrails']);
 assert.deepEqual(plan.slice(0,3).map(q=>q.id),['intro','project','project-detail']);
 assert.ok(['Foundation','Applied','Advanced'].every(level=>plan.some(q=>q.level===level)));
 const ids=plan.map(q=>q.id);
 assert.equal(advanceInterview(ids,0,false,'I study computer science.','').id,'project');
 const next=advanceInterview(ids,1,false,'I built a weather dashboard using Python.','');
 assert.equal(next.id,'project-detail');
 assert.match(next.text,/weather dashboard/);
 assert.equal(advanceInterview(ids,2,false,'I solved a data issue.','').position,3);
});

test('technical questions can probe once before moving on',()=>{
 const ids=makeInterviewPlan(['rag','python']).map(q=>q.id);
 const next=advanceInterview(ids,3,false,'It is useful.','Can you give an example?');
 assert.equal(next.isFollowup,true);
 assert.equal(next.position,3);
 assert.equal(advanceInterview(ids,3,true,'Here is an example.','').position,4);
 assert.equal(advanceInterview(ids,ids.length-1,true,'Done.',''),null);
});

test('project probe has a safe generic fallback',()=>{
 assert.equal(projectProbe('I worked on a difficult problem.'),getQuestion('project-detail').question);
});
