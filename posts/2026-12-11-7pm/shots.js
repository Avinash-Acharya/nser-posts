// 11 Dec 7pm: YOUTUBE SHORTS REMIX: RIDE SOMEONE ELSE'S VIDEO THE RIGHT WAY. Paper style.
// Facts (opened 10 Dec 2026): YouTube Help "Create YouTube Shorts with remixed content" (answer 10623810): remix options Sound,
// Green Screen, Cut, Collab; "Shorts made with remixed content are attributed back to the original work" (video remixes credited
// in the Shorts player with a link); "Shorts you create are automatically opted-in to remixing on YouTube" (opt out in Studio);
// "Using copyright-protected material could lead to you getting a Content ID claim" / "a copyright strike". YouTube Blog "6 ways
// to level up your Shorts" (1 Aug 2023): Cut "lets you use a 1-5 second segment from a YouTube video or Short"; Green Screen uses
// a video "as the background"; Collab records "side-by-side". YouTube Blog "It's Time for the Remix" (15 Feb 2024): four options
// Sound, Green Screen, Cut and Collab. The Pune cooking creator is our own example. Faceless figures, no logos.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bigMark, rankCard, hand, magnifier, strike, pot } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

/** a vertical video card with a play triangle */
function vcard(x, y, s, col, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-150, -265, 300, 530, 26), col, { shadow: 0.6, edge: 5 });
  cut(P_circ(0, -30, 62), '#FFFBF0', { shadow: 0.4, edge: 3 }); cut(P_poly([[-18, -62], [-18, 2], [34, -30]]), P.crimson, { shadow: 0, edge: 0 }); ctx.restore(); }
/** scissors; open 0..1 */
function scissors(x, y, s, open = 0.5, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const a = 0.15 + open * 0.35;
  for (const k of [-1, 1]) { ctx.save(); ctx.rotate(k * a); cut(P_poly([[0, -12], [230, -6], [230, 6], [0, 12]]), P.stone, { shadow: 0.5, edge: 3 });
    ctx.beginPath(); ctx.arc(-70, 0, 46, 0, TAU); ctx.lineWidth = 22; ctx.strokeStyle = P.crimson; ctx.stroke(); ctx.restore(); }
  circle(0, 0, 12, P.ink); ctx.restore(); }
/** a music note */
function noteMark(x, y, s, col = P.ink) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ell(-40, 60, 46, 34, col); line([[2, 60], [2, -110], [90, -80]], col, 18); ctx.restore(); }
/** a warning triangle */
function warn(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_poly([[0, -170], [190, 150], [-190, 150]]), P.gold, { shadow: 0.8, edge: 6 }); K.label('!', 0, 40, 180, P.ink); ctx.restore(); }
/** a film strip with n frames; mark = highlighted span 0..1 */
function film(x, y, w, s, mark = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-w / 2, -110, w, 220, 10), '#2F2A26', { shadow: 0.7, edge: 4 });
  for (let k = 0; k < 7; k++) { const fx = -w / 2 + 30 + k * (w - 60) / 7; cut(P_rr(fx, -70, (w - 60) / 7 - 14, 140, 8), k === 3 || k === 4 ? P.sea : P.stone, { shadow: 0, edge: 0 }); }
  if (mark > 0) { ctx.lineWidth = 14; ctx.strokeStyle = P.gold; ctx.beginPath(); ctx.roundRect(-w / 2 + 30 + 3 * (w - 60) / 7 - 10, -95, 2 * (w - 60) / 7 + 6, 190, 14); ctx.globalAlpha = clamp(mark); ctx.stroke(); ctx.globalAlpha = 1; }
  ctx.restore(); }
