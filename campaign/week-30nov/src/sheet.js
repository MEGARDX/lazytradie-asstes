// node sheet.js → tmp/sheet-<day>.jpg: one mid-beat still per beat, for a quick visual check of all 7 days
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const d of ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']) {
    await p.goto('file://' + path.join(__dirname, 'reel.html') + '?v=' + d); await p.waitForFunction(() => document.body.dataset.ready === '1');
    const ts = await p.evaluate(() => { let acc = 0; return DAYS[new URLSearchParams(location.search).get('v')].beats.map(x => { const s = acc; acc += x.n; return (s + x.n * .8) * DAYS[new URLSearchParams(location.search).get('v')].B; }); });
    for (let i = 0; i < ts.length; i++) { await p.evaluate(t => renderAt(t), ts[i]); await p.screenshot({ path: path.join(__dirname, 'tmp', `s-${d}-${i}.jpg`), type: 'jpeg', quality: 60 }); }
  }
  await b.close();
})();
