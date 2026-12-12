// Cloudflare main release is enabled in reviewed site config; local/branch preview builds stay protected.
import {spawnSync} from 'node:child_process';
import {readFileSync,renameSync,rmSync,writeFileSync} from 'node:fs';
const site=JSON.parse(readFileSync('config/site.json','utf8'));
function run(command,args){
 const result=spawnSync(command,args,{stdio:'inherit'});
 if(result.error)throw result.error;
 if(result.status!==0)process.exit(result.status??1);
}
run('npm',['run','build:preview']);
if(process.env.CF_PAGES==='1'&&process.env.CF_PAGES_BRANCH==='main'&&site.productionIndexing===true){
 run(process.execPath,['tools/release-rehearsal.mjs','--prepare',site.origin]);
 // The deployment output stays dist. Only the Cloudflare main context and committed site config select this path.
 renameSync('dist','dist-preview-backup');
 try{renameSync('dist-production','dist');}catch(error){renameSync('dist-preview-backup','dist');throw error;}
 const info=JSON.parse(readFileSync('dist/build-info.json','utf8'));
 if(info.mode!=='production-candidate'||info.origin!==site.origin)throw Error('Invalid production candidate');
 info.mode='production';
 writeFileSync('dist/build-info.json',JSON.stringify(info,null,2)+'\n');
 rmSync('dist-preview-backup',{recursive:true,force:true});
 console.log('Production build prepared for '+site.origin);
}else console.log('Preview noindex build retained.');
