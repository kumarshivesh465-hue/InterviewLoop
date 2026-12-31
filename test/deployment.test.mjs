import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {createServer} from 'node:net';
import {request} from 'node:http';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';

test('public deployment enforces origins and protects internal routes',async()=>{
 const dir=await mkdtemp(path.join(tmpdir(),'interviewloop-test-'));
 const listener=createServer();
 await new Promise(resolve=>listener.listen(0,'127.0.0.1',resolve));
 const port=listener.address().port;
 await new Promise(resolve=>listener.close(resolve));
 const child=spawn(process.execPath,['server.mjs'],{cwd:process.cwd(),env:{
  ...process.env,PORT:String(port),BIND_HOST:'127.0.0.1',PUBLIC_ORIGIN:'https://demo.example.test',
  JOB_PROFILE_FILE:path.join(dir,'profiles.json'),VOICE_DAILY_LIMIT:'1',
  VOQALIZE_AGENT_ID:'',VOQALIZE_SECRET_KEY:'',VOQALIZE_CORTEX_URL:''
 },stdio:['ignore','pipe','pipe']});
 try{
  await new Promise((resolve,reject)=>{
   const timer=setTimeout(()=>reject(Error('Startup timeout')),10000);
   child.stdout.on('data',()=>{clearTimeout(timer);resolve()});
   child.once('exit',code=>{clearTimeout(timer);reject(Error('Server exited '+code))});
  });
  const call=(url,method='GET',origin,body)=>new Promise((resolve,reject)=>{
   const req=request({host:'127.0.0.1',port,path:url,method,headers:{Host:'demo.example.test',...(origin?{Origin:origin}:{}),...(body?{'Content-Type':'application/json'}:{})}},res=>{
    let text='';res.on('data',c=>text+=c);res.on('end',()=>resolve({status:res.statusCode,text}));
   });req.on('error',reject);req.end(body?JSON.stringify(body):undefined);
  });
  assert.equal((await call('/healthz')).status,200);
  assert.equal((await call('/api/profile','POST','https://evil.example',{})).status,403);
  assert.equal((await call('/api/question?id=intro')).status,403);
  const profile=await call('/api/profile','POST','https://demo.example.test',{title:'Marketing Manager',description:'Manage SEO and marketing campaigns.'});
  assert.equal(profile.status,200);
  assert.ok(JSON.parse(profile.text).profile.topics.some(t=>t.label==='SEO'));
  assert.equal((await call('/api/voice/start','POST','https://demo.example.test',{})).status,503);
  assert.equal((await call('/api/voice/start','POST','https://demo.example.test',{})).status,429);
 }finally{
  child.kill();await new Promise(resolve=>child.exitCode!==null?resolve():child.once('exit',resolve));
  await rm(dir,{recursive:true,force:true});
 }
});
