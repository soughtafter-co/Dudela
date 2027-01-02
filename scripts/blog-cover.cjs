// Renders branded 1200x630 blog covers (Jan 2027 look: amber, mid green or
// cream, flat pattern, Rubik headline in one color, one line icon per post).
//   node scripts/blog-cover.cjs scripts/blog-covers.json public/images/blog/covers [slug]
// Each entry: {slug, eyebrow, cover (headline; any <em> is ignored),
// icon (SVG paths for a 0-100 viewBox; class 'a' = accent stroke, 'f' = fill)}.
// Colors rotate by position in the file. Add the new post to blog-covers.json,
// then render. Needs Playwright.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const posts = JSON.parse(fs.readFileSync(process.argv[2])), out = process.argv[3], only = process.argv[4];
const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, '../public/logo/dudela-logo-white-full.png')).toString('base64');
const LOOKS = [
  { bg: '#e27d25', pat: '#d16f1c', fg: '#1c2319', accent: '#1c2319', draw: '<path d="M14 14L44 44M44 14L14 44"/><circle cx="104" cy="29" r="16"/>' },
  { bg: '#4f6040', pat: '#5d6f4c', fg: '#f8f2e4', accent: '#f0a04f', draw: '<path d="M22 50L14 34M37 44V24M52 50L60 34"/>' },
  { bg: '#fbf6ea', pat: '#f1e7d0', fg: '#1c2319', accent: '#d16f1c', draw: '<circle cx="24" cy="24" r="5"/><circle cx="99" cy="24" r="5"/>' },
];
const tpl = (p, L, size) => `<!doctype html><link href="https://fonts.googleapis.com/css2?family=Rubik:wght@800&family=Inter:wght@600&display=swap" rel="stylesheet"><style>
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;position:relative;background:${L.bg};color:${L.fg};font:600 26px Inter,sans-serif}
.pat{position:absolute;inset:0;width:1200px;height:630px;color:${L.pat}}.pat *{fill:none;stroke:currentColor;stroke-width:10;stroke-linecap:round}.pat rect{stroke:none}
.top{position:absolute;left:72px;top:60px}.title{position:absolute;left:72px;top:110px;width:690px;height:400px;display:flex;align-items:center;font:800 ${size}px/1.02 Rubik,sans-serif;letter-spacing:-.025em;text-wrap:balance}
.foot{position:absolute;left:72px;bottom:54px}.logo{position:absolute;right:72px;bottom:46px;width:130px;height:82px;background:${L.fg};-webkit-mask:url(${logo}) center/contain no-repeat}
.icon{position:absolute;right:72px;top:96px;width:340px;height:340px;stroke:${L.fg};stroke-width:4.6;fill:none;stroke-linecap:round;stroke-linejoin:round}.icon .a{stroke:${L.accent}}.icon .f{fill:${L.accent};stroke:none}
</style><svg class="pat"><defs><pattern id="p" width="150" height="130" patternUnits="userSpaceOnUse">${L.draw}<g transform="translate(75 65)">${L.draw}</g></pattern></defs><rect width="1200" height="630" style="fill:url(#p)"/></svg>
<div class="top">${p.eyebrow}</div><div class="title"><div>${p.cover.replace(/<\/?em>/g, '')}</div></div><div class="foot">thedudelaco.com/blog</div><svg class="icon" viewBox="0 0 100 100">${p.icon}</svg><div class="logo"></div>`;
(async () => {
  const b = await chromium.launch();
  const jobs = posts.map((p, i) => [p, LOOKS[i % 3]]).filter(([p]) => !only || p.slug === only);
  await Promise.all([0, 1, 2, 3].map(async (w) => {
    const pg = await b.newPage({ viewport: { width: 1200, height: 630 } });
    for (let i = w; i < jobs.length; i += 4) {
      const [p, L] = jobs[i], n = p.cover.replace(/<[^>]+>/g, '').length;
      await pg.setContent(tpl(p, L, n > 52 ? 66 : n > 38 ? 74 : 86), { waitUntil: 'networkidle' });
      await pg.evaluate(() => document.fonts.ready);
      await pg.screenshot({ path: `${out}/${p.slug}.jpg`, type: 'jpeg', quality: 88 });
    }
  }));
  await b.close();
})();
