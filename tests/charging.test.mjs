import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cableScreen} from '../src/exc.js';
import {metrics,BASE} from '../src/model.js';
const input={powerMW:280,voltageKV:220,lengthKM:50};
const close=(a,b,t=1e-9)=>assert(Math.abs(a-b)<t,`${a} != ${b}`);
test('manufacturer charging formula uses phase voltage and per-phase capacitance',()=>{
 const r=cableScreen(input);
 close(r.chargingCurrent,2*Math.PI*60*9e-6*220000/Math.sqrt(3));
 close(r.chargingPerCircuit,2*Math.PI*60*9e-6*220000**2/1e6);
 close(r.excReceivingQ-r.excSendingQ,r.chargingPerCircuit);
 assert(r.exportCurrent>r.excSendingCurrent);
 const m=metrics(BASE);close(m.charging,2*r.chargingPerCircuit);close(m.loss,2*r.lossPerCircuit);
 assert(m.excUtilisation>100);assert(m.excMargin<0);
});
test('zero capacitance recovers prior current and I squared R',()=>{
 const r=cableScreen({...input,capacitanceUF:0});
 const i=280e6/(Math.sqrt(3)*220e3*.95);
 close(r.chargingCurrent,0);close(r.exportCurrent,i);close(r.lossPerCircuit,3*i*i*.03*50/1e6);
});
test('unity PF adds reactive charging in quadrature, never arithmetic current addition',()=>{
 const r=cableScreen({...input,powerFactor:1});
 close(r.excSendingQ,0);close(r.exportCurrent,Math.hypot(r.excSendingCurrent,r.chargingCurrent));
 assert(r.exportCurrent<r.excSendingCurrent+r.chargingCurrent);
});
test('negative Q can make OSS the limiting end; endpoints bound interior current',()=>{
 const r=cableScreen({...input,qDirection:-1,lengthKM:10});
 close(r.exportCurrent,r.excSendingCurrent);assert(r.excReceivingCurrent<r.excSendingCurrent);
 const p=280e6,d=Math.sqrt(3)*220e3;
 for(let j=0;j<=100;j++){const q=(r.excSendingQ+r.chargingPerCircuit*j/100)*1e6;assert(Math.hypot(p,q)/d<=r.exportCurrent+1e-10);}
});
test('integrated conductor loss agrees with independent numerical quadrature',()=>{
 const r=cableScreen(input);let sum=0;const n=10000,p=280e6,d=Math.sqrt(3)*220e3;
 for(let k=0;k<n;k++){const q=(r.excSendingQ+r.chargingPerCircuit*(k+.5)/n)*1e6;sum+=(p*p+q*q)/(d*d);}
 close(r.lossPerCircuit,3*.03*50*sum/n/1e6,1e-8);
 assert(r.lossPerCircuit<3*.03*50*r.exportCurrent**2/1e6);
});
test('zero transfer is a specified zero-OSS-current boundary, not an open ONS boundary',()=>{
 const r=cableScreen({...input,powerMW:0});close(r.excSendingCurrent,0);close(r.excReceivingCurrent,r.chargingCurrent);assert(r.lossPerCircuit>0);
 const z=cableScreen({...input,lengthKM:0});close(z.lossPerCircuit,0);close(z.chargingCurrent,0);
});
test('invalid cable parameters fail explicitly',()=>{
 for(const patch of [{voltageKV:0},{capacitanceUF:-1},{powerFactor:0},{powerFactor:1.1},{qDirection:0},{lengthKM:Infinity}])assert.throws(()=>cableScreen({...input,...patch}));
});
