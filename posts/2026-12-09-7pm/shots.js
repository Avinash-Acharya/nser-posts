// 9 Dec 7pm: INSTAGRAM INSIGHTS: READING NON-FOLLOWERS TO SEE IF YOU'RE GROWING. Paper style.
// Facts (opened 8 Dec 2026): Social Media Today, "Instagram Updates Metrics to Focus Creators on Views" (7 Aug 2024): Instagram:
// "We're introducing 'Views' as the primary metric across all formats including reels, live, photos, carousels, and stories."
// Business Standard (8 Aug 2024): Mosseri: sends per reach and views are "probably the most important metrics for anybody trying
// to understand how their content is doing on Instagram." PhoneArena, "Instagram rolls out more actionable insights for its
// Creators" (29 Jan 2025): "Creators will also be able to break down their views between followers and non-followers."
// Instagram Business blog (19 Oct 2021): Accounts engaged has "a breakdown by followers and non-followers".
// The 1,000-view reel is an invented example; steps are our own advice. Faceless figures only; Mosseri = a quote card, no person.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, postCard, bigMark, rankCard, hand, hut, magnifier } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

/** a reel card (tall) with a play triangle; inner() draws extra content */
function reel(x, y, s, col, rot = 0, inner) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-150, -265, 300, 530, 26), col, { shadow: 0.6, edge: 5 });
  cut(P_circ(0, -30, 62), '#FFFBF0', { shadow: 0.4, edge: 3 }); cut(P_poly([[-18, -62], [-18, 2], [34, -30]]), P.crimson, { shadow: 0, edge: 0 });
  if (inner) inner(); ctx.restore(); }
/** an eye (views) */
function eye(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(-150, 0); ctx.quadraticCurveTo(0, -130, 150, 0); ctx.quadraticCurveTo(0, 130, -150, 0); ctx.closePath(); }, '#FFFBF0', { shadow: 0.6, edge: 5 });
  circle(0, 0, 58, P.royal); circle(0, 0, 26, P.ink); circle(16, -16, 10, '#FFFBF0'); ctx.restore(); }
/** the split bar: followers (stone) vs non-followers (crimson); f = follower share 0..1, p = grow 0..1 */
function splitBar(x, y, w, f, p, labels = true) { if (p <= 0) return; const ww = w * eo(clamp(p));
  cut(P_rr(x - w / 2, y - 60, ww, 120, 18), P.crimson, { shadow: 0.6, edge: 5 });
  cut(P_rr(x - w / 2, y - 60, Math.min(ww, w * f), 120, 18), P.stone, { shadow: 0, edge: 0 });
  if (labels && p > 0.7) { ctx.save(); ctx.globalAlpha = clamp((p - 0.7) * 3); K.label('FOLLOWERS', x - w / 2 + w * f / 2, y + 110, 34, P.ink); K.label('NON-FOLLOWERS', x - w / 2 + w * f + w * (1 - f) / 2, y + 110, 34, P.crimson); ctx.restore(); } }
/** a paper plane (send) */
function plane(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_poly([[-120, 10], [130, -70], [-30, 60]]), '#FFFBF0', { shadow: 0.6, edge: 4 }); cut(P_poly([[-30, 60], [130, -70], [-10, 110]]), P.stone, { shadow: 0.3, edge: 3 }); ctx.restore(); }
/** a quote card */
function quoteCard(x, y, s, rot, lines) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-380, -200, 760, 400, 20), '#FFFBF0', { shadow: 0.8, edge: 6 }); K.label('“', -320, -130, 150, P.crimson);
  lines.forEach((l, k) => K.label(l, 0, -60 + k * 90, 60, k === lines.length - 1 ? P.crimson : P.ink)); ctx.restore(); }
