# "Meet LazyTradie" voice-driven reel (28 Nov)
`lazytradie-meet-reel-9x16.mp4`: 36 s, 1080×1920, 30 fps, −14 LUFS. Script and storyboard were written with the content-principles skill.

- **Opening:** the owner's snow-hook last frame (`Uploads/28 nov/snow-hook-last-frame.webp`). The snowball pops into a white circle that fills the screen (0.45–1.0 s).
  No snap, no whoosh, **no SFX at all** (owner, 28 Nov).
- **Voice:** ElevenLabs "Addison" (`Uploads/28 nov/vo-meet-lazytradie-addison.mp3`), **slowed 7 % with atempo 0.93** (pitch kept), starting at 1.0 s.
  Word timestamps come from faster-whisper (`src/tmp/words.json`, injected into `src/reel.html` from `reel.tpl.html`), and every caption word and graphic keys off them.
- **Music:** Cloudsystem "Street Voyage" (Pixabay) from 10 s, entering at 0.5 s, about 10 dB under the voice, faded at the end.
- **Scenes:** want to win more jobs? → don't chase new leads (magenta strike) → answer the ones already calling you (3 incoming cards) → voicemail (cards grey out)
  → they ring the next tradie on Google (search card, another result lights up) → **sky section**: meet LazyTradie (glass panel over a painted sky; no photo was supplied)
  → Ruby answers calls and texts in your business name → asks, checks your calendar (free slots in mint), books the job (amber)
  → T1 · Auto-book (mint) / T2 · Confirm (amber) / T3 · Emergency (magenta) → you just turn up and do the work → logo, "Free to get started", tagline.
- **Palette:** white main, amber, sky/cyan, magenta, light mint green; navy type. Liquid glass on the cards, search, sky panel, calendar, tiers and pill.

Rebuild: `cd src && ffmpeg -i <vo> -af atempo=0.93 -ar 48000 -ac 1 tmp/vo_slow.wav` → faster-whisper word timestamps → inject → `node render.js tmp/full 0 "" 4`
→ mix (VO at 1.0 s + music from 10 s × 0.075 at 0.5 s) → `./encode.sh`
