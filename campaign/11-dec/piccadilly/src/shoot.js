// node shoot.js → tmp/phone.png (transparent phone mockup, 3x)
const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 640, height: 1060 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.join(__dirname, 'phone.html')); await p.waitForFunction(() => document.body.dataset.ready === '1'); await p.waitForTimeout(300);
  require('fs').mkdirSync(path.join(__dirname,'tmp'),{recursive:true});
  await p.screenshot({ path: path.join(__dirname, 'tmp', 'phone.png'), omitBackground: true }); await b.close(); })();
