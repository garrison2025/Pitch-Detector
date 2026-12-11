export function hz(n,a=440){return a*2**((n-69)/12)}

export function midi(f,a=440){return Number.isFinite(f)&&f>0&&Number.isFinite(a)&&a>0?69+12*Math.log2(f/a):null}

export function note(n){return ["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"][((n%12)+12)%12]+(Math.floor(n/12)-1)}

export function cents(f,target){return f>0&&target>0&&Number.isFinite(f)&&Number.isFinite(target)?1200*Math.log2(f/target):null}

export function score(frames,target,tolerance){let w=0,v=0,h=0;for(const x of frames){w+=x.dt;if(x.hz>0){v+=x.dt;if(Math.abs(cents(x.hz,target))<=tolerance+1e-8)h+=x.dt}}return {accuracy:v?h/v:null,coverage:w?v/w:null,hit:w?h/w:null,valid:v,total:w}}

function fft(re,im,inverse=false){const n=re.length;for(let i=1,j=0;i<n;i++){let bit=n>>1;for(;j&bit;bit>>=1)j^=bit;j^=bit;if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]]}}for(let len=2;len<=n;len*=2){let a=(inverse?2:-2)*Math.PI/len,wr0=Math.cos(a),wi0=Math.sin(a);for(let i=0;i<n;i+=len){let wr=1,wi=0;for(let j=0;j<len/2;j++){let u=i+j,v=u+len/2,tr=re[v]*wr-im[v]*wi,ti=re[v]*wi+im[v]*wr;re[v]=re[u]-tr;im[v]=im[u]-ti;re[u]+=tr;im[u]+=ti;let next=wr*wr0-wi*wi0;wi=wr*wi0+wi*wr0;wr=next}}}if(inverse)for(let i=0;i<n;i++){re[i]/=n;im[i]/=n}}

export function detect(samples,rate,{min=55,max=2000,threshold=.78,gate=-55}={}){
 const n=samples?.length||0; if(n<256||n>32768||!Number.isFinite(rate)||rate<=0||!Number.isFinite(min)||!Number.isFinite(max)||min<=0||max<=min||!Number.isFinite(threshold)||threshold<0||threshold>1||!Number.isFinite(gate))return {hz:0,clarity:0,db:-120,candidates:[],reason:"invalid"};
 let mean=0,peak=0;for(const x of samples){if(!Number.isFinite(x))return {hz:0,clarity:0,db:-120,candidates:[],reason:"invalid sample"};mean+=x;peak=Math.max(peak,Math.abs(x))}mean/=n;
 let energy=new Float64Array(n+1),size=1;while(size<2*n)size*=2;let re=new Float64Array(size),im=new Float64Array(size);
 for(let i=0;i<n;i++){let x=samples[i]-mean;re[i]=x;energy[i+1]=energy[i]+x*x}
 const db=10*Math.log10(Math.max(1e-12,energy[n]/n));if(db<gate)return {hz:0,clarity:0,db,peak,candidates:[],reason:"low signal"};
 fft(re,im);for(let i=0;i<size;i++){re[i]=re[i]*re[i]+im[i]*im[i];im[i]=0}fft(re,im,true);
 const lo=Math.max(2,Math.floor(rate/max)),hi=Math.min(n>>1,Math.ceil(rate/min)),s=new Float64Array(hi+2);
 for(let t=1;t<=hi+1;t++){const d=energy[n-t]+energy[n]-energy[t];s[t]=d>1e-12?2*re[t]/d:0}
 const peaks=[];let negative=false;for(let t=1;t<=hi;t++){if(s[t]<0)negative=true;if(negative&&t>=lo&&s[t]>0&&s[t]>=s[t-1]&&s[t]>s[t+1]){let d=s[t-1]-2*s[t]+s[t+1],offset=d?Math.max(-.5,Math.min(.5,.5*(s[t-1]-s[t+1])/d)):0;peaks.push({hz:rate/(t+offset),clarity:Math.min(1,s[t]-.25*(s[t-1]-s[t+1])*offset)})}}
 let best=Math.max(0,...peaks.map(p=>p.clarity));const p=peaks.find(p=>p.clarity>=Math.max(threshold,best*.92));let candidates=peaks.filter(x=>x.clarity>=Math.max(threshold,best*.9)).slice(0,5);
 return {hz:p?.hz??0,clarity:p?.clarity??best,db,peak,candidates,reason:p?"valid":"uncertain"};
}

