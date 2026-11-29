import {cableScreen} from './exc.js';
export const BASE=Object.freeze({wtg:14,length:50,mtr:350,excVoltage:220,excAmpacity:800});
export const CASES={wtg:{name:'風機容量提升',label:'單機額定容量',unit:'MW',min:1,max:30,step:.1,target:15,sources:['WTG-A','WTG-B']},length:{name:'輸出海纜改道',label:'每回輸出海纜長度',unit:'km',min:1,max:200,step:1,target:65,sources:['EXC-A','EXC-B']},mtr:{name:'主變容量調整',label:'每台主變額定容量',unit:'MVA',min:50,max:1000,step:10,target:300,sources:['MTR-A','MTR-B']}};
export const STRINGS=['A1','A2','A3','A4','B1','B2','B3','B4'];
export const MAX_TURBINES_PER_STRING=5;
export const assets=[];
for(const string of STRINGS){
 for(let i=1;i<=5;i++)assets.push({id:`WTG-${string}-${i}`,name:`風機 ${string}-${i}`,kind:'WTG',string,side:string[0],position:i,ratingMW:14,spec:'14 MW · 66 kV'});
 assets.push({id:`IAC-${string}`,name:`集電海纜 ${string}`,kind:'IAC',string,side:string[0],turbineCount:5,voltageKV:66,spec:'66 kV · 5 WTG · 70 MW baseline'});
}
CASES.wtg.sources=STRINGS.map(s=>`WTG-${s}-1`);
CASES.wtg.min=0;CASES.wtg.max=null;
for(const side of ['A','B']) {
  assets.push({id:`OSS-${side}`,name:`海上母線 ${side}`,kind:'OSS',spec:'66 kV bus · 4 strings',x:430,y:side==='A'?85:300},
  {id:`MTR-${side}`,name:`主變壓器 ${side}`,kind:'MTR',spec:'350 MVA · 66/220 kV',x:430,y:side==='A'?180:395},
  {id:`EXC-${side}`,name:`輸出海纜 ${side}`,kind:'EXC',spec:'220 kV · 50 km',x:250,y:side==='A'?180:395});
}
assets.push({id:'ONS',name:'陸上變電站',kind:'ONS',spec:'220 kV interface',x:70,y:180}, {id:'GCP',name:'併網點',kind:'GCP',spec:'580 MW export cap',x:70,y:395},{id:'EDG',name:'緊急發電機',kind:'EDG',spec:'獨立輔助系統',x:430,y:505});
export const flows=[];
for(const s of STRINGS){for(let i=1;i<5;i++)flows.push({from:`WTG-${s}-${i}`,to:`WTG-${s}-${i+1}`,type:'FEEDS'});flows.push({from:`WTG-${s}-5`,to:`IAC-${s}`,type:'FEEDS'},{from:`IAC-${s}`,to:`OSS-${s[0]}`,type:'FEEDS'});}
for(const s of ['A','B']) for(const [a,b] of [[`OSS-${s}`,`MTR-${s}`],[`MTR-${s}`,`EXC-${s}`],[`EXC-${s}`,'ONS']])flows.push({from:a,to:b,type:'FEEDS'});
flows.push({from:'ONS',to:'GCP',type:'FEEDS'});
export const reviews=[
 {id:'R-IAC',title:'集電海纜載流量',asset:'IAC-A1',cases:['wtg'],doc:'DOC-IAC',body:'末端匯流段按每串 5 部風機、66 kV、功率因數 0.95 初估。700 A 為虛構連續載流量；實際埋深、熱阻與分段電流未驗證。',missing:'敷設熱條件、分段阻抗、潮流結果'},
 {id:'R-MTR',title:'主變負載與備援工況',asset:'MTR-A',cases:['wtg','mtr'],doc:'DOC-MTR',body:'兩台主變平均分攤風場有功；功率因數 0.95。單台停運指標只供篩查，不代表本專案要求全功率 N−1。',missing:'冷卻模式、允許過載曲線、無功分配與備援準則'},
 {id:'R-EXC',title:'輸出海纜損失與無功',asset:'EXC-A',cases:['wtg','length','mtr'],doc:'DOC-EXC',body:"兩回 EXC 均分有功。C = 0.18 μF/km/相、R = 0.03 Ω/km/相、60 Hz 為示範值。充電電流 Ic = ωCLVLL/√3，每回三相充電無功 Qc = ωCLVLL²。固定 OSS 端 pf = 0.95、正無功輸出至 ONS；以等電壓分佈電容模型估算兩端電流與沿線損失，取較大端電流比較裝置載流量。未含補償、串聯電抗及電壓分佈，需完整潮流與熱模型驗證。",missing:'製造商 AC 電阻、海纜熱模型、完整 π 型潮流'},
 {id:'R-LF',title:'潮流與無功補償研究',asset:'ONS',cases:['wtg','length','mtr'],doc:'DOC-LF',body:'設計變更觸發潮流及補償研究重審；關係追蹤不取代電力系統模擬。',missing:'網路阻抗、變壓器阻抗、電壓控制及補償設定'},
 {id:'R-GCP',title:'併網容量與輸出限制',asset:'GCP',cases:['wtg'],doc:'DOC-GCP',body:'580 MW 為示範併網有功上限。裝置容量超過上限不等於實際違規；需驗證限發控制、損失及併網點實際輸出。',missing:'併網協議、限發邏輯、併網點潮流'},
 {id:'R-PROT',title:'保護協調與設備規格',asset:'MTR-B',cases:['mtr'],doc:'DOC-PROT',body:"容量或 EXC 電壓變更需確認主變高壓側、開關設備、終端、絕緣、ONS 介面及保護整定；本原型不自動更換設備或推算缺少資料的短路結果。",missing:'新主變阻抗、CT 資料、短路計算及保護整定'}
];
const evidenceRevision=id=>id==='R-EXC'?'DEMO-R2':id==='R-PROT'?'DEMO-R1':'DEMO-R0';
export const documents=reviews.map(r=>({id:r.doc,title:r.title+' — 示範設計依據',revision:evidenceRevision(r.id),section:'§ '+r.id.replace('R-',''),excerpt:r.body,fictional:true}));
const literal=v=>JSON.stringify(v).replace(/^"|"$/g,"'").replace(/\\"/g,'"');
const props=o=>'{'+Object.entries(o).filter(([,v])=>!Array.isArray(v)).map(([k,v])=>`${k}: ${typeof v==='string'?literal(v):JSON.stringify(v)}`).join(', ')+'}';
export function seedStatement(){
 const nodes=[...assets.map((n,i)=>`(a${i}:Asset ${props(n)})`),...reviews.map((n,i)=>`(r${i}:Review ${props(n)})`),...documents.map((n,i)=>`(d${i}:Document ${props(n)})`),`(:Baseline {id:'BASE-R0',wtg:14,length:50,mtr:350,excVoltage:220,excAmpacity:800,count:40,pf:0.95})`];
 const edges=flows.map(e=>`(a${assets.findIndex(a=>a.id===e.from)})-[:FEEDS]->(a${assets.findIndex(a=>a.id===e.to)})`);
 reviews.forEach((r,i)=>edges.push(`(a${assets.findIndex(a=>a.id===r.asset)})-[:REQUIRES_REVIEW]->(r${i})`,`(r${i})-[:SUPPORTED_BY]->(d${i})`));
 return 'CREATE '+[...nodes,...edges].join(', ');
}
export function run(db,q,p={}){const e=JSON.parse(db.execute(q,JSON.stringify(p)));if(e.error)throw new Error(e.error);return e;}
export function seed(db){
 if(!run(db,"MATCH (b:Baseline {id:'BASE-R0'}) RETURN b.id AS id").rows.length)run(db,seedStatement());
 for(const r of reviews.filter(r=>['R-EXC','R-PROT'].includes(r.id))){run(db,'MATCH (r:Review {id:$id}) SET r.body=$body',{id:r.id,body:r.body});run(db,'MATCH (d:Document {id:$id}) SET d.excerpt=$body, d.revision=$revision',{id:r.doc,body:r.body,revision:evidenceRevision(r.id)});}
 // Explicit engineering dependency, distinct from the direction of power flow.
 // Existing v2 proposal/result snapshots and their saved review states are untouched.
 for(const side of ['A','B']){
  const params={exc:'EXC-'+side,mtr:'MTR-'+side};
  if(!run(db,'MATCH (e:Asset {id:$exc})-[:VOLTAGE_INTERFACE]->(m:Asset {id:$mtr}) RETURN m.id AS id',params).rows.length)
   run(db,'MATCH (e:Asset {id:$exc}), (m:Asset {id:$mtr}) CREATE (e)-[:VOLTAGE_INTERFACE]->(m)',params);
 }
}
export function validate(kind,value,reason,allowSame=false){if(!Object.hasOwn(CASES,kind))throw new Error('未知情境');const c=CASES[kind];if(kind==='wtg'&&(!Number.isFinite(value)||value<=0))throw new Error('請輸入大於 0 的有限容量數值。');if(!Number.isFinite(value)||value<c.min||(c.max!==null&&value>c.max))throw new Error(`請輸入 ${c.min}–${c.max} ${c.unit}`);if(!allowSame&&Math.abs(value-BASE[kind])<1e-9)throw new Error('新數值與基準相同，沒有設計變更。');if(typeof reason!=='string'||!reason.trim())throw new Error('請填寫變更原因。');if(reason.length>500)throw new Error('變更原因請勿超過 500 字。');}
export function metrics(values){const p=values.wtg*40,pf=.95,per=p/2,voltage=values.excVoltage??220,ampacity=values.excAmpacity??800,i=per*1e6/(Math.sqrt(3)*voltage*1e3*pf);const cable=cableScreen({powerMW:per,voltageKV:voltage,lengthKM:values.length});return {capacity:p,delta:p-560,percent:(p/560-1)*100,mtrLoading:per/pf/values.mtr*100,n1:p/pf/values.mtr*100,iacCurrent:values.wtg*5*1e6/(Math.sqrt(3)*66e3*pf),iacAmpacity:values.iacAmpacity??700,iacUtilisation:(values.wtg*5*1e6/(Math.sqrt(3)*66e3*pf))/(values.iacAmpacity??700)*100,iacMargin:(values.iacAmpacity??700)-values.wtg*5*1e6/(Math.sqrt(3)*66e3*pf),iacStringCapacity:values.wtg*5,iacPowerLimit:Math.sqrt(3)*66e3*pf*(values.iacAmpacity??700)/1e6,iacTurbineLimit:Math.sqrt(3)*66e3*pf*(values.iacAmpacity??700)/5e6,connectedMW:per,requiredMVA:per/pf,mtrMargin:values.mtr-per/pf,excVoltage:voltage,excAmpacity:ampacity,...cable,excUtilisation:cable.exportCurrent/ampacity*100,excMargin:ampacity-cable.exportCurrent,loss:2*cable.lossPerCircuit,charging:2*cable.chargingPerCircuit,headroom:580-p};}
export function trace(db,kind,voltageChanged=false,connectedLoadChanged=false){
 const all=new Map(), paths=[];const queries=[];
 for(const source of CASES[kind].sources){
 const q='MATCH p = (a:Asset {id:$source})-[:FEEDS*0..14]->(b:Asset) RETURN p, b.id AS target';
 const e=run(db,q,{source});queries.push({statement:q,params:{source},rows:e.rows.length,elapsed_ms:e.elapsed_ms});
 for(const row of e.rows){const ids=row.p.filter(n=>n.kind==='node').map(n=>n.properties.id);all.set(row.target,true);paths.push({source,target:row.target,ids});}
 }
 if(voltageChanged)for(const source of CASES.length.sources){
  const q='MATCH p = (e:Asset {id:$source})-[:VOLTAGE_INTERFACE]->(m:Asset)-[:FEEDS*0..14]->(b:Asset) RETURN p, b.id AS target';
  const e=run(db,q,{source});queries.push({statement:q,params:{source},rows:e.rows.length,elapsed_ms:e.elapsed_ms});
  for(const row of e.rows){const ids=row.p.filter(n=>n.kind==='node').map(n=>n.properties.id);all.set(row.target,true);paths.push({source,target:row.target,ids});}
 }
 const selected=reviews.filter(r=>r.cases.includes(kind)||(voltageChanged&&r.id==='R-PROT')||(connectedLoadChanged&&r.id==='R-GCP'));
 // Only reviews with a reachable asset and a stored evidence edge are returned.
 const found=[];
 for(const r of selected){const q='MATCH (a:Asset {id:$asset})-[:REQUIRES_REVIEW]->(r:Review {id:$review})-[:SUPPORTED_BY]->(d:Document) RETURN r.id AS id, r.title AS title, r.body AS body, r.missing AS missing, d.id AS doc, d.excerpt AS excerpt, d.revision AS revision';const e=run(db,q,{asset:r.asset,review:r.id});queries.push({statement:q,params:{asset:r.asset,review:r.id},rows:e.rows.length});if(e.rows[0]){const route=paths.find(p=>p.target===r.asset);if(route)found.push({...e.rows[0],asset:r.asset,path:[...route.ids,r.id,r.doc]});}}
 return {assets:[...all.keys()],reviews:found,queries};
}
export function analyse(db,{kind,value,reason,iacAmpacity=700,excVoltage=BASE.excVoltage,excAmpacity=BASE.excAmpacity,connectedWtg=BASE.wtg}){
 const positive=(v,message)=>{if(!Number.isFinite(v)||v<=0)throw new Error(message);};
 if(kind==='wtg')positive(iacAmpacity,'請輸入大於 0 的 IAC 裝置載流量。');
 if(kind==='length'){positive(excVoltage,'請輸入大於 0 的 EXC 電壓。');positive(excAmpacity,'請輸入大於 0 的 EXC 裝置載流量。');}
 if(kind==='mtr')positive(connectedWtg,'請輸入大於 0 的接入風機容量。');
 const voltageChanged=kind==='length'&&excVoltage!==BASE.excVoltage;
 validate(kind,value,reason,kind==='length'&&(voltageChanged||excAmpacity!==BASE.excAmpacity)||kind==='mtr'&&connectedWtg!==BASE.wtg);
 const values={...BASE,[kind]:value,...(kind==='wtg'?{iacAmpacity}:{}),...(kind==='length'?{excVoltage,excAmpacity}:{}),...(kind==='mtr'?{wtg:connectedWtg}:{})};
 const after=metrics(values),before=metrics({...BASE,...(kind==='wtg'?{iacAmpacity}:{})});
 if(!Object.values(after).every(Number.isFinite)||!Object.values(before).every(Number.isFinite))throw new Error('數值過大或過小，無法進行有限精度計算。');
 const connectedLoadChanged=kind==='mtr'&&connectedWtg!==BASE.wtg;
 const graph=trace(db,kind,voltageChanged,connectedLoadChanged);
 return {kind,value,...(kind==='wtg'?{iacAmpacity}:{}),reason:reason.trim(),values,before,after,...graph,voltageChanged,baseline:'BASE-R0',engine:'Relate 1.4.0',summaryMode:'Deterministic rules; no LLM',calculationVersion:'EXC-CHARGING-1',assumptions:['40 turbines; 20 turbines connected to each transformer','2 equal export circuits','pf = 0.95','60 Hz','No losses deducted at GCP','Independent proposal against BASE-R0',...(kind==='wtg'?['IAC installed ampacity is user supplied; 700 A demo default','Only the five-turbine collection-end segment is compared']:[]),'EXC baseline: 220 kV, 800 A fictional installed ampacity','EXC includes distributed charging at uniform voltage: Q(x)=Qoss+x*Qc; OSS terminal PF=0.95 with positive reactive export toward ONS; no shunt compensation. Compare maximum terminal current and integrate I(x)^2 for conductor losses. Series reactance, voltage variation and loss feedback excluded; full load flow and thermal verification required','R = 0.03 ohm/km/phase and C = 0.18 microfarad/km/phase are fixed demo assumptions; verify for the selected cable voltage','Changing EXC voltage requires transformer, switchgear, termination, insulation and ONS interface review; equipment is not automatically upgraded']};
}
