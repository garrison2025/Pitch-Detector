// Default: reserved-host rehearsal only. Explicit prepare mode writes an isolated candidate, never dist/ or a deployment.
import assert from 'node:assert/strict';
import {readFileSync,existsSync,mkdirSync,writeFileSync,readdirSync,cpSync,renameSync,rmSync} from 'node:fs';
import {createHash} from 'node:crypto';
const sha=x=>createHash('sha256').update(x).digest('hex');
const args=process.argv.slice(2);
const prepare=args[0]==='--prepare';
assert.ok(args.length===0||(prepare&&args.length===2),'Usage: node tools/release-rehearsal.mjs [--prepare https://confirmed-custom-domain]');
const origin=prepare?args[1]:'https://example.invalid';
if(prepare){
 const u=new URL(origin);
 assert.equal(u.origin,origin,'Use an exact HTTPS origin without path, query, credentials or trailing slash');
 assert.equal(u.protocol,'https:');
 assert.ok(/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z][a-z0-9-]*$/.test(u.hostname),'Custom DNS hostname required');
 assert.ok(!/(?:^|\.)(?:pages\.dev|workers\.dev|localhost|invalid|test|example|local|example\.com|example\.net|example\.org)$/.test(u.hostname),'Preview/reserved origin forbidden');
 assert.ok(!existsSync('dist-production')&&!existsSync('dist-production.tmp'),'Remove or archive previous local candidate explicitly');
}
const candidates=new Map();
const core=['/','/vocal-range-test/','/note-frequency-chart/','/voice-hz-test/','/voice-pitch-analyzer/'];
const conditional='/pitch-matching-test/';
const support=['/about/','/methodology/','/privacy/','/terms/','/help/','/contact/'];
const routes=[...core,conditional,...support];
const source=Object.fromEntries(routes.map(route=>[route,readFileSync('dist'+route+'index.html','utf8')]));
const discovered=['/',...readdirSync('dist',{withFileTypes:true}).filter(e=>e.isDirectory()&&existsSync('dist/'+e.name+'/index.html')).map(e=>'/'+e.name+'/')];
assert.deepEqual(discovered.sort(),routes.slice().sort(),'route inventory changed; reconcile release contract');
const headers=readFileSync('dist/_headers','utf8'),robots=readFileSync('dist/robots.txt','utf8');
assert.ok(headers.includes('X-Robots-Tag: noindex, follow'));assert.ok(!existsSync('dist/sitemap.xml'));
// Prepare neutral launch wording only for the current ad-free configuration.
// These substitutions are rehearsal evidence, not published policy or approval.
const supportCopy={
 '/about/':[['The project is in a pre-release verification state. ','']],
 '/privacy/':[['How this preview handles microphone audio and local data.','How Voice Observatory handles microphone audio and local data.'],['this preview contains no advertising, analytics or audio upload endpoint','this ad-free configuration contains no advertising, analytics or audio upload endpoint']],
 '/terms/':[['The preview is provided without a guarantee of accuracy or availability.','The tools are provided without a guarantee of accuracy or availability.']],
 '/contact/':[['Report reproducible issues with the preview.','Report reproducible issues with Voice Observatory.']]
};
const supportCopyChecks=[];
const results=[],canonicalSeen=new Set();
for(const route of routes){
 const html=source[route],canonical=origin+route,eligible=route!==conditional;
 assert.equal((html.match(/<meta name="robots" content="noindex, follow"[^>]*>/g)||[]).length,1,route);
 assert.ok(!/<link[^>]*rel="canonical"/.test(html));
 assert.ok(!/<meta[^>]*property="og:url"/.test(html),route+' existing og:url; reconcile before rehearsal');
 let candidate=html.replace(/<meta name="robots" content="noindex, follow"[^>]*>/, '<meta name="robots" content="'+(eligible?'index, follow':'noindex, follow')+'">')
   .replace('</head>','<link rel="canonical" href="'+canonical+'"><meta property="og:url" content="'+canonical+'"></head>');
 const commonCopy=[['<span class="preview-label">PREVIEW</span>','<span class="preview-label">FREE TOOLS</span>'],['Independent preview · single-note analysis','Independent tools · single-note analysis']];
 for(const [before,after] of [...commonCopy,...(supportCopy[route]||[])]){
  assert.ok(candidate.includes(before),route+' launch-copy source changed: '+before);
  candidate=candidate.replaceAll(before,after);
  assert.ok(!candidate.includes(before),route+' stale support wording');
  supportCopyChecks.push({route,before,after});
 }
 assert.equal((candidate.match(/rel="canonical"/g)||[]).length,1);assert.ok(candidate.includes('href="'+canonical+'"'));assert.ok(!canonicalSeen.has(canonical));canonicalSeen.add(canonical);
 assert.equal((candidate.match(/<h1(?:\s|>)/g)||[]).length,1);
 assert.ok(candidate.includes('name="description"'));assert.ok(candidate.includes('content="'+(eligible?'index, follow':'noindex, follow')+'"'));
 candidates.set(route,candidate);
 results.push({route,canonical,eligible,decision:eligible?'candidate only; owner and release gates pending':'conditional intent unresolved; exclude',candidateHtmlSha256:sha(candidate)});
}
const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+results.filter(r=>r.eligible).map(r=>'  <url><loc>'+r.canonical+'</loc></url>').join('\n')+'\n</urlset>\n';
assert.equal((sitemap.match(/<loc>/g)||[]).length,11);assert.ok(!sitemap.includes(conditional));assert.ok(!sitemap.includes('404'));
const candidateRobots='User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n';
const candidateHeaders=headers.replace(/^  X-Robots-Tag: noindex, follow\r?\n/m,'')+'\n/pitch-matching-test\n  X-Robots-Tag: noindex, follow\n\n'+conditional+'*\n  X-Robots-Tag: noindex, follow\n\n/404.html\n  X-Robots-Tag: noindex, follow\n';
assert.ok(candidateHeaders.includes(conditional+'*\n  X-Robots-Tag: noindex, follow'));
assert.ok(candidateHeaders.includes('/pitch-matching-test\n  X-Robots-Tag: noindex, follow'));assert.ok(candidateHeaders.includes('/404.html\n  X-Robots-Tag: noindex, follow'));assert.equal((candidateHeaders.match(/X-Robots-Tag:/g)||[]).length,3);
assert.ok(candidateHeaders.includes('Content-Security-Policy:'));assert.ok(candidateHeaders.includes('Permissions-Policy:'));
const notFound=readFileSync('dist/404.html','utf8');assert.ok(/name="robots" content="noindex"/.test(notFound));
// Ensure rehearsal did not mutate published files.
for(const route of routes)assert.equal(readFileSync('dist'+route+'index.html','utf8'),source[route]);
assert.equal(readFileSync('dist/_headers','utf8'),headers);assert.equal(readFileSync('dist/robots.txt','utf8'),robots);assert.ok(!existsSync('dist/sitemap.xml'));
// Export only on an explicit local command; ordinary builds and CI remain protected.
if(prepare){
 const tmp='dist-production.tmp',out='dist-production';
 try{
  cpSync('dist',tmp,{recursive:true,errorOnExist:true,force:false});
  for(const [route,html] of candidates)writeFileSync(tmp+route+'index.html',html);
  writeFileSync(tmp+'/_headers',candidateHeaders);
  writeFileSync(tmp+'/robots.txt',candidateRobots);
  writeFileSync(tmp+'/sitemap.xml',sitemap);
  const info=JSON.parse(readFileSync(tmp+'/build-info.json','utf8'));
  writeFileSync(tmp+'/build-info.json',JSON.stringify({...info,mode:'production-candidate',origin},null,2)+'\n');
  renameSync(tmp,out);
 }catch(error){rmSync(tmp,{recursive:true,force:true});throw error;}
 console.log('Isolated production candidate prepared at dist-production; not deployed or approved. Verify custom host redirects, privacy, identity and actual HTTP behavior before publishing.');
}
mkdirSync('release-evidence',{recursive:true});writeFileSync('release-evidence/seo-rehearsal.json',JSON.stringify({status:prepare?'LOCAL_CANDIDATE_ONLY':'REHEARSAL_ONLY',origin,approved:false,actualDomain:prepare?origin:null,checked:new Date().toISOString(),routes:results,sitemap,candidateRobots,candidateHeaders,supportCopyChecks,privacyScope:'ad-free; re-review if analytics or advertising are enabled',previewUnchanged:true,notDeployable:!prepare,output:prepare?'dist-production':null},null,2));
console.log('SEO_REHEARSAL 12 canonical candidates, 11 sitemap URLs, conditional practice excluded, preview unchanged.');
