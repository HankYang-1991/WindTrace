import {assets,flows,STRINGS} from './model.js';
export function position(n){
 if(n.kind==='WTG')return [65+STRINGS.indexOf(n.string)*118,90+(n.position-1)*58];
 if(n.kind==='IAC')return [65+STRINGS.indexOf(n.string)*118,405];
 if(n.kind==='OSS')return [n.id.endsWith('A')?242:714,485];
 if(n.kind==='MTR')return [n.id.endsWith('A')?242:714,555];
 if(n.kind==='EXC')return [n.id.endsWith('A')?242:714,625];
 return {ONS:[478,695],GCP:[478,765],EDG:[800,765]}[n.id];
}
export function graphMarkup(current,selected){const hit=new Set(current?.assets||[]);const power=current?.values.wtg||14;
 let svg=`<svg viewBox="0 0 960 815" role="group" aria-label="風場設備依賴圖，可點選設備查看詳細資訊"><defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="#30505f"/></pattern><marker id="tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10" fill="#8ca1ac"/></marker></defs><rect width="960" height="815" fill="url(#grid)"/><path d="M478 25V645" stroke="#3b5966" stroke-dasharray="4 6"/><text x="242" y="27" text-anchor="middle" fill="#a7cbd6" font-size="15">A 側 · 4 串 × 5 部風機</text><text x="714" y="27" text-anchor="middle" fill="#a7cbd6" font-size="15">B 側 · 4 串 × 5 部風機</text>`;
 for(const s of STRINGS){const x=65+STRINGS.indexOf(s)*118;svg+=`<rect x="${x-55}" y="46" width="110" height="388" rx="10" fill="#264454" fill-opacity=".25" stroke="#355565" stroke-dasharray="3 4"/><text x="${x}" y="64" text-anchor="middle" fill="#8aafbf" font-size="12">${s} · 66 kV</text>`;}
 for(const e of flows){const a=position(assets.find(n=>n.id===e.from)),b=position(assets.find(n=>n.id===e.to));const sy=a[1]+20,ty=b[1]-20;svg+=`<path class="wire ${hit.has(e.from)&&hit.has(e.to)?'affected':''}" d="M${a[0]},${sy} C${a[0]},${(sy+ty)/2} ${b[0]},${(sy+ty)/2} ${b[0]},${ty}" marker-end="url(#tip)"/>`;}
 // Reverse dependency arrows are shown only when the stored interface query returned a path.
 for(const side of ['A','B']){const source='EXC-'+side;if(current?.queries?.some(q=>q.statement.includes('VOLTAGE_INTERFACE')&&q.params.source===source&&q.rows>0)){
 const x=side==='A'?242:714;svg+=`<path class="interface-wire" d="M${x+90} 625 L${x+112} 625 L${x+112} 555 L${x+90} 555" marker-end="url(#tip)"/><text x="${x+116}" y="592" fill="#71e4d0" font-size="10">kV</text>`;
 }}
 for(const n of assets){const [x,y]=position(n),isSmall=['WTG','IAC'].includes(n.kind),w=isSmall?102:180;let sub=n.name;if(n.kind==='WTG')sub=power+' MW';if(n.kind==='IAC')sub=`5 × ${power} = ${5*power} MW`;if(n.kind==='OSS')sub='66 kV · 4 串集電回路';if(n.kind==='EXC')sub=`${current?.values.excVoltage??220} kV · ${current?.values.length??50} km`;if(n.kind==='MTR')sub=`${current?.values.mtr??350} MVA`;svg+=`<g class="node ${hit.has(n.id)?'affected':''} ${selected===n.id?'selected':''}" transform="translate(${x-w/2},${y-20})" role="button" tabindex="0" aria-label="${n.id} ${n.name}" data-asset="${n.id}"><rect width="${w}" height="40" rx="6"/><text x="${w/2}" y="16" text-anchor="middle" class="node-id">${n.id}</text><text x="${w/2}" y="32" text-anchor="middle" class="node-name">${sub}</text></g>`;}
 return svg+'</svg>';
}
