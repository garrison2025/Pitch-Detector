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
if(status!=='NO_HIGH_CRITICAL_REPORTED')process.exitCode=1;
