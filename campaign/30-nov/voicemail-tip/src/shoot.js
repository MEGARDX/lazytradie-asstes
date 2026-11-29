// node shoot.js → ../voicemail-tip-1.png … -3.png (1080×1350) + ../overview.png + ../voicemail-tip-linkedin.pdf
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } }); const out = [];
  for (const s of [1, 2, 3]) { await p.goto('file://' + path.join(__dirname, 'slides.html') + '?s=' + s); await p.waitForFunction(() => document.body.dataset.ready === '1');
    const f = path.join(__dirname, '..', `voicemail-tip-${s}.png`); await p.screenshot({ path: f }); out.push(f); }
  await b.close();
})();
