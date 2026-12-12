// Read-only public production diagnostic. No account changes or deployment.
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
const site=JSON.parse(readFileSync('config/site.json','utf8'));
const base=site.origin;
const eligible=['/','/vocal-range-test/','/note-frequency-chart/','/voice-hz-test/','/voice-pitch-analyzer/','/about/','/methodology/','/privacy/','/terms/','/help/','/contact/'];
const conditional='/pitch-matching-test/';
const read=async url=>{try{const r=await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(12000)});return {url,status:r.status,location:r.headers.get('location'),robots:r.headers.get('x-robots-tag')||'',csp:r.headers.get('content-security-policy')||'',permissions:r.headers.get('permissions-policy')||'',type:r.headers.get('content-type')||'',body:await r.text()};}catch(e){return {url,status:null,error:String(e),cause:String(e.cause||'')};}};
const indexMeta=s=>/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(s);
const noindex=r=>/noindex/i.test(r.robots||'')||indexMeta(r.body||'');
const exactCanonical=(r,url)=>[...(r.body||'').matchAll(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/gi)].map(x=>x[1]).join('')===url;
const coreHeaders=r=>r.csp?.includes("script-src 'self'")&&r.csp?.includes("connect-src 'self'")&&r.permissions?.replace(/\s/g,'').includes('microphone=(self)');
// Cloudflare may encode the email link at the edge; decode only the public contact link value for verification.
function contactPresent(html){
 if(html.includes('mailto:'+site.contactEmail))return true;
 for(const m of html.matchAll(/(?:data-cfemail="|\/cdn-cgi\/l\/email-protection#)([0-9a-f]{4,})/gi)){
  const hex=m[1];if(hex.length%2)continue;
  const key=parseInt(hex.slice(0,2),16);let email='';
  for(let i=2;i<hex.length;i+=2)email+=String.fromCharCode(parseInt(hex.slice(i,i+2),16)^key);
  if(email===site.contactEmail)return true;
 }
 return false;
}
// Cloudflare Git integration may finish after this push-triggered job starts.
if(site.productionIndexing){
 for(let i=0;i<5;i++){
  const probe=await read(base+'/build-info.json');
  try{const info=JSON.parse(probe.body);if(info.mode==='production'&&info.origin===base&&(!process.env.GITHUB_SHA||info.commit===process.env.GITHUB_SHA))break;}catch{}
  if(i<4)await new Promise(resolve=>setTimeout(resolve,15000));
 }
}
const rows=await Promise.all([...eligible,conditional,'/build-info.json','/sitemap.xml','/robots.txt','/__vpt_missing_route_probe__'].map(p=>read(base+p)));
const result=rows.map((r,i)=>{const p=new URL(r.url).pathname;const html=eligible.includes(p)||p===conditional;return {path:p,status:r.status,location:r.location,error:r.error,cause:r.cause,noindex:noindex(r),canonical:html?exactCanonical(r,r.url):null,brand:html?(r.body||'').includes(site.name):null,contact:p==='/contact/'||p==='/privacy/'?contactPresent(r.body||''):null,security:html?!!coreHeaders(r):null};});
const get=p=>rows.find(r=>r.url===base+p);
let buildInfo=null;try{buildInfo=JSON.parse(get('/build-info.json').body)}catch{}
const urls=[...(get('/sitemap.xml').body||'').matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]).sort();
const sitemapOk=get('/sitemap.xml').status===200&&JSON.stringify(urls)===JSON.stringify(eligible.map(p=>base+p).sort());
const robotsOk=get('/robots.txt').status===200&&(get('/robots.txt').body||'').includes('Sitemap: '+base+'/sitemap.xml')&&!/Disallow:\s*\/\s*(?:\r?\n|$)/i.test(get('/robots.txt').body||'');
const aliasPath='/vocal-range-test/?vpt_probe=1';
const aliases=await Promise.all(['https://www.vocalpitchtools.com','https://pitch-detector.pages.dev','http://vocalpitchtools.com'].map(x=>read(x+aliasPath)));
const redirectChecks=aliases.map(r=>({url:r.url,status:r.status,location:r.location,error:r.error,cause:r.cause,pass:[301,308].includes(r.status)&&r.location===base+aliasPath}));
const eligibleOk=result.filter(r=>eligible.includes(r.path)).every(r=>r.status===200&&r.canonical&&r.brand&&r.security&&!r.noindex&&r.contact!==false);
const conditionalOk=get(conditional).status===200&&noindex(get(conditional));
const notFoundOk=get('/__vpt_missing_route_probe__').status===404&&noindex(get('/__vpt_missing_route_probe__'));
const apexReady=!!(eligibleOk&&conditionalOk&&notFoundOk&&sitemapOk&&robotsOk&&buildInfo?.mode==='production'&&buildInfo.origin===base);
const aliasesReady=redirectChecks.every(r=>r.pass);
const ready=apexReady&&aliasesReady;
const report={checked:new Date().toISOString(),origin:base,ready,apexReady,aliasesReady,buildInfo,eligibleOk,conditionalOk,notFoundOk,sitemapOk,robotsOk,redirectChecks,routes:result,scope:'HTTP diagnostics only; no GSC, mail delivery, ranking or physical microphone certification'};
mkdirSync('live-production-evidence',{recursive:true});writeFileSync('live-production-evidence/report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));console.log('PRODUCTION_APEX_READY='+apexReady);console.log('PRODUCTION_ALIASES_READY='+aliasesReady);console.log('PRODUCTION_HTTP_READY='+ready);
// Diagnostic workflow can run while DNS/configuration is pending. Optional strict mode fails on gaps.
if(process.argv.includes('--strict')&&!ready)process.exitCode=1;
