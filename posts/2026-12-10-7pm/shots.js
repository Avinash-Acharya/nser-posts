// 10 Dec 7pm: INSTAGRAM HIDDEN WORDS: KEEP YOUR COMMENTS CLEAN. Paper style.
// Facts (opened 9 Dec 2026): Instagram, "Introducing New Tools to Protect Our Community From Abuse" (21 Apr 2021): filters DM
// requests "containing offensive words, phrases and emojis" into "a separate hidden requests folder"; a Privacy Settings section
// "called Hidden Words"; "the option to create your own custom list of words, phrases or emojis"; filters "hide offensive comments".
// Instagram, "Updates to How We Protect Our Community from Abuse" (20 Oct 2022) + Meta Newsroom same day: more languages incl.
// Bengali, Marathi, Telugu, Tamil; catches misspellings ("1" for "i"); people with 10k+ followers who turned it on "see 40% fewer
// comments that might be offensive". The spam comment and the steps are our own example/advice. Faceless figures, no logos.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bigMark, rankCard, hand, magnifier, strike, barPair, hut } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

/** a centred comment bubble; bad = crimson spam/abuse */
function cb(text, x, y, sc, bad = false, size = 46) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.font = `700 ${size}px Caladea`;
  const w = ctx.measureText(text).width + 70, h = size * 1.7; cut(P_rr(-w / 2, -h / 2, w, h, 26), bad ? P.crimson : '#FFFBF0', { shadow: 0.6, edge: 4 });
  cut(P_poly([[-w / 2 + 30, h / 2 - 4], [-w / 2 + 70, h / 2 - 4], [-w / 2 + 26, h / 2 + 30]]), bad ? P.crimson : '#FFFBF0', { shadow: 0, edge: 0 });
  K.label(text, 0, 4, size, bad ? '#FFFBF0' : P.ink); ctx.restore(); }
/** an on/off toggle; on 0..1 */
function toggle(x, y, s, on) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-110, -60, 220, 120, 60), on > 0.5 ? P.forest : P.stoneDark, { shadow: 0.6, edge: 5 }); cut(P_circ(lerp(-50, 50, eio(clamp(on))), 0, 46), '#FFFBF0', { shadow: 0.4, edge: 3 }); ctx.restore(); }
/** a paper bin */
function bin(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_poly([[-110, -200], [110, -200], [85, 0], [-85, 0]]), P.stoneDark, { shadow: 0.7, edge: 5 }); cut(P_rr(-130, -240, 260, 44, 10), P.stone, { shadow: 0.4, edge: 4 });
  for (const k of [-45, 0, 45]) line([[k, -170], [k * 0.8, -30]], 'rgba(62,44,30,0.4)', 8); ctx.restore(); }
/** a filter funnel */
function funnel(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_poly([[-260, -160], [260, -160], [50, 80], [50, 220], [-50, 220], [-50, 80]]), P.sea, { shadow: 0.7, edge: 6 });
  for (let k = -3; k <= 3; k++) circle(k * 60, -110, 10, 'rgba(62,44,30,0.4)'); ctx.restore(); }
/** a folder with label */
function folder(x, y, s, word, open = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-300, -230, 220, 70, 14), '#B98B57', { shadow: 0.5, edge: 4 }); cut(P_rr(-300, -190, 600, 400, 20), '#C9A574', { shadow: 0.8, edge: 6 });
  K.label(word, 0, 20 + open * 120, 50, P.ink); ctx.restore(); }
/** an envelope */
function envelope(x, y, s, rot = 0, col = '#FFFBF0') { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-170, -110, 340, 220, 12), col, { shadow: 0.7, edge: 5 }); line([[-170, -110], [0, 20], [170, -110]], P.sepia, 8); ctx.restore(); }
/** a reel card with a play triangle */
function reel(x, y, s, col, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-150, -265, 300, 530, 26), col, { shadow: 0.6, edge: 5 });
  cut(P_circ(0, -30, 62), '#FFFBF0', { shadow: 0.4, edge: 3 }); cut(P_poly([[-18, -62], [-18, 2], [34, -30]]), P.crimson, { shadow: 0, edge: 0 }); ctx.restore(); }
