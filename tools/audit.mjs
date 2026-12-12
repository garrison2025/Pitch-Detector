import assert from 'node:assert/strict';import {readFileSync,existsSync} from 'node:fs';
const paths=['','vocal-range-test','note-frequency-chart','voice-hz-test','voice-pitch-analyzer','pitch-matching-test','about','methodology','privacy','terms','contact','help'];
const titles=new Set();for(const path of paths){const file='dist/'+(path?path+'/':'')+'index.html';assert.ok(existsSync(file),file);const html=readFileSync(file,'utf8');assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,file);const title=html.match(/<title>([^<]+)<\/title>/)?.[1];assert.ok(title&&!titles.has(title),file);titles.add(title);assert.ok(html.includes('noindex'),file);assert.ok(html.includes('name="description"'),file);for(const m of html.matchAll(/href="(\/[^"#?]*)"/g)){let p=m[1];assert.ok(existsSync('dist'+p)||existsSync('dist'+p+'index.html'),file+' broken link '+p)}}assert.ok(existsSync('dist/404.html')||existsSync('dist/404/index.html'));assert.equal(readFileSync('public/assets/music.mjs','utf8'),readFileSync('src/lib/music.mjs','utf8'));console.log('Static route, unique H1/title, preview noindex, local links and DSP mirror audit passed');
const core=['','vocal-range-test','note-frequency-chart','voice-hz-test','voice-pitch-analyzer','pitch-matching-test'];for(const path of core){const html=readFileSync('dist/'+(path?path+'/':'')+'index.html','utf8');const schema=html.match(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/);assert.ok(schema,'missing app schema '+path);const app=JSON.parse(schema[1]);assert.equal(app['@type'],'WebApplication');assert.equal(app.isAccessibleForFree,true);assert.ok(!app.aggregateRating&&!app.review);assert.ok(!/<link[^>]*rel="canonical"/.test(html),'no unapproved host canonical');const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size,'duplicate ID '+path);assert.ok(ids.filter(x=>x.startsWith('guide-')).length>=4);for(const m of html.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(m[1]),'broken same-page anchor '+path+'#'+m[1]);}assert.ok(!existsSync('dist/sitemap.xml'),'preview must not publish production sitemap');console.log('WebApplication factual schema, guide anchors, unique IDs and preview index protection passed');

const info=JSON.parse(readFileSync('dist/build-info.json','utf8'));const lock=JSON.parse(readFileSync('package-lock.json','utf8'));assert.equal(info.astro,lock.packages['node_modules/astro'].version);assert.equal(info.mode,'preview');if(process.env.GITHUB_SHA)assert.equal(info.commit,process.env.GITHUB_SHA);console.log('Build fingerprint verified');

// Keep the page-intent contract stable without publishing the private keyword matrix.
const primaryTitles={'':'pitch detector','vocal-range-test':'vocal range test','note-frequency-chart':'note frequency chart','voice-hz-test':'voice hz test','voice-pitch-analyzer':'vocal pitch monitor','pitch-matching-test':'pitch matching test'};
const descSeen=new Set(),h1Seen=new Set(),htmlByRoute=new Map();
for(const path of paths){
 const route=path?'/'+path+'/':'/',html=readFileSync('dist'+route+'index.html','utf8');
 htmlByRoute.set(route,html);
 const desc=html.match(/<meta name="description" content="([^"]+)"/)?.[1];
 const h1=html.match(/<h1(?:\s[^>]*)?>([^<]+)<\/h1>/)?.[1];
 assert.ok(desc&&desc.trim().length>0&&!descSeen.has(desc),route+' missing/duplicate description');
 assert.ok(h1&&h1.trim().length>0&&!h1Seen.has(h1),route+' missing/duplicate H1');
 descSeen.add(desc);h1Seen.add(h1);
 assert.ok(/<html lang="en"/.test(html),route+' language');
 if(Object.hasOwn(primaryTitles,path)){
  const title=html.match(/<title>([^<]+)<\/title>/)?.[1]?.toLowerCase()||'';
  assert.ok(title.includes(primaryTitles[path]),route+' core title intent');
  assert.ok(/<section class="faq"/.test(html),route+' missing FAQ');
  assert.ok(/<section class="related"/.test(html),route+' missing related tool links');
 }
}
let fragmentLinks=0;
for(const [route,html] of htmlByRoute){
 for(const match of html.matchAll(/href="(\/[^"#?]*|)#([^"]+)"/g)){
  const target=match[1]||route,anchor=match[2],destination=htmlByRoute.get(target);
  assert.ok(destination,route+' unknown anchor route '+target);
  const ids=[...destination.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  assert.ok(ids.includes(anchor),route+' broken cross-page anchor '+target+'#'+anchor);
  fragmentLinks++;
 }
}
const practice=htmlByRoute.get('/pitch-matching-test/');
assert.ok(practice.includes('id="guide-match-target"')&&practice.includes('id="practice"'));
assert.ok(!existsSync('dist/sitemap.xml'));
console.log('SEO_INTENT_AUDIT '+JSON.stringify({uniqueDescriptions:descSeen.size,uniqueH1:h1Seen.size,toolTitles:Object.keys(primaryTitles).length,fragmentLinks,previewPracticeProtected:true,previewProtected:true}));

// V1.6 task ownership: static presence and visible-language checks, not SERP or functional test claims.
const enhancementContract=[
  {
    "id": "C01",
    "route": "/",
    "controls": [
      "view-quick",
      "view-studio",
      "start",
      "current-note"
    ],
    "phrase": "Quick detection"
  },
  {
    "id": "C02",
    "route": "/",
    "controls": [
      "mic-check-start",
      "mic-check-stop",
      "mic-check-result"
    ],
    "phrase": "microphone check"
  },
  {
    "id": "C03",
    "route": "/vocal-range-test/",
    "controls": [
      "range-guide-start",
      "range-guide-confirm",
      "range-guide-retry",
      "range-guide-cancel"
    ],
    "phrase": "guided range test"
  },
  {
    "id": "C04",
    "route": "/voice-hz-test/",
    "controls": [
      "voice-test-start",
      "voice-test-duration",
      "p10",
      "p90"
    ],
    "phrase": "standardized reading test"
  },
  {
    "id": "C05",
    "route": "/voice-hz-test/",
    "controls": [
      "voice-test-save",
      "voice-compare-rows",
      "voice-test-export",
      "voice-test-clear"
    ],
    "phrase": "three eligible summaries"
  },
  {
    "id": "C06",
    "route": "/voice-pitch-analyzer/",
    "controls": [
      "source-audio",
      "source-waveform",
      "source-seek"
    ],
    "phrase": "browser-time cursor"
  },
  {
    "id": "C07",
    "route": "/pitch-matching-test/",
    "controls": [
      "scale-start",
      "scale-results",
      "scale-retry",
      "scale-export"
    ],
    "phrase": "eight automatically advancing visual targets"
  },
  {
    "id": "C08",
    "route": "/note-frequency-chart/",
    "controls": [
      "chart-detector",
      "chart-handoff"
    ],
    "phrase": "send the nearest supported note"
  },
  {
    "id": "C08",
    "route": "/",
    "controls": [
      "lookup-detected"
    ],
    "phrase": "Convert measured Hz"
  },
  {
    "id": "C08",
    "route": "/vocal-range-test/",
    "controls": [
      "practice-range"
    ],
    "phrase": "Transfer selected bounds"
  },
  {
    "id": "C09",
    "route": "/note-frequency-chart/",
    "controls": [
      "chart-keyboard",
      "chart-key-octave",
      "chart-midi",
      "chart-piano",
      "chart-period"
    ],
    "phrase": "interactive keyboard"
  },
  {
    "id": "C10",
    "route": "/note-frequency-chart/",
    "controls": [
      "chart-share",
      "chart-share-link",
      "chart-copy-result",
      "chart-copy-text"
    ],
    "phrase": "Copy a conversion link"
  },
  {
    "id": "C11",
    "route": "/voice-pitch-analyzer/",
    "controls": [
      "source-play-selection",
      "source-loop",
      "source-events",
      "source-event-csv"
    ],
    "phrase": "stable note events"
  }
];
let enhancementControls=0;
for(const item of enhancementContract){const html=htmlByRoute.get(item.route);assert.ok(html,item.route);for(const id of item.controls){assert.ok(html.includes('id="'+id+'"'),item.id+' '+item.route+' missing '+id);enhancementControls++;}assert.ok(html.toLowerCase().includes(item.phrase.toLowerCase()),item.id+' missing task explanation '+item.phrase);}
assert.equal(new Set(enhancementContract.map(x=>x.id)).size,11);
assert.ok(htmlByRoute.get('/pitch-matching-test/').includes('content="noindex, follow"'));
console.log('V16_TASK_AUDIT '+JSON.stringify({featureGroups:11,taskRouteChecks:enhancementContract.length,controlChecks:enhancementControls,previewPracticeProtected:true,scope:'static presence only'}));
