// 15 Dec 7pm: YOUTUBE AUTOMATIC DUBBING: ONE VIDEO, MANY LANGUAGES (INDIA). Paper style.
// Facts (opened 14 Dec 2026): YouTube Help "Use automatic dubbing" (answer 15569972): "Automatic dubbing generates translated
// audio tracks in different languages"; English -> Arabic, Bengali, ..., Hindi, ..., Malayalam, ..., Punjabi, ..., Tamil, Telugu, ...;
// Hindi -> "Bengali, English"; "This feature is enabled by default for eligible creators"; expressive speech "replicates the
// original speaker's pitch and intonation" (only some languages, "it won't always be used"); viewers "can switch between the
// original and dubbed audio tracks"; "Dubs ... might contain errors"; "You cannot edit automatic dubs"; "Publish manually" to
// "review the dubs before they're published"; "Managing dubs ... is only available via YouTube Studio on your computer"
// (Publish, Unpublish, or Delete); accuracy depends on setting the original video language correctly.
// The Chennai phone-review creator is our own example. Generic play tiles only, no logos, faceless figures.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, laptop, bigMark, rankCard, hand, strike, clock, pin, indiaMap } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

const PAPER = '#FFFBF0';
/** a generic video tile: coloured card + play triangle */
function vid(x, y, w, h, col, s = 1, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-w / 2, -h / 2, w, h, 18), col, { shadow: 0.6, edge: 4 });
  cut(P_poly([[-w * 0.08, -h * 0.17], [w * 0.12, 0], [-w * 0.08, h * 0.17]]), PAPER, { shadow: 0.2, edge: 0 }); ctx.restore(); }
/** an audio track card: a paper strip with a waveform of bars; ph = phase (animates), col = bar colour */
function track(x, y, s, col = P.crimson, ph = 0, rot = 0, w = 560) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-w / 2, -70, w, 140, 22), PAPER, { shadow: 0.7, edge: 4 });
  const n = Math.floor((w - 60) / 26); for (let k = 0; k < n; k++) { const h = 20 + 70 * Math.abs(Math.sin(k * 0.9 + ph)); cut(P_rr(-w / 2 + 30 + k * 26, -h / 2, 14, h, 7), col, { shadow: 0, edge: 0 }); }
  ctx.restore(); }
/** headphones */
function phones(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.arc(0, 0, 150, Math.PI, 0); ctx.lineWidth = 34; ctx.strokeStyle = '#3A3A3A'; ctx.stroke();
  [-1, 1].forEach((k) => cut(P_rr(k * 150 - 50, -10, 100, 150, 30), P.crimson, { shadow: 0.6, edge: 4 })); ctx.restore(); }
/** an on/off toggle; on 0..1 */
function toggle(x, y, s, on = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-200, -100, 400, 200, 100), on > 0.5 ? P.green : P.stone, { shadow: 0.7, edge: 5 });
  cut(P_circ(lerp(-100, 100, eio(clamp(on))), 0, 80), PAPER, { shadow: 0.6, edge: 4 }); ctx.restore(); }
/** a menu card: rows of words; hot = highlighted row (crimson) */
function menu(x, y, s, rows, hot = -1, rot = 0, show = 1, w = 680) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const h = rows.length * 130 + 60; cut(P_rr(-w / 2, -h / 2, w, h, 26), PAPER, { shadow: 0.8, edge: 5 });
  rows.forEach((r, k) => { if (k >= Math.ceil(show * rows.length)) return; const yy = -h / 2 + 95 + k * 130;
    cut(P_rr(-w / 2 + 40, yy - 50, w - 80, 100, 20), k === hot ? P.crimson : P.stone, { shadow: 0, edge: 0 }); K.label(r, 0, yy + 4, 54, k === hot ? PAPER : P.ink); });
  ctx.restore(); }
/** a paper plane (send) */
function plane(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_poly([[-120, 10], [130, -70], [-30, 60]]), PAPER, { shadow: 0.6, edge: 4 }); cut(P_poly([[-30, 60], [130, -70], [-10, 110]]), P.stone, { shadow: 0.3, edge: 3 }); ctx.restore(); }

