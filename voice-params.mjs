// The resume wrapper saves camelCase transport options before normalization.
export function normalizeVoiceParams(params){
 if(!params)return null;
 const request=params.webrtc_request_params||params.webrtcRequestParams;
 if(!request?.endpoint)throw Error('Voqalize returned incomplete connection details.');
 const ice=params.ice_config||params.iceConfig;
 const iceConfig=ice?.ice_servers?{...ice,iceServers:ice.ice_servers}:ice;
 return {
  webrtcRequestParams:{...request,headers:new Headers(request.headers)},
  ...(iceConfig?{iceConfig}:{})
 };
}
