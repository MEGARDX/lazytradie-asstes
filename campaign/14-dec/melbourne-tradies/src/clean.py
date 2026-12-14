# python3 clean.py → img/photo.png (owner's photo with the Gemini sparkle inpainted out)
import cv2, numpy as np
im = cv2.imread('../../../../Uploads/14 dec/melbourne-tradies-raw.webp')
h, w = im.shape[:2]; yy, xx = np.mgrid[0:h, 0:w]; m = np.zeros((h, w), np.uint8)
for cx, cy, R in [(1912, 1037, 21)]:
    m[(np.abs(xx - cx) / R) ** (2 / 3) + (np.abs(yy - cy) / R) ** (2 / 3) <= 1] = 255
m = cv2.dilate(m, np.ones((7, 7), np.uint8))
out = cv2.inpaint(im, m, 6, cv2.INPAINT_TELEA).astype(np.float32)
rng = np.random.default_rng(3); n = rng.normal(0, 7, (h, w, 1)).astype(np.float32)   # pavement grain over the patch
mk = (cv2.GaussianBlur(m, (9, 9), 0) / 255.0)[..., None]
cv2.imwrite('img/photo.png', np.clip(out + n * mk, 0, 255).astype(np.uint8))
