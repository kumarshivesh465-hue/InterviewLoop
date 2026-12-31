import test from 'node:test';
import assert from 'node:assert/strict';
import {voiceFailure} from '../voice-failure.mjs';

test('shows the signaling rejection instead of claiming the session expired',async()=>{
 const response=new Response(JSON.stringify({info:'Set both language legs.'}),{status:400});
 const error=Object.assign(Error('WebRTC offer rejected with status 400'),{cause:response,status:400});
 const failure=await voiceFailure(error,true);
 assert.equal(failure.message,'Set both language legs.');
 assert.equal(failure.canResume,false);
});
test('only retryable failures retain the saved request',async()=>{
 assert.equal((await voiceFailure(Error('Network error'),true)).canResume,true);
 const failure=await voiceFailure(Object.assign(Error('Gone'),{status:410}),true);
 assert.equal(failure.canResume,false);
 assert.match(failure.message,/ended/);
});
