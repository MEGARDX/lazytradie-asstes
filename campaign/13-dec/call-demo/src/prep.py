# python3 prep.py → data.js (audio envelope at 100 Hz + word timings for each line, from measured speech gaps)
import numpy as np, wave, json, subprocess, os
os.makedirs('tmp', exist_ok=True)
SRC = '../../../../Uploads/uk/call-demo-gemma-clive.mp3'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-ac', '1', '-ar', '16000', 'tmp/a.wav'], check=True)
w = wave.open('tmp/a.wav'); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768
h = sr // 100; env = np.array([np.sqrt((x[i*h:(i+1)*h]**2).mean()) for i in range(len(x)//h)])
env = np.clip(env / np.percentile(env[env > 0.01], 95), 0, 1.2)
# phrase windows (s) from silencedetect at -36 dB / 0.12 s; speaker g = Gemma (AI), c = Clive (caller, lower pitch)
LINES = [
 ('g', [(0.14, 0.75, "Morning,"), (1.105, 3.055, "Harrison Plumbing and Heating,"), (3.26, 3.98, "Gemma speaking."), (4.75, 5.76, "How can I help?")]),
 ('c', [(6.31, 6.90, "Oh, hi."), (7.02, 7.94, "My boiler's stopped working,"), (8.13, 9.595, "there's no hot water at all.")]),
 ('g', [(10.50, 11.117, "Oh no,"), (11.28, 12.417, "sorry to hear that."), (13.13, 16.85, "Is it a combi boiler, and is it showing any error code on the front?")]),
 ('c', [(17.58, 18.27, "Erm,"), (18.557, 19.594, "it's a combi,"), (19.82, 20.217, "yeah."), (20.66, 23.047, "It's flashing F28, I think.")]),
 ('g', [(23.95, 28.31, "Okay, that's usually an ignition fault, so we'll want an engineer to take a look."), (28.79, 31.43, "I've got tomorrow morning between eight and ten,"), (31.66, 32.22, "would that work?")]),
 ('c', [(32.757, 32.93, "Yeah,"), (33.81, 34.43, "perfect.")]),
 ('g', [(34.67, 35.17, "Lovely."), (35.25, 35.88, "Can I take your postcode?")]),
]
lines = []
for who, ph in LINES:
    words = []
    for a, b, txt in ph:
        ws = txt.split(); wt = np.array([len(s) + 2 for s in ws], float); c = np.concatenate([[0], np.cumsum(wt)]) / wt.sum()
        words += [{'w': s, 't0': round(a + (b - a) * c[i], 3), 't1': round(a + (b - a) * c[i+1], 3)} for i, s in enumerate(ws)]
    lines.append({'who': who, 't0': ph[0][0], 't1': ph[-1][1], 'words': words})
open('data.js', 'w').write('window.D=' + json.dumps({'env': [round(float(v), 3) for v in env], 'lines': lines}) + ';\n')
print('lines', len(lines), 'env', len(env))
