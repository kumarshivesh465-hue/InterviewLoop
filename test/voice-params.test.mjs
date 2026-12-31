import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeVoiceParams} from '../voice-params.mjs';

test('maps HTTP response to options the resume transport can save',()=>{
 const p=normalizeVoiceParams({
  webrtc_request_params:{endpoint:'https://example.test/offer',headers:{Authorization:'Bearer test'}},
  ice_config:{ice_servers:[{urls:'stun:example.test'}]}
 });
 assert.equal(p.webrtcRequestParams.headers.get('Authorization'),'Bearer test');
 assert.equal(p.webrtcRequestParams.endpoint,'https://example.test/offer');
 assert.deepEqual(p.iceConfig.iceServers,[{urls:'stun:example.test'}]);
 assert.equal(normalizeVoiceParams(null),null);
});
test('rejects missing connection details',()=>{
 assert.throws(()=>normalizeVoiceParams({}),/incomplete/);
});
