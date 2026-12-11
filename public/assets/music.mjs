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
