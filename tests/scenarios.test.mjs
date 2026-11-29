import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import init,{RelateDb} from '../vendor/package/relate.js';
import {seed,analyse,run} from '../src/model.js';
import {graphMarkup} from '../src/graph.js';
await init({module_or_path:await readFile(new URL('../vendor/package/relate_bg.wasm',import.meta.url))});
const db=new RelateDb();seed(db);
test('EXC voltage-only change recalculates current, losses and charging and reaches HV interfaces',()=>{
 const r=analyse(db,{kind:'length',value:50,excVoltage:275,excAmpacity:800,reason:'275 kV option',iacAmpacity:NaN});
 assert(Math.abs(r.after.excSendingCurrent/r.before.excSendingCurrent-.8)<1e-12);
 assert(r.after.loss<r.before.loss);assert(r.after.loss/r.before.loss>.64);
 assert(Math.abs(r.after.charging/r.before.charging-1.5625)<1e-12);
 assert(r.assets.includes('MTR-A'));assert(r.assets.includes('ONS'));
 assert(r.reviews.some(x=>x.id==='R-PROT'&&x.path.includes('MTR-B')));
 assert(!r.reviews.some(x=>x.id==='R-IAC'));assert(!('iacAmpacity' in r.values));
 assert(graphMarkup(r,null).includes('275 kV · 50 km'));
 assert.equal(r.values.excVoltage,275);assert.equal(r.before.excVoltage,220);
});
test('ampacity-only EXC proposal is accepted and flags overload without changing power',()=>{
 const r=analyse(db,{kind:'length',value:50,excAmpacity:600,reason:'New burial conditions'});
 assert(r.after.excUtilisation>100);assert(r.after.excMargin<0);
 assert.equal(r.before.excAmpacity,800);assert.equal(r.after.exportCurrent,r.before.exportCurrent);
 assert.equal(r.after.capacity,560);assert(!r.assets.includes('MTR-A'));
});
test('300 kV and 65 km update both voltage-sensitive calculations',()=>{
 const r=analyse(db,{kind:'length',value:65,excVoltage:300,reason:'Route and voltage'});
 assert(r.after.loss>0);assert(r.after.excReceivingCurrent>r.after.excSendingCurrent);
 assert(Math.abs(r.after.charging/r.before.charging-1.3*(300/220)**2)<1e-12);
});
test('transformer compares 20 connected 15 MW turbines to 300 MVA without validating IAC',()=>{
 const r=analyse(db,{kind:'mtr',value:300,connectedWtg:15,iacAmpacity:NaN,excVoltage:NaN,reason:'Connected turbine review'});
 assert.equal(r.after.connectedMW,300);assert(Math.abs(r.after.requiredMVA-315.789473684)<1e-8);
 assert(r.after.mtrLoading>105);assert(r.after.mtrMargin<0);
 assert.equal(r.before.capacity,560);assert.equal(r.after.capacity,600);
 assert(!('iacAmpacity' in r));assert(!('iacAmpacity' in r.values));
 assert(!r.reviews.some(x=>x.id==='R-IAC'));
});
test('context-only transformer change allowed; unchanged and invalid EXC/context rejected',()=>{
 assert.equal(analyse(db,{kind:'mtr',value:350,connectedWtg:15,reason:'New connected load'}).after.capacity,600);
 for(const input of [{kind:'length',value:50},{kind:'length',value:65,excVoltage:0},{kind:'length',value:65,excAmpacity:NaN},{kind:'mtr',value:300,connectedWtg:-1}])assert.throws(()=>analyse(db,{...input,reason:'test'}));
});
test('evidence refresh preserves stored changes and is idempotent',()=>{
 run(db,"CREATE (:Change {id:'old',result:'unchanged'})");seed(db);seed(db);
 assert.equal(run(db,"MATCH (c:Change {id:'old'}) RETURN c.result AS result").rows[0].result,'unchanged');
 assert.equal(run(db,"MATCH (d:Document {id:'DOC-EXC'}) RETURN d.revision AS revision").rows[0].revision,'DEMO-R2');
});
