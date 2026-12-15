// Renders branded 1200x630 blog covers (Dec 2026 style: dark forest, cream
// Instrument Serif headline, orange accents, one line icon per post).
//   node scripts/blog-cover.cjs scripts/blog-covers.json public/images/blog/covers
// Each entry: {slug, eyebrow, cover (headline HTML, wrap one phrase in <em>),
// icon (SVG paths for a 0-100 viewBox; class 'a' = orange stroke)}.
// Add the new post to blog-covers.json, then render. Needs Playwright.
const { chromium } = require('playwright');
const fs=require('fs');
const posts=JSON.parse(fs.readFileSync(process.argv[2]));
const out=process.argv[3]; const scale=+(process.argv[4]||1);
const tpl=(p)=>`<!doctype html><html><head>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@500;600&display=swap" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#1c2319;font-family:Inter,sans-serif;color:#f5efe3;position:relative;overflow:hidden}
.bg{position:absolute;inset:0;background:radial-gradient(circle at 82% 50%,#2a3322 0,#1c2319 55%,#12180f 100%)}
.frame{position:absolute;inset:36px;border:1px solid rgba(245,239,227,.14);border-radius:6px}
.top{position:absolute;left:84px;right:84px;top:72px;display:flex;justify-content:space-between;font-size:15px;letter-spacing:.18em;text-transform:uppercase;color:#e27d25;font-weight:600;padding-bottom:18px;border-bottom:1px solid rgba(226,125,37,.35)}
.top span:last-child{color:#b4baa7}
.title{position:absolute;left:84px;top:150px;width:620px;height:350px;display:flex;align-items:center;font-family:'Instrument Serif',serif;font-size:${'${size}'}px;line-height:1.06;letter-spacing:-.01em}
.title em{color:#ddd0b4}
.foot{position:absolute;left:84px;bottom:72px;font-size:15px;letter-spacing:.16em;text-transform:uppercase;color:#b4baa7}
.icon{position:absolute;right:96px;top:50%;transform:translateY(-44%);width:330px;height:330px;border-radius:50%;background:#2a3322;border:1px solid rgba(245,239,227,.12);display:flex;align-items:center;justify-content:center}
.icon svg{width:190px;height:190px;stroke:#f5efe3;stroke-width:3.2;fill:none;stroke-linecap:round;stroke-linejoin:round}
.icon svg .a{stroke:#e27d25}
.icon svg .f{fill:#e27d25;stroke:none}
</style></head><body><div class="bg"></div><div class="frame"></div>
<div class="top"><span>Dudela · ${p.eyebrow}</span><span>The Dad Guide</span></div>
<div class="title"><div>${p.cover}</div></div>
<div class="foot">thedudelaco.com/blog</div>
<div class="icon"><svg viewBox="0 0 100 100">${p.icon}</svg></div>
</body></html>`;
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1200,height:630},deviceScaleFactor:scale});
for(const p of posts){const len=p.cover.replace(/<[^>]+>/g,'').length;const size=len>60?58:len>42?66:76;
await pg.setContent(tpl(p).replace('${size}',size),{waitUntil:'networkidle'});await pg.evaluate(()=>document.fonts.ready);
await pg.screenshot({path:`${out}/${p.slug}.${scale>1?'png':'jpg'}`,...(scale>1?{}:{type:'jpeg',quality:88})});console.log(p.slug)}
await b.close()})();
