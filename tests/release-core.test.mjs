import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import init,{RelateDb} from '../vendor/package/relate.js';
import {seed,seedStatement,run,analyse,validate,documents} from '../src/model.js';
await init({module_or_path:await readFile(new URL('../vendor/package/relate_bg.wasm',import.meta.url))});

test('voltage-change upstream impact is supported by stored interface relationships',()=>{
 const db=new RelateDb();seed(db);
 const proposal={kind:'length',value:50,excVoltage:275,reason:'HV interface change'};
 const r=analyse(db,proposal);
 assert(r.queries.some(q=>q.statement.includes('VOLTAGE_INTERFACE')));
 assert.deepEqual(r.reviews.find(r=>r.id==='R-PROT').path,['EXC-B','MTR-B','R-PROT','DOC-PROT']);
 assert(!r.assets.includes('EDG'));assert(!r.assets.some(id=>id.startsWith('IAC')));
 run(db,'MATCH ()-[e:VOLTAGE_INTERFACE]->() DELETE e');
 const disconnected=analyse(db,proposal);
 assert(!disconnected.assets.some(id=>id.startsWith('MTR')));
 assert(!disconnected.reviews.some(r=>r.id==='R-PROT'));
 assert(disconnected.reviews.some(r=>r.id==='R-EXC'));
 db.free();
});

test('interface migration is idempotent and leaves historical snapshots unchanged',()=>{
 const db=new RelateDb();run(db,seedStatement());
 run(db,"CREATE (:Change {id:'legacy',result:'legacy result',time:'2020-01-01'})");
 seed(db);seed(db);
 assert.equal(run(db,'MATCH ()-[e:VOLTAGE_INTERFACE]->() RETURN count(e) AS n').rows[0].n,2);
 assert.equal(run(db,"MATCH (c:Change {id:'legacy'}) RETURN c.result AS result").rows[0].result,'legacy result');
 for(const document of documents){
  const row=run(db,'MATCH (d:Document {id:$id}) RETURN d.excerpt AS excerpt,d.revision AS revision',{id:document.id}).rows[0];
  assert.equal(row.excerpt,document.excerpt);assert.equal(row.revision,document.revision);
 }
 db.free();
});

test('changed transformer connected load reviews grid export without reintroducing IAC',()=>{
 const db=new RelateDb();seed(db);
 const increased=analyse(db,{kind:'mtr',value:300,connectedWtg:15,reason:'Connected-load change'});
 const normal=analyse(db,{kind:'mtr',value:300,reason:'Rating change only'});
 assert(increased.reviews.some(r=>r.id==='R-GCP'&&r.path.includes('MTR-A')));
 assert(!increased.reviews.some(r=>r.id==='R-IAC'));
 assert(!normal.reviews.some(r=>r.id==='R-GCP'));
 assert.equal(increased.after.capacity,600);assert.equal(increased.after.headroom,-20);
 db.free();
});

test('prototype scenario names and non-string reasons are rejected at validation boundary',()=>{
 for(const kind of ['toString','constructor','__proto__'])assert.throws(()=>validate(kind,15,'test'),/未知情境/);
 for(const reason of [1,{},[],null])assert.throws(()=>validate('wtg',15,reason),/請填寫變更原因/);
});
