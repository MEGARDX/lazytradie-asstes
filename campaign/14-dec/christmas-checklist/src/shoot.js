// node shoot.js → ../01-cover.png … ../06-cta.png (1080×1350) + ../overview.png
const { chromium } = require('playwright'); const path = require('path'); const { execFileSync } = require('child_process');
const NAMES = ['01-cover', '02-invoices', '03-chase', '04-the-gap', '05-week-one', '06-cta'];
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.join(__dirname, 'slides.html')); await p.waitForFunction(() => document.body.dataset.ready === '1');
  for (let i = 0; i < NAMES.length; i++) await (await p.$('#s' + (i + 1))).screenshot({ path: path.join(__dirname, '..', NAMES[i] + '.png') });
  await b.close();
  execFileSync('python3', ['-c', `
from PIL import Image
ims=[Image.open('${path.join(__dirname, '..')}/'+n+'.png').resize((360,450)) for n in ${JSON.stringify(NAMES)}]
W=Image.new('RGB',(360*3+40,450*2+30),(230,228,222))
for i,im in enumerate(ims): W.paste(im,(10+(i%3)*370,10+(i//3)*460))
W.save('${path.join(__dirname, '..')}/overview.png')`]);
})();
