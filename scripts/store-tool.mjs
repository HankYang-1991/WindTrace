import {readFile,mkdir,writeFile,stat,readdir,cp,mkdtemp,rm} from 'node:fs/promises';
import path from 'node:path';import os from 'node:os';import {fileURLToPath} from 'node:url';
import {installOPFS} from './opfs-node-adapter.mjs';
const project=fileURLToPath(new URL('../',import.meta.url));
const mode=process.argv[2]||'inspect',root=path.resolve(process.argv[3]||path.join(project,'data/opfs-v1-release'));
if(!['inspect','generate'].includes(mode))throw new Error('Usage: node scripts/store-tool.mjs inspect|generate [store-root] [results.json]');
const exists=async p=>{try{return (await stat(p)).isDirectory();}catch{return false;}};
let temporary,db;
try{
 if(mode==='inspect'){
  // Inspect a copy: opening must never seed/migrate the user's exported store.
  let store;
  for(const p of [path.join(root,'relate/windtrace-v2'),path.join(root,'windtrace-v2'),root]){
   if(await exists(p)&&(await readdir(p)).includes('catalog')){store=p;break;}
  }
  if(!store)throw new Error('No WindTrace Relate store found. Pass an OPFS root, an extracted export directory, or its windtrace-v2 folder.');
  temporary=await mkdtemp(path.join(os.tmpdir(),'windtrace-inspect-'));
  await cp(store,path.join(temporary,'relate/windtrace-v2'),{recursive:true});
  installOPFS(temporary);
  const {default:init,RelateDb}=await import('../dist/relate/relate.js');await init({module_or_path:await readFile(new URL('../dist/relate/relate_bg.wasm',import.meta.url))});
  db=await RelateDb.open('opfs://windtrace-v2');
  const run=q=>{const result=JSON.parse(db.execute(q,'{}'));if(result.error)throw new Error(result.error);return result.rows;};
  const counts=run('MATCH (n) RETURN count(n) AS nodes');
  const history=run('MATCH (c:Change) RETURN c.id AS id,c.result AS result ORDER BY c.time DESC');
  const flags=run('MATCH (c:Change)-[f:FLAGS]->(r:Review) RETURN c.id AS change,r.id AS review,f.status AS status,f.note AS note');
  const proposals=history.map(row=>{const r=JSON.parse(row.result),statuses=flags.filter(f=>f.change===row.id);if(statuses.length!==r.reviews.length)throw new Error(`Stored review count does not match proposal ${row.id}`);return {id:row.id,kind:r.kind,value:r.value,capacity:r.after.capacity,calculationVersion:r.calculationVersion||'legacy',reviews:r.reviews.length,statuses};});
  console.log(JSON.stringify({engine:run('CALL dbms.components() YIELD name,versions RETURN name,versions'),counts,proposalCount:proposals.length,proposals,persistence:'Reopened an inspection copy; original store unchanged'},null,2));
 }else{
  if(await exists(root)&&(await readdir(root)).length)throw new Error('Generate into a fresh, empty directory only.');
  const scope=installOPFS(root);
  const {default:init}=await import('../dist/relate/relate.js');await init({module_or_path:await readFile(new URL('../dist/relate/relate_bg.wasm',import.meta.url))});
  const awaiting=new Map();let seq=0;scope.postMessage=({id,result,error})=>{const p=awaiting.get(id);if(!p)return;clearTimeout(p.timer);awaiting.delete(id);error?p.reject(new Error(error)):p.resolve(result);};
  await import('../dist/worker.js');
  const rpc=(action,args={})=>new Promise((resolve,reject)=>{const id=++seq,timer=setTimeout(()=>{awaiting.delete(id);reject(new Error(`Worker timed out: ${action}`));},30000);awaiting.set(id,{resolve,reject,timer});scope.onmessage({data:{id,action,...args}});});
  await rpc('init');
  const cases=[{kind:'wtg',value:15},{kind:'length',value:65,excVoltage:275,excAmpacity:800},{kind:'mtr',value:300,connectedWtg:15}];
  for(const input of cases){const r=await rpc('analyse',{input:{...input,reason:'Synthetic v1 demonstration: '+input.kind}});if(!r.reviews.length)throw new Error('Demo proposal has no evidence-backed reviews');await rpc('status',{change:r.id,review:r.reviews[0].id,status:'審查中',note:'Synthetic review note; engineering approval is pending.'});}
  const history=await rpc('history'),dump=await rpc('export');
  if(history.length!==cases.length||!dump.length)throw new Error('Incomplete generated store');
  const results=path.resolve(process.argv[4]||path.join(project,'data/results/v1-scenarios.json'));await mkdir(path.dirname(results),{recursive:true});await writeFile(results,JSON.stringify(history,null,2));
  console.log(JSON.stringify({proposals:history.length,persistedFiles:dump.length,root,results,productionWorker:true}));
 }
}finally{
 db?.free();
 if(temporary){const resolved=path.resolve(temporary),parent=path.resolve(os.tmpdir());if(path.dirname(resolved)!==parent||!path.basename(resolved).startsWith('windtrace-inspect-'))throw new Error('Unexpected inspection scratch path');await rm(resolved,{recursive:true,force:true});}
}
