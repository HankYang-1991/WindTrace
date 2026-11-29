import {test} from 'node:test';import assert from 'node:assert/strict';
import {mkdtemp,mkdir,writeFile,readFile,readdir,rm,stat} from 'node:fs/promises';import path from 'node:path';import os from 'node:os';
import {execFile} from 'node:child_process';import {promisify} from 'node:util';import {createHash} from 'node:crypto';import {fileURLToPath} from 'node:url';
import {createStaticServer} from '../scripts/serve.mjs';import {installOPFS} from '../scripts/opfs-node-adapter.mjs';
import init,{RelateDb} from '../vendor/package/relate.js';import {seed,run} from '../src/model.js';
const execute=promisify(execFile),project=fileURLToPath(new URL('../',import.meta.url));
async function clean(folder){const p=path.resolve(folder);assert.equal(path.dirname(p),path.resolve(os.tmpdir()));assert(path.basename(p).startsWith('windtrace-test-'));await rm(p,{recursive:true,force:true});}
async function digest(dir){let entries=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=path.join(dir,e.name);entries.push(e.isDirectory()?await digest(p):[e.name,createHash('sha256').update(await readFile(p)).digest('hex'),(await stat(p)).mtimeMs]);}return entries;}
test('server request handler serves assets, rejects escape/hidden paths, and supports HEAD',async()=>{
 const dir=await mkdtemp(path.join(os.tmpdir(),'windtrace-test-server-'));await writeFile(path.join(dir,'index.html'),'test-page');await writeFile(path.join(dir,'.env'),'secret-fixture');
 const server=createStaticServer(dir),handler=server.listeners('request')[0];
 const request=(url='/',method='GET')=>new Promise(resolve=>{const result={};handler({url,method},{writeHead(status,headers={}){Object.assign(result,{status,headers});},end(bytes){result.body=bytes?.toString()||'';resolve(result);}});});
 try{const ok=await request();assert.equal(ok.status,200);assert.equal(ok.body,'test-page');assert.equal(ok.headers['Content-Type'],'text/html; charset=utf-8');const head=await request('/','HEAD');assert.equal(head.status,200);assert.equal(head.body,'');assert.equal((await request('/','POST')).status,405);assert.equal((await request('/.env')).status,403);assert.equal((await request('/%2e%2e%5csecret.txt')).status,403);assert.equal((await request('/%ZZ')).status,400);}finally{await clean(dir);}
});
test('store inspector accepts zero/one proposal stores without modifying them',async()=>{
 const dir=await mkdtemp(path.join(os.tmpdir(),'windtrace-test-store-'));installOPFS(dir);
 await init({module_or_path:await readFile(new URL('../vendor/package/relate_bg.wasm',import.meta.url))});
 let db=await RelateDb.open('opfs://windtrace-v2');seed(db);db.free();
 try{
  for(const count of [0,1]){
   if(count){db=await RelateDb.open('opfs://windtrace-v2');run(db,'CREATE (c:Change {id:$id,time:$time,result:$result})',{id:'fixture',time:'2026-01-01',result:JSON.stringify({kind:'wtg',value:15,after:{capacity:600},reviews:[]})});db.free();}
   const before=await digest(dir);const target=count?path.join(dir,'relate/windtrace-v2'):dir;
   const result=await execute(process.execPath,[path.join(project,'scripts/store-tool.mjs'),'inspect',target],{cwd:os.tmpdir()});
   assert.equal(JSON.parse(result.stdout).proposalCount,count);assert.deepEqual(await digest(dir),before);
  }
 }finally{await clean(dir);}
});
