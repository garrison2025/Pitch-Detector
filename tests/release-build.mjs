// Exercise the actual Cloudflare build wrapper in CI, with no dashboard or deployment access.
import assert from 'node:assert/strict';
import {readFileSync,renameSync,rmSync,existsSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
const site=JSON.parse(readFileSync('config/site.json','utf8'));
const read=p=>readFileSync(p,'utf8');
function run(branch,expected){
 const env={...process.env,CF_PAGES:'1',CF_PAGES_BRANCH:branch};
 const r=spawnSync('npm',['run','build'],{env,stdio:'inherit'});
 assert.equal(r.status,0,'build '+branch);
 const info=JSON.parse(read('dist/build-info.json'));
 assert.equal(info.mode,expected);
 if(expected==='production'){
  assert.equal(info.origin,site.origin);
  assert.ok(read('dist/index.html').includes('rel="canonical" href="'+site.origin+'/"'));
  assert.ok(!read('dist/index.html').includes('content="noindex, follow"'));
  assert.equal((read('dist/sitemap.xml').match(/<loc>/g)||[]).length,12);
  assert.ok(read('dist/sitemap.xml').includes(site.origin+'/pitch-matching-test/'));
  assert.ok(read('dist/pitch-matching-test/index.html').includes('content="index, follow"'));
  assert.ok(!read('dist/pitch-matching-test/index.html').includes('content="noindex, follow"'));
  assert.ok(!read('dist/_headers').includes('/pitch-matching-test'));
  assert.ok(read('dist/404.html').includes('content="noindex"'));
  assert.ok(read('dist/_headers').includes('/404.html\n  X-Robots-Tag: noindex, follow'));
  assert.ok(!/^  X-Robots-Tag: noindex, follow/m.test(read('dist/_headers').split('\n\n')[0]));
 }else{
  assert.ok(read('dist/index.html').includes('content="noindex, follow"'));
  assert.ok(read('dist/pitch-matching-test/index.html').includes('content="noindex, follow"'));
  assert.ok(!existsSync('dist/sitemap.xml'));
  assert.ok(read('dist/_headers').includes('X-Robots-Tag: noindex, follow'));
 }
}
assert.ok(existsSync('dist')&&existsSync('dist-production'));
renameSync('dist','dist-ci-original');
renameSync('dist-production','dist-ci-candidate');
try{run('main',site.productionIndexing?'production':'preview');run('preview-branch','preview');}
finally{rmSync('dist',{recursive:true,force:true});rmSync('dist-production',{recursive:true,force:true});renameSync('dist-ci-original','dist');renameSync('dist-ci-candidate','dist-production');}
console.log('BUILD_SELECTION verified actual npm run build for Cloudflare main and branch preview; original CI preview restored.');