const LANGS = ['HINDI', 'TAMIL', 'TELUGU', 'MALAYALAM', 'BENGALI', 'PUNJABI'];

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · your video is in English; Hindi / Tamil viewers scroll past
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.12, note: 'a big play tile with an ENGLISH slip; an English audio track under it', draw(lt, d, t) {
      room(2);
      vid(540, 700, 720, 420, P.sea, R2(seg(lt, 0.02, 0.18)));
      K.slip('ENGLISH', 540, 420, R2(seg(lt, d * 0.15, d * 0.3)), -0.03, 70);
      track(540, 1100, R2(seg(lt, d * 0.3, d * 0.45)), P.royal, t * 4);
      K.ribbon('ONLY ENGLISH', 540, 1560, R2(seg(lt, d * 0.55, d * 0.8)), 110);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.18, note: 'viewers with HINDI and TAMIL slips walk away from the faded tile: SCROLL PAST?', draw(lt, d, t) {
      nightPage(3);
      ctx.save(); ctx.globalAlpha = 1 - 0.6 * seg(lt, d * 0.2, d * 0.7); vid(540, 560, 560, 320, P.sea, R2(seg(lt, 0.02, 0.18))); ctx.restore();
      [[260, 'HINDI', -1], [820, 'TAMIL', 1]].forEach(([x, n, k], i) => { const xx = lerp(x, x + k * 220, eio(seg(lt, d * 0.35, d * 0.9)));
        person({ x: xx, y: 1400, h: 460, arm: 10, top: [P.wine, P.green][i], dir: k, walk: t * 8 }); K.slip(n, x, 820, R2(seg(lt, d * (0.1 + i * 0.1), d * (0.22 + i * 0.1))), k * 0.04, 52); });
      K.ribbon('SCROLL PAST?', 540, 1600, R2(seg(lt, d * 0.55, d * 0.8)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.2, 'pop', { gain: 0.6 }); cue(st + d0 * 0.5 * 0.4, 'slide', { gain: 0.4, dur: 0.5 }); cue(st + d0 * 0.5 * 0.7, 'slam', { gain: 0.8 });
    cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.15, 'pop', { gain: 0.5 }); cue(mid + d0 * 0.5 * 0.25, 'pop', { gain: 0.5 }); cue(mid + d0 * 0.5 * 0.45, 'zip', { gain: 0.5 }); cue(mid + d0 * 0.5 * 0.7, 'slam', { gain: 0.8 }); }

  // 1 · simply put: YouTube makes an audio track in another language
  { const st = cs(1), d1 = len(1), mid = st + d1 * 0.5;
    add({ id: 'S01a', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip; a video tile, a gold gear spins under it', draw(lt, d, t) {
      room(5);
      K.slip('SIMPLY PUT', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      vid(540, 700, 600, 340, P.sea, R2(seg(lt, d * 0.1, d * 0.25)));
      const gs = R2(seg(lt, d * 0.35, d * 0.5)); if (gs > 0) { ctx.save(); ctx.translate(540, 1150); ctx.rotate(t * 2); ctx.scale(gs, gs);
        cut(() => { ctx.beginPath(); for (let k = 0; k < 16; k++) { const a = k / 16 * TAU, r = k % 2 ? 150 : 115; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); }, P.gold, { shadow: 0.7, edge: 5 });
        cut(P_circ(0, 0, 50), PAPER, { shadow: 0.2, edge: 0 }); ctx.restore(); }
      K.ribbon('YOUTUBE DOES IT', 540, 1580, R2(seg(lt, d * 0.6, d * 0.85)), 96);
    } });
    add({ id: 'S01b', at: mid, cam: [540, 960], zoom: 0.18, note: 'audio track cards slide out of the tile one under another: NEW AUDIO TRACK', draw(lt, d, t) {
      dayPage(6);
      vid(540, 420, 480, 270, P.sea, R2(seg(lt, 0.02, 0.15)));
      [P.royal, P.crimson, P.green].forEach((c, k) => { const f = eob(seg(lt, d * (0.15 + k * 0.15), d * (0.3 + k * 0.15))); if (f > 0) track(540, lerp(420, 760 + k * 190, f), f, c, t * 4 + k); });
      K.ribbon('AUDIO TRACKS', 540, 1560, R2(seg(lt, d * 0.6, d * 0.85)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d1 * 0.5 * 0.2, 'pop', { gain: 0.6 }); cue(st + d1 * 0.5 * 0.42, 'thud', { gain: 0.7 }); cue(st + d1 * 0.5 * 0.75, 'slam', { gain: 0.7 });
    cue(mid, 'whoosh'); [0.2, 0.35, 0.5].forEach((a) => cue(mid + d1 * 0.5 * a, 'slide', { gain: 0.4, dur: 0.3 })); cue(mid + d1 * 0.5 * 0.7, 'slam', { gain: 0.8 }); }

  // 2 · English video -> Hindi, Tamil, Telugu, Malayalam, Bengali, Punjabi
  { const st = cs(2), d2 = len(2);
    add({ id: 'S02', at: st, cam: [540, 960], zoom: 0.16, note: 'ENGLISH tile on top; six language slips pop out one by one as each is said, dashed routes to them', draw(lt, d, t) {
      nightPage(8);
      vid(540, 380, 460, 260, P.royal, R2(seg(lt, 0.02, 0.15))); K.slip('ENGLISH', 540, 560, R2(seg(lt, d * 0.05, d * 0.18)), -0.03, 56);
      LANGS.forEach((n, k) => { const c = k % 2, r = Math.floor(k / 2), x = c ? 790 : 290, y = 860 + r * 250, a = d * (0.3 + k * 0.1);
        K.dashedRoute([[540, 620], [lerp(540, x, 0.5), 700 + r * 60], [x, y - 60]], seg(lt, a - d * 0.06, a));
        K.slip(n, x, y, R2(seg(lt, a, a + d * 0.1)), (c ? 0.04 : -0.04), 58); });
    } });
    cue(st, 'whoosh'); cue(st + d2 * 0.1, 'pop', { gain: 0.5 }); LANGS.forEach((n, k) => cue(st + d2 * (0.3 + k * 0.1), 'pop', { gain: 0.6 })); }

  // 3 · the other way: Hindi video -> English and Bengali
  { const st = cs(3), d3 = len(3);
    add({ id: 'S03', at: st, cam: [540, 960], zoom: 0.16, note: 'a HINDI tile, routes to ENGLISH and BENGALI slips: BOTH WAYS', draw(lt, d, t) {
      dayPage(9);
      vid(540, 520, 520, 300, P.wine, R2(seg(lt, 0.02, 0.15))); K.slip('HINDI', 540, 300, R2(seg(lt, d * 0.08, d * 0.2)), -0.03, 64);
      [[280, 'ENGLISH'], [800, 'BENGALI']].forEach(([x, n], k) => { const a = d * (0.35 + k * 0.2);
        K.dashedRoute([[540, 690], [lerp(540, x, 0.6), 860], [x, 1000]], seg(lt, a - d * 0.12, a));
        K.slip(n, x, 1080, R2(seg(lt, a, a + d * 0.1)), k ? 0.04 : -0.04, 60); });
      K.ribbon('BOTH WAYS', 540, 1520, R2(seg(lt, d * 0.7, d * 0.9)), 120);
    } });
    cue(st, 'whoosh'); cue(st + d3 * 0.1, 'pop', { gain: 0.6 }); cue(st + d3 * 0.35, 'pop', { gain: 0.7 }); cue(st + d3 * 0.55, 'pop', { gain: 0.7 }); cue(st + d3 * 0.78, 'slam', { gain: 0.8 }); }

  // 4 · you: phone reviews in English from Chennai
  { const st = cs(4), d4 = len(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.14, note: 'YOU + CHENNAI slips; a figure holds up a big phone to review it: PHONE REVIEWS', draw(lt, d, t) {
      dayPage(10); ground(1450);
      K.slip('YOU', 280, 220, R2(seg(lt, 0.02, 0.18)), -0.03, 70); K.slip('CHENNAI', 760, 240, R2(seg(lt, d * 0.1, d * 0.22)), 0.04, 64);
      person({ x: 330, y: 1450, h: 640, arm: 70, top: P.royal, phone: false });
      phoneBig(760, 900, 0.75 * R2(seg(lt, d * 0.25, d * 0.4)), 0.08, () => { cut(P_rr(-186, -370, 372, 740, 0), P.sea, { shadow: 0, edge: 0 }); circle(-90, -260, 50, '#3A3A3A'); circle(-90, -130, 50, '#3A3A3A'); });
      K.ribbon('PHONE REVIEWS', 540, 1640, R2(seg(lt, d * 0.5, d * 0.8)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d4 * 0.16, 'pop', { gain: 0.5 }); cue(st + d4 * 0.32, 'thud', { gain: 0.6 }); cue(st + d4 * 0.65, 'slam', { gain: 0.8 }); }

  // 5 · viewers hear it in their own language, and can switch back to the original
  { const st = cs(5), d5 = len(5), mid = st + d5 * 0.5;
    add({ id: 'S05a', at: st, cam: [540, 960], zoom: 0.14, note: 'three viewers, each with headphones and their own language slip: TAMIL, HINDI, TELUGU', draw(lt, d, t) {
      room(12);
      [[180, 'TAMIL'], [540, 'HINDI'], [900, 'TELUGU']].forEach(([x, n], k) => { const a = d * (0.05 + k * 0.15);
        person({ x, y: 1400, h: 480, arm: 30, top: [P.green, P.wine, P.royal][k], glow: seg(lt, a, a + d * 0.15) });
        phones(x, 1400 - 480 * 0.86, 0.5 * R2(seg(lt, a + d * 0.05, a + d * 0.15)));
        K.slip(n, x, 620, R2(seg(lt, a, a + d * 0.12)), (k - 1) * 0.04, 52); });
      K.ribbon('OWN LANGUAGE', 540, 1600, R2(seg(lt, d * 0.6, d * 0.85)), 110);
    } });
    add({ id: 'S05b', at: mid, cam: [540, 960], zoom: 0.18, note: 'an audio menu: highlight moves from TAMIL up to ORIGINAL: SWITCH BACK', draw(lt, d, t) {
      dayPage(13);
      menu(540, 880, 1.0 * R2(seg(lt, 0.02, 0.18)), ['ORIGINAL', 'HINDI', 'TAMIL'], lt < d * 0.45 ? 2 : 0, -0.02);
      hand(860, lerp(1300, lt < d * 0.45 ? 1030 : 770, eio(seg(lt, d * 0.1, d * 0.5))), 0.7 * R2(seg(lt, d * 0.05, d * 0.15)), 0, true);
      K.ribbon('SWITCH BACK', 540, 1560, R2(seg(lt, d * 0.55, d * 0.8)), 116);
    } });
    cue(st, 'whoosh'); [0.05, 0.2, 0.35].forEach((a) => cue(st + d5 * 0.5 * a, 'pop', { gain: 0.5 })); cue(st + d5 * 0.5 * 0.7, 'slam', { gain: 0.8 });
    cue(mid, 'whoosh'); cue(mid + d5 * 0.5 * 0.15, 'pop', { gain: 0.6 }); cue(mid + d5 * 0.5 * 0.45, 'tock', { gain: 0.9 }); cue(mid + d5 * 0.5 * 0.7, 'slam', { gain: 0.8 }); }

  // 6 · game changer: on by default for eligible creators
  { const st = cs(6), d6 = len(6);
    add({ id: 'S06', at: st, cam: [540, 960], zoom: 0.16, note: 'GAME CHANGER slip; a big toggle flips to green ON; ELIGIBLE slip: ON BY DEFAULT', draw(lt, d, t) {
      nightPage(14);
      K.slip('GAME CHANGER', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 66);
      K.slip('ELIGIBLE CREATORS', 540, 560, R2(seg(lt, d * 0.15, d * 0.3)), 0.03, 56);
      toggle(540, 920, 1.2 * R2(seg(lt, d * 0.25, d * 0.4)), seg(lt, d * 0.55, d * 0.7));
      K.ribbon('ON BY DEFAULT', 540, 1520, R2(seg(lt, d * 0.65, d * 0.88)), 104);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d6 * 0.2, 'pop', { gain: 0.5 }); cue(st + d6 * 0.32, 'pop', { gain: 0.6 }); cue(st + d6 * 0.6, 'tock', { gain: 0.9 }); cue(st + d6 * 0.8, 'slam', { gain: 0.8 }); }

  // 7 · craziest: in some languages, expressive speech tries to copy your pitch and tone
  { const st = cs(7), d7 = len(7), mid = st + d7 * 0.5;
    add({ id: 'S07a', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip; YOUR VOICE track on top, a dubbed track below copies its wave shape', draw(lt, d, t) {
      room(16);
      K.slip('CRAZIEST PART', 540, 200, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      K.slip('YOUR VOICE', 540, 520, R2(seg(lt, d * 0.1, d * 0.22)), -0.03, 52); track(540, 700, 1.4 * R2(seg(lt, d * 0.12, d * 0.25)), P.royal, t * 3, 0, 600);
      K.slip('THE DUB', 540, 1000, R2(seg(lt, d * 0.35, d * 0.48)), 0.03, 52); track(540, 1180, 1.4 * R2(seg(lt, d * 0.38, d * 0.5)), P.crimson, t * 3 + lerp(2, 0, eio(seg(lt, d * 0.5, d * 0.9))), 0, 600);
      K.ribbon('EXPRESSIVE SPEECH', 540, 1600, R2(seg(lt, d * 0.6, d * 0.85)), 84);
    } });
    add({ id: 'S07b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a pitch line rises and falls, a second line traces the same curve: PITCH + TONE; SOME LANGUAGES slip', draw(lt, d, t) {
      nightPage(17);
      const s = R2(seg(lt, 0.02, 0.18)); if (s > 0) { ctx.save(); ctx.translate(540, 900); ctx.scale(s, s); cut(P_rr(-440, -300, 880, 600, 26), PAPER, { shadow: 0.8, edge: 5 });
        const f = (x) => Math.sin(x * 0.012) * 110 + Math.sin(x * 0.031) * 50;
        const p1 = seg(lt, d * 0.1, d * 0.5), p2 = seg(lt, d * 0.35, d * 0.8);
        const pts = (p, dy) => { const a = []; for (let x = -390; x <= -390 + 780 * p; x += 20) a.push([x, f(x) + dy]); return a; };
        if (p1 > 0.03) line(pts(p1, -40), P.royal, 14); if (p2 > 0.03) line(pts(p2, 40), P.crimson, 14); ctx.restore(); }
      K.slip('SOME LANGUAGES', 540, 440, R2(seg(lt, d * 0.5, d * 0.65)), -0.03, 56);
      K.ribbon('PITCH + TONE', 540, 1500, R2(seg(lt, d * 0.6, d * 0.85)), 116);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d7 * 0.5 * 0.15, 'pop', { gain: 0.5 }); cue(st + d7 * 0.5 * 0.4, 'pop', { gain: 0.5 }); cue(st + d7 * 0.5 * 0.7, 'slam', { gain: 0.8 });
    cue(mid, 'whoosh'); cue(mid + d7 * 0.5 * 0.1, 'slide', { gain: 0.5, dur: 0.8 }); cue(mid + d7 * 0.5 * 0.4, 'sparkle', { gain: 0.6 }); cue(mid + d7 * 0.5 * 0.7, 'slam', { gain: 0.8 }); }

  // 8 · careful: dubs can have mistakes, and you can't edit them
  { const st = cs(8), d8 = len(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.16, note: 'a crimson ! over a dub track with a wrong bar; an EDIT button gets struck: NO EDITS', draw(lt, d, t) {
      room(18);
      bigMark('!', 540, 420, R2(seg(lt, 0.02, 0.15)), 0.05, P.crimson, 300);
      track(540, 800, 1.3 * R2(seg(lt, d * 0.1, d * 0.25)), P.crimson, 1, -0.02, 600);
      K.slip('MISTAKES', 540, 990, R2(seg(lt, d * 0.25, d * 0.38)), 0.04, 56);
      const es = R2(seg(lt, d * 0.5, d * 0.62)); if (es > 0) { ctx.save(); ctx.translate(540, 1240); ctx.scale(es, es); cut(P_rr(-200, -70, 400, 140, 30), P.royal, { shadow: 0.7, edge: 5 }); K.label('EDIT', 0, 6, 70, PAPER); ctx.restore(); }
      strike(340, 1240, 400, seg(lt, d * 0.65, d * 0.78));
      K.ribbon('NO EDITS', 540, 1580, R2(seg(lt, d * 0.72, d * 0.9)), 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'thud', { gain: 0.8 }); cue(st + d8 * 0.2, 'pop', { gain: 0.5 }); cue(st + d8 * 0.32, 'pop', { gain: 0.6 }); cue(st + d8 * 0.56, 'pop', { gain: 0.6 }); cue(st + d8 * 0.7, 'zip', { gain: 0.7 }); cue(st + d8 * 0.85, 'slam', { gain: 0.8 }); }

  // 9 · step 1: set the right video language before upload
  { const st = cs(9), d9 = len(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '1 LANGUAGE card; an upload tile with a language menu, ENGLISH row ticks crimson: BEFORE UPLOAD', draw(lt, d, t) {
      dayPage(19);
      rankCard(1, 'LANGUAGE', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 540);
      vid(540, 560, 440, 250, P.sea, R2(seg(lt, d * 0.08, d * 0.2)));
      menu(540, 1000, 0.85 * R2(seg(lt, d * 0.25, d * 0.4)), ['HINDI', 'ENGLISH', 'TAMIL'], seg(lt, d * 0.5, d * 0.55) > 0 ? 1 : -1, 0.02);
      K.ribbon('BEFORE UPLOAD', 540, 1600, R2(seg(lt, d * 0.65, d * 0.88)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d9 * 0.14, 'pop', { gain: 0.5 }); cue(st + d9 * 0.32, 'pop', { gain: 0.6 }); cue(st + d9 * 0.52, 'tock', { gain: 0.9 }); cue(st + d9 * 0.8, 'slam', { gain: 0.8 }); }

  // 10 · step 2: choose Publish manually, listen to each dub first
  { const st = cs(10), d10 = len(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: '2 MANUAL card; a figure with headphones listens to a dub track before a PUBLISH button: LISTEN FIRST', draw(lt, d, t) {
      room(20);
      rankCard(2, 'MANUAL', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 500);
      K.slip('PUBLISH MANUALLY', 540, 470, R2(seg(lt, d * 0.08, d * 0.22)), -0.03, 52);
      person({ x: 260, y: 1450, h: 560, arm: 30, top: P.green, phone: false });
      phones(260, 1450 - 560 * 0.86, 0.55 * R2(seg(lt, d * 0.25, d * 0.38)));
      track(720, 820, 0.75 * R2(seg(lt, d * 0.3, d * 0.45)), P.crimson, t * 4, 0, 520);
      const ps = R2(seg(lt, d * 0.6, d * 0.72)); if (ps > 0) { ctx.save(); ctx.translate(720, 1100); ctx.scale(ps, ps); cut(P_rr(-200, -70, 400, 140, 30), P.green, { shadow: 0.7, edge: 5 }); K.label('PUBLISH', 0, 6, 62, PAPER); ctx.restore(); }
      K.ribbon('LISTEN FIRST', 540, 1620, R2(seg(lt, d * 0.72, d * 0.9)), 116);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d10 * 0.15, 'pop', { gain: 0.5 }); cue(st + d10 * 0.32, 'pop', { gain: 0.5 }); cue(st + d10 * 0.4, 'slide', { gain: 0.4, dur: 0.6 }); cue(st + d10 * 0.66, 'pop', { gain: 0.7 }); cue(st + d10 * 0.85, 'slam', { gain: 0.8 }); }

  // 11 · step 3: wrong dub? unpublish or delete in YouTube Studio on a computer
  { const st = cs(11), d11 = len(11), mid = st + d11 * 0.5;
    add({ id: 'S11a', at: st, cam: [540, 960], zoom: 0.14, note: '3 STUDIO card; a laptop with dub rows, one row turns crimson with a !: WRONG DUB', draw(lt, d, t) {
      nightPage(21);
      rankCard(3, 'STUDIO', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 480);
      laptop(540, 1150, 1.0 * R2(seg(lt, d * 0.08, d * 0.22)), () => { ['HINDI', 'TAMIL', 'TELUGU'].forEach((n, k) => { const bad = k === 1 && seg(lt, d * 0.4, d * 0.45) > 0;
        cut(P_rr(-270, -390 + k * 115, 540, 90, 16), bad ? P.crimson : P.stone, { shadow: 0, edge: 0 }); K.label(n, -90, -340 + k * 115, 46, bad ? PAPER : P.ink); }); });
      bigMark('!', 900, 760, R2(seg(lt, d * 0.45, d * 0.55)), 0.1, P.crimson, 200);
      K.ribbon('ON A COMPUTER', 540, 1500, R2(seg(lt, d * 0.6, d * 0.85)), 100);
    } });
    add({ id: 'S11b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a menu: UNPUBLISH then DELETE light up; the TAMIL track crumples away', draw(lt, d, t) {
      room(22);
      const f = seg(lt, d * 0.6, d * 0.9); if (f < 1) track(540, 520, 1.1 * R2(seg(lt, 0.02, 0.15)) * (1 - f), P.crimson, 1, f * 2, 520);
      K.slip('TAMIL DUB', 540, 360, R2(seg(lt, 0.05, 0.18)) * (1 - f), -0.03, 52);
      menu(540, 1000, 1.0 * R2(seg(lt, d * 0.08, d * 0.2)), ['UNPUBLISH', 'DELETE'], lt < d * 0.25 ? -1 : lt < d * 0.55 ? 0 : 1, 0.02);
      K.ribbon('FIX IT', 540, 1520, R2(seg(lt, d * 0.65, d * 0.88)), 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d11 * 0.5 * 0.15, 'pop', { gain: 0.6 }); cue(st + d11 * 0.5 * 0.45, 'thud', { gain: 0.7 }); cue(st + d11 * 0.5 * 0.75, 'slam', { gain: 0.7 });
    cue(mid, 'whoosh'); cue(mid + d11 * 0.5 * 0.25, 'tock', { gain: 0.8 }); cue(mid + d11 * 0.5 * 0.55, 'tock', { gain: 0.8 }); cue(mid + d11 * 0.5 * 0.7, 'zip', { gain: 0.6 }); }

  // 12 · loop: one video, many languages
  { const st = cs(12), d12 = len(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.16, note: 'back to the hook tile: ONE VIDEO, six language slips in two rows above it: MANY LANGUAGES', draw(lt, d, t) {
      room(2);
      vid(540, 820, 520, 300, P.sea, R2(seg(lt, 0.02, 0.15)));
      K.slip('ONE VIDEO', 540, 1050, R2(seg(lt, d * 0.08, d * 0.2)), -0.03, 56);
      LANGS.forEach((n, k) => { const x = [220, 540, 860][k % 3], y = k < 3 ? 380 : 540;
        K.slip(n, x, y, R2(seg(lt, d * (0.3 + k * 0.05), d * (0.4 + k * 0.05))), (k % 2 ? 0.03 : -0.03), 44); });
      K.ribbon('MANY LANGUAGES', 540, 1500, R2(seg(lt, d * 0.55, d * 0.8)), 100);
    } });
    cue(st, 'whoosh'); cue(st + d12 * 0.1, 'pop', { gain: 0.6 }); [0.3, 0.4, 0.5].forEach((a) => cue(st + d12 * a, 'pop', { gain: 0.4 })); cue(st + d12 * 0.65, 'slam', { gain: 0.9 }); }

  // 13 · follow + send to the YouTuber friend stuck in one language
  { const st = cs(13);
    add({ id: 'S13', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, a paper plane flies to a friend, handle slip', draw(lt, d, t) {
      dayPage(21); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 60, dir: -1, top: P.green, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      const f = eio(seg(lt, d * 0.4, d * 0.8)); if (f > 0 && f < 1) plane(lerp(240, 620, f), lerp(1250, 1150, f) - Math.sin(f * Math.PI) * 120, 0.6, -0.2);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(13) * 0.5, 'zip', { gain: 0.4 }); cue(st + len(13) * 0.8, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
