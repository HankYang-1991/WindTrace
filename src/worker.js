import init,{RelateDb} from './relate/relate.js';
import {seed,run,analyse} from './model.js';
let db;
const ready=(async()=>{await init();db=await RelateDb.open('opfs://windtrace-v2');seed(db);return db;})();
let queue=Promise.resolve();
async function snapshotDirectory(dir,prefix=''){let files=[];for await(const [name,h] of dir.entries()){if(h.kind==='directory')files.push(...await snapshotDirectory(h,prefix+name+'/'));else files.push({name:prefix+name,bytes:new Uint8Array(await(await h.getFile()).arrayBuffer())});}return files;}
self.onmessage=({data})=>{queue=queue.then(async()=>{try{await ready;let result;
 if(data.action==='init'){result={version:run(db,"CALL dbms.components() YIELD name,versions RETURN name,versions").rows,counts:run(db,'MATCH (n) RETURN count(n) AS nodes').rows,history:history()};}
 if(data.action==='analyse'){result=analyse(db,data.input);const id=crypto.randomUUID(),time=new Date().toISOString();result={...result,id,time};run(db,'MATCH (b:Baseline {id:$baseline}) CREATE (c:Change {id:$id,time:$time,kind:$kind,value:$value,reason:$reason,result:$result})-[:BASED_ON]->(b) WITH c UNWIND $reviews AS review MATCH (r:Review {id:review}) CREATE (c)-[:FLAGS {status:$status}]->(r)',{...result,result:JSON.stringify(result),reviews:result.reviews.map(r=>r.id),status:'待審查'});}
 if(data.action==='history')result=history();
 if(data.action==='status'){if(!['待審查','審查中','已記錄結論'].includes(data.status))throw new Error('Invalid status');if(data.status==='已記錄結論'&&!data.note?.trim())throw new Error('請先填寫審查結論。');result=run(db,'MATCH (c:Change {id:$c})-[f:FLAGS]->(r:Review {id:$r}) SET f.status=$status, f.note=$note RETURN f.status AS status',{c:data.change,r:data.review,status:data.status,note:(data.note||'').slice(0,1000)}).rows;if(!result.length)throw new Error('找不到審查項目');}
 if(data.action==='statuses')result=run(db,'MATCH (c:Change {id:$id})-[f:FLAGS]->(r:Review) RETURN r.id AS id,f.status AS status,f.note AS note',{id:data.change}).rows;
 if(data.action==='export'){db.free();db=null;try{const root=await navigator.storage.getDirectory();const relate=await root.getDirectoryHandle('relate');const dir=await relate.getDirectoryHandle('windtrace-v2');result=await snapshotDirectory(dir,'windtrace-v2/');}finally{db=await RelateDb.open('opfs://windtrace-v2');}}
 self.postMessage({id:data.id,result});
 }catch(e){self.postMessage({id:data.id,error:String(e.message||e)});}});};
function history(){return run(db,'MATCH (c:Change) RETURN c.result AS result ORDER BY c.time DESC LIMIT 100').rows.map(r=>JSON.parse(r.result));}
