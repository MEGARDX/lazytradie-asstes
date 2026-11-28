# "It's an emergency." motion-graphics half (28 Nov), part 2
`emergency-graphics-9x16.mp4`: 21.5 s, 1080×1920, 30 fps, −14 LUFS. Same series, beat grid and trap beat as `../missed-call-reel/`.
The owner's hook clip ends in fire and smoke, so this **opens on full-frame flame that burns away** (a noise dissolve with a glowing edge, 0–0.72 s).
Cut the hook clip at the fire and put this straight after it, with no transition in between.

- **Palette:** red `#E3242B`, orange `#FF6B1A`, flame amber `#FFB020` on warm white `#FFF7F2`, navy type. Music only, no ring SFX.
- **Story:** "It's an emergency." → Ruby on a live call ("sparks coming out of my switchboard"), `T3 · EMERGENCY` tag and safety advice
  → red "Ruby knows what's urgent." → "Skips the queue." emergency booking (name, address, what's happening) and "Alert sent to you · Call back now"
  → "Calls. Texts. Web enquiries." checklist → orange "Don't let an emergency hit voicemail." → logo.
- **Facts (Tiers/README.md):** T3 skips the normal booking flow, takes name, address and what's happening, gives the tradie's own safety advice,
  and alerts the tradie straight away. Ruby answers calls, SMS and web enquiries, and bookings get an email confirmation.
  **Ruby does not answer emails**, so email appears only as "Confirmation emailed". No "24/7", no callback time promised.
- Demo customer: Sarah M., 14 Hope St, Brunswick (fictional). Business: Turner Electrical (demo account).

Rebuild: `cd src && cp ../../missed-call-reel/src/tmp/audio.wav tmp/ && node render.js tmp/full 0 "" 4 && ./encode.sh`