/** a paper plane (send) */
function plane(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_poly([[-120, 10], [130, -70], [-30, 60]]), '#FFFBF0', { shadow: 0.6, edge: 4 }); cut(P_poly([[-30, 60], [130, -70], [-10, 110]]), P.stone, { shadow: 0.3, edge: 3 }); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · reel went viral, comments full of abuse and spam? one setting hides them
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.12, note: 'a reel card with a gold VIRAL stamp; crimson comment bubbles (#@!*, DM 4 FREE) flood up around it: SPAM?', draw(lt, d, t) {
      room(2);
      reel(540, 820, 1.1 * R2(seg(lt, 0.02, 0.18)), P.sea, -0.03);
      bigMark('VIRAL', 700, 420, R2(seg(lt, d * 0.12, d * 0.25)), 0.08, P.gold, 130);
      const items = [['#@!*', 230, 1150], ['DM 4 FREE', 800, 1080], ['#@!*', 300, 620], ['SPAM', 820, 760], ['#@!*', 700, 1300]];
      items.forEach(([w, x, y], k) => cb(w, x, y - 30 * Math.sin(t * 2 + k), R2(seg(lt, d * (0.25 + k * 0.08), d * (0.35 + k * 0.08))), true, 50));
      K.ribbon('SPAM?', 540, 1650, R2(seg(lt, d * 0.6, d * 0.85)), 120);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a big toggle flips ON; the crimson bubbles shrink away, clean comments stay: 1 SETTING', draw(lt, d, t) {
      dayPage(3);
      toggle(540, 520, 2.0 * R2(seg(lt, 0.02, 0.18)), seg(lt, d * 0.2, d * 0.35));
      const gone = 1 - seg(lt, d * 0.35, d * 0.5);
      cb('#@!*', 260, 900, gone, true, 50); cb('DM 4 FREE', 780, 1000, gone, true, 50);
      cb('LOVED IT', 300, 1150, R2(seg(lt, d * 0.1, d * 0.22)), false, 50); cb('SO USEFUL', 760, 1260, R2(seg(lt, d * 0.15, d * 0.27)), false, 50);
      K.slip('ON', 540, 720, R2(seg(lt, d * 0.3, d * 0.42)), -0.03, 60);
      K.ribbon('1 SETTING', 540, 1640, R2(seg(lt, d * 0.55, d * 0.8)), 116);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.18, 'thud', { gain: 0.7 }); [0.27, 0.35, 0.43, 0.51, 0.59].forEach((a) => cue(st + d0 * 0.5 * a, 'plop', { gain: 0.35 })); cue(st + d0 * 0.5 * 0.7, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.27, 'tock', { gain: 0.8 }); cue(mid + d0 * 0.5 * 0.42, 'zip', { gain: 0.5 }); cue(mid + d0 * 0.5 * 0.65, 'slam', { gain: 0.8 }); }

  // 1 · simply put: Hidden Words = a filter that auto-hides nasty comments and message requests
  { const st = cs(1), d1 = len(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip; comment bubbles drop into a paper filter funnel: crimson ones get stuck on top, clean ones drip into a phone below: HIDDEN WORDS', draw(lt, d, t) {
      room(5);
      K.slip('SIMPLY PUT', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      funnel(540, 720, 1.2 * R2(seg(lt, d * 0.05, d * 0.2)));
      [['#@!*', 400, true], ['NICE', 560, false], ['SPAM', 700, true]].forEach(([w, x, bad], k) => { const f = eio(seg(lt, d * (0.2 + k * 0.1), d * (0.4 + k * 0.1)));
        if (f <= 0) return; if (bad) cb(w, lerp(x, 360 + k * 170, f), lerp(300, 470, f), 0.9, true, 44); else cb(w, 540, lerp(300, 1100, f), 0.9 * (f < 0.95 ? 1 : 1), false, 44); });
      phoneBig(540, 1250, 0.4 * R2(seg(lt, d * 0.15, d * 0.3)), 0);
      K.ribbon('HIDDEN WORDS', 540, 1650, R2(seg(lt, d * 0.68, d * 0.9)), 92);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d1 * 0.15, 'plop', { gain: 0.5 }); [0.4, 0.5, 0.6].forEach((a) => cue(st + d1 * a, 'boing', { gain: 0.3 })); cue(st + d1 * 0.78, 'slam', { gain: 0.7 }); }

  // 2 · April 2021 launch; your own list: words, phrases, emojis
  { const st = cs(2), d2 = len(2), mid = st + d2 * 0.4;
    add({ id: 'S02a', at: st, cam: [540, 960], zoom: 0.12, note: 'gold APR 2021 stamp, a launch seal lands on a settings card HIDDEN WORDS', draw(lt, d, t) {
      K.parchment(6);
      bigMark('APR 2021', 540, 460, R2(seg(lt, 0.05, 0.22)), -0.04, P.gold, 180);
      const g = R2(seg(lt, d * 0.25, d * 0.42)); if (g > 0) { ctx.save(); ctx.translate(540, 1000); ctx.rotate(0.03); ctx.scale(g, g); cut(P_rr(-340, -170, 680, 340, 20), '#FFFBF0', { shadow: 0.8, edge: 6 }); K.label('SETTINGS', 0, -90, 44, P.sepia); K.label('HIDDEN WORDS', -40, 40, 54, P.ink); toggle(250, 40, 0.5, 1); ctx.restore(); }
      K.ribbon('LAUNCHED', 540, 1560, R2(seg(lt, d * 0.5, d * 0.78)), 116);
    } });
    add({ id: 'S02b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a paper list card titled MY LIST: WORDS, PHRASES and an angry emoji face get pinned on one by one: YOUR LIST', draw(lt, d, t) {
      dayPage(7);
      const g = R2(seg(lt, 0.02, 0.18)); if (g > 0) { ctx.save(); ctx.translate(540, 900); ctx.rotate(-0.02); ctx.scale(g, g); cut(P_rr(-340, -440, 680, 880, 18), '#FFFBF0', { shadow: 0.8, edge: 6 }); K.label('MY LIST', 0, -350, 56, P.sepia); ctx.restore(); }
      K.slip('WORDS', 540, 700, R2(seg(lt, d * 0.15, d * 0.27)), -0.04, 70);
      K.slip('PHRASES', 540, 900, R2(seg(lt, d * 0.3, d * 0.42)), 0.04, 70);
      const e = R2(seg(lt, d * 0.45, d * 0.57)); if (e > 0) { ctx.save(); ctx.translate(540, 1120); ctx.scale(e, e); cut(P_circ(0, 0, 90), P.gold, { shadow: 0.6, edge: 5 }); circle(-30, -20, 12, P.ink); circle(30, -20, 12, P.ink); line([[-35, 45], [0, 25], [35, 45]], P.ink, 10); ctx.restore(); }
      K.slip('EMOJIS', 800, 1260, R2(seg(lt, d * 0.5, d * 0.62)), 0.05, 50);
      K.ribbon('YOUR LIST', 540, 1640, R2(seg(lt, d * 0.65, d * 0.88)), 116);
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'thud', { gain: 0.9 }); cue(st + d2 * 0.4 * 0.35, 'pop', { gain: 0.6 }); cue(st + d2 * 0.4 * 0.6, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); [0.2, 0.35, 0.5].forEach((a) => cue(mid + d2 * 0.6 * a, 'plop', { gain: 0.5 })); cue(mid + d2 * 0.6 * 0.72, 'slam', { gain: 0.7 }); }

  // 3 · Oct 2022: Bengali, Marathi, Telugu, Tamil added
  { const st = cs(3), d3 = len(3);
    add({ id: 'S03', at: st, cam: [540, 960], zoom: 0.14, note: 'gold OCT 2022 stamp; four language slips pop around a filter card: BANGLA, MARATHI, TELUGU, TAMIL: MORE LANGUAGES', draw(lt, d, t) {
      nightPage(8);
      bigMark('OCT 2022', 540, 320, R2(seg(lt, 0.03, 0.2)), -0.04, P.gold, 170);
      funnel(540, 900, 0.8 * R2(seg(lt, d * 0.1, d * 0.25)));
      [['BENGALI', 250, 650], ['MARATHI', 830, 700], ['TELUGU', 250, 1200], ['TAMIL', 830, 1250]].forEach(([w, x, y], k) => K.slip(w, x, y, R2(seg(lt, d * (0.25 + k * 0.1), d * (0.37 + k * 0.1))), k % 2 ? 0.05 : -0.05, 58));
      K.ribbon('MORE LANGUAGES', 540, 1600, R2(seg(lt, d * 0.72, d * 0.92)), 80);
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'thud', { gain: 0.9 }); [0.28, 0.38, 0.48, 0.58].forEach((a) => cue(st + d3 * a, 'pop', { gain: 0.5 })); cue(st + d3 * 0.8, 'slam', { gain: 0.8 }); }

  // 4 · you: thousands of comments, one says "DM for free followers"
  { const st = cs(4), d4 = len(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.14, note: 'YOU slip; a phone full of scrolling comment bubbles, gold 1000s; one crimson bubble pops big: DM 4 FREE FOLLOWERS', draw(lt, d, t) {
      room(9);
      K.slip('YOU', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      phoneBig(540, 900, 1.0 * R2(seg(lt, 0.02, 0.18)), 0, () => {
        const sc = (t * 160) % 180; for (let k = 0; k < 6; k++) { const y = -320 + k * 180 - sc; cut(P_rr(-150, y - 50, 300, 100, 22), '#FFFBF0', { shadow: 0.3, edge: 3 }); line([[-110, y], [60, y]], P.stone, 12); } });
      bigMark('1000s', 800, 420, R2(seg(lt, d * 0.2, d * 0.32)), 0.06, P.gold, 120);
      cb('DM 4 FREE FOLLOWERS', 540, 900, 0.95 * R2(seg(lt, d * 0.5, d * 0.62)), true, 48);
      K.ribbon('SPAM', 540, 1650, R2(seg(lt, d * 0.65, d * 0.88)), 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.4 }); cue(st + d4 * 0.25, 'thud', { gain: 0.7 }); cue(st + d4 * 0.55, 'pop', { gain: 0.8 }); cue(st + d4 * 0.75, 'slam', { gain: 0.7 }); }

  // 5 · tired of deleting; your real audience keeps reading the junk
  { const st = cs(5), d5 = len(5), mid = st + d5 * 0.5;
    add({ id: 'S05a', at: st, cam: [540, 960], zoom: 0.12, note: 'a creator flicks crimson bubbles into a bin one by one, more keep coming; slumps: TIRED', draw(lt, d, t) {
      dayPage(10); ground(1450);
      person({ x: 260, y: 1450, h: 500, arm: 40 + 30 * Math.sin(t * 6) * (1 - seg(lt, d * 0.7, d * 0.8)), top: P.crimson });
      bin(760, 1450, 1.2 * R2(seg(lt, 0.02, 0.18)));
      for (let k = 0; k < 4; k++) { const f = seg(lt, d * (0.15 + k * 0.15), d * (0.3 + k * 0.15)); if (f > 0 && f < 1) cb('#@!*', lerp(420, 760, eio(f)), lerp(800, 1150, f) - Math.sin(f * Math.PI) * 220, 0.8, true, 44); }
      K.slip('DELETE', 760, 900, R2(seg(lt, d * 0.1, d * 0.22)), 0.04, 56);
      K.ribbon('TIRED', 540, 1680, R2(seg(lt, d * 0.65, d * 0.88)), 120);
    } });
    add({ id: 'S05b', at: mid, cam: [540, 960], zoom: 0.16, note: 'three audience figures with phones; a crimson junk bubble floats over each of them: THEY SEE IT', draw(lt, d, t) {
      room(11);
      [0, 1, 2].forEach((k) => { const s = R2(seg(lt, d * (0.02 + k * 0.08), d * (0.15 + k * 0.08))); if (s > 0) person({ x: 220 + k * 320, y: 1400, h: 420 * s, arm: 70, top: [P.royal, P.green, P.wine][k], glow: 0.5 });
        cb('#@!*', 220 + k * 320, 760 - 20 * Math.sin(t * 3 + k), R2(seg(lt, d * (0.3 + k * 0.08), d * (0.42 + k * 0.08))), true, 46); });
      K.slip('YOUR AUDIENCE', 540, 300, R2(seg(lt, d * 0.15, d * 0.3)), -0.03, 60);
      K.ribbon('THEY SEE IT', 540, 1640, R2(seg(lt, d * 0.62, d * 0.85)), 100);
    } });
    cue(st, 'whoosh'); [0.2, 0.35, 0.5, 0.65].forEach((a) => cue(st + d5 * 0.5 * (a + 0.1), 'plop', { gain: 0.4 })); cue(st + d5 * 0.5 * 0.75, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); [0.32, 0.4, 0.48].forEach((a) => cue(mid + d5 * 0.5 * a, 'pop', { gain: 0.5 })); cue(mid + d5 * 0.5 * 0.7, 'slam', { gain: 0.6 }); }

  // 6 · game changer: Instagram says people who turned it on saw 40% fewer offensive comments
  { const st = cs(6), d6 = len(6);
    add({ id: 'S06', at: st, cam: [540, 960], zoom: 0.14, note: 'GAME CHANGER slip; two bars of bad comments: OFF tall, ON shorter; gold -40% stamp', draw(lt, d, t) {
      nightPage(12);
      K.slip('GAME CHANGER', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      barPair({ v: 100, label: 'OFF', txt: '', hot: false }, { v: 60, label: 'ON', txt: '', hot: true }, 360, 1300, seg(lt, d * 0.15, d * 0.5), 640);
      bigMark('-40%', 720, 520, R2(seg(lt, d * 0.5, d * 0.62)), -0.05, P.gold, 190);
      K.ribbon('FEWER BAD COMMENTS', 540, 1620, R2(seg(lt, d * 0.65, d * 0.88)), 66);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d6 * 0.2, 'slide', { gain: 0.5, dur: 0.9 }); cue(st + d6 * 0.55, 'thud', { gain: 0.9 }); cue(st + d6 * 0.75, 'slam', { gain: 0.8 }); }

  // 7 · craziest: it catches misspellings too, like a 1 instead of an i
  { const st = cs(7), d7 = len(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip; a crimson bubble "SP4M L1NK" sneaks in, a magnifier finds the 1, gold ring around it: CAUGHT', draw(lt, d, t) {
      dayPage(15);
      K.slip('CRAZIEST PART', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      const f = eio(seg(lt, d * 0.08, d * 0.3)); cb('FR33 F0LLOW1NG', lerp(1300, 540, f), 760, 1.3 * (f > 0 ? 1 : 0), true, 50);
      const m = eio(seg(lt, d * 0.35, d * 0.55)); magnifier(lerp(200, 700, m), lerp(1300, 820, m), 0.9 * R2(seg(lt, d * 0.32, d * 0.4)));
      bigMark('1 = I', 540, 1150, R2(seg(lt, d * 0.55, d * 0.67)), 0.03, P.gold, 160);
      K.ribbon('CAUGHT', 540, 1620, R2(seg(lt, d * 0.68, d * 0.9)), 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d7 * 0.15, 'slide', { gain: 0.5, dur: 0.6 }); cue(st + d7 * 0.45, 'zip', { gain: 0.5 }); cue(st + d7 * 0.6, 'thud', { gain: 0.9 }); cue(st + d7 * 0.8, 'slam', { gain: 0.8 }); }

  // 8 · step 1: open Hidden Words in settings, turn on for comments AND messages
  { const st = cs(8), d8 = len(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.14, note: '1 TURN IT ON card; a phone settings screen with two toggles COMMENTS and MESSAGES; a hand taps each ON', draw(lt, d, t) {
      room(18);
      rankCard(1, 'TURN IT ON', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 620);
      phoneBig(540, 960, 1.0 * R2(seg(lt, 0.02, 0.18)), 0, () => {
        K.label('HIDDEN WORDS', 0, -290, 34, P.sepia);
        K.label('COMMENTS', -50, -120, 34, P.ink); toggle(110, -40, 0.6, seg(lt, d * 0.3, d * 0.4));
        K.label('MESSAGES', -50, 120, 34, P.ink); toggle(110, 200, 0.6, seg(lt, d * 0.55, d * 0.65)); });
      const hp = seg(lt, d * 0.2, d * 0.65), hy = hp < 0.5 ? lerp(1300, 950, eio(hp * 2)) : lerp(950, 1190, eio((hp - 0.5) * 2));
      hand(lerp(800, 680, eio(seg(lt, d * 0.2, d * 0.3))), hy, 0.6 * (1 - seg(lt, d * 0.7, d * 0.8)), -0.4, true);
      K.ribbon('BOTH ON', 540, 1650, R2(seg(lt, d * 0.7, d * 0.9)), 116);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d8 * 0.35, 'tock', { gain: 0.8 }); cue(st + d8 * 0.6, 'tock', { gain: 0.8 }); cue(st + d8 * 0.78, 'slam', { gain: 0.7 }); }

  // 9 · step 2: add the words you keep seeing, like "free followers"
  { const st = cs(9), d9 = len(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '2 ADD YOUR WORDS card; MY LIST card, the slip FREE FOLLOWERS slides onto it with a + seal', draw(lt, d, t) {
      dayPage(19);
      rankCard(2, 'ADD YOUR WORDS', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 760);
      const g = R2(seg(lt, d * 0.05, d * 0.2)); if (g > 0) { ctx.save(); ctx.translate(540, 900); ctx.rotate(0.02); ctx.scale(g, g); cut(P_rr(-340, -380, 680, 760, 18), '#FFFBF0', { shadow: 0.8, edge: 6 }); K.label('MY LIST', 0, -300, 54, P.sepia);
        line([[-220, -170], [220, -170]], P.stone, 14); line([[-220, -60], [160, -60]], P.stone, 14); ctx.restore(); }
      const f = eio(seg(lt, d * 0.3, d * 0.55)); K.slip('FREE FOLLOWERS', lerp(1400, 540, f), 1000, f > 0 ? 1 : 0, -0.03, 64);
      bigMark('+', 860, 1180, R2(seg(lt, d * 0.55, d * 0.67)), 0, P.gold, 200);
      K.ribbon('ADDED', 540, 1640, R2(seg(lt, d * 0.7, d * 0.9)), 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d9 * 0.15, 'pop', { gain: 0.5 }); cue(st + d9 * 0.35, 'slide', { gain: 0.5, dur: 0.6 }); cue(st + d9 * 0.6, 'thud', { gain: 0.8 }); cue(st + d9 * 0.8, 'slam', { gain: 0.6 }); }

  // 10 · step 3: check hidden requests weekly, a brand's message may be stuck there
  { const st = cs(10), d10 = len(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: '3 CHECK WEEKLY card; a HIDDEN REQUESTS folder, a magnifier hovers, a gold envelope with BRAND pops out of it', draw(lt, d, t) {
      nightPage(20);
      rankCard(3, 'CHECK WEEKLY', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 680);
      const up = eo(seg(lt, d * 0.45, d * 0.65));
      envelope(540, lerp(1050, 640, up), 1.0 * R2(seg(lt, d * 0.4, d * 0.5)), lerp(0, -0.06, up), P.gold);
      if (up > 0.6) K.label('BRAND', 540, lerp(1050, 640, up) + 50, 46, P.ink);
      folder(540, 1150, 1.1 * R2(seg(lt, d * 0.05, d * 0.2)), 'HIDDEN REQUESTS');
      magnifier(lerp(950, 760, eio(seg(lt, d * 0.2, d * 0.4))), 780, 0.8 * R2(seg(lt, d * 0.2, d * 0.3)));
      K.ribbon('ONCE A WEEK', 540, 1650, R2(seg(lt, d * 0.7, d * 0.9)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d10 * 0.15, 'plop', { gain: 0.6 }); cue(st + d10 * 0.3, 'slide', { gain: 0.4, dur: 0.5 }); cue(st + d10 * 0.5, 'sparkle', { gain: 0.6 }); cue(st + d10 * 0.8, 'slam', { gain: 0.7 }); }

  // 11 · loop: your comments are your shop, keep the junk outside
  { const st = cs(11), d11 = len(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: 'a little shop with clean comment bubbles in the window; a crimson junk bubble is shut out into a bin by the door: KEEP JUNK OUT', draw(lt, d, t) {
      dayPage(1); ground(1450);
      hut(420, 1450, 1.5 * R2(seg(lt, 0.02, 0.18)), '#C9A574');
      cb('LOVED IT', 400, 620, R2(seg(lt, d * 0.12, d * 0.24)), false, 46); cb('SAVED', 440, 470, R2(seg(lt, d * 0.2, d * 0.32)), false, 46);
      K.slip('YOUR SHOP', 420, 320, R2(seg(lt, d * 0.05, d * 0.18)), -0.04, 56);
      bin(860, 1450, 0.9 * R2(seg(lt, d * 0.3, d * 0.42)));
      const f = eio(seg(lt, d * 0.4, d * 0.65)); if (f > 0) cb('#@!*', lerp(620, 860, f), lerp(1000, 1140, f) - Math.sin(f * Math.PI) * 180, 0.8 * (1 - seg(lt, d * 0.62, d * 0.68)), true, 44);
      K.ribbon('KEEP JUNK OUT', 540, 1680, R2(seg(lt, d * 0.65, d * 0.9)), 90);
    } });
    cue(st, 'whoosh'); cue(st + d11 * 0.15, 'pop', { gain: 0.6 }); cue(st + d11 * 0.25, 'pop', { gain: 0.5 }); cue(st + d11 * 0.5, 'boing', { gain: 0.4 }); cue(st + d11 * 0.8, 'slam', { gain: 0.9 }); }

  // 12 · follow + send to a friend whose comments are full of spam
  { const st = cs(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, a paper plane flies to a friend, handle slip', draw(lt, d, t) {
      dayPage(20); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 60, dir: -1, top: P.wine, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      const f = eio(seg(lt, d * 0.4, d * 0.8)); if (f > 0 && f < 1) plane(lerp(240, 620, f), lerp(1250, 1150, f) - Math.sin(f * Math.PI) * 120, 0.6, -0.2);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(12) * 0.5, 'zip', { gain: 0.4 }); cue(st + len(12) * 0.8, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
