// Private LAN preview proxy. The application itself remains loopback-only.
import http from 'node:http';
import net from 'node:net';
const bind=process.env.LAN_BIND;
const prefix=Number(process.env.LAN_PREFIX||24);
const port=Number(process.env.LAN_PORT||8788);
if(!net.isIPv4(bind||'')||!Number.isInteger(prefix)||prefix<8||prefix>30||
 !/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(bind))
 throw Error('Set LAN_BIND to a private IPv4 address and LAN_PREFIX to its subnet prefix.');
const number=ip=>ip.split('.').reduce((n,x)=>(n*256+Number(x))>>>0,0);
const mask=(0xffffffff<<(32-prefix))>>>0;
const sameSubnet=ip=>{
 const normalized=ip?.replace(/^::ffff:/,'');
 return net.isIPv4(normalized||'')&&((number(normalized)&mask)>>>0)===((number(bind)&mask)>>>0);
};
const origin='http://'+bind+':'+port;
http.createServer((req,res)=>{
 if(!sameSubnet(req.socket.remoteAddress)||req.headers.host!==bind+':'+port||
  (req.headers.origin&&req.headers.origin!==origin)){
  res.writeHead(403);return res.end('LAN preview only');
 }
 if(!req.url.startsWith('/')||req.url.startsWith('//')||req.url.startsWith('/api/voice/')){
  res.writeHead(403);return res.end('Voice requires HTTPS or localhost');
 }
 const headers={...req.headers,host:'127.0.0.1:8787'};
 if(headers.origin)headers.origin='http://127.0.0.1:8787';
 delete headers['x-forwarded-for'];delete headers['x-forwarded-host'];
 const upstream=http.request({hostname:'127.0.0.1',port:8787,path:req.url,method:req.method,headers},r=>{
  if(req.method==='GET'&&req.url==='/'&&r.statusCode===200){
   let body='';r.setEncoding('utf8');r.on('data',c=>body+=c);r.on('end',()=>{
    const banner='<div role="note" style="background:#fff1d9;color:#69430c;padding:10px 16px;font:14px system-ui;text-align:center">Private LAN preview · Text practice is available. Voice requires HTTPS or localhost.</div>';
    res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});
    res.end(body.replace(/<body([^>]*)>/i,'<body$1>'+banner));
   });return;
  }
  if(req.url==='/api/status'&&r.statusCode===200){
   let body='';r.setEncoding('utf8');r.on('data',c=>body+=c);r.on('end',()=>{
    try{const data=JSON.parse(body);data.voiceConfigured=false;res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(data))}
    catch{res.writeHead(502);res.end('Preview error')}
   });return;
  }
  res.writeHead(r.statusCode,r.headers);r.pipe(res);
 });
 upstream.on('error',()=>{if(!res.headersSent)res.writeHead(502);res.end('InterviewLoop is unavailable')});
 req.pipe(upstream);
}).listen(port,bind,()=>console.log('Private LAN preview: '+origin));
