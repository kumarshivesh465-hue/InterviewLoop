import test from 'node:test';
import assert from 'node:assert/strict';
import {voiceSessionConfig} from '../voice-config.mjs';

test('session config specifies both listening and speaking languages',()=>{
 const config=voiceSessionConfig('aurivox-1/emily');
 assert.equal(config.stt.language,'en');
 assert.equal(config.tts.language,config.stt.language);
 assert.equal(config.record,false);
});
test('a different language is applied to both legs',()=>{
 const config=voiceSessionConfig('test-voice','hi');
 assert.equal(config.stt.language,'hi');
 assert.equal(config.tts.language,'hi');
});