// Near an octave relative to a chosen target; does not diagnose an algorithm error.
export function octaveOffset(error,tolerance=50){if(!Number.isFinite(error))return 0;const n=Math.round(error/1200);return n!==0&&Math.abs(error-n*1200)<=tolerance?n:0}

export function recommendWindow(frequency,rate=48000,mode=8192,hint='auto'){
 const base=[2048,4096,8192].includes(mode)?mode:8192;
 const f=({low:70,mid:150,high:350})[hint]??frequency;
 if(!Number.isFinite(f)||f<=0||!Number.isFinite(rate)||rate<=0)return base;
 const need=Math.ceil(rate*5/f);return Math.max(base,need>4096?8192:need>2048?4096:2048);
}
export function pitchStability(frames,target){
 if(!Number.isFinite(target)||target<=0)return null;let w=0,mean=0,m2=0,n=0;
 for(const x of frames){if(!Number.isFinite(x.hz)||x.hz<=0||!Number.isFinite(x.dt)||x.dt<=0)continue;const c=cents(x.hz,target);if(c===null)continue;const next=w+x.dt,d=c-mean;mean+=x.dt*d/next;m2+=x.dt*d*(c-mean);w=next;n++}
 return n>=3&&w>=.3?{sd:Math.sqrt(Math.max(0,m2/w)),mean,validSeconds:w}:null;
}
export function intervalQuestion({low,high,max=12,direction='up',seed=1,index=0}){
 if(!Number.isInteger(low)||!Number.isInteger(high)||low<0||high>127||high<=low||!Number.isInteger(max)||max<1||max>12||!Number.isInteger(seed)||seed<0||seed>4294967295||!Number.isInteger(index)||index<0||index>1000000||!['up','down','both'].includes(direction))return null;
 let state=(seed^Math.imul(index+1,0x9e3779b1))>>>0;const random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296};
 const semitones=1+Math.floor(random()*Math.min(max,high-low)),root=low+Math.floor(random()*(high-low-semitones+1));const down=direction==='down'||direction==='both'&&random()<.5;
 return {first:down?root+semitones:root,second:down?root:root+semitones,semitones,direction:down?'down':'up'};
}

// Plot-only causal median; gaps, edited frames and genuine note transitions reset the filter.
export function displayPitchSeries(frames,enabled=false){
 if(!enabled)return frames.map(f=>f.hz);let buf=[],last=null;
 return frames.map(f=>{if(!(f.hz>0)){buf=[];last=null;return 0}if(!last||f.time-last.time>.3||f.time<last.time||Math.abs(cents(f.hz,last.hz))>100||f.corrected||last.corrected)buf=[];buf.push(f.hz);if(buf.length>3)buf.shift();last=f;const s=buf.slice().sort((a,b)=>a-b);return s.length===3?s[1]:f.hz});
}
export function periodAlternatives(raw,candidates){
 if(!(raw>0)||!Array.isArray(candidates))return [];
 return candidates.filter(c=>Number.isFinite(c?.hz)&&c.hz>=55&&c.hz<=2000&&Number.isFinite(c.clarity)&&c.clarity>=0&&c.clarity<=1&&Math.abs(cents(c.hz,raw))>30).slice(0,5).map(c=>({hz:c.hz,clarity:c.clarity}));
}
export function comparisonAnchor(current,saved,kind='start',target=440){
 if(!current.length||!saved.length)return null;
 if(kind==='start')return current[0].time-saved[0].time;
 const find=data=>data.find(f=>f.target>0&&Math.abs(cents(f.target,target))<=25);
 const a=find(current),b=find(saved);return a&&b?a.time-b.time:null;
}