/** an option tile */
function tile(x, y, s, word, draw) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-200, -200, 400, 400, 30), '#FFFBF0', { shadow: 0.8, edge: 6 }); draw(); K.label(word, 0, 150, 42, P.ink); ctx.restore(); }
/** a paper plane (send) */
function plane(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_poly([[-120, 10], [130, -70], [-30, 60]]), '#FFFBF0', { shadow: 0.6, edge: 4 }); cut(P_poly([[-30, 60], [130, -70], [-10, 110]]), P.stone, { shadow: 0.3, edge: 3 }); ctx.restore(); }
/** a chain link between two points */
function chain(x1, y1, x2, y2, p) { if (p <= 0) return; const n = 5; for (let k = 0; k < n * clamp(p); k++) { const f = (k + 0.5) / n;
  ctx.save(); ctx.translate(lerp(x1, x2, f), lerp(y1, y2, f)); ctx.rotate(Math.atan2(y2 - y1, x2 - x1) + (k % 2 ? 0 : 0)); ctx.lineWidth = 14; ctx.strokeStyle = P.gold; ctx.beginPath(); ctx.ellipse(0, 0, 46, k % 2 ? 10 : 24, 0, 0, TAU); ctx.stroke(); ctx.restore(); } }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · someone else's viral video in your own Short, without copying? there's a button
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.55;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.12, note: 'a big video card with a gold VIRAL stamp; a COPY slip lands and gets struck through', draw(lt, d, t) {
      room(2);
      vcard(540, 820, 1.2 * R2(seg(lt, 0.02, 0.18)), P.sea, -0.03);
      bigMark('VIRAL', 760, 400, R2(seg(lt, d * 0.12, d * 0.25)), 0.08, P.gold, 130);
      K.slip('COPY?', 540, 1260, R2(seg(lt, d * 0.4, d * 0.55)), -0.04, 80);
      strike(400, 1270, 280, seg(lt, d * 0.65, d * 0.8));
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a hand presses a big crimson REMIX button: 1 BUTTON', draw(lt, d, t) {
      dayPage(3);
      const press = seg(lt, d * 0.35, d * 0.45) * (1 - seg(lt, d * 0.5, d * 0.6));
      const g = R2(seg(lt, 0.02, 0.2)); if (g > 0) { ctx.save(); ctx.translate(540, 900); ctx.scale(g, g); cut(P_rr(-300, -110 + press * 20, 600, 220, 110), P.crimson, { shadow: 0.9 - press * 0.5, edge: 6 }); K.label('REMIX', 0, 10 + press * 20, 90, '#FFFBF0'); ctx.restore(); }
      hand(lerp(760, 600, eio(seg(lt, d * 0.15, d * 0.35))), lerp(1300, 1000, eio(seg(lt, d * 0.15, d * 0.35))), 0.9 * R2(seg(lt, d * 0.1, d * 0.2)), -0.3, true);
      K.ribbon('1 BUTTON', 540, 1620, R2(seg(lt, d * 0.55, d * 0.8)), 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d0 * 0.55 * 0.2, 'thud', { gain: 0.7 }); cue(st + d0 * 0.55 * 0.48, 'plop', { gain: 0.5 }); cue(st + d0 * 0.55 * 0.72, 'zip', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + d0 * 0.45 * 0.4, 'tock', { gain: 0.9 }); cue(mid + d0 * 0.45 * 0.65, 'slam', { gain: 0.8 }); }

  // 1 · simply put: take part of someone else's video, make your own Short
  { const st = cs(1), d1 = len(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip; scissors snip a piece off THEIR video card; the piece flies into YOUR card: REMIX', draw(lt, d, t) {
      room(5);
      K.slip('SIMPLY PUT', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      vcard(280, 850, 0.9 * R2(seg(lt, d * 0.05, d * 0.18)), P.sea, -0.04); K.slip('THEIRS', 280, 1180, R2(seg(lt, d * 0.08, d * 0.2)), -0.04, 50);
      vcard(800, 850, 0.9 * R2(seg(lt, d * 0.12, d * 0.25)), P.gold, 0.04); K.slip('YOURS', 800, 1180, R2(seg(lt, d * 0.15, d * 0.27)), 0.04, 50);
      scissors(280, 600, 0.7 * R2(seg(lt, d * 0.25, d * 0.35)), 0.5 + 0.5 * Math.sin(t * 14) * seg(lt, d * 0.3, d * 0.45) * (1 - seg(lt, d * 0.45, d * 0.5)), 0.5);
      const f = eio(seg(lt, d * 0.48, d * 0.7)); if (f > 0) cut(P_rr(lerp(220, 740, f), lerp(780, 700, f) - Math.sin(f * Math.PI) * 200, 120, 90, 12), P.sea, { shadow: 0.6, edge: 4 });
      K.ribbon('REMIX', 540, 1620, R2(seg(lt, d * 0.68, d * 0.9)), 130);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d1 * 0.35, 'zip', { gain: 0.6 }); cue(st + d1 * 0.55, 'slide', { gain: 0.5, dur: 0.5 }); cue(st + d1 * 0.7, 'plop', { gain: 0.6 }); cue(st + d1 * 0.8, 'slam', { gain: 0.8 }); }

  // 2 · four options: Sound, Green Screen, Cut, Collab
  { const st = cs(2), d2 = len(2);
    add({ id: 'S02', at: st, cam: [540, 960], zoom: 0.14, note: 'four tiles pop one by one in sync: SOUND (note), GREEN SCREEN (green panel), CUT (scissors), COLLAB (two cards): gold 4', draw(lt, d, t) {
      dayPage(6);
      bigMark('4', 540, 260, R2(seg(lt, 0.02, 0.15)), -0.04, P.gold, 220);
      tile(300, 680, 1.0 * R2(seg(lt, d * 0.1, d * 0.22)), 'SOUND', () => noteMark(0, -40, 0.9));
      tile(780, 680, 1.0 * R2(seg(lt, d * 0.28, d * 0.4)), 'GREEN SCREEN', () => cut(P_rr(-120, -150, 240, 220, 16), P.forest, { shadow: 0.3, edge: 3 }));
      tile(300, 1160, 1.0 * R2(seg(lt, d * 0.48, d * 0.6)), 'CUT', () => scissors(30, -40, 0.55, 0.6, -0.3));
      tile(780, 1160, 1.0 * R2(seg(lt, d * 0.66, d * 0.78)), 'COLLAB', () => { cut(P_rr(-140, -150, 130, 220, 14), P.sea, { shadow: 0.3, edge: 3 }); cut(P_rr(10, -150, 130, 220, 14), P.gold, { shadow: 0.3, edge: 3 }); });
      K.ribbon('4 OPTIONS', 540, 1640, R2(seg(lt, d * 0.8, d * 0.98)), 116);
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'thud', { gain: 0.8 }); [0.12, 0.3, 0.5, 0.68].forEach((a) => cue(st + d2 * a, 'pop', { gain: 0.6 })); cue(st + d2 * 0.85, 'slam', { gain: 0.7 }); }

  // 3 · Cut: grab a 1-5 second clip; Green Screen: that video becomes your background
  { const st = cs(3), d3 = len(3), mid = st + d3 * 0.48;
    add({ id: 'S03a', at: st, cam: [540, 960], zoom: 0.14, note: 'CUT slip; a film strip slides in, a gold bracket marks 2 frames, scissors snip: gold 1-5 SEC', draw(lt, d, t) {
      room(7);
      K.slip('CUT', 540, 260, R2(seg(lt, 0.02, 0.18)), -0.03, 80);
      film(lerp(1400, 540, eo(seg(lt, d * 0.05, d * 0.3))), 860, 900, 1, seg(lt, d * 0.35, d * 0.45));
      scissors(540, 1120, 0.7 * R2(seg(lt, d * 0.45, d * 0.55)), 0.5 + 0.5 * Math.sin(t * 14), -1.57);
      bigMark('1-5 SEC', 540, 1450, R2(seg(lt, d * 0.6, d * 0.75)), -0.03, P.gold, 160);
    } });
    add({ id: 'S03b', at: mid, cam: [540, 960], zoom: 0.16, note: 'GREEN SCREEN slip; a phone whose green background turns into the video card; a figure stands in front: BACKGROUND', draw(lt, d, t) {
      dayPage(8);
      K.slip('GREEN SCREEN', 540, 220, R2(seg(lt, 0.02, 0.18)), -0.03, 70);
      const sw = seg(lt, d * 0.25, d * 0.45);
      phoneBig(540, 920, 1.05 * R2(seg(lt, 0.02, 0.18)), 0, () => {
        cut(P_rr(-186, -370, 372, 740, 0), sw < 1 ? P.forest : P.sea, { shadow: 0, edge: 0 });
        if (sw > 0) { ctx.save(); ctx.globalAlpha = sw; cut(P_rr(-186, -370, 372, 740, 0), P.sea, { shadow: 0, edge: 0 }); cut(P_circ(0, -200, 50), '#FFFBF0', { shadow: 0, edge: 0 }); cut(P_poly([[-14, -226], [-14, -174], [28, -200]]), P.crimson, { shadow: 0, edge: 0 }); ctx.restore(); }
        person({ x: 0, y: 370, h: 440 * R2(seg(lt, d * 0.4, d * 0.55)), arm: 60, top: P.wine, phone: false }); });
      K.ribbon('BACKGROUND', 540, 1640, R2(seg(lt, d * 0.62, d * 0.85)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d3 * 0.48 * 0.15, 'slide', { gain: 0.5, dur: 0.6 }); cue(st + d3 * 0.48 * 0.5, 'zip', { gain: 0.7 }); cue(st + d3 * 0.48 * 0.65, 'thud', { gain: 0.8 });
    cue(mid, 'whoosh'); cue(mid + d3 * 0.52 * 0.3, 'sparkle', { gain: 0.6 }); cue(mid + d3 * 0.52 * 0.48, 'pop', { gain: 0.6 }); cue(mid + d3 * 0.52 * 0.72, 'slam', { gain: 0.7 }); }

  // 4 · Collab: record side by side with that video
  { const st = cs(4), d4 = len(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.14, note: 'COLLAB slip; a phone splits in two: the video card left, a figure on the right copies the move: SIDE BY SIDE', draw(lt, d, t) {
      room(9);
      K.slip('COLLAB', 540, 220, R2(seg(lt, 0.02, 0.18)), -0.03, 80);
      const sp = eio(seg(lt, d * 0.15, d * 0.35));
      phoneBig(540, 920, 1.1 * R2(seg(lt, 0.02, 0.18)), 0, () => {
        cut(P_rr(-186, -370, 186, 740, 0), P.sea, { shadow: 0, edge: 0 }); cut(P_circ(-93, -40, 44), '#FFFBF0', { shadow: 0, edge: 0 }); cut(P_poly([[-106, -62], [-106, -18], [-70, -40]]), P.crimson, { shadow: 0, edge: 0 });
        if (sp > 0) { cut(P_rr(186 - 186 * sp, -370, 186 * sp, 740, 0), P.sky, { shadow: 0, edge: 0 }); line([[0, -370], [0, 370]], P.ink, 8 * sp); }
        person({ x: 93, y: 340, h: 360 * R2(seg(lt, d * 0.35, d * 0.5)), arm: 60 + 50 * Math.sin(t * 6), top: P.royal, phone: false }); });
      K.ribbon('SIDE BY SIDE', 540, 1640, R2(seg(lt, d * 0.6, d * 0.85)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d4 * 0.2, 'slide', { gain: 0.6, dur: 0.5 }); cue(st + d4 * 0.45, 'pop', { gain: 0.6 }); cue(st + d4 * 0.75, 'slam', { gain: 0.7 }); }

  // 5 · you: a cooking creator in Pune; a recipe Short going viral
  { const st = cs(5), d5 = len(5);
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.14, note: 'YOU slip + PUNE slip; a creator at a steaming pot; a recipe video card pops above with a gold VIRAL stamp', draw(lt, d, t) {
      dayPage(10); ground(1450);
      K.slip('YOU', 300, 220, R2(seg(lt, 0.02, 0.18)), -0.03, 70); K.slip('PUNE', 760, 240, R2(seg(lt, d * 0.12, d * 0.25)), 0.04, 66);
      person({ x: 300, y: 1450, h: 600, arm: 40, top: P.green, phone: false });
      pot(560, 1450, 0.85 * R2(seg(lt, d * 0.05, d * 0.2)), t);
      vcard(820, 700, 0.8 * R2(seg(lt, d * 0.4, d * 0.55)), P.gold, 0.05);
      bigMark('VIRAL', 830, 990, R2(seg(lt, d * 0.55, d * 0.68)), -0.06, P.crimson, 110);
      K.ribbon('RECIPE SHORT', 540, 1680, R2(seg(lt, d * 0.65, d * 0.88)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d5 * 0.2, 'sizzle', { gain: 0.4 }); cue(st + d5 * 0.48, 'pop', { gain: 0.6 }); cue(st + d5 * 0.62, 'thud', { gain: 0.8 }); cue(st + d5 * 0.8, 'slam', { gain: 0.7 }); }

  // 6 · tap Remix: clip behind, your desi version in front
  { const st = cs(6), d6 = len(6);
    add({ id: 'S06', at: st, cam: [540, 960], zoom: 0.14, note: 'a phone: the recipe clip fills the back, the creator with a pot slides in front: DESI VERSION', draw(lt, d, t) {
      room(11);
      phoneBig(540, 900, 1.15 * R2(seg(lt, 0.02, 0.18)), 0.02, () => {
        cut(P_rr(-186, -370, 372, 740, 0), P.gold, { shadow: 0, edge: 0 }); cut(P_circ(0, -230, 50), '#FFFBF0', { shadow: 0, edge: 0 }); cut(P_poly([[-14, -256], [-14, -204], [28, -230]]), P.crimson, { shadow: 0, edge: 0 });
        const f = eio(seg(lt, d * 0.2, d * 0.45)); person({ x: lerp(-400, -60, f), y: 370, h: 420, arm: 40, top: P.green, phone: false }); pot(lerp(-260, 100, f), 370, 0.6, t); });
      K.slip('THEIR CLIP', 820, 400, R2(seg(lt, d * 0.08, d * 0.2)), 0.05, 46);
      K.slip('YOU', 250, 1250, R2(seg(lt, d * 0.4, d * 0.52)), -0.05, 60);
      K.ribbon('DESI VERSION', 540, 1650, R2(seg(lt, d * 0.6, d * 0.85)), 106);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'tock', { gain: 0.6 }); cue(st + d6 * 0.25, 'slide', { gain: 0.6, dur: 0.6 }); cue(st + d6 * 0.5, 'pop', { gain: 0.6 }); cue(st + d6 * 0.78, 'slam', { gain: 0.8 }); }

  // 7 · game changer: remixed Short credits the original automatically, with a link
  { const st = cs(7), d7 = len(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.14, note: 'GAME CHANGER slip; YOUR SHORT card linked by a gold chain to the ORIGINAL card; CREDIT slip: AUTO LINK', draw(lt, d, t) {
      nightPage(12);
      K.slip('GAME CHANGER', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      vcard(260, 860, 0.85 * R2(seg(lt, d * 0.08, d * 0.2)), P.gold, -0.04); K.slip('YOURS', 260, 1180, R2(seg(lt, d * 0.1, d * 0.22)), -0.04, 50);
      vcard(820, 860, 0.85 * R2(seg(lt, d * 0.15, d * 0.27)), P.sea, 0.04); K.slip('ORIGINAL', 820, 1180, R2(seg(lt, d * 0.18, d * 0.3)), 0.04, 50);
      chain(400, 860, 680, 860, seg(lt, d * 0.3, d * 0.5));
      K.slip('CREDIT', 540, 620, R2(seg(lt, d * 0.5, d * 0.62)), -0.03, 60);
      K.ribbon('AUTO LINK', 540, 1620, R2(seg(lt, d * 0.65, d * 0.88)), 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d7 * 0.18, 'plop', { gain: 0.5 }); cue(st + d7 * 0.35, 'zip', { gain: 0.6 }); cue(st + d7 * 0.55, 'sparkle', { gain: 0.6 }); cue(st + d7 * 0.8, 'slam', { gain: 0.8 }); }

  // 8 · craziest: your Shorts are open to remix by default, others carry you further
  { const st = cs(8), d8 = len(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip; YOUR SHORT card centre; dashed routes run out to 3 new remix cards: ON BY DEFAULT', draw(lt, d, t) {
      dayPage(15);
      K.slip('CRAZIEST PART', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      vcard(540, 820, 0.7 * R2(seg(lt, d * 0.05, d * 0.18)), P.gold, 0); K.slip('YOURS', 540, 1040, R2(seg(lt, d * 0.08, d * 0.2)), -0.03, 46);
      [[200, 1260], [540, 1320], [880, 1260]].forEach(([x, y], k) => { const p = seg(lt, d * (0.3 + k * 0.1), d * (0.42 + k * 0.1)); if (p > 0) K.dashedRoute([[540, 1080], [x, y - 130]], p); vcard(x, y, 0.4 * R2(seg(lt, d * (0.4 + k * 0.1), d * (0.5 + k * 0.1))), [P.sea, P.wine, P.green][k], (k - 1) * 0.08); });
      K.ribbon('ON BY DEFAULT', 540, 1620, R2(seg(lt, d * 0.72, d * 0.92)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.42, 0.52, 0.62].forEach((a) => cue(st + d8 * a, 'pop', { gain: 0.5 })); cue(st + d8 * 0.85, 'slam', { gain: 0.8 }); }

  // 9 · careful: copyrighted content can bring a Content ID claim or even a strike
  { const st = cs(9), d9 = len(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: 'a music note and a video card; a gold warning triangle drops; crimson slips CLAIM and STRIKE: CAREFUL', draw(lt, d, t) {
      nightPage(16);
      noteMark(260, 560, 1.4 * R2(seg(lt, 0.02, 0.15)), '#FFFBF0');
      vcard(820, 600, 0.6 * R2(seg(lt, d * 0.05, d * 0.18)), P.sea, 0.05);
      K.slip('©', 540, 520, R2(seg(lt, d * 0.12, d * 0.24)), 0, 90);
      warn(540, 950, 1.0 * R2(seg(lt, d * 0.25, d * 0.38)) * (1 + 0.04 * Math.sin(t * 20) * seg(lt, d * 0.38, d * 0.5)));
      K.slip('CLAIM', 300, 1300, R2(seg(lt, d * 0.45, d * 0.57)), -0.05, 66);
      K.slip('STRIKE', 780, 1300, R2(seg(lt, d * 0.6, d * 0.72)), 0.05, 66);
      K.ribbon('CAREFUL', 540, 1620, R2(seg(lt, d * 0.72, d * 0.92)), 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d9 * 0.32, 'thud', { gain: 0.9 }); cue(st + d9 * 0.5, 'pop', { gain: 0.6 }); cue(st + d9 * 0.65, 'pop', { gain: 0.7 }); cue(st + d9 * 0.85, 'slam', { gain: 0.8 }); }

  // 10 · step 1: find a trending Short in your niche, pick Cut or Green Screen
  { const st = cs(10), d10 = len(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: '1 FIND A TREND card; a grid of small video cards, the magnifier stops on one gold card; slips CUT / GREEN SCREEN', draw(lt, d, t) {
      room(18);
      rankCard(1, 'FIND A TREND', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 640);
      for (let k = 0; k < 6; k++) vcard(220 + (k % 3) * 320, 640 + Math.floor(k / 3) * 380, 0.55 * R2(seg(lt, d * (0.05 + k * 0.03), d * (0.15 + k * 0.03))), k === 4 ? P.gold : P.stone, (k % 2 ? 1 : -1) * 0.04);
      const m = eio(seg(lt, d * 0.25, d * 0.5)); magnifier(lerp(220, 540, m), lerp(640, 1020, m), 0.75 * R2(seg(lt, d * 0.22, d * 0.3)));
      K.slip('CUT', 300, 1420, R2(seg(lt, d * 0.55, d * 0.67)), -0.04, 60); K.slip('GREEN SCREEN', 720, 1420, R2(seg(lt, d * 0.62, d * 0.74)), 0.04, 56);
      K.ribbon('PICK ONE', 540, 1660, R2(seg(lt, d * 0.75, d * 0.95)), 116);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d10 * 0.3, 'slide', { gain: 0.4, dur: 0.6 }); cue(st + d10 * 0.5, 'sparkle', { gain: 0.6 }); cue(st + d10 * 0.6, 'pop', { gain: 0.5 }); cue(st + d10 * 0.68, 'pop', { gain: 0.5 }); cue(st + d10 * 0.85, 'slam', { gain: 0.7 }); }

  // 11 · step 2: add your take: opinion, version, not just a repost
  { const st = cs(11), d11 = len(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: '2 ADD YOUR TAKE card; a video card with a speech-bubble MY TAKE; a REPOST slip gets struck through', draw(lt, d, t) {
      dayPage(19);
      rankCard(2, 'ADD YOUR TAKE', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 680);
      vcard(400, 880, 0.9 * R2(seg(lt, d * 0.05, d * 0.18)), P.sea, -0.03);
      const b = R2(seg(lt, d * 0.25, d * 0.38)); if (b > 0) { ctx.save(); ctx.translate(760, 640); ctx.scale(b, b); cut(P_rr(-200, -80, 400, 160, 40), '#FFFBF0', { shadow: 0.7, edge: 5 }); cut(P_poly([[-120, 70], [-60, 70], [-150, 140]]), '#FFFBF0', { shadow: 0, edge: 0 }); K.label('MY TAKE', 0, 6, 56, P.crimson); ctx.restore(); }
      K.slip('REPOST', 760, 1200, R2(seg(lt, d * 0.48, d * 0.6)), 0.04, 66);
      strike(620, 1210, 290, seg(lt, d * 0.65, d * 0.75));
      K.ribbon('YOUR VERSION', 540, 1640, R2(seg(lt, d * 0.72, d * 0.92)), 106);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d11 * 0.32, 'pop', { gain: 0.7 }); cue(st + d11 * 0.55, 'plop', { gain: 0.5 }); cue(st + d11 * 0.7, 'zip', { gain: 0.6 }); cue(st + d11 * 0.85, 'slam', { gain: 0.7 }); }

  // 12 · loop: don't copy the trend, remix it
  { const st = cs(12), d12 = len(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.16, note: 'COPY in big ink gets struck through; the crimson REMIX button from the start slams in below', draw(lt, d, t) {
      dayPage(1);
      K.slip('COPY', 540, 620, R2(seg(lt, 0.02, 0.18)), -0.03, 110);
      strike(370, 640, 340, seg(lt, d * 0.25, d * 0.4));
      const g = R2(seg(lt, d * 0.45, d * 0.62)); if (g > 0) { ctx.save(); ctx.translate(540, 1050); ctx.scale(g, g); cut(P_rr(-300, -110, 600, 220, 110), P.crimson, { shadow: 0.9, edge: 6 }); K.label('REMIX', 0, 10, 90, '#FFFBF0'); ctx.restore(); }
      K.ribbon('REMIX IT', 540, 1620, R2(seg(lt, d * 0.65, d * 0.9)), 126);
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'pop', { gain: 0.6 }); cue(st + d12 * 0.32, 'zip', { gain: 0.7 }); cue(st + d12 * 0.55, 'thud', { gain: 0.9 }); cue(st + d12 * 0.8, 'slam', { gain: 0.9 }); }

  // 13 · follow + send to the friend who keeps copying trends
  { const st = cs(13);
    add({ id: 'S13', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, a paper plane flies to a friend, handle slip', draw(lt, d, t) {
      dayPage(20); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 60, dir: -1, top: P.wine, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      const f = eio(seg(lt, d * 0.4, d * 0.8)); if (f > 0 && f < 1) plane(lerp(240, 620, f), lerp(1250, 1150, f) - Math.sin(f * Math.PI) * 120, 0.6, -0.2);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(13) * 0.5, 'zip', { gain: 0.4 }); cue(st + len(13) * 0.8, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
