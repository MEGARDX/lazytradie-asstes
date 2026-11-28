# Shutter reel (28 Nov)
`lazytradie-shutter-reel-9x16.mp4`: 12.1 s, 1080×1920, 30 fps, −14 LUFS. Written with the content-principles skill.

- **0–2 s:** the owner's shutter-hook last frame (`Uploads/28 nov/shutter-hook-last-frame.webp`) held with a slow push-in and handheld drift.
  A crack of amber light runs along the **top-left → bottom-right diagonal**, then the two halves slide apart like the shutter opening, **on the first 808 at 2.00 s**.
- **2–12.1 s:** trap-energy motion graphics: Inter Tight Black caps, punch zooms and shakes on every 808, navy base with amber / white flips, liquid-glass chips.
  7:00am. → shutter's up. → phone's going off (3 calls · 2 texts) → hands full. → Ruby's got it. → answered / booked / texted back / in your calendar /
  emergency flagged / confirmation emailed (one per half beat) → you didn't pick up once. → open for business. → logo + tagline.
- **Music:** vaitsez rap type beat (Pixabay, `Uploads/28 nov/vaitsez-rap-rap-type-beat-564500.mp3`) from 10.16 s, so its first 808 (12.16 s) lands on the split.
  71.8 BPM; the video ends on a bar line (song 22.26 s) so it loops cleanly.
- Ruby features only (calls, SMS, booking, calendar, T3 alerts, email confirmation). No 24/7, no Copilot claims.

Rebuild: `cd src && ffmpeg -ss 10.16 -i "<song>" -af "afade=t=in:st=0:d=0.03,afade=t=out:st=12.02:d=0.08" -ar 48000 -ac 2 -t 12.1 tmp/audio.wav && node render.js tmp/full 0 "" 4 && ./encode.sh`
