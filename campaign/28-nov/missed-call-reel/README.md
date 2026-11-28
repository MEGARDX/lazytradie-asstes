# "Another missed call." motion-graphics half (28 Nov)
`missed-call-graphics-9x16.mp4`: 21.5 s, 1080×1920, 30 fps, −14 LUFS.
This is the second half of an anticipation-hook reel. The owner puts a **licensed** trick-shot clip (Pexels/Pixabay/Envato or self-filmed) in front
and cuts it just before the shot lands. This video **opens with a blue/magenta/amber colour-bar swipe** so that cut reads as a transition.

- **Music only:** the trap beat (`Uploads/19 Nov/vaitsez-trap-trap-beat-595800.mp3`) from its drop at 33.70 s, so the drop hits on the cut. Faded out at the end.
  The owner said no ring or notification sounds.
- **Look:** white, blue `#2F6BFF`, magenta `#E0218A`, amber `#F5A623`, navy type, Inter Tight Black. Flat: no glow, no 3D.
- **Every cut is on the beat grid:** bar = 3.735 s, beat = 0.934 s.
  0 s swipe → "Another missed call." → phone with 3 missed calls → 4.67 s blue "Every call deserves an answer." → 7.47 s "Ruby answers." chat + booking
  → 11.2 s "Answer every call / Capture the job / Book it in." checklist → 14.77 s magenta "Stop losing jobs to voicemail." → 18.7 s logo + tagline.
- Claims are real features only (answers, captures details, checks live slots, books into the calendar). No "24/7", no price.

Rebuild: `cd src && node render.js tmp/full 0 "" 4 && ffmpeg -ss 33.70 -t 21.5 -i "<trap beat>" -af "afade=t=out:st=20.2:d=1.3" -ar 48000 -ac 2 tmp/audio.wav && ./encode.sh`
