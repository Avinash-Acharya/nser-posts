// 15 Dec 11am: INSTAGRAM REELS DRAFTS AND SCHEDULING: PLAN POSTS WITHOUT POSTING LIVE. Paper style.
// Facts (opened 14 Dec 2026): TechCrunch 8 Nov 2022 "Instagram rolls out an in-app scheduling tool to all professional accounts":
// "schedule posts, reels and carousels directly in the app up to 75 days in advance"; "access the scheduling tool by tapping
// 'Advanced settings'"; scheduled posts sit in a "Scheduled Content" section. Search Engine Journal (same launch): options on a
// scheduled item "Reschedule", "Share now" and "Delete". Instagram Help "Save and edit drafts of your reel": "save it to your
// Instagram account or camera roll before sharing it". The Jaipur fitness creator and the Sunday shoot are our own example.
// Faceless figures, generic tiles, no logos.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, laptop, bigMark, rankCard, hand, strike, clock, pin } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

const PAPER = '#FFFBF0';
/** a vertical reel tile: coloured card + play triangle */
function reel(x, y, s, col, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-120, -210, 240, 420, 20), col, { shadow: 0.6, edge: 4 });
  cut(P_poly([[-26, -40], [40, 0], [-26, 40]]), PAPER, { shadow: 0.2, edge: 0 }); ctx.restore(); }
/** a 7-day week strip; hi = highlighted day index (gold), done = days ticked */
function week(x, y, s, hi = -1, rot = 0, labels = true) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-440, -150, 880, 300, 22), PAPER, { shadow: 0.8, edge: 5 }); cut(P_rr(-440, -150, 880, 70, 22), P.crimson, { shadow: 0, edge: 0 });
  const D = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  for (let k = 0; k < 7; k++) { const cx = -366 + k * 122; cut(P_rr(cx - 50, -55, 100, 170, 12), k === hi ? P.gold : P.stone, { shadow: 0, edge: 0 });
    if (labels) K.label(D[k], cx, 30, 52, k === hi ? PAPER : P.ink); }
  ctx.restore(); }
/** a dumbbell */
function dumbbell(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-150, -16, 300, 32, 14), P.stoneDark, { shadow: 0.5, edge: 3 });
  [-1, 1].forEach((k) => { cut(P_rr(k * 150 - 40, -80, 80, 160, 18), '#3A3A3A', { shadow: 0.6, edge: 4 }); }); ctx.restore(); }
/** a folder with a tab and a word on it */
function folder(x, y, s, word, col = P.gold, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-260, -200, 200, 70, 18), col, { shadow: 0.4, edge: 3 }); cut(P_rr(-260, -160, 520, 340, 24), col, { shadow: 0.8, edge: 5 });
  K.label(word, 0, 20, 64, PAPER); ctx.restore(); }
/** a film roll (camera roll): a strip of small frames */
function filmRoll(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-260, -120, 520, 240, 18), '#3A3A3A', { shadow: 0.8, edge: 5 });
  for (let k = 0; k < 3; k++) cut(P_rr(-225 + k * 155, -70, 140, 140, 10), [P.sea, P.green, P.wine][k], { shadow: 0, edge: 0 });
  for (let k = 0; k < 8; k++) { cut(P_rr(-240 + k * 62, -108, 30, 22, 5), PAPER, { shadow: 0, edge: 0 }); cut(P_rr(-240 + k * 62, 86, 30, 22, 5), PAPER, { shadow: 0, edge: 0 }); }
  ctx.restore(); }
/** a settings menu card: rows of words; hot = the highlighted row (crimson) */
function menu(x, y, s, rows, hot = -1, rot = 0, show = 1) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const h = rows.length * 130 + 60; cut(P_rr(-340, -h / 2, 680, h, 26), PAPER, { shadow: 0.8, edge: 5 });
  rows.forEach((r, k) => { if (k >= Math.ceil(show * rows.length)) return; const yy = -h / 2 + 95 + k * 130;
    cut(P_rr(-300, yy - 50, 600, 100, 20), k === hot ? P.crimson : P.stone, { shadow: 0, edge: 0 }); K.label(r, 0, yy + 4, 54, k === hot ? PAPER : P.ink); });
  ctx.restore(); }
