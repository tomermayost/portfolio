// Render the share images (og-he.jpg, og-en.jpg, 1200×630) on the site's circuit-board background.
// Run with the dev dependencies installed: node scripts/gen-og.mjs [output folder, default public]
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import sharp from 'sharp';

const outDir = process.argv[2] ?? 'public';
const pcb = `data:image/svg+xml;base64,${readFileSync('public/images/bg/pcb.svg').toString('base64')}`;
const copy = {
  he: { dir: 'rtl', name: 'תומר מיוסט', other: 'Tomer Mayost', lines: ['תוכנה לעסק שלך,', 'בנויה לפי'], accent: 'הסטנדרטים של הייטק.', tag: 'פיתוח תוכנה לעסקים' },
  en: { dir: 'ltr', name: 'Tomer Mayost', other: 'תומר מיוסט', lines: ['Software for your business,', 'built to'], accent: 'high-tech standards.', tag: 'Software for businesses' },
};

const page = (c) => `<!doctype html><html dir="${c.dir}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans+Hebrew:wght@400;600;700&display=block" rel="stylesheet">
<style>
  html,body{margin:0;width:1200px;height:630px;overflow:hidden;background:#0a0c0f;font-family:'IBM Plex Sans Hebrew',sans-serif;color:#e8ecef}
  body{background-image:radial-gradient(ellipse 50% 60% at ${c.dir === 'rtl' ? '95%' : '5%'} 0%,rgba(124,242,154,.12),transparent 70%),url("${pcb}");background-size:auto,1200px 1200px;background-position:0 0,center -250px;position:relative}
  .wrap{position:absolute;inset:0;padding:78px 86px;display:flex;flex-direction:column}
  .brand{display:flex;align-items:center;gap:22px;font-size:30px;font-weight:600}
  .prompt{font-family:'IBM Plex Mono',monospace;color:#7cf29a;font-weight:500}
  .other{font-family:'IBM Plex Mono',monospace;font-size:24px;font-weight:400;color:#8c96a0}
  h1{margin:auto 0 0;font-size:66px;line-height:1.12;font-weight:700;letter-spacing:-.02em}
  h1 span{display:block}.acc{color:#7cf29a}
  .tag{margin-top:34px;display:flex;align-items:center;gap:12px;font-size:24px;color:#c9d0d7}
  .tag i{width:12px;height:12px;border-radius:50%;background:#7cf29a;box-shadow:0 0 0 5px rgba(124,242,154,.18)}
  ${c.dir === 'ltr' ? '.tag{font-family:"IBM Plex Mono",monospace}' : ''}
</style></head><body><div class="wrap">
  <div class="brand"><span class="prompt" dir="ltr">&gt;_</span><span>${c.name}</span><span class="other">· ${c.other}</span></div>
  <h1>${c.lines.map((l) => `<span>${l}</span>`).join('')}<span class="acc">${c.accent}</span></h1>
  <div class="tag"><i></i>${c.tag}</div>
</div></body></html>`;

const browser = await chromium.launch();
for (const [locale, c] of Object.entries(copy)) {
  const p = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await p.setContent(page(c), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const png = await p.screenshot();
  await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toFile(`${outDir}/og-${locale}.jpg`);
  await p.close();
}
await browser.close();
