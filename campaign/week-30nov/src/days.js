// Week of Mon 30 Nov – Sun 6 Dec 2026. One config per day; reel.html?v=<day> renders it.
// song/ss = track + start (s); B = beat (s). Each beat: n = length in beats, bg/fg colours, h = headline (HTML), h2 = second line at half the beat,
// c = component (chip | card | rows | type | steps | invoice | button | pills), end = end card. Facts: CLAUDE.md product list only. No 24/7.
const A = '#F5A623', S = '#2AA8F2', M = '#E0218A', G = '#5FD8A0', N = '#0D1B2A', W = '#fff';
const TRAP = 'Uploads/19 Nov/vaitsez-trap-trap-beat-595800.mp3', SOLAR = 'Uploads/28 nov/solarflex-hype-criminal-trap-beat-558229.mp3',
  RAP = 'Uploads/28 nov/vaitsez-rap-rap-type-beat-564500.mp3', SUB = 'Uploads/28 nov/sub_clair-hip-hop-564209.mp3', CLOUD = 'Uploads/28 nov/cloudsystem-street-voyage-409907.mp3';
window.DAYS = {
  mon: { title: 'Mon 30 Nov · 4 calls on the tools', song: TRAP, ss: 33.70, B: .9338, punch: true, beats: [
    { n: 1, bg: N, fg: A, h: 'monday.', size: 220 },
    { n: 1, bg: N, fg: W, h: '9:14am.', size: 230 },
    { n: 1, bg: N, fg: W, h: '4 calls.', size: 220, c: { type: 'chip', icon: 'ph-phone-x', color: M, text: "you're up a ladder" } },
    { n: 1, bg: W, fg: N, h: `Ruby's got<br><span style="color:${S}">all 4.</span>`, size: 170 },
    { n: 4, bg: W, fg: N, h: 'booked.', size: 150, top: 300, c: { type: 'rows', stagger: 1, items: [
      { pill: 'T1', pc: G, text: 'Tue 8am · power point' }, { pill: 'T1', pc: G, text: 'Tue 1pm · smoke alarm' },
      { pill: 'T1', pc: G, text: 'Wed 9am · ceiling fan' }, { pill: 'T2', pc: A, text: 'Switchboard · you confirm' }] } },
    { n: 2, bg: A, fg: N, h: 'start the week', h2: 'booked.', size: 140 },
    { n: 3, end: true, line: '14 days free · $0 setup · no lock-in' }] },

  tue: { title: 'Tue 1 Dec · summer starts today', song: SOLAR, ss: 10.17, B: .6733, beats: [
    { n: 1, bg: W, fg: N, h: '1 december.', size: 150 },
    { n: 2, bg: S, fg: W, h: "summer's<br>here.", size: 210 },
    { n: 1, bg: W, fg: N, h: 'so are the', size: 160 },
    { n: 1, bg: A, fg: N, h: 'aircon calls.', size: 150 },
    { n: 3, bg: W, fg: N, h: 'incoming.', size: 140, top: 320, c: { type: 'rows', stagger: 1, items: [
      { icon: 'ph-snowflake', pc: S, text: 'Aircon not cooling' }, { icon: 'ph-fan', pc: S, text: 'Ceiling fan install' }, { icon: 'ph-lightning', pc: M, text: 'Pool pump tripping power' }] } },
    { n: 1, bg: N, fg: W, h: "you can't", size: 190 },
    { n: 1, bg: N, fg: W, h: 'answer them all.', size: 130 },
    { n: 1, bg: W, fg: S, h: 'Ruby can.', size: 220 },
    { n: 3, bg: W, fg: N, h: 'sorted.', size: 150, top: 320, c: { type: 'rows', stagger: 1, items: [
      { pill: 'T1', pc: G, text: 'Wed 8am · aircon service' }, { pill: 'T1', pc: G, text: 'Thu 10am · ceiling fan' }, { pill: 'T2', pc: A, text: 'Split system · you confirm' }] } },
    { n: 2, bg: M, fg: W, h: 'busiest season.', h2: 'handled.', size: 130 },
    { n: 4, end: true, line: 'Stay on the tools this summer.' }] },

  wed: { title: 'Wed 2 Dec · not every job is the same', song: TRAP, ss: 63.58, B: .9338, punch: true, beats: [
    { n: 1, bg: N, fg: W, h: 'not every job', size: 150 },
    { n: 1, bg: N, fg: A, h: 'is the same.', size: 160 },
    { n: 2, bg: W, fg: N, h: 'power point swap?', h2: `<span style="color:#2E9E6B">booked.</span>`, size: 100, c: { type: 'chip', icon: 'ph-check-circle', color: G, text: 'T1 · Auto-book' } },
    { n: 2, bg: W, fg: N, h: 'switchboard upgrade?', h2: `<span style="color:#C98208">sent to you.</span>`, size: 92, c: { type: 'chip', icon: 'ph-hand-tap', color: A, text: 'T2 · Confirm' } },
    { n: 2, bg: W, fg: N, h: 'sparking powerpoint?', h2: `<span style="color:${M}">you're alerted.</span>`, size: 92, c: { type: 'chip', icon: 'ph-siren', color: M, text: 'T3 · Emergency' } },
    { n: 1, bg: S, fg: W, h: 'you set<br>the rules.', size: 190 },
    { n: 1, bg: W, fg: N, h: `Ruby<br><span style="color:${S}">follows them.</span>`, size: 170 },
    { n: 3, end: true, line: 'Job tiers, built in.' }] },

  thu: { title: 'Thu 3 Dec · invoice by voice', song: RAP, ss: 12.16, B: .838, punch: true, beats: [
    { n: 1, bg: N, fg: W, h: 'invoice', size: 230 },
    { n: 1, bg: N, fg: A, h: 'by voice.', size: 230 },
    { n: 2, bg: W, fg: N, h: 'say it.', size: 170, top: 420, c: { type: 'type', icon: 'ph-microphone', color: A, text: '"invoice mrs patel for the hot water job"' } },
    { n: 2, bg: W, fg: N, h: 'done.', size: 170, top: 330, c: { type: 'invoice', no: 'Invoice #1042', who: 'Mrs Patel · hot water', amt: '$480.00', foot: 'Stripe pay link added' } },
    { n: 1, bg: W, fg: N, h: `you tap<br><span style="color:${M}">confirm.</span>`, size: 160, top: 380, c: { type: 'button', text: 'Confirm & send' } },
    { n: 1, bg: S, fg: W, h: 'sent.', size: 260 },
    { n: 1, bg: N, fg: W, h: 'no laptop.', size: 190 },
    { n: 1, bg: N, fg: A, h: 'no 9pm admin.', size: 150 },
    { n: 3, end: true, line: 'Admin Copilot · run it by voice' }] },

  fri: { title: "Fri 4 Dec · where's my tradie?", song: SUB, ss: 62.276, B: .5554, beats: [
    { n: 2, bg: W, fg: N, h: "where's my", size: 180 },
    { n: 2, bg: W, fg: M, h: 'tradie?', size: 240 },
    { n: 3, bg: N, fg: W, h: 'the text you get', h2: 'every single day.', size: 120 },
    { n: 7, bg: W, fg: N, h: 'now they can see it.', size: 104, top: 300, c: { type: 'steps', stagger: 1.5, brand: 'Turner Electrical', items: ['Booked · Tue 9am', 'On the way', 'On site', 'Job done'] } },
    { n: 2, bg: S, fg: W, h: 'live.', size: 260 },
    { n: 2, bg: W, fg: N, h: `under <span style="color:${A}">your</span> logo.`, size: 140 },
    { n: 2, bg: A, fg: N, h: 'less chasing.', size: 160 },
    { n: 4, end: true, line: 'Customer portal, built in.' }] },

  sat: { title: 'Sat 5 Dec · keep your tools', song: RAP, ss: 25.57, B: .838, punch: true, beats: [
    { n: 1, bg: N, fg: W, h: 'keep', size: 260 },
    { n: 1, bg: N, fg: A, h: 'your tools.', size: 200 },
    { n: 4, bg: W, fg: N, h: 'it plugs in.', size: 140, top: 340, c: { type: 'pills', stagger: 1, items: ['Xero', 'ServiceM8', 'Fergus', 'Stripe'] } },
    { n: 1, bg: S, fg: W, h: 'no switching.', size: 160 },
    { n: 1, bg: M, fg: W, h: 'no starting over.', size: 130 },
    { n: 1, bg: W, fg: N, h: `just <span style="color:${A}">more jobs.</span>`, size: 150 },
    { n: 3, end: true, line: 'Works with Xero · ServiceM8 · Fergus · Stripe' }] },

  sun: { title: 'Sun 6 Dec · set it up before the footy', song: CLOUD, ss: 10.276, B: .6037, beats: [
    { n: 2, bg: W, fg: N, h: 'set it up', size: 200 },
    { n: 2, bg: W, fg: N, h: `before the<br><span style="color:${S}">footy starts.</span>`, size: 150 },
    { n: 2, bg: W, fg: N, h: '1. pick your trade', size: 104, top: 360, c: { type: 'pills', stagger: .5, sel: 0, items: ['Electrician', 'Plumber', 'Roofer', 'Carpenter'] } },
    { n: 3, bg: W, fg: N, h: '2. add your everyday jobs', size: 92, top: 360, c: { type: 'pills', stagger: .5, mint: true, items: ['Power points', 'Lights', 'Smoke alarms', 'Ceiling fans'] } },
    { n: 2, bg: W, fg: N, h: '3. set your emergencies', size: 96, top: 360, c: { type: 'chip', icon: 'ph-siren', color: M, text: 'T3 · alert me straight away' } },
    { n: 2, bg: G, fg: N, h: 'done.', size: 260 },
    { n: 2, bg: W, fg: N, h: `<span style="color:${A}">$0</span> setup fee.`, h2: 'live in minutes.', size: 150 },
    { n: 4, end: true, line: 'Free to get started.' }] },
};