// Clip an estimated captured frame interval to the scheduled practice window.
export function practiceFrameOverlap(at,dt,duration){if(!Number.isFinite(at)||!Number.isFinite(dt)||!Number.isFinite(duration)||dt<=0||duration<=0)return 0;return Math.max(0,Math.min(at,duration)-Math.max(0,at-dt))}

// Stable-note events describe sampled estimates, not transcription or physiological limits.
export function stableNoteEvents(frames,minVoiced=.3,maxGap=.3){
 const out=[];let run=null;
 const flush=()=>{if(run&&run.voiced>=minVoiced)out.push({start:run.start,end:run.end,note:run.note,a4:run.a4,voiced:run.voiced,corrected:run.corrected});run=null};
 for(const f of frames){const n=f.hz>0&&f.dt>0?midi(f.hz,f.a4):null;if(n===null||!Number.isFinite(n)||!Number.isFinite(f.time)){flush();continue}const rounded=Math.round(n);
 if(run&&(run.note!==rounded||run.a4!==f.a4||f.time-run.last>maxGap||f.time<run.last))flush();
 if(!run)run={start:f.time,end:f.time+f.dt,last:f.time,note:rounded,a4:f.a4,voiced:0,corrected:false};
 run.last=f.time;run.end=Math.max(run.end,f.time+f.dt);run.voiced+=f.dt;run.corrected||=!!f.corrected;
 }flush();return out;
}

// Display-only linear Hz axis, based on the visible measured values.
export function frequencyAxis(values,reference=440,span=1){
 const valid=values.filter(v=>Number.isFinite(v)&&v>0),fallback=Number.isFinite(reference)&&reference>0?reference:440;
 const lo=valid.length?Math.min(...valid):fallback,hi=valid.length?Math.max(...valid):fallback,center=(lo+hi)/2;
 const half=Math.max((hi-lo)*.6,center*.08,5)*([.5,1,2].includes(span)?span:1);
 return {min:Math.max(0,center-half),max:center+half};
}
// Select one channel by mean square power, never mix channels. Ties choose the first.
export function chooseAudioChannel(channels,choice='auto'){
 if(!Array.isArray(channels)||!channels.length)throw Error('No decoded audio channels');
 if(choice!=='auto'){const i=Number(choice);if(!Number.isInteger(i)||i<0||i>=channels.length)throw Error('Selected channel unavailable');return i}
 let best=0,power=-1;
 for(let i=0;i<channels.length;i++){const x=channels[i];let sum=0;for(let j=0;j<x.length;j++){const v=x[j];if(Number.isFinite(v))sum+=v*v}const mean=sum/Math.max(1,x.length);if(mean>power){best=i;power=mean}}
 return best;
}

// Contiguous valid in-tolerance capture time; missing or uncertain samples break a streak.
export function advanceStableHit(state,frame,reference,tolerance,weight,maxGap=.3){
 const at=frame.time,valid=Number.isFinite(at)&&Number.isFinite(weight)&&weight>0&&frame.hz>0&&!frame.corrected&&Math.abs(cents(frame.hz,reference))<=tolerance;
 if(!valid)return {seconds:0,last:null};
 const previous=Number.isFinite(state.last)&&at>=state.last&&at-state.last<=maxGap;
 return {seconds:(previous?state.seconds:0)+weight,last:at};
}
// Free range candidates are observed stable estimates, not physiological extrema.
export function extendRangeCandidates(previous,e){
 if(!e||!Number.isInteger(e.note)||e.note<24||e.note>96||!Number.isFinite(e.hz)||e.hz<=0||!Number.isFinite(e.duration)||e.duration<.3)return previous;
 if(previous&&previous.low.a4!==e.a4)return previous;
 return {low:!previous||e.hz<previous.low.hz?{...e}:previous.low,high:!previous||e.hz>previous.high.hz?{...e}:previous.high};
}
