# "Let's do your maths." reel (28 Nov)
`lazytradie-maths-reel-9x16.mp4`: 24 s, 1080×1920, 30 fps, −14 LUFS. The storyboard v2 was written with the content-principles skill.
**Not a sales pitch:** "we know you miss them, you're not ignoring them, you're up a ladder. let's fix it, together." No CTA, no price.

- **Opening:** 0–1 s pure black (the owner's hook cuts in here). Then "yeah. you're in the right place." types on black, followed by "let's do your maths." Silent until 3.2 s.
- **Music:** Sub Clair hip-hop (Pixabay, `Uploads/28 nov/sub_clair-hip-hop-564209.mp3`), 107.7 BPM (beat 0.5554 s). It's cut in at its breakdown (song 48.948 s, a bar line),
  entering at 3.2 s, so **the song's full return (62.276 s) lands on the black → warm-white switch at 16.53 s**. Every text change sits on a beat.
- **Beats:** 3 missed calls a day (cards) → 15 a week (15 glass tiles) → if 1 in 3 was a real job (5 tiles go amber) → at $400 a job →
  **$2,000 a week**, sitting in your voicemail → you're not ignoring them → you're up a ladder / drill in one hand →
  text "hey mate, can you come thursday?" at 2:14pm → you saw it at 9:40pm (the clock spins) → "all good mate, found someone 👍" / they'd already booked someone else →
  **switch to light** → what if it got answered at 2:14pm? → "Thursday 9am works. See you then 👍", 2:14pm, answered by Ruby → while you kept working →
  let's fix it. together. → logo + "Stress about work, not bookings."
- **The maths is "if" maths** (3 calls/day, 1 in 3 a job, $400 a job), so it isn't a claimed statistic. Change it in `src/reel.html` if the owner wants different numbers.
- **Look:** a hybrid of kinetic words (Outfit) and small motion graphics. Dark `#0B0F17` → warm white `#FFF8F0`, with sky `#2AA8F2`, magenta `#E0218A` and amber `#F5A623` accents, and liquid glass on the cards, tiles and threads.

Rebuild: `cd src && ffmpeg -ss 48.948 -t 20.8 -i "<song>" -af "afade=t=in:st=0:d=0.04,afade=t=out:st=19.6:d=1.2,adelay=3200|3200,apad=pad_dur=1" -ar 48000 -ac 2 -t 24 tmp/audio.wav && node render.js tmp/full 0 "" 4 && ./encode.sh`
