import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
const lock=JSON.parse(readFileSync('package-lock.json','utf8'));
const inventory=Object.entries(lock.packages||{}).filter(([path])=>path).map(([path,p])=>({path,version:p.version||null,license:p.license||null,integrity:p.integrity||null,dev:!!p.dev,optional:!!p.optional}));
mkdirSync('release-evidence',{recursive:true});
writeFileSync('release-evidence/dependency-inventory.json',JSON.stringify({lockfileVersion:lock.lockfileVersion,count:inventory.length,missingLicenseField:inventory.filter(p=>!p.license).length,packages:inventory,limitation:'Lockfile metadata is not a legal license review.'},null,2));
const audit=spawnSync('npm',['audit','--json','--audit-level=high'],{encoding:'utf8',timeout:120000,maxBuffer:16*1024*1024});
let data;try{data=JSON.parse(audit.stdout||'')}catch{data=null}
const totals=data?.metadata?.vulnerabilities;
const usable=!!totals&&!data.error&&['info','low','moderate','high','critical'].every(k=>Number.isFinite(totals[k]));
const status=!usable?'UNVERIFIED':totals.high+totals.critical>0?'BLOCKED_HIGH_CRITICAL':'NO_HIGH_CRITICAL_REPORTED';
writeFileSync('release-evidence/dependency-audit.json',JSON.stringify({status,checked:new Date().toISOString(),exitCode:audit.status,error:audit.error?.message||null,audit:data,stderr:(audit.stderr||'').slice(0,10000)},null,2));
console.log('DEPENDENCY_AUDIT '+JSON.stringify({status,packages:inventory.length,missingLicenseField:inventory.filter(p=>!p.license).length,totals:totals||null}));
// Keep package-level evidence visible in ordinary CI logs, without downloading an archive.
// npm reports affected packages, including transitive/meta-vulnerabilities; these are not necessarily distinct advisories.
if(usable){
 const findings=Object.entries(data.vulnerabilities||{}).map(([name,v])=>({
  name,severity:v.severity,direct:!!v.isDirect,range:v.range,
  installed:(v.nodes||[]).map(path=>({path,version:lock.packages?.[path]?.version||null,devOnly:lock.packages?.[path]?.dev===true})),
  via:(v.via||[]).map(x=>typeof x==='string'?{dependency:x}:{id:x.source,title:x.title,url:x.url,range:x.range,severity:x.severity}),
  fixAvailable:v.fixAvailable
 }));
 console.log('DEPENDENCY_FINDINGS '+JSON.stringify(findings));
}
if(status!=='NO_HIGH_CRITICAL_REPORTED')process.exitCode=1;
