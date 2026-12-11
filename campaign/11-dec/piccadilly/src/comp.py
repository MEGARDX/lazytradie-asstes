# python3 comp.py → ../piccadilly-billboard.png
# Swaps the flat AI phone on the generated Piccadilly billboard for the rendered mockup (tmp/phone.png),
# adds a contact shadow on the plinth, matches grain/softness, and inpaints the Gemini sparkle.
import numpy as np, cv2
from PIL import Image, ImageFilter
ROOT='../../../../'
bg=Image.open(ROOT+'Uploads/uk/piccadilly-billboard-raw.webp').convert('RGB')
ph=Image.open('tmp/phone.png'); ph=ph.crop(ph.getbbox())
W=152; H=round(ph.height*W/ph.width)
ph=ph.resize((W*2,H*2),Image.LANCZOS).resize((W,H),Image.LANCZOS).filter(ImageFilter.GaussianBlur(.45))
x0=650-W//2; y0=1297-H
# soft shadow: on arm (right of phone) + contact on plinth
sh=Image.new('L',bg.size,0); a=np.array(ph.split()[3])
m=Image.new('L',bg.size,0); m.paste(Image.fromarray(a),(x0+10,y0+6)); sh=Image.fromarray(np.maximum(np.array(sh),np.array(m)))
sh=sh.filter(ImageFilter.GaussianBlur(9))
c=Image.new('L',bg.size,0); cv=np.array(c)
cv2.ellipse(cv,(x0+W//2+6,1297),(W//2+10,7),0,0,360,255,-1); c=Image.fromarray(cv).filter(ImageFilter.GaussianBlur(5))
dark=np.clip(np.array(sh)*.32+np.array(c)*.45,0,255)/255.
b=np.array(bg).astype(float); b*= (1-dark[...,None]*.85)
out=Image.fromarray(b.clip(0,255).astype(np.uint8))
out.paste(ph,(x0,y0),ph)
o=np.array(out).astype(float)
# film grain to match the photo, only inside the phone
rng=np.random.default_rng(3); g=rng.normal(0,4.2,o.shape[:2])[...,None]
mask=np.zeros(o.shape[:2]); mask[y0:y0+H,x0:x0+W]=np.array(ph.split()[3])/255.
o+=g*mask[...,None]
o=o.clip(0,255).astype(np.uint8)
# Gemini sparkle (bottom-right)
bgr=cv2.cvtColor(o,cv2.COLOR_RGB2BGR)
yy,xx=np.mgrid[:bgr.shape[0],:bgr.shape[1]]; mk=np.zeros(bgr.shape[:2],np.uint8)
for cx,cy,R in [(1540,1920,32),(1497,1895,20)]:
    mk|=(((np.abs(xx-cx)/R)**(2/3)+(np.abs(yy-cy)/R)**(2/3))<=1).astype(np.uint8)*255
mk=cv2.dilate(mk,np.ones((7,7),np.uint8))
bgr=cv2.inpaint(bgr,mk,7,cv2.INPAINT_TELEA)
cv2.imwrite('../piccadilly-billboard.png',bgr)
