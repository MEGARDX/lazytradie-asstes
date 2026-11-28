# SMS-first features reel (28 Nov)
`lazytradie-sms-reel-9x16.mp4`: 23.3 s, 1080×1920, 30 fps, −14 LUFS. Written with the content-principles skill. Mixes fast kinetic words with smooth motion graphics.

- **Opening transition:** the owner's street-light hook ends on a dark frame with a lamp glow at (725, 983), saved as `Uploads/28 nov/streetlight-hook-last-frame.png`.
  This video's first frame recreates that frame, then the glow zooms, stretches into an anamorphic streak and whites out, **landing on the 808 drop at 0.674 s**.
  Put the hook clip straight before it, cut on the frame with the lamp.
- **Music:** Solarflex "Hype Criminal" trap beat (Pixabay, `Uploads/28 nov/…558229.mp3`), from 10.17 s (one beat before the drop) to the end. 89.1 BPM.
  Every change sits on a librosa beat time (`BT` in `src/reel.html`); the logo lands on the final crash (21.46 s).
- **Story:** she texted at 6:42pm → you're still on a roof → Ruby replied at 6:42pm → **the SMS thread** (leak, "only when it rains", suburb, "Thursday 8am?", "perfect 🙏", Booked)
  → not a roofer? → sparkies / plumbers / roofers / chippies / aircon / painters / tilers / landscapers (half-beat background flips) → Ruby works for all of you
  → calls answered · texts replied · web enquiries handled · booked in your calendar · emergencies flagged · quotes & invoices by voice · customers see it live · plugs into your tools (Xero, ServiceM8, Fergus, Stripe)
  → you stay on the roof → she's booked by 6:43pm → logo, tagline, "$0 setup fee · live in minutes · lazytradie.com.au".
- **Facts only:** SMS, calls and web enquiries; live slots and booking; T3 alerts; Copilot quotes and invoices with Stripe links; the customer portal under the tradie's logo; live integrations only.
  No "24/7". Dave's Roofing and the Coburg customer are fictional.

Rebuild: `cd src && ffmpeg -ss 10.17 -i "<song>" -af afade=t=in:st=0:d=0.03 -ar 48000 -ac 2 -t 23.29 tmp/audio.wav && node render.js tmp/full 0 "" 4 && ./encode.sh`
