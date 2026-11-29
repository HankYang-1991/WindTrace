import {test} from 'node:test';
import assert from 'node:assert/strict';
import {reportForSnapshot} from '../src/report.js';
test('async export retains original proposal while selection or values change',async()=>{
 let release;const a={id:'A',kind:'wtg',value:15,values:{wtg:15}};let selected=a;
 const pending=reportForSnapshot(selected,id=>new Promise(resolve=>{assert.equal(id,'A');release=resolve;}));
 selected={id:'B',kind:'length',value:65};a.values.wtg=20;
 release([{id:'R-MTR',status:'review-A'}]);
 const result=await pending;assert.equal(result.id,'A');assert.equal(result.values.wtg,15);assert.equal(result.statuses[0].status,'review-A');assert.equal(selected.id,'B');
});
