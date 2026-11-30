// Builds diagrams/aaronz-ready-homes-flows.pdf: the advanced flow for ready-home commissions, on one landscape A4 page (the manual flow was dropped on 2026-11-29).
// The pages are laid out here in HTML (large type, one timeline per page), not from the Excalidraw PNGs. Run: node diagrams/export-ready-homes-pdf.cjs
const { chromium } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const font = fs.readFileSync(path.join(__dirname, '../assets/vendor/inter-latin-opsz-normal.woff2')).toString('base64');

const start = {label: 'MOU signed', big: '2 cheques', text: 'The buyer gives an 8% deposit cheque and a 2% commission cheque. Neither can be cashed.'};
const flows = [
  {tone: 'fix', name: 'Advanced flow',
    lead: 'The 2% cheque stays with the broker. The broker uploads a photo of it and AI checks it.',
    steps: [start,
      {label: 'Payout 1', big: '50%', text: 'The broker uploads a photo of the 2% cheque and the signed MOU. AI checks them.', mark: true},
      {label: 'Payout 2', big: '15%', text: 'The bank\'s final offer letter is uploaded and checked.'},
      {label: 'Payout 3', big: '15%', text: 'The transfer booking is uploaded and checked.'},
      {label: 'Payout 4', big: '20%', text: 'After the transfer-day swap, the broker brings the manager\'s cheque to AaronzPay.', mark: true}],
    track: [[4, 'Stays with the broker', 'mark'], [1, 'Back to the buyer', '']],
    callTitle: 'No cheque pickup, no delivery',
    call: 'The broker uploads everything from a phone. After the transfer they bring the manager\'s cheque to AaronzPay and collect the last 20%.',
    facts: ['The 2% cheque and the manager\'s cheque are both written to the finance partner.', 'Each brokerage signs up once: an agreement online, plus one security cheque or direct debit mandate.', 'AaronzPay does not hold the cheque, so it relies on the brokerage\'s signed undertaking.']},
];

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const page = (f, i) => `<section class="${f.tone}">
<header><span class="brand">Aaronz<b>Pay</b></span><span>Ready homes commission${flows.length > 1 ? ` &middot; ${i + 1} of ${flows.length}` : ''}</span></header>
<div class="head"><h1>${esc(f.name)}</h1>${f.tag ? `<span class="tag">${esc(f.tag)}</span>` : ''}</div>
<p class="lead">${esc(f.lead)}</p>
<ol class="steps">${f.steps.map((s, n) => `<li class="${s.mark ? 'mark' : ''}${n ? '' : ' first'}"><p class="label">${esc(s.label)}</p><p class="big">${esc(s.big)}</p><p class="text">${esc(s.text)}</p></li>`).join('')}</ol>
<p class="rowlabel">Where the 2% cheque is</p>
<div class="track">${f.track.map(([span, label, cls]) => `<span class="${cls}" style="grid-column:span ${span}">${esc(label)}</span>`).join('')}</div>
<div class="bottom"><article class="call"><h2>${esc(f.callTitle)}</h2><p>${esc(f.call)}</p></article><ul class="facts">${f.facts.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
<footer>Internal working draft &middot; 30 November 2026</footer></section>`;

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>AaronzPay: ready homes commission flows</title><style>
@font-face{font-family:'Inter';src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:100 900}
@page{size:A4 landscape;margin:0}
*{box-sizing:border-box;margin:0}
body{font-family:'Inter','Helvetica Neue',sans-serif;font-optical-sizing:auto;color:#0f1110;-webkit-font-smoothing:antialiased}
section{--c:#cf4000;--tint:#fdf1ea;width:297mm;height:210mm;padding:13mm 16mm 0;position:relative;page-break-after:always}
section.fix{--c:#1f6b4a;--tint:#eef4f0}
section:last-child{page-break-after:auto}
header{display:flex;justify-content:space-between;font-size:9pt;color:#8e938f}
.brand{font-weight:700;color:#0f1110;font-size:11pt}.brand b{color:#6CADDF}
.head{display:flex;align-items:center;gap:5mm;margin-top:9mm}
h1{font-size:34pt;font-weight:650;letter-spacing:-.025em;line-height:1}
.tag{font-size:9pt;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#fff;background:var(--c);padding:1.5mm 3mm;border-radius:10mm}
.lead{margin-top:3.5mm;font-size:14pt;color:#5d625f}
.steps{list-style:none;padding:0;display:grid;grid-template-columns:repeat(5,1fr);gap:4mm;margin-top:9mm}
.steps li{background:#f5f5f2;border-radius:3mm;padding:5mm 5mm 5.5mm;height:53mm;border-top:1.2mm solid #d9d9d4}
.steps li.first{background:#fff;border:.3mm solid #d9d9d4;border-top:1.2mm solid #0f1110}
.steps li.mark{border-top-color:var(--c)}
.label{font-size:8.5pt;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#5d625f}
.big{font-size:26pt;font-weight:650;letter-spacing:-.02em;margin-top:2.5mm;font-variant-numeric:tabular-nums}
.steps li.first .big{font-size:20pt;margin-top:4mm}
.text{font-size:10.5pt;line-height:1.35;color:#2b2f2d;margin-top:2.5mm}
.rowlabel{margin-top:8mm;font-size:8.5pt;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#5d625f}
.track{display:grid;grid-template-columns:repeat(5,1fr);gap:4mm;margin-top:2.5mm}
.track span{font-size:10.5pt;font-weight:600;padding:3.2mm 3mm;white-space:nowrap;border-radius:10mm;background:#f5f5f2;color:#2b2f2d;text-align:center}
.track span.mark{background:var(--tint);color:var(--c)}
.bottom{display:grid;grid-template-columns:3fr 2fr;gap:8mm;margin-top:9mm;align-items:start}
.call{background:var(--c);color:#fff;border-radius:3mm;padding:6mm 7mm}
.call h2{font-size:17pt;font-weight:650;letter-spacing:-.015em}
.call p{font-size:11.5pt;line-height:1.4;margin-top:2.5mm;opacity:.95}
.facts{list-style:none;padding:0;font-size:10.5pt;line-height:1.4;color:#2b2f2d}
.facts li{padding:2.6mm 0;border-top:.3mm solid #d9d9d4}.facts li:first-child{border-top:0;padding-top:1mm}
footer{position:absolute;left:16mm;bottom:8mm;font-size:8pt;color:#8e938f}
</style></head><body>${flows.map(page).join('\n')}</body></html>`;

(async () => {
  const browser = await chromium.launch();
  try {
    const p = await browser.newPage({viewport: {width: 1123, height: 794}});
    await p.setContent(html, {waitUntil: 'load'});
    await p.evaluate(() => document.fonts.ready);
    const problems = await p.evaluate(() => [...document.querySelectorAll('section')].flatMap((s, i) => {
      const limit = s.querySelector('footer').getBoundingClientRect().top - 4;
      const low = [...s.children].filter(c => c.tagName !== 'FOOTER' && c.getBoundingClientRect().bottom > limit).map(c => `page ${i + 1}: ${c.className || c.tagName} runs into the footer`);
      const tall = [...s.querySelectorAll('.steps li')].filter(li => li.scrollHeight > li.clientHeight + 1).map(li => `page ${i + 1}: step "${li.querySelector('.label').textContent}" overflows its card`);
      const wrapped = [...s.querySelectorAll('.track span')].filter(t => t.scrollWidth > t.clientWidth + 1).map(t => `page ${i + 1}: track label "${t.textContent}" is too wide`);
      return [...low, ...tall, ...wrapped];
    }));
    if (problems.length) throw new Error(problems.join('; '));
    const out = path.join(__dirname, 'aaronz-ready-homes-flows.pdf');
    await p.pdf({path: out, format: 'A4', landscape: true, printBackground: true, preferCSSPageSize: true});
    console.log('Wrote ' + out);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
