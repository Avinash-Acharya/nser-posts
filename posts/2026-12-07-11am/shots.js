// 7 Dec 11am: CREATOR BURNOUT: POST AT A PACE YOU CAN KEEP. Paper style.
// Facts (opened 6 Dec 2026): Entrepreneur, "'I Can't Afford to Take Breaks': Content Creators Are Struggling With Mental
// Health, Report Says" (12 Nov 2025): survey by Creators 4 Mental Health with Lupiani Insights & Strategies, "more than 500
// full and part-time creators across North America"; "62% report experiencing burnout"; "65% said they obsess over content
// performance"; advice "Limit analytics checking to once per day or less". RouteNote, "Head of Instagram, Adam Mosseri answers
// ... How often should you post on Instagram?" (6 Dec 2024): Mosseri pointed to "successful users that post one thing a month
// and others who post five Reels a day"; "coming up with a schedule that feels sustainable to you". The creator on screen is a
// generic paper figure. No real person's likeness, no logos.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, postCard, bigMark, rankCard, clock, hand, laptop, strike } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

/** a battery: level 0..1, red when low */
function battery(x, y, s, level, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-150, -80, 300, 160, 24), '#FFFBF0', { shadow: 0.6, edge: 5 }); cut(P_rr(150, -32, 30, 64, 8), P.ink, { shadow: 0, edge: 0 });
  const w = 260 * clamp(level); if (w > 2) cut(P_rr(-130, -60, w, 120, 12), level < 0.3 ? P.crimson : P.forest, { shadow: 0, edge: 0 });
  ctx.restore(); }
/** a week strip: 7 day boxes, `on` = which days get a dot, p = reveal */
function weekStrip(x, y, s, on, p = 1) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const D = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  for (let k = 0; k < 7; k++) { const q = R2(clamp(p * 7 - k)); if (q <= 0) continue; ctx.save(); ctx.translate(-390 + k * 130, 0); ctx.scale(q, q);
    cut(P_rr(-55, -70, 110, 140, 14), on.includes(k) ? P.gold : '#FFFBF0', { shadow: 0.4, edge: 3 }); K.label(D[k], 0, 4, 52, P.ink); ctx.restore(); }
  ctx.restore(); }
