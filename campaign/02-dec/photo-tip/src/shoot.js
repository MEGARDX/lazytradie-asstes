// node shoot.js → ../photo-tip-1..4.png (1080×1350) + ../overview.png + ../photo-tip-linkedin.pdf
const { chromium } = require('playwright'); const path = require('path'); const { execSync } = require('child_process');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const s of [1, 2, 3, 4]) { await p.goto('file://' + path.join(__dirname, 'slides.html') + '?s=' + s); await p.waitForFunction(() => document.body.dataset.ready === '1');
    await p.screenshot({ path: path.join(__dirname, '..', `photo-tip-${s}.png`) }); }
  await b.close();
  execSync(`python3 -c "from PIL import Image\nims=[Image.open('../photo-tip-%d.png'%i).convert('RGB') for i in (1,2,3,4)]\ns=Image.new('RGB',(1080*4+100,1390),'#EEE')\n[s.paste(im,(20+i*1100,20)) for i,im in enumerate(ims)]\ns.save('../overview.png')\nims[0].save('../photo-tip-linkedin.pdf',save_all=True,append_images=ims[1:],resolution=150)"`, { cwd: __dirname });
})();