/** a paper plane (send) */
function plane(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_poly([[-120, 10], [130, -70], [-30, 60]]), PAPER, { shadow: 0.6, edge: 4 }); cut(P_poly([[-30, 60], [130, -70], [-10, 110]]), P.stone, { shadow: 0.3, edge: 3 }); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · posting at 11 sharp with the phone in hand; stuck in a meeting = missed reel
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.12, note: 'a figure stares at a phone while a clock ticks to 11: 11:00 SHARP', draw(lt, d, t) {
      room(2);
      clock(540, 480, 1.0 * R2(seg(lt, 0.02, 0.18)), lerp(0, 3, eio(seg(lt, d * 0.1, d * 0.8))));
      person({ x: 540, y: 1500, h: 640, arm: 70, top: P.royal, glow: 0.4 + 0.4 * Math.sin(t * 6) ** 2 });
      K.ribbon('11:00 SHARP', 540, 1640, R2(seg(lt, d * 0.5, d * 0.8)), 116);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a meeting: laptop on a table, the reel tile gets struck through: MISSED?', draw(lt, d, t) {
      nightPage(3);
      laptop(540, 900, 0.9 * R2(seg(lt, 0.02, 0.18)), () => { [P.sea, P.green, P.wine].forEach((c, k) => cut(P_rr(-260 + k * 180, -380, 160, 160, 12), c, { shadow: 0, edge: 0 })); });
      reel(540, 520, 0.6 * R2(seg(lt, d * 0.15, d * 0.3)), P.crimson, 0.05); strike(400, 520, 280, seg(lt, d * 0.4, d * 0.55));
      K.slip('MEETING', 540, 1080, R2(seg(lt, d * 0.1, d * 0.25)), -0.03, 60);
      K.ribbon('MISSED?', 540, 1560, R2(seg(lt, d * 0.55, d * 0.8)), 120);
    } });
    cue(st, 'whoosh'); [0.15, 0.3, 0.45].forEach((a) => cue(st + d0 * 0.5 * a, 'tock', { gain: 0.5 })); cue(st + d0 * 0.5 * 0.7, 'slam', { gain: 0.8 });
    cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.25, 'pop', { gain: 0.6 }); cue(mid + d0 * 0.5 * 0.45, 'zip', { gain: 0.6 }); cue(mid + d0 * 0.5 * 0.7, 'slam', { gain: 0.8 }); }

  // 1 · simply put: draft = keep it, schedule = pick a time, Instagram posts it
  { const st = cs(1), d1 = len(1), mid = st + d1 * 0.5;
    add({ id: 'S01a', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip; a reel tile drops into a gold DRAFT folder', draw(lt, d, t) {
      room(5);
      K.slip('SIMPLY PUT', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      folder(540, 1080, 1.0 * R2(seg(lt, d * 0.1, d * 0.25)), 'DRAFT');
      const f = eio(seg(lt, d * 0.3, d * 0.65)); if (f < 1) reel(540, lerp(560, 960, f), 0.8 * R2(seg(lt, d * 0.2, d * 0.3)) * (1 - 0.6 * f), P.sea);
      K.ribbon('KEEP IT', 540, 1560, R2(seg(lt, d * 0.6, d * 0.85)), 120);
    } });
    add({ id: 'S01b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a clock + phone: the reel posts itself: AUTO POST', draw(lt, d, t) {
      dayPage(6);
      clock(300, 600, 0.8 * R2(seg(lt, 0.02, 0.18)), t * 2);
      phoneBig(720, 960, 0.95 * R2(seg(lt, d * 0.1, d * 0.25)), 0.04, () => { cut(P_rr(-186, -370, 372, 740, 0), PAPER, { shadow: 0, edge: 0 });
        const p = eob(seg(lt, d * 0.35, d * 0.6)); if (p > 0) reel(0, 0, 1.3 * p, P.sea); });
      K.ribbon('AUTO POST', 540, 1580, R2(seg(lt, d * 0.55, d * 0.8)), 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d1 * 0.5 * 0.2, 'pop', { gain: 0.6 }); cue(st + d1 * 0.5 * 0.6, 'thud', { gain: 0.7 }); cue(st + d1 * 0.5 * 0.8, 'slam', { gain: 0.7 });
    cue(mid, 'whoosh'); cue(mid + d1 * 0.5 * 0.2, 'tock', { gain: 0.5 }); cue(mid + d1 * 0.5 * 0.45, 'pop', { gain: 0.7 }); cue(mid + d1 * 0.5 * 0.7, 'slam', { gain: 0.8 }); }

  // 2 · at launch: schedule up to 75 days ahead
  { const st = cs(2), d2 = len(2);
    add({ id: 'S02', at: st, cam: [540, 960], zoom: 0.16, note: 'calendar pages flip past quickly, a gold 75 lands: DAYS AHEAD', draw(lt, d, t) {
      nightPage(8);
      const n = Math.floor(lerp(1, 75, eio(seg(lt, d * 0.15, d * 0.6))));
      for (let k = 0; k < 4; k++) { const sc = R2(seg(lt, d * (0.05 + k * 0.05), d * (0.15 + k * 0.05))); if (sc <= 0) continue;
        ctx.save(); ctx.translate(540 + (k - 1.5) * 30, 980 - k * 24); ctx.rotate((k - 1.5) * 0.05); ctx.scale(sc, sc);
        cut(P_rr(-260, -300, 520, 600, 20), PAPER, { shadow: 0.7, edge: 5 }); cut(P_rr(-260, -300, 520, 110, 20), P.crimson, { shadow: 0, edge: 0 }); ctx.restore(); }
      if (seg(lt, d * 0.15, d * 0.2) > 0) K.label(String(n), 540 + 1.5 * 30, 980 - 3 * 24 + 60, 240, n === 75 ? P.gold : P.ink);
      K.slip('AT LAUNCH', 540, 380, R2(seg(lt, d * 0.05, d * 0.2)), -0.03, 60);
      K.ribbon('DAYS AHEAD', 540, 1580, R2(seg(lt, d * 0.62, d * 0.85)), 116);
    } });
    cue(st, 'whoosh'); cue(st + d2 * 0.1, 'pop', { gain: 0.5 }); [0.2, 0.3, 0.4, 0.5].forEach((a) => cue(st + d2 * a, 'tock', { gain: 0.4 })); cue(st + d2 * 0.6, 'thud', { gain: 0.8 }); cue(st + d2 * 0.75, 'slam', { gain: 0.8 }); }

  // 3 · you: fitness reels from Jaipur, only Sunday free
  { const st = cs(3), d3 = len(3), mid = st + d3 * 0.5;
    add({ id: 'S03a', at: st, cam: [540, 960], zoom: 0.14, note: 'YOU + JAIPUR slips; a figure lifts a dumbbell: FITNESS', draw(lt, d, t) {
      dayPage(10); ground(1450);
      K.slip('YOU', 280, 220, R2(seg(lt, 0.02, 0.18)), -0.03, 70); K.slip('JAIPUR', 760, 240, R2(seg(lt, d * 0.1, d * 0.22)), 0.04, 64);
      const up = Math.sin(t * 5) * 0.5 + 0.5;
      person({ x: 540, y: 1450, h: 660, arm: 150 + up * 20, top: P.wine, phone: false });
      dumbbell(540 + 120, 1450 - 660 * 0.69 - 200 - up * 30, 0.6 * R2(seg(lt, d * 0.15, d * 0.3)), 0.2);
      K.ribbon('FITNESS REELS', 540, 1640, R2(seg(lt, d * 0.5, d * 0.8)), 96);
    } });
    add({ id: 'S03b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a week strip; only Sunday glows gold: ONLY SUNDAY', draw(lt, d, t) {
      room(11);
      week(540, 860, 1.0 * R2(seg(lt, 0.02, 0.18)), seg(lt, d * 0.3, d * 0.4) > 0 ? 6 : -1);
      for (let k = 0; k < 6; k++) { const p = seg(lt, d * (0.3 + k * 0.05), d * (0.38 + k * 0.05)); if (p > 0) { const cx = 540 - 366 + k * 122; line([[cx - 30, 830], [cx - 30 + 60 * p, 830 + 80 * p]], P.ink, 9); } }
      K.ribbon('ONLY SUNDAY', 540, 1520, R2(seg(lt, d * 0.55, d * 0.8)), 116);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d3 * 0.5 * 0.25, 'thud', { gain: 0.5 }); cue(st + d3 * 0.5 * 0.65, 'slam', { gain: 0.7 });
    cue(mid, 'whoosh'); cue(mid + d3 * 0.5 * 0.2, 'pop', { gain: 0.5 }); [0.35, 0.45, 0.55].forEach((a) => cue(mid + d3 * 0.5 * a, 'tock', { gain: 0.4 })); cue(mid + d3 * 0.5 * 0.7, 'slam', { gain: 0.8 }); }

  // 4 · shoot three reels on Sunday, save as drafts
  { const st = cs(4), d4 = len(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.16, note: 'three reel tiles pop up one by one, then slide into a DRAFTS folder: 3 REELS', draw(lt, d, t) {
      dayPage(12);
      K.slip('SUNDAY', 540, 240, R2(seg(lt, 0.02, 0.18)), -0.03, 64);
      folder(540, 1250, 0.9 * R2(seg(lt, d * 0.4, d * 0.52)), 'DRAFTS');
      [P.sea, P.green, P.wine].forEach((c, k) => { const s = R2(seg(lt, d * (0.06 + k * 0.1), d * (0.16 + k * 0.1))), f = eio(seg(lt, d * (0.55 + k * 0.06), d * (0.75 + k * 0.06)));
        if (f < 1) reel(lerp(260 + k * 280, 540, f), lerp(660, 1200, f), 0.8 * s * (1 - 0.7 * f), c, (k - 1) * 0.06); });
      K.ribbon('3 REELS', 540, 1620, R2(seg(lt, d * 0.3, d * 0.5)), 120);
    } });
    cue(st, 'whoosh'); [0.08, 0.18, 0.28].forEach((a) => cue(st + d4 * a, 'pop', { gain: 0.6 })); cue(st + d4 * 0.45, 'slam', { gain: 0.6 }); [0.6, 0.66, 0.72].forEach((a) => cue(st + d4 * a, 'plop', { gain: 0.5 })); }

  // 5 · drafts: save to your account or your camera roll
  { const st = cs(5), d5 = len(5);
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.16, note: 'left a DRAFT folder labelled ACCOUNT, right a film strip labelled CAMERA ROLL, an OR slip between', draw(lt, d, t) {
      room(14);
      reel(540, 440, 0.7 * R2(seg(lt, 0.02, 0.15)), P.sea);
      folder(280, 1000, 0.75 * R2(seg(lt, d * 0.2, d * 0.35)), 'ACCOUNT', P.royal, -0.04);
      filmRoll(800, 1000, 0.75 * R2(seg(lt, d * 0.45, d * 0.6)), 0.04);
      K.slip('OR', 540, 760, R2(seg(lt, d * 0.38, d * 0.48)), 0.05, 60);
      K.ribbon('CAMERA ROLL', 540, 1500, R2(seg(lt, d * 0.6, d * 0.82)), 104);
    } });
    cue(st, 'whoosh'); cue(st + d5 * 0.08, 'pop', { gain: 0.5 }); cue(st + d5 * 0.28, 'pop', { gain: 0.7 }); cue(st + d5 * 0.42, 'pop', { gain: 0.4 }); cue(st + d5 * 0.52, 'pop', { gain: 0.7 }); cue(st + d5 * 0.72, 'slam', { gain: 0.8 }); }

  // 6 · game changer: before sharing, Advanced settings > Schedule
  { const st = cs(6), d6 = len(6), mid = st + d6 * 0.5;
    add({ id: 'S06a', at: st, cam: [540, 960], zoom: 0.14, note: 'GAME CHANGER slip; a phone share screen, a finger taps ADVANCED SETTINGS', draw(lt, d, t) {
      nightPage(12);
      K.slip('GAME CHANGER', 540, 200, R2(seg(lt, 0.02, 0.2)), -0.03, 66);
      phoneBig(540, 960, 1.2 * R2(seg(lt, 0.05, 0.2)), 0, () => { cut(P_rr(-186, -370, 372, 740, 0), PAPER, { shadow: 0, edge: 0 });
        reel(0, -150, 0.8, P.sea); [0, 1].forEach((k) => cut(P_rr(-160, 120 + k * 90, 320, 66, 14), k === 1 && seg(lt, d * 0.55, d * 0.6) > 0 ? P.crimson : P.stone, { shadow: 0, edge: 0 })); });
      hand(700, lerp(1700, 1280, eio(seg(lt, d * 0.25, d * 0.55))), 0.75 * R2(seg(lt, d * 0.2, d * 0.3)), 0, true);
      K.ribbon('ADVANCED SETTINGS', 540, 1660, R2(seg(lt, d * 0.6, d * 0.85)), 80);
    } });
    add({ id: 'S06b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a settings menu opens; the SCHEDULE row turns crimson', draw(lt, d, t) {
      room(15);
      menu(540, 900, 1.0 * R2(seg(lt, 0.02, 0.18)), ['TAGS', 'SCHEDULE', 'SHARE'], seg(lt, d * 0.4, d * 0.5) > 0 ? 1 : -1, -0.02, seg(lt, d * 0.05, d * 0.35));
      K.ribbon('SCHEDULE', 540, 1500, R2(seg(lt, d * 0.55, d * 0.8)), 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d6 * 0.5 * 0.4, 'slide', { gain: 0.5, dur: 0.5 }); cue(st + d6 * 0.5 * 0.57, 'tock', { gain: 0.9 }); cue(st + d6 * 0.5 * 0.75, 'slam', { gain: 0.7 });
    cue(mid, 'whoosh'); [0.1, 0.2, 0.3].forEach((a) => cue(mid + d6 * 0.5 * a, 'pop', { gain: 0.4 })); cue(mid + d6 * 0.5 * 0.45, 'tock', { gain: 0.9 }); cue(mid + d6 * 0.5 * 0.7, 'slam', { gain: 0.8 }); }

  // 7 · pick date and time, put the phone aside
  { const st = cs(7), d7 = len(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.16, note: 'week strip gets a gold pin, clock hands set; the phone slides aside: DATE + TIME', draw(lt, d, t) {
      dayPage(16);
      week(540, 520, 0.85 * R2(seg(lt, 0.02, 0.16)), 1, -0.02);
      pin(540 + (-366 + 122) * 0.85, 400, R2(seg(lt, d * 0.2, d * 0.32)), P.gold);
      clock(330, 1020, 0.75 * R2(seg(lt, d * 0.25, d * 0.4)), lerp(0, 3, eio(seg(lt, d * 0.4, d * 0.7))));
      phoneBig(lerp(780, 1000, eio(seg(lt, d * 0.65, d * 0.95))), 1040, 0.55 * R2(seg(lt, d * 0.1, d * 0.25)), lerp(0, 0.5, eio(seg(lt, d * 0.65, d * 0.95))), () => { cut(P_rr(-186, -370, 372, 740, 0), PAPER, { shadow: 0, edge: 0 }); reel(0, 0, 1.1, P.sea); });
      K.ribbon('DATE + TIME', 540, 1560, R2(seg(lt, d * 0.45, d * 0.7)), 116);
    } });
    cue(st, 'whoosh'); cue(st + d7 * 0.1, 'pop', { gain: 0.5 }); cue(st + d7 * 0.28, 'thud', { gain: 0.7 }); [0.45, 0.55, 0.65].forEach((a) => cue(st + d7 * a, 'tock', { gain: 0.4 })); cue(st + d7 * 0.8, 'slide', { gain: 0.5, dur: 0.4 }); }

  // 8 · craziest: a scheduled reel can be rescheduled, shared now or deleted
  { const st = cs(8), d8 = len(8), mid = st + d8 * 0.5;
    add({ id: 'S08a', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip; a scheduled reel tile with a small gold clock badge', draw(lt, d, t) {
      nightPage(16);
      K.slip('CRAZIEST PART', 540, 200, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      reel(540, 900, 1.3 * R2(seg(lt, d * 0.1, d * 0.25)), P.sea, -0.03);
      clock(700, 660, 0.45 * R2(seg(lt, d * 0.3, d * 0.42)), t * 3);
      K.ribbon('SCHEDULED', 540, 1560, R2(seg(lt, d * 0.5, d * 0.8)), 116);
    } });
    add({ id: 'S08b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a menu fans out three rows in turn: RESCHEDULE, SHARE NOW, DELETE; each lights crimson as said', draw(lt, d, t) {
      room(17);
      const hot = lt < d * 0.25 ? 0 : lt < d * 0.55 ? 1 : 2;
      menu(540, 880, 1.0 * R2(seg(lt, 0.02, 0.15)), ['RESCHEDULE', 'SHARE NOW', 'DELETE'], hot, 0.02, seg(lt, d * 0.02, d * 0.6));
      K.ribbon('YOUR CALL', 540, 1500, R2(seg(lt, d * 0.65, d * 0.88)), 116);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d8 * 0.5 * 0.2, 'pop', { gain: 0.7 }); cue(st + d8 * 0.5 * 0.35, 'tock', { gain: 0.6 }); cue(st + d8 * 0.5 * 0.65, 'slam', { gain: 0.8 });
    cue(mid, 'whoosh'); [0.05, 0.3, 0.58].forEach((a) => cue(mid + d8 * 0.5 * a, 'pop', { gain: 0.7 })); cue(mid + d8 * 0.5 * 0.75, 'slam', { gain: 0.8 }); }

  // 9 · step 1: shoot all reels on one day
  { const st = cs(9), d9 = len(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '1 ONE DAY card; a ring of reel tiles around one gold day: BATCH SHOOT', draw(lt, d, t) {
      room(18);
      rankCard(1, 'ONE DAY', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 500);
      const ds = R2(seg(lt, d * 0.08, d * 0.22)); if (ds > 0) { ctx.save(); ctx.translate(540, 940); ctx.scale(ds, ds); cut(P_rr(-130, -130, 260, 260, 24), P.gold, { shadow: 0.7, edge: 5 }); K.label('S', 0, 10, 140, PAPER); ctx.restore(); }
      for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * TAU / 5, s = R2(seg(lt, d * (0.25 + k * 0.08), d * (0.35 + k * 0.08))); reel(540 + Math.cos(a) * 340, 940 + Math.sin(a) * 340, 0.5 * s, [P.sea, P.green, P.wine, P.royal, P.forest][k], a * 0.1); }
      K.ribbon('BATCH SHOOT', 540, 1600, R2(seg(lt, d * 0.7, d * 0.9)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d9 * 0.15, 'pop', { gain: 0.6 }); [0.3, 0.38, 0.46, 0.54, 0.62].forEach((a) => cue(st + d9 * a, 'pop', { gain: 0.4 })); cue(st + d9 * 0.8, 'slam', { gain: 0.8 }); }

  // 10 · step 2: schedule when your audience is online
  { const st = cs(10), d10 = len(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: '2 PEAK TIME card; figures light up their phones one by one as a clock hits the time', draw(lt, d, t) {
      dayPage(19);
      rankCard(2, 'PEAK TIME', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 540);
      clock(540, 640, 0.8 * R2(seg(lt, d * 0.08, d * 0.22)), lerp(0, 2, eio(seg(lt, d * 0.2, d * 0.5))));
      [180, 540, 900].forEach((x, k) => person({ x, y: 1450, h: 480, arm: 30, top: [P.royal, P.wine, P.green][k], glow: seg(lt, d * (0.45 + k * 0.08), d * (0.55 + k * 0.08)) }));
      K.ribbon('AUDIENCE ONLINE', 540, 1620, R2(seg(lt, d * 0.65, d * 0.88)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d10 * 0.15, 'pop', { gain: 0.5 }); cue(st + d10 * 0.45, 'tock', { gain: 0.8 }); [0.5, 0.58, 0.66].forEach((a) => cue(st + d10 * a, 'pop', { gain: 0.4 })); cue(st + d10 * 0.82, 'slam', { gain: 0.8 }); }

  // 11 · step 3: check scheduled content once a day
  { const st = cs(11), d11 = len(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: '3 CHECK card; a list of scheduled tiles, each gets a green tick: SCHEDULED CONTENT', draw(lt, d, t) {
      nightPage(20);
      rankCard(3, 'CHECK', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 440);
      const s = R2(seg(lt, d * 0.06, d * 0.2)); if (s > 0) { ctx.save(); ctx.translate(540, 920); ctx.scale(s, s);
        cut(P_rr(-380, -400, 760, 800, 26), PAPER, { shadow: 0.8, edge: 5 });
        [P.sea, P.green, P.wine].forEach((c, k) => { const yy = -260 + k * 250; cut(P_rr(-330, yy - 90, 130, 180, 14), c, { shadow: 0.2, edge: 2 }); cut(P_rr(-160, yy - 30, 300, 50, 16), P.stone, { shadow: 0, edge: 0 });
          const p = seg(lt, d * (0.3 + k * 0.12), d * (0.4 + k * 0.12)); if (p > 0) line([[220, yy], [220 + 30 * Math.min(1, p * 2), yy + 30 * Math.min(1, p * 2)], ...(p > 0.5 ? [[250 + 60 * (p - 0.5) * 2, yy + 30 - 70 * (p - 0.5) * 2]] : [])], P.green, 18); });
        ctx.restore(); }
      K.ribbon('ONCE A DAY', 540, 1600, R2(seg(lt, d * 0.7, d * 0.9)), 116);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d11 * 0.12, 'pop', { gain: 0.6 }); [0.35, 0.47, 0.59].forEach((a) => cue(st + d11 * a, 'tock', { gain: 0.6 })); cue(st + d11 * 0.82, 'slam', { gain: 0.8 }); }

  // 12 · loop: made on Sunday, posted at 11 sharp
  { const st = cs(12), d12 = len(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.16, note: 'left a gold S day tile + MADE SUNDAY; right the hook clock at 11 + POSTED', draw(lt, d, t) {
      room(2);
      const ds = R2(seg(lt, 0.02, 0.15)); if (ds > 0) { ctx.save(); ctx.translate(300, 760); ctx.scale(ds, ds); cut(P_rr(-130, -130, 260, 260, 24), P.gold, { shadow: 0.7, edge: 5 }); K.label('S', 0, 10, 140, PAPER); ctx.restore(); }
      K.slip('MADE SUNDAY', 300, 1000, R2(seg(lt, d * 0.1, d * 0.25)), -0.04, 52);
      clock(790, 760, 0.7 * R2(seg(lt, d * 0.35, d * 0.5)), 3);
      K.slip('POSTED 11:00', 790, 1000, R2(seg(lt, d * 0.45, d * 0.6)), 0.04, 52);
      K.ribbon('ON TIME', 540, 1500, R2(seg(lt, d * 0.6, d * 0.85)), 120);
    } });
    cue(st, 'whoosh'); cue(st + d12 * 0.1, 'pop', { gain: 0.6 }); cue(st + d12 * 0.42, 'tock', { gain: 0.7 }); cue(st + d12 * 0.7, 'slam', { gain: 0.9 }); }

  // 13 · follow + send to the friend who always forgets to post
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
