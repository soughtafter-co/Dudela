// Free guide covers (Jan 2027 look). Writes public/images/<file> and, with the
// second argument, the PDF version of each cover as a JPG (swap it in as page 1) into that folder.
//   node scripts/guide-covers.cjs [pdf-folder]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), cp = require('child_process');
const R = path.join(__dirname, '../public/'), pdfDir = process.argv[2];
const photo = (f) => { const t = path.join(require('os').tmpdir(), 'gc-' + path.basename(f) + '.jpg'); cp.execFileSync('python3', ['-c', 'import sys;from PIL import Image,ImageOps;m=ImageOps.exif_transpose(Image.open(sys.argv[1])).convert("RGB");m.thumbnail((1500,2300));m.save(sys.argv[2],quality=88)', f, t]); return 'data:image/jpeg;base64,' + fs.readFileSync(t).toString('base64'); };
const logo = 'data:image/png;base64,' + fs.readFileSync(R + 'logo/dudela-logo-white-full.png').toString('base64');
const C = { amber: ['#e27d25', '#d16f1c', '#1c2319'], green: ['#4f6040', '#5d6f4c', '#f8f2e4'], cream: ['#fbf6ea', '#f1e7d0', '#1c2319'] };
const bump = '<path d="M22 50L14 34M37 44V24M52 50L60 34"/>', dots = '<circle cx="24" cy="24" r="5"/><circle cx="99" cy="24" r="5"/>', tick = '<path d="M16 32L30 46L56 16"/>';
const S = (d) => `<svg viewBox="0 0 800 540" style="position:absolute;left:98px;bottom:96px;width:620px;fill:none;stroke:currentColor;stroke-width:22;stroke-linecap:round;stroke-linejoin:round">${d}</svg>`;
const bag = S('<rect x="90" y="150" width="620" height="360" rx="44"/><path d="M290 150V90A40 40 0 0 1 330 50H470A40 40 0 0 1 510 90V150M90 290H270M530 290H710"/><circle cx="400" cy="320" r="84"/><path d="M330 272A38 38 0 1 1 366 243M470 272A38 38 0 1 0 434 243M370 345Q400 375 430 345"/><circle cx="371" cy="305" r="11" fill="currentColor" stroke="none"/><circle cx="429" cy="305" r="11" fill="currentColor" stroke="none"/>');
const twelve = '<div style="position:absolute;left:58px;bottom:40px;font:900 470px/.8 Rubik;letter-spacing:-.06em">12</div>';
const G = [
  ['cover-baby-shower.jpg', 'baby-shower-checklist', 'cream', dots, 'The Baby Shower Checklist', 'Show up for her, not just the gifts.', 'What actually helps before, during, and after the shower, whether you’re hosting, co-hosting, or just showing up.', 'OLD', '50% 30%'],
  ['cover-birth-plan.jpg', 'birth-plan-template', 'green', bump, 'The Birth Plan Template', 'Know your job in the room before you’re in it.', 'What to decide together, what to tell the care team, and what to do when the plan changes anyway.', 'dad-twins-closeup.jpg', '50% 52%'],
  ['cover-dad-challenges.jpg', 'dad-challenges', 'cream', tick, 'The Dad Challenges', 'Twelve small wins. One a week.', 'No big speeches, no overhauls. Just one thing at a time that makes you a steadier dad and a better partner.', null, twelve],
  ['cover-hospital-bag.jpg', 'hospital-bag-checklist', 'amber', dots, 'The Hospital Bag Checklist', 'Everything to pack. Nothing you don’t need.', 'Three bags, done right, so nobody’s sending you back to the car at 2am.', 'dad-kiss-twins.jpg', '50% 22%'],
  ['cover-return-to-work.jpg', 'return-to-work-guide', 'amber', bump, 'The Return-to-Work Guide', 'Back at work. Still all in at home.', 'How to plan the handoff, get through the first week back, and keep your job from quietly taking over the house.', null, bag],
  ['cover-sleep-guide.jpg', 'sleep-survival-guide', 'green', dots, 'The Sleep Survival Guide', 'Be steady even when you’re exhausted.', 'What’s actually normal, what your job is at 3am, and how to protect your own sleep so you can function.', 'dad-twins-walking-color.jpg', '50% 26%'],
];
const html = ([, , c, d, name, title, sub, ph, art], pdf) => { const [bg, pat, fg] = C[c];
  return `<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@800;900&family=Inter:wght@600&display=swap" rel="stylesheet"><style>@page{size:816px 1056px;margin:0}*{margin:0;box-sizing:border-box;-webkit-print-color-adjust:exact}body{width:816px;height:1056px;overflow:hidden;position:relative;background:${bg};color:${fg};font:600 27px/1.35 Inter}
.pat{position:absolute;inset:0;width:816px;height:1056px;color:${pat}}.pat *{fill:none;stroke:currentColor;stroke-width:10;stroke-linecap:round;stroke-linejoin:round}</style>
<svg class="pat">${Array.from({ length: 11 * 18 }, (_, i) => { const r = Math.floor(i / 11), k = i % 11; return `<g transform="translate(${k * 150 - (r % 2) * 75} ${r * 65})">${d}</g>`; }).join('')}</svg>
<div style="position:absolute;left:58px;top:52px;width:700px">${name}<h1 style="font:800 ${title.length > 38 ? 72 : 78}px/1 Rubik;letter-spacing:-.025em;margin-top:22px;text-wrap:balance">${title}</h1>${pdf ? `<p style="margin-top:22px;font-size:21px;max-width:640px">${sub}</p>` : ''}</div>
${ph ? `<img src="${photo(ph === 'OLD' ? path.join(__dirname, 'baby-shower-photo.jpg') : R + 'images/' + ph)}" style="position:absolute;left:0;bottom:0;width:816px;height:${pdf ? 560 : 640}px;object-fit:cover;object-position:${art}">` : art}
<div style="position:absolute;right:50px;${ph ? 'bottom:40px' : 'bottom:44px'};width:120px;height:76px;background:${ph ? '#fff' : fg};-webkit-mask:url(${logo}) center/contain no-repeat"></div>`; };
(async () => { const b = await chromium.launch();
  await Promise.all(G.map(async (g) => { const p = await b.newPage({ viewport: { width: 816, height: 1056 }, deviceScaleFactor: 2 });
    await p.setContent(html(g, false), { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: R + 'images/' + g[0], type: 'jpeg', quality: 86 });
    if (pdfDir) { await p.setContent(html(g, true), { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: `${pdfDir}/${g[1]}.jpg`, type: "jpeg", quality: 90 }); } }));
  await b.close(); })();
