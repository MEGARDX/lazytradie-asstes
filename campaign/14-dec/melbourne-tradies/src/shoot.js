// python3 clean.py && node shoot.js → ../melbourne-tradies.png (2000×1125)
const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 2000, height: 1125 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.join(__dirname, 'title.html')); await p.waitForFunction(() => document.body.dataset.ready === '1');
  await p.screenshot({ path: path.join(__dirname, '..', 'melbourne-tradies.png') }); await b.close(); })();
