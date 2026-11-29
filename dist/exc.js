// Constant-voltage distributed-capacitance screening, NOT a solved AC load flow.
// x=0 is OSS; x=1 is ONS. P and Q are positive for export OSS -> ONS.
// The cable supplies +Qc, so Q(x)=Qoss+x*Qc (series inductive absorption omitted).
export function cableScreen({powerMW,voltageKV,lengthKM,capacitanceUF=.18,frequencyHZ=60,resistanceOhmKM=.03,powerFactor=.95,qDirection=1}){
 for(const v of [powerMW,voltageKV,lengthKM,capacitanceUF,frequencyHZ,resistanceOhmKM,powerFactor,qDirection])if(!Number.isFinite(v))throw new Error('Invalid cable input');
 if(powerMW<0||voltageKV<=0||lengthKM<0||capacitanceUF<0||frequencyHZ<=0||resistanceOhmKM<0||powerFactor<=0||powerFactor>1||![1,-1].includes(qDirection))throw new Error('Invalid cable input');
 const v=voltageKV*1e3,denom=Math.sqrt(3)*v,p=powerMW*1e6;
 const qs=qDirection*p*Math.tan(Math.acos(powerFactor));
 const qc=2*Math.PI*frequencyHZ*capacitanceUF*1e-6*lengthKM*v*v;
 const ip=p/denom,iq=qs/denom,ic=qc/denom;
 const sending=Math.hypot(ip,iq),receiving=Math.hypot(ip,iq+ic);
 // Exact integral of I(x)^2 for this approximation. Not Imax^2 over the whole length.
 const meanSquare=ip*ip+iq*iq+iq*ic+ic*ic/3;
 const result={chargingCurrent:ic,chargingPerCircuit:qc/1e6,excSendingQ:qs/1e6,excReceivingQ:(qs+qc)/1e6,excSendingCurrent:sending,excReceivingCurrent:receiving,exportCurrent:Math.max(sending,receiving),excRmsAlongCable:Math.sqrt(meanSquare),lossPerCircuit:3*resistanceOhmKM*lengthKM*meanSquare/1e6};
 if(!Object.values(result).every(Number.isFinite))throw new Error('Cable calculation overflow');
 return result;
}