/** a small eye (for "checking") */
function eye(x, y, s, open = 1) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s * Math.max(0.1, open));
  cut(() => { ctx.beginPath(); ctx.moveTo(-90, 0); ctx.quadraticCurveTo(0, -70, 90, 0); ctx.quadraticCurveTo(0, 70, -90, 0); ctx.closePath(); }, '#FFFBF0', { shadow: 0.4, edge: 4 });
  circle(0, 0, 32, P.ink); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · tired of posting every day? you're not alone
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.12, note: 'night room: a slumped creator at a laptop, a battery drains to red: EVERY DAY?', draw(lt, d, t) {
      nightPage(2);
      laptop(540, 1150, 1.0 * R2(seg(lt, 0.02, 0.2)), () => { postCard(0, -20, 0.35, 0); });
      person({ x: 250, y: 1500, h: 520, arm: 40, top: P.wine, glow: 0.6 });
      battery(720, 520, 1.1 * R2(seg(lt, d * 0.1, d * 0.25)), lerp(0.9, 0.12, eio(seg(lt, d * 0.25, d * 0.7))), 0.05);
      K.ribbon('EVERY DAY?', 540, 1650, R2(seg(lt, d * 0.5, d * 0.8)), 100);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a crowd of small paper creators all holding phones, each with a low battery above: NOT ALONE', draw(lt, d, t) {
      dayPage(3);
      [[200, 1150], [420, 1250], [660, 1150], [880, 1250]].forEach(([x, y], k) => { const s = R2(seg(lt, d * (0.05 + k * 0.08), d * (0.2 + k * 0.08)));
        person({ x, y, h: 380 * s || 0.01, arm: 60, top: [P.sea, P.forest, P.wine, P.royal][k], glow: 0.7 }); battery(x, y - 470, 0.42 * s, 0.15); });
      K.ribbon('NOT ALONE', 540, 1550, R2(seg(lt, d * 0.5, d * 0.8)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.3, 'slide', { gain: 0.4, dur: 1 }); cue(st + d0 * 0.5 * 0.55, 'slam', { gain: 0.7 });
    cue(mid, 'whoosh'); [0.05, 0.13, 0.21, 0.29].forEach((a) => cue(mid + d0 * 0.5 * a, 'plop', { gain: 0.5 })); cue(mid + d0 * 0.5 * 0.55, 'slam', { gain: 0.8 }); }

  // 1 · simply put: burnout = so much work the fun is gone
  { const st = cs(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip, a tall stack of WORK cards grows, a small FUN heart above shrinks and drops: FUN = GONE', draw(lt, d, t) {
      room(5);
      K.slip('SIMPLY PUT', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      K.slip('BURNOUT', 540, 400, R2(seg(lt, d * 0.1, d * 0.25)), 0.03, 80);
      const n = Math.floor(6 * seg(lt, d * 0.2, d * 0.6));
      for (let k = 0; k < n; k++) cut(P_rr(330, 1380 - k * 110, 360, 90, 12), k % 2 ? P.stone : '#FFFBF0', { shadow: 0.4, edge: 3 });
      if (n) K.label('WORK', 510, 1430, 50, P.ink);
      const f = seg(lt, d * 0.55, d * 0.8); bigMark('♥', 820, lerp(620, 1100, eio(f)), lerp(1, 0.4, f) * R2(seg(lt, d * 0.15, d * 0.3)), f, P.crimson, 200);
      K.ribbon('FUN = GONE', 540, 1620, R2(seg(lt, d * 0.7, d * 0.9)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.25, 0.32, 0.39, 0.46, 0.53].forEach((a) => cue(st + len(1) * a, 'plop', { gain: 0.4 })); cue(st + len(1) * 0.6, 'thud', { gain: 0.6 }); cue(st + len(1) * 0.72, 'slam', { gain: 0.7 }); }

  // 2 · survey of 500+ creators: 62% had burnout
  { const st = cs(2), d2 = len(2), mid = st + d2 * 0.45;
    add({ id: 'S02a', at: st, cam: [540, 960], zoom: 0.12, note: 'a clipboard SURVEY slip, rows of tiny paper creators fill in: 500+ CREATORS', draw(lt, d, t) {
      dayPage(6);
      K.slip('SURVEY', 540, 260, R2(seg(lt, 0.02, 0.2)), -0.03, 80);
      for (let k = 0; k < 15; k++) { const s = R2(seg(lt, d * (0.1 + k * 0.03), d * (0.2 + k * 0.03))); if (s <= 0) continue;
        person({ x: 220 + (k % 5) * 160, y: 800 + Math.floor(k / 5) * 300, h: 220 * s, arm: 50, top: [P.sea, P.forest, P.wine][k % 3], phone: false }); }
      K.ribbon('500+ CREATORS', 540, 1620, R2(seg(lt, d * 0.6, d * 0.85)), 96);
    } });
    add({ id: 'S02b', at: mid, cam: [540, 960], zoom: 0.18, note: 'giant gold 62% stamps down, a bar fills 62 of 100: BURNOUT', draw(lt, d, t) {
      nightPage(7);
      bigMark('62%', 540, 760, R2(seg(lt, 0.05, 0.25)), -0.04, P.gold, 380);
      cut(P_rr(140, 1120, 800, 90, 45), '#FFFBF0', { shadow: 0.4, edge: 3 }); const w = 800 * 0.62 * eio(seg(lt, d * 0.2, d * 0.6)); if (w > 10) cut(P_rr(140, 1120, w, 90, 45), P.crimson, { shadow: 0, edge: 0 });
      K.ribbon('HAD BURNOUT', 540, 1500, R2(seg(lt, d * 0.5, d * 0.8)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.15, 0.25, 0.35, 0.45].forEach((a) => cue(st + d2 * 0.45 * a, 'plop', { gain: 0.4 })); cue(st + d2 * 0.45 * 0.65, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + 0.15, 'thud', { gain: 0.9 }); cue(mid + d2 * 0.55 * 0.25, 'slide', { gain: 0.4, dur: 1 }); cue(mid + d2 * 0.55 * 0.55, 'slam', { gain: 0.7 }); }

  // 3 · you: 2 AM, checking your reel's views again and again
  { const st = cs(3), d3 = len(3), mid = st + d3 * 0.45;
    add({ id: 'S03a', at: st, cam: [540, 960], zoom: 0.12, note: 'YOU slip, night: a clock ticks to 2:00, a figure in bed lit by a phone: 2 AM', draw(lt, d, t) {
      nightPage(8);
      K.slip('YOU', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      clock(780, 560, 1.1 * R2(seg(lt, 0.05, 0.22)), t * 0.5);
      cut(P_rr(100, 1180, 880, 160, 30), P.royal, { shadow: 0.6, edge: 4 }); cut(P_rr(130, 1100, 220, 110, 40), '#F7EFDC', { shadow: 0.4, edge: 3 });
      ctx.save(); ctx.translate(540, 1150); ctx.rotate(-Math.PI / 2); person({ x: 0, y: 260, h: 480, arm: 80, top: P.wine, glow: 0.9 }); ctx.restore();
      K.ribbon('2 AM', 540, 1600, R2(seg(lt, d * 0.4, d * 0.7)), 120);
    } });
    add({ id: 'S03b', at: mid, cam: [540, 960], zoom: 0.18, note: 'close phone: a views counter, a thumb pulls to refresh again and again, eye blinks: VIEWS? VIEWS? VIEWS?', draw(lt, d, t) {
      nightPage(9);
      phoneBig(540, 960, 1.1 * R2(seg(lt, 0.02, 0.18)), 0.02, () => { cut(P_rr(-186, -370, 372, 740, 0), M.screen, { shadow: 0, edge: 0 });
        const k = Math.floor(seg(lt, d * 0.1, d * 0.9) * 4); ctx.save(); ctx.translate(0, -180 + Math.sin(t * 12) * 6 * (k < 4)); ctx.rotate(t * 6); line([[0, -40], [30, 0]], P.gold, 10); ctx.restore();
        K.label('VIEWS', 0, 20, 60, '#F7EFDC'); K.label(String(120 + k * 2), 0, 120, 110, P.gold); });
      eye(220, 450, 1.0 * R2(seg(lt, 0.05, 0.2)), 0.5 + 0.5 * Math.abs(Math.sin(t * 2.5)));
      [0.25, 0.45, 0.65].forEach((a, k) => K.slip('VIEWS?', 860, 480 + k * 200, R2(seg(lt, d * a, d * (a + 0.12))), (k % 2 ? 0.06 : -0.06), 54));
      K.ribbon('AGAIN & AGAIN', 540, 1650, R2(seg(lt, d * 0.7, d * 0.9)), 88);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.4 }); cue(st + d3 * 0.45 * 0.2, 'tock', { gain: 0.6 }); cue(st + d3 * 0.45 * 0.5, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); [0.25, 0.45, 0.65].forEach((a) => cue(mid + d3 * 0.55 * a, 'tock', { gain: 0.5 })); cue(mid + d3 * 0.55 * 0.72, 'slam', { gain: 0.6 }); }

  // 4 · same survey: 65% obsess over performance
  { const st = cs(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.14, note: 'SAME SURVEY slip, a giant magnifier over a little chart, gold 65% stamps: OBSESSED', draw(lt, d, t) {
      dayPage(10);
      K.slip('SAME SURVEY', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 66);
      cut(P_rr(160, 520, 520, 380, 20), '#FFFBF0', { shadow: 0.5, edge: 4 });
      const p = eio(seg(lt, d * 0.1, d * 0.5)); for (let k = 0; k < 5; k++) { const h = [120, 220, 90, 260, 160][k] * p; if (h > 2) cut(P_rr(210 + k * 95, 860 - h, 60, h, 8), k === 3 ? P.crimson : P.sea, { shadow: 0, edge: 0 }); }
      bigMark('65%', 540, 1130, R2(seg(lt, d * 0.4, d * 0.55)), 0.05, P.gold, 300);
      eye(850, 720, 0.9 * R2(seg(lt, d * 0.25, d * 0.4)), 1);
      K.ribbon('OBSESSED', 540, 1580, R2(seg(lt, d * 0.65, d * 0.88)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(4) * 0.12, 'slide', { gain: 0.4, dur: 1 }); cue(st + len(4) * 0.42, 'thud', { gain: 0.9 }); cue(st + len(4) * 0.68, 'slam', { gain: 0.7 }); }

  // 5 · game changer: Instagram's head said it himself
  { const st = cs(5);
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.14, note: 'GAME CHANGER slip, a faceless generic paper figure on a small stage with a speech bubble "?" and a microphone; HEAD OF INSTAGRAM ribbon', draw(lt, d, t) {
      room(12);
      K.slip('GAME CHANGER', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      cut(P_rr(200, 1300, 680, 120, 20), P.wine, { shadow: 0.6, edge: 4 });
      person({ x: 540, y: 1300, h: 600 * R2(seg(lt, d * 0.08, d * 0.25)) || 0.01, arm: 110, top: P.royal, phone: false });
      bubble('HOW OFTEN?', 420, 520, R2(seg(lt, d * 0.35, d * 0.5)), false, 60);
      K.ribbon('HEAD OF INSTAGRAM', 540, 1600, R2(seg(lt, d * 0.55, d * 0.8)), 76);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(5) * 0.15, 'slide', { gain: 0.4, dur: 0.8 }); cue(st + len(5) * 0.38, 'pop', { gain: 0.7 }); cue(st + len(5) * 0.6, 'slam', { gain: 0.8 }); }

  // 6 · some post once a month, some five reels a day
  { const st = cs(6);
    add({ id: 'S06', at: st, cam: [540, 960], zoom: 0.14, note: 'split: left a month page with ONE card (1 / MONTH), right a day page with FIVE cards fanning out (5 / DAY); both get a gold tick', draw(lt, d, t) {
      dayPage(13);
      line([[540, 420], [540, 1450]], 'rgba(40,30,20,0.25)', 6);
      const a = R2(seg(lt, 0.02, 0.2)); cut(P_rr(110, 480, 320, 380, 18), '#FFFBF0', { shadow: 0.5 * a, edge: 3 }); if (a > 0.5) K.label('MONTH', 270, 540, 44, P.ink);
      postCard(270, 720, 0.45 * R2(seg(lt, d * 0.1, d * 0.25)), -0.04);
      bigMark('1', 270, 1080, R2(seg(lt, d * 0.2, d * 0.32)), 0, P.gold, 200); K.slip('/ MONTH', 270, 1260, R2(seg(lt, d * 0.25, d * 0.38)), -0.04, 52);
      for (let k = 0; k < 5; k++) postCard(810 + (k - 2) * 45, 700 + Math.abs(k - 2) * 20, 0.34 * R2(seg(lt, d * (0.4 + k * 0.05), d * (0.5 + k * 0.05))), (k - 2) * 0.12);
      bigMark('5', 810, 1080, R2(seg(lt, d * 0.62, d * 0.72)), 0, P.gold, 200); K.slip('/ DAY', 810, 1260, R2(seg(lt, d * 0.65, d * 0.75)), 0.04, 52);
      K.ribbon('BOTH WORK', 540, 1600, R2(seg(lt, d * 0.75, d * 0.92)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(6) * 0.22, 'thud', { gain: 0.7 }); [0.4, 0.45, 0.5, 0.55, 0.6].forEach((a) => cue(st + len(6) * a, 'plop', { gain: 0.4 })); cue(st + len(6) * 0.64, 'thud', { gain: 0.7 }); cue(st + len(6) * 0.78, 'slam', { gain: 0.8 }); }

  // 7 · craziest: his advice = a schedule you can keep for the long run
  { const st = cs(7), d7 = len(7), mid = st + d7 * 0.45;
    add({ id: 'S07a', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip, a sprinter figure collapses early (cross), a walker keeps going along a dashed road (tick)', draw(lt, d, t) {
      nightPage(14);
      K.slip('CRAZIEST PART', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      K.dashedRoute([[120, 1250], [540, 1150], [960, 1250]], eio(seg(lt, d * 0.05, d * 0.6)));
      person({ x: lerp(160, 420, eio(seg(lt, d * 0.1, d * 0.4))), y: 1150, h: 340, arm: 120, top: P.crimson, phone: false });
      bigMark('✗', 420, 800, R2(seg(lt, d * 0.4, d * 0.55)), 0, P.crimson, 150);
      person({ x: lerp(160, 800, eio(seg(lt, d * 0.1, d * 0.95))), y: 1300, h: 340, arm: 40, top: P.forest, phone: false });
      K.ribbon('NOT A SPRINT', 540, 1620, R2(seg(lt, d * 0.55, d * 0.8)), 96);
    } });
    add({ id: 'S07b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a calendar of months flips by with steady dots; ribbon SUSTAINABLE', draw(lt, d, t) {
      dayPage(15);
      K.timeline(['JAN', 'APR', 'JUL', 'OCT'], 160, 520, 760, eio(seg(lt, 0.05, d * 0.6)), Math.min(3, Math.floor(seg(lt, 0.05, d * 0.6) * 4)));
      weekStrip(540, 950, 1.0 * R2(seg(lt, d * 0.15, d * 0.3)), [0, 3], seg(lt, d * 0.15, d * 0.5));
      bigMark('✓', 540, 1210, R2(seg(lt, d * 0.5, d * 0.62)), 0, P.forest, 160);
      K.ribbon('ONE YOU CAN KEEP', 540, 1560, R2(seg(lt, d * 0.55, d * 0.8)), 80);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d7 * 0.45 * 0.1, 'slide', { gain: 0.4, dur: 1 }); cue(st + d7 * 0.45 * 0.45, 'thud', { gain: 0.7 }); cue(st + d7 * 0.45 * 0.6, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + 0.1, 'slide', { gain: 0.4, dur: 1.2 }); cue(mid + d7 * 0.55 * 0.52, 'pop', { gain: 0.7 }); cue(mid + d7 * 0.55 * 0.6, 'slam', { gain: 0.8 }); }

  // 8 · step 1: a weekly number that doesn't drain you
  { const st = cs(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.14, note: '1 PICK YOUR NUMBER card, a week strip with 3 gold days, battery stays green: YOUR PACE', draw(lt, d, t) {
      room(18);
      rankCard(1, 'PICK YOUR NUMBER', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 760);
      weekStrip(540, 680, 1.0 * R2(seg(lt, d * 0.05, d * 0.18)), lt > d * 0.45 ? [0, 2, 4] : [], seg(lt, d * 0.05, d * 0.4));
      bigMark('3×', 300, 1080, R2(seg(lt, d * 0.45, d * 0.58)), 0, P.gold, 220);
      battery(740, 1080, 0.9 * R2(seg(lt, d * 0.5, d * 0.62)), 0.85, 0.04);
      K.ribbon('YOUR PACE', 540, 1450, R2(seg(lt, d * 0.7, d * 0.88)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); [0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4].forEach((a) => cue(st + len(8) * a, 'plop', { gain: 0.3 })); cue(st + len(8) * 0.48, 'thud', { gain: 0.7 }); cue(st + len(8) * 0.72, 'slam', { gain: 0.7 }); }

  // 9 · step 2: shoot several reels in one day, rest the other days
  { const st = cs(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '2 BATCH + REST card: one day page stacks 4 reel cards (SHOOT DAY), then the creator lies on a sofa with a moon (REST)', draw(lt, d, t) {
      dayPage(19);
      rankCard(2, 'BATCH + REST', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 680);
      for (let k = 0; k < 4; k++) postCard(200 + k * 70, 760 + k * 30, 0.38 * R2(seg(lt, d * (0.1 + k * 0.06), d * (0.2 + k * 0.06))), (k - 1.5) * 0.08);
      K.slip('1 DAY', 300, 1160, R2(seg(lt, d * 0.35, d * 0.45)), -0.04, 56);
      cut(P_rr(600, 960, 380, 120, 30), P.royal, { shadow: 0.5 * R2(seg(lt, d * 0.45, d * 0.55)), edge: 3 });
      if (lt > d * 0.5) { ctx.save(); ctx.translate(790, 940); ctx.rotate(-Math.PI / 2); person({ x: 0, y: 160, h: 300, arm: 40, top: P.forest, phone: false }); ctx.restore(); }
      circle(880, 640, 70 * R2(seg(lt, d * 0.5, d * 0.62)), '#F2E6C4');
      K.slip('REST', 790, 1160, R2(seg(lt, d * 0.55, d * 0.65)), 0.04, 56);
      K.ribbon('SHOOT, THEN REST', 540, 1560, R2(seg(lt, d * 0.7, d * 0.9)), 84);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); [0.1, 0.16, 0.22, 0.28].forEach((a) => cue(st + len(9) * a, 'plop', { gain: 0.5 })); cue(st + len(9) * 0.5, 'pop', { gain: 0.5 }); cue(st + len(9) * 0.72, 'slam', { gain: 0.7 }); }

  // 10 · step 3: analytics once a day, max
  { const st = cs(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: '3 CHECK ONCE card: three phones with charts, two get struck out, one stays with a tick; 1× / DAY', draw(lt, d, t) {
      nightPage(20);
      rankCard(3, 'CHECK ONCE', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 620);
      [220, 540, 860].forEach((x, k) => { phoneBig(x, 860, 0.5 * R2(seg(lt, d * (0.05 + k * 0.06), d * (0.18 + k * 0.06))), (k - 1) * 0.05, () => { cut(P_rr(-186, -370, 372, 740, 0), M.screen, { shadow: 0, edge: 0 }); for (let b = 0; b < 4; b++) cut(P_rr(-130 + b * 70, 150 - [80, 160, 110, 220][b], 50, [80, 160, 110, 220][b], 6), P.sea, { shadow: 0, edge: 0 }); });
        if (k > 0) bigMark('✗', x, 860, R2(seg(lt, d * (0.4 + k * 0.08), d * (0.5 + k * 0.08))), 0, P.crimson, 200); });
      bigMark('✓', 220, 1180, R2(seg(lt, d * 0.62, d * 0.72)), 0, P.forest, 140);
      K.ribbon('1× A DAY', 540, 1550, R2(seg(lt, d * 0.7, d * 0.88)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); [0.05, 0.11, 0.17].forEach((a) => cue(st + len(10) * a, 'plop', { gain: 0.5 })); cue(st + len(10) * 0.48, 'thud', { gain: 0.6 }); cue(st + len(10) * 0.56, 'thud', { gain: 0.6 }); cue(st + len(10) * 0.66, 'pop', { gain: 0.6 }); cue(st + len(10) * 0.74, 'slam', { gain: 0.8 }); }

  // 11 · loop: not the tired creator, the one who sticks around wins
  { const st = cs(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: 'split: left the slumped creator with red battery (TIRED, struck), right a smiling-pose creator with green battery and a gold seal (STAYS = WINS)', draw(lt, d, t) {
      nightPage(1);
      line([[540, 450], [540, 1450]], 'rgba(247,239,220,0.35)', 6);
      person({ x: 270, y: 1250, h: 420 * R2(seg(lt, 0.02, 0.18)) || 0.01, arm: 30, top: P.stone, glow: 0.3 });
      battery(270, 620, 0.7 * R2(seg(lt, d * 0.05, d * 0.2)), 0.1);
      K.slip('TIRED', 270, 1380, R2(seg(lt, d * 0.15, d * 0.28)), -0.04, 56); strike(270, 1380, 260, seg(lt, d * 0.35, d * 0.5));
      person({ x: 810, y: 1250, h: 500 * R2(seg(lt, d * 0.4, d * 0.55)) || 0.01, arm: 130, top: P.crimson, phone: false });
      battery(810, 620, 0.7 * R2(seg(lt, d * 0.45, d * 0.58)), 0.9);
      K.ribbon('THE ONE WHO STAYS', 540, 1620, R2(seg(lt, d * 0.6, d * 0.82)), 76);
    } });
    cue(st, 'whoosh'); cue(st + len(11) * 0.1, 'pop', { gain: 0.6 }); cue(st + len(11) * 0.4, 'zip', { gain: 0.5 }); cue(st + len(11) * 0.5, 'pop', { gain: 0.6 }); cue(st + len(11) * 0.65, 'slam', { gain: 0.9 }); }

  // 12 · follow + send to a worn-out friend
  { const st = cs(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, a full battery flies to a friend, handle slip', draw(lt, d, t) {
      dayPage(20); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 60, dir: -1, top: P.wine, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      const f = eio(seg(lt, d * 0.4, d * 0.8)); if (f > 0 && f < 1) battery(lerp(200, 640, f), lerp(1250, 1150, f) - Math.sin(f * Math.PI) * 120, 0.4, 0.9);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(12) * 0.5, 'zip', { gain: 0.4 }); cue(st + len(12) * 0.8, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
