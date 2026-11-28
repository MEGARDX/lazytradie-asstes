# Admin Copilot kinetic reel (28 Nov)
`lazytradie-copilot-kinetic-9x16.mp4`: 9.4 s, 1080×1920, 30 fps, −14 LUFS.
**Audio is only the owner's own phone recording** (`Hooks CLip/kinetic video reference audo.mp3`): kitchen-plate hits, ending with a plate
that broke during recording. No music. A natural echo tail of the break lets the end card hold (6.9 → 9.4 s).

| Hit (s) | Word | Background | Glass chip |
|---|---|---|---|
| 0–0.65 | (orb + "hey copilot…" types in the silence) | white | mic pill |
| 0.650 | say it. | white | "quote mrs patel for a switchboard upgrade" types across the 1.4 s gap |
| 2.049 | quoted. | amber | draft ready · tap to send |
| 2.699 | invoiced. | white | stripe pay link added |
| 3.349 | booked. | sky blue | tue 8:00am · patel |
| 3.924 | scheduled. (letter drop) | white | 3 jobs · wednesday |
| 4.545 | noted. | magenta | job notes saved |
| 5.137 | found. | white | mrs patel · 2 past jobs |
| 5.683 | you confirm. | white | "confirm" button gets tapped |
| 6.252 crack / 6.670 shards | **admin.** cracks, shakes, then shatters | white | |
| 6.93 | LazyTradie logo · "admin copilot" · "run your business by voice." | white | |

- **Style:** the series' kinetic look (Outfit SemiBold lowercase, one word per hit, background flips). White main, amber `#F5A623`,
  sky blue `#2AA8F2`, magenta `#E0218A`, navy type. Liquid-glass chips (owner's liquid-glass-web skill) over small colour auras.
- **Facts:** quotes, invoices with Stripe pay links, bookings, scheduling, job notes, finding jobs and customers, all by voice.
  Nothing reaches a customer until the tradie taps confirm (hence "draft ready · tap to send" and "you confirm.").
  Mrs Patel is a fictional demo customer.

Rebuild: audio = `ffmpeg … highpass + echo tail of 6.2–6.93 s` (see the git log for the exact command) → `cd src && node render.js tmp/full 0 "" 4 && ./encode.sh`
