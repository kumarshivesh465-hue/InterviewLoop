const results={secureContext:window.isSecureContext,webRTC:typeof RTCPeerConnection==='function',
 microphoneAPI:typeof navigator.mediaDevices?.getUserMedia==='function',
 microphonePermission:'unknown',localOffer:'not tested'};
try{results.microphonePermission=(await navigator.permissions.query({name:'microphone'})).state}catch{}
if(results.webRTC){
 let pc;
 try{
  pc=new RTCPeerConnection({iceServers:[]});pc.createDataChannel('diagnostic');
  const offer=await pc.createOffer();await pc.setLocalDescription(offer);
  results.localOffer=offer.type==='offer'?'works':'unexpected result';
 }catch(e){results.localOffer=(e.name||'Error')+': '+(e.message||'Could not create offer')}
 finally{pc?.close()}
}
document.getElementById('results').textContent=Object.entries(results).map(([k,v])=>k+': '+v).join('\n');