/** a heart */
function heart(x, y, s, col = P.crimson) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(0, 60); ctx.bezierCurveTo(-120, -20, -60, -110, 0, -45); ctx.bezierCurveTo(60, -110, 120, -20, 0, 60); ctx.closePath(); }, col, { shadow: 0.5, edge: 4 }); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · followers not growing? stop counting likes, look at this number
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.12, note: 'a creator stares at a follower counter stuck at the same number, flat line: STUCK', draw(lt, d, t) {
      room(2);
      person({ x: 250, y: 1500, h: 560, arm: 70, top: P.royal, glow: 0.5 });
      const g = R2(seg(lt, 0.02, 0.2)); if (g > 0) { ctx.save(); ctx.translate(680, 700); ctx.scale(g, g); cut(P_rr(-260, -200, 520, 400, 20), '#FFFBF0', { shadow: 0.7, edge: 5 });
        K.label('FOLLOWERS', 0, -140, 40, P.sepia); line([[-200, 120], [-200 + 400 * eo(seg(lt, d * 0.15, d * 0.6)), 120]], P.stoneDark, 12); ctx.restore(); }
      bigMark('—', 680, 720, R2(seg(lt, d * 0.2, d * 0.35)), 0, P.ink, 200);
      K.ribbon('STUCK?', 540, 1650, R2(seg(lt, d * 0.45, d * 0.75)), 116);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a heart gets struck out by a crimson X, a magnifier lands on a single gold NUMBER card: 1 NUMBER', draw(lt, d, t) {
      dayPage(3);
      heart(300, 700, 1.6 * R2(seg(lt, 0.02, 0.18)), P.crimson);
      bigMark('✕', 300, 700, R2(seg(lt, d * 0.15, d * 0.28)), 0, P.ink, 300);
      K.slip('LIKES', 300, 960, R2(seg(lt, d * 0.05, d * 0.18)), -0.04, 60);
      const g = R2(seg(lt, d * 0.35, d * 0.5)); if (g > 0) { ctx.save(); ctx.translate(760, 1000); ctx.rotate(0.04); ctx.scale(g, g); cut(P_rr(-180, -140, 360, 280, 20), '#FFFBF0', { shadow: 0.7, edge: 5 }); K.label('?', 0, 6, 170, P.gold); ctx.restore(); }
      magnifier(lerp(1000, 780, eio(seg(lt, d * 0.4, d * 0.6))), lerp(1400, 1000, eio(seg(lt, d * 0.4, d * 0.6))), 1.1 * R2(seg(lt, d * 0.4, d * 0.5)));
      K.ribbon('1 NUMBER', 540, 1620, R2(seg(lt, d * 0.6, d * 0.85)), 116);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.3, 'thud', { gain: 0.6 }); cue(st + d0 * 0.5 * 0.5, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.2, 'thud', { gain: 0.8 }); cue(mid + d0 * 0.5 * 0.45, 'pop', { gain: 0.6 }); cue(mid + d0 * 0.5 * 0.65, 'slam', { gain: 0.8 }); }

  // 1 · simply put: non-followers don't follow you but still watch your reel
  { const st = cs(1), d1 = len(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip; a reel on a phone; on the left a group of stone figures (FOLLOWERS), on the right crimson figures walk in from outside (NON-FOLLOWERS)', draw(lt, d, t) {
      room(5);
      K.slip('SIMPLY PUT', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      phoneBig(540, 760, 0.7 * R2(seg(lt, d * 0.05, d * 0.2)), 0, () => { reel(0, 0, 1.2, P.sea, 0); });
      [0, 1].forEach((k) => person({ x: 130 + k * 120, y: 1390, h: 340 * (R2(seg(lt, d * (0.15 + k * 0.05), d * (0.3 + k * 0.05))) || 0.001), arm: 70, top: P.stone }));
      [0, 1].forEach((k) => { const f = eio(seg(lt, d * (0.4 + k * 0.08), d * (0.7 + k * 0.08))); person({ x: lerp(1250 + k * 120, 830 + k * 120, f), y: 1390, h: 340, arm: 70, top: P.crimson, dir: -1, walk: f < 1 ? t * 9 : 0 }); });
      K.slip('NOT FOLLOWING', 720, 1470, R2(seg(lt, d * 0.6, d * 0.72)), 0.03, 46);
      K.ribbon('NON-FOLLOWERS', 540, 1640, R2(seg(lt, d * 0.7, d * 0.9)), 88);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d1 * 0.2, 'plop', { gain: 0.5 }); cue(st + d1 * 0.45, 'slide', { gain: 0.4, dur: 0.8 }); cue(st + d1 * 0.78, 'slam', { gain: 0.7 }); }

  // 2 · Aug 2024: Views became the main number for every format
  { const st = cs(2), d2 = len(2), mid = st + d2 * 0.45;
    add({ id: 'S02a', at: st, cam: [540, 960], zoom: 0.12, note: 'gold AUG 2024 stamp, a big paper eye opens: VIEWS', draw(lt, d, t) {
      K.parchment(6);
      bigMark('AUG 2024', 540, 460, R2(seg(lt, 0.05, 0.22)), -0.04, P.gold, 190);
      eye(540, 950, 1.6 * R2(seg(lt, d * 0.25, d * 0.42)));
      K.ribbon('VIEWS', 540, 1560, R2(seg(lt, d * 0.5, d * 0.78)), 130);
    } });
    add({ id: 'S02b', at: mid, cam: [540, 960], zoom: 0.16, note: 'four format cards (REEL, PHOTO, CAROUSEL, STORY) each get a small eye stamped: EVERY FORMAT', draw(lt, d, t) {
      dayPage(7);
      const items = [['REEL', 270, 620], ['PHOTO', 810, 620], ['CAROUSEL', 270, 1150], ['STORY', 810, 1150]];
      items.forEach(([w, x, y], k) => { const s = R2(seg(lt, d * (0.05 + k * 0.12), d * (0.18 + k * 0.12)));
        if (k === 0) reel(x, y - 40, 0.62 * s, P.sea, -0.04); else if (k === 1) postCard(x, y - 40, 0.75 * s, 0.04);
        else if (k === 2) { if (s > 0) { postCard(x + 30, y - 30, 0.65 * s, 0.1); postCard(x, y - 40, 0.65 * s, -0.04); } }
        else reel(x, y - 40, 0.62 * s, P.wine, 0.05, () => { circle(-105, -210, 20, '#F7EFDC'); });
        eye(x + 120, y - 210, 0.4 * R2(seg(lt, d * (0.12 + k * 0.12), d * (0.24 + k * 0.12))));
        K.slip(w, x, y + 200, s, k % 2 ? 0.04 : -0.04, 50); });
      K.ribbon('EVERY FORMAT', 540, 1640, R2(seg(lt, d * 0.62, d * 0.85)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'thud', { gain: 0.9 }); cue(st + d2 * 0.45 * 0.3, 'sparkle', { gain: 0.5 }); cue(st + d2 * 0.45 * 0.55, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); [0.1, 0.22, 0.34, 0.46].forEach((a) => cue(mid + d2 * 0.55 * a, 'plop', { gain: 0.5 })); cue(mid + d2 * 0.55 * 0.7, 'slam', { gain: 0.7 }); }

  // 3 · Jan 2025: Insights splits views into followers vs non-followers
  { const st = cs(3), d3 = len(3);
    add({ id: 'S03', at: st, cam: [540, 960], zoom: 0.14, note: 'gold JAN 2025 stamp, an INSIGHTS card, a paper bar splits in two: FOLLOWERS (stone) | NON-FOLLOWERS (crimson): THE SPLIT', draw(lt, d, t) {
      nightPage(8);
      bigMark('JAN 2025', 540, 330, R2(seg(lt, 0.03, 0.2)), -0.04, P.gold, 170);
      const g = R2(seg(lt, d * 0.15, d * 0.3)); if (g > 0) { ctx.save(); ctx.translate(540, 900); ctx.scale(g, g); cut(P_rr(-440, -280, 880, 560, 24), '#FFFBF0', { shadow: 0.8, edge: 6 }); K.label('INSIGHTS', 0, -200, 54, P.sepia); ctx.restore(); }
      splitBar(540, 900, 740, 0.55, seg(lt, d * 0.3, d * 0.7));
      K.ribbon('THE SPLIT', 540, 1600, R2(seg(lt, d * 0.65, d * 0.88)), 116);
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'thud', { gain: 0.9 }); cue(st + d3 * 0.22, 'pop', { gain: 0.5 }); cue(st + d3 * 0.35, 'slide', { gain: 0.5, dur: 0.8 }); cue(st + d3 * 0.75, 'slam', { gain: 0.8 }); }

  // 4 · you: 1,000 views, almost all your own followers
  { const st = cs(4), d4 = len(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.14, note: 'YOU slip, a creator holds a reel with gold 1,000 views; the split bar is almost all stone, a thin crimson sliver: ALL FOLLOWERS', draw(lt, d, t) {
      room(9);
      K.slip('YOU', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      person({ x: 150, y: 1400, h: 420, arm: 70, top: P.crimson, glow: 0.5 });
      reel(560, 620, 0.7 * R2(seg(lt, d * 0.05, d * 0.2)), P.sea, 0.03);
      eye(820, 420, 0.5 * R2(seg(lt, d * 0.15, d * 0.28)));
      bigMark('1,000', 840, 700, R2(seg(lt, d * 0.2, d * 0.35)), 0.05, P.gold, 130);
      splitBar(620, 1110, 560, 0.95, seg(lt, d * 0.4, d * 0.75), false);
      K.slip('FEW NEW', 760, 1290, R2(seg(lt, d * 0.6, d * 0.72)), 0.03, 52);
      K.ribbon('ALL FOLLOWERS', 540, 1640, R2(seg(lt, d * 0.65, d * 0.88)), 92);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.4 }); cue(st + d4 * 0.28, 'thud', { gain: 0.7 }); cue(st + d4 * 0.45, 'slide', { gain: 0.5, dur: 0.7 }); cue(st + d4 * 0.72, 'slam', { gain: 0.7 }); }

  // 5 · the reel never left home: no new people, no new followers
  { const st = cs(5), d5 = len(5), mid = st + d5 * 0.5;
    add({ id: 'S05a', at: st, cam: [540, 960], zoom: 0.12, note: 'a reel card bounces around inside a paper house and never gets out the door: NEVER LEFT HOME', draw(lt, d, t) {
      dayPage(10); ground(1450);
      hut(540, 1450, 2.4 * R2(seg(lt, 0.02, 0.2)), '#C9A574');
      const b = seg(lt, d * 0.2, d); reel(540 + Math.sin(b * 9) * 150, 1150 - Math.abs(Math.sin(b * 12)) * 120, 0.32 * R2(seg(lt, d * 0.15, d * 0.3)), P.sea, Math.sin(b * 7) * 0.2);
      K.slip('HOME', 540, 470, R2(seg(lt, d * 0.1, d * 0.25)), -0.03, 64);
      K.ribbon('NEVER LEFT HOME', 540, 1680, R2(seg(lt, d * 0.5, d * 0.8)), 84);
    } });
    add({ id: 'S05b', at: mid, cam: [540, 960], zoom: 0.16, note: 'outside the house an empty path, a NEW FOLLOWERS? slip with a crimson 0', draw(lt, d, t) {
      room(11);
      hut(240, 1400, 1.2 * R2(seg(lt, 0.02, 0.18)), '#C9A574');
      K.dashedRoute([[400, 1300], [620, 1200], [860, 1100]], eio(seg(lt, d * 0.1, d * 0.4)));
      bigMark('0', 800, 800, R2(seg(lt, d * 0.4, d * 0.52)), 0.05, P.crimson, 300);
      K.slip('NEW PEOPLE', 760, 480, R2(seg(lt, d * 0.25, d * 0.38)), 0.03, 64);
      K.ribbon('NO NEW FOLLOWERS', 540, 1640, R2(seg(lt, d * 0.6, d * 0.85)), 80);
    } });
    cue(st, 'whoosh'); [0.3, 0.45, 0.6, 0.75].forEach((a) => cue(st + d5 * 0.5 * a, 'boing', { gain: 0.3 })); cue(st + d5 * 0.5 * 0.6, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + d5 * 0.5 * 0.2, 'slide', { gain: 0.4, dur: 0.6 }); cue(mid + d5 * 0.5 * 0.45, 'thud', { gain: 0.9 }); cue(mid + d5 * 0.5 * 0.7, 'slam', { gain: 0.6 }); }

  // 6 · game changer: the reel with more non-followers carries you to new people
  { const st = cs(6), d6 = len(6);
    add({ id: 'S06', at: st, cam: [540, 960], zoom: 0.14, note: 'GAME CHANGER slip, two reels side by side with split bars; the right one is mostly crimson and gets a crown-like gold star, crimson figures stream toward it: NEW PEOPLE', draw(lt, d, t) {
      nightPage(12);
      K.slip('GAME CHANGER', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      reel(280, 640, 0.6 * R2(seg(lt, d * 0.05, d * 0.18)), P.stone, -0.04);
      reel(800, 640, 0.6 * R2(seg(lt, d * 0.12, d * 0.25)), P.sea, 0.04);
      splitBar(280, 1000, 380, 0.9, seg(lt, d * 0.2, d * 0.45), false);
      splitBar(800, 1000, 380, 0.3, seg(lt, d * 0.3, d * 0.55), false);
      bigMark('★', 800, 380, R2(seg(lt, d * 0.55, d * 0.67)), 0, P.gold, 180);
      [0, 1, 2].forEach((k) => { const f = eio(seg(lt, d * (0.5 + k * 0.06), d * (0.85 + k * 0.04))); person({ x: lerp(1300, 700 + k * 110, f), y: 1400, h: 260, arm: 70, top: P.crimson, dir: -1, phone: true, walk: f < 1 ? t * 9 : 0 }); });
      K.ribbon('NEW PEOPLE', 540, 1620, R2(seg(lt, d * 0.65, d * 0.88)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d6 * 0.3, 'slide', { gain: 0.4, dur: 0.6 }); cue(st + d6 * 0.6, 'sparkle', { gain: 0.6 }); cue(st + d6 * 0.78, 'slam', { gain: 0.8 }); }

  // 7 · craziest: Mosseri says views and sends per reach are probably the most important numbers
  { const st = cs(7), d7 = len(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip, an INSTAGRAM HEAD slip, a quote card "VIEWS + SENDS / REACH", an eye and a paper plane pop around it: MOST IMPORTANT', draw(lt, d, t) {
      dayPage(15);
      K.slip('CRAZIEST PART', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      K.slip('INSTAGRAM HEAD', 540, 400, R2(seg(lt, d * 0.08, d * 0.2)), 0.03, 52);
      quoteCard(540, 800, R2(seg(lt, d * 0.2, d * 0.35)), -0.02, ['VIEWS +', 'SENDS / REACH']);
      eye(250, 1160, 0.6 * R2(seg(lt, d * 0.4, d * 0.52)));
      plane(830 + Math.sin(t * 3) * 10, 1160, 0.9 * R2(seg(lt, d * 0.5, d * 0.62)), -0.2);
      K.ribbon('MOST IMPORTANT', 540, 1620, R2(seg(lt, d * 0.65, d * 0.88)), 88);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d7 * 0.14, 'pop', { gain: 0.5 }); cue(st + d7 * 0.28, 'thud', { gain: 0.7 }); cue(st + d7 * 0.46, 'pop', { gain: 0.6 }); cue(st + d7 * 0.56, 'zip', { gain: 0.5 }); cue(st + d7 * 0.75, 'slam', { gain: 0.8 }); }

  // 8 · step 1: open each reel's insights, look at the non-follower share
  { const st = cs(8), d8 = len(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.14, note: '1 OPEN INSIGHTS card, a phone with a reel; a finger taps, an insights sheet slides up with the split bar, crimson part pulses', draw(lt, d, t) {
      room(18);
      rankCard(1, 'OPEN INSIGHTS', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 700);
      phoneBig(540, 960, 1.0 * R2(seg(lt, 0.02, 0.18)), 0, () => {
        reel(0, -80, 1.15, P.sea, 0);
        const up = eio(seg(lt, d * 0.35, d * 0.55)); if (up > 0) { cut(P_rr(-180, lerp(380, -20, up), 360, 400, 24), '#F7EFDC', { shadow: 0.4, edge: 3 });
          K.label('INSIGHTS', 0, lerp(430, 30, up), 34, P.sepia);
          ctx.save(); ctx.translate(0, lerp(530, 130, up)); const pu = 1 + 0.05 * Math.sin(t * 8) * seg(lt, d * 0.6, d * 0.7);
          cut(P_rr(-150, -40, 300, 80, 14), P.crimson, { shadow: 0.3, edge: 3 }); cut(P_rr(-150, -40, 160, 80, 14), P.stone, { shadow: 0, edge: 0 });
          ctx.scale(pu, pu); ctx.restore(); } });
      hand(lerp(800, 620, eio(seg(lt, d * 0.1, d * 0.3))), lerp(1400, 1100, eio(seg(lt, d * 0.1, d * 0.3))), 0.7 * (1 - seg(lt, d * 0.35, d * 0.45)), -0.4, true);
      K.ribbon('NON-FOLLOWERS', 540, 1650, R2(seg(lt, d * 0.65, d * 0.88)), 88);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d8 * 0.3, 'tock', { gain: 0.7 }); cue(st + d8 * 0.4, 'slide', { gain: 0.5, dur: 0.6 }); cue(st + d8 * 0.75, 'slam', { gain: 0.7 }); }

  // 9 · step 2: find which of your last 10 reels had the most non-followers
  { const st = cs(9), d9 = len(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '2 FIND THE WINNER card, a grid of 10 small reels each with a mini split bar, a magnifier sweeps, one (most crimson) gets a gold star: LAST 10', draw(lt, d, t) {
      dayPage(19);
      rankCard(2, 'FIND THE WINNER', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 760);
      const fr = [0.8, 0.9, 0.7, 0.85, 0.3, 0.9, 0.75, 0.8, 0.95, 0.7];
      for (let k = 0; k < 10; k++) { const s = R2(seg(lt, d * (0.05 + k * 0.03), d * (0.15 + k * 0.03))); const x = 150 + (k % 5) * 195, y = 620 + Math.floor(k / 5) * 450;
        reel(x, y, 0.42 * s, k === 4 ? P.sea : P.stone, (k % 2 ? 0.04 : -0.04));
        if (s > 0) { cut(P_rr(x - 70, y + 140, 140, 32, 8), P.crimson, { shadow: 0.2, edge: 2 }); cut(P_rr(x - 70, y + 140, 140 * fr[k], 32, 8), P.stoneDark, { shadow: 0, edge: 0 }); } }
      const m = eio(seg(lt, d * 0.4, d * 0.65)); magnifier(lerp(200, 930, m), 980 + Math.sin(m * 6) * 40, 0.75 * R2(seg(lt, d * 0.38, d * 0.45)) * (1 - seg(lt, d * 0.68, d * 0.75)));
      bigMark('★', 930, 420, R2(seg(lt, d * 0.65, d * 0.75)), 0, P.gold, 170);
      K.ribbon('LAST 10 REELS', 540, 1620, R2(seg(lt, d * 0.7, d * 0.9)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); for (let k = 0; k < 10; k += 2) cue(st + d9 * (0.08 + k * 0.03), 'plop', { gain: 0.3 }); cue(st + d9 * 0.45, 'slide', { gain: 0.4, dur: 0.8 }); cue(st + d9 * 0.7, 'sparkle', { gain: 0.6 }); }

  // 10 · step 3: next reel on the same topic, same kind of hook
  { const st = cs(10), d10 = len(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: '3 DO IT AGAIN card, the star reel is copied: a second reel prints next to it with matching TOPIC and HOOK slips, an = sign', draw(lt, d, t) {
      nightPage(20);
      rankCard(3, 'DO IT AGAIN', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 640);
      reel(280, 820, 0.75 * R2(seg(lt, d * 0.05, d * 0.2)), P.sea, -0.04);
      bigMark('★', 280, 520, R2(seg(lt, d * 0.1, d * 0.22)), 0, P.gold, 120);
      bigMark('=', 540, 820, R2(seg(lt, d * 0.3, d * 0.42)), 0, P.gold, 200);
      reel(800, 820, 0.75 * R2(seg(lt, d * 0.4, d * 0.55)), P.forest, 0.04);
      K.slip('SAME TOPIC', 540, 1180, R2(seg(lt, d * 0.5, d * 0.62)), -0.03, 56);
      K.slip('SAME HOOK', 540, 1310, R2(seg(lt, d * 0.6, d * 0.72)), 0.03, 56);
      K.ribbon('NEXT REEL', 540, 1640, R2(seg(lt, d * 0.7, d * 0.9)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d10 * 0.35, 'pop', { gain: 0.6 }); cue(st + d10 * 0.48, 'plop', { gain: 0.6 }); cue(st + d10 * 0.56, 'pop', { gain: 0.5 }); cue(st + d10 * 0.66, 'pop', { gain: 0.5 }); cue(st + d10 * 0.8, 'slam', { gain: 0.7 }); }

  // 11 · loop: likes come from home, new followers from outside
  { const st = cs(11), d11 = len(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: 'a house on the left with hearts floating out (LIKES = HOME), on the right crimson figures arrive from outside (FOLLOWERS = OUTSIDE)', draw(lt, d, t) {
      dayPage(1); ground(1400);
      hut(270, 1400, 1.3 * R2(seg(lt, 0.02, 0.18)), '#C9A574');
      [0, 1, 2].forEach((k) => heart(200 + k * 80, 860 - ((t * 120 + k * 90) % 260), 0.5 * R2(seg(lt, d * (0.08 + k * 0.06), d * (0.2 + k * 0.06)))));
      K.slip('LIKES', 270, 560, R2(seg(lt, d * 0.1, d * 0.25)), -0.04, 62);
      [0, 1, 2].forEach((k) => { const f = eio(seg(lt, d * (0.4 + k * 0.07), d * (0.8 + k * 0.05))); person({ x: lerp(1300, 660 + k * 130, f), y: 1400, h: 360, arm: 70, top: P.crimson, dir: -1, walk: f < 1 ? t * 9 : 0 }); });
      K.slip('NEW FOLLOWERS', 740, 560, R2(seg(lt, d * 0.5, d * 0.65)), 0.04, 56);
      K.ribbon('GO OUTSIDE', 540, 1620, R2(seg(lt, d * 0.7, d * 0.9)), 110);
    } });
    cue(st, 'whoosh'); cue(st + d11 * 0.12, 'pop', { gain: 0.6 }); cue(st + d11 * 0.25, 'sparkle', { gain: 0.4 }); cue(st + d11 * 0.55, 'pop', { gain: 0.6 }); cue(st + d11 * 0.8, 'slam', { gain: 0.9 }); }

  // 12 · follow + send to a friend who only counts likes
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
