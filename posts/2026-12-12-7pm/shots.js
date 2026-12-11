// 12 Dec 7pm: PINNED POSTS AND GRID REORDER: MAKE YOUR INSTAGRAM PROFILE A PORTFOLIO. Paper style.
// Facts (opened 11 Dec 2026): TechCrunch "Instagram now lets you pin posts to your profile" (7 Jun 2022): pin "photos or Reels, to
// the top of their profile grid"; three dots -> "Pin to your profile". PetaPixel "Instagram Swaps Square Profile Grids for
// Rectangles" (23 Jan 2025): grid now rectangles; Adam Mosseri: "most of what's uploaded, both photos and videos, are vertical".
// Fonearena (9 Jun 2026) + Gizmodo (9 Jun 2026): Instagram rolled out grid reordering: long-press a post, "Reorder Grid", drag;
// "rolling out gradually". The Bengaluru fitness creator is our own example. Faceless figures, no logos, no real profiles.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bigMark, rankCard, hand, magnifier, strike, pin } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

const COLS = [P.sea, P.wine, P.green, P.stone, P.royal, P.forest, P.sky, P.sepia, P.seaDark];
/** one grid tile at (x, y) of size w x h; play = reel triangle; star = best reel (gold) */
function tile(x, y, w, h, col, s = 1, play = false) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-w / 2, -h / 2, w, h, 10), col, { shadow: 0.5, edge: 4 });
  if (play) { cut(P_circ(0, 0, Math.min(w, h) * 0.18), '#FFFBF0', { shadow: 0.3, edge: 2 }); const r = Math.min(w, h) * 0.08; cut(P_poly([[-r * 0.7, -r], [-r * 0.7, r], [r, 0]]), P.crimson, { shadow: 0, edge: 0 }); }
  ctx.restore(); }
/** a 3 x rows grid centred on cx, top y0; cell w x h, gap g; appear 0..1 staggered; colour fn */
function grid(cx, y0, w, h, rows, p, colOf = (k) => COLS[k % COLS.length], playOf = () => false, g = 14) {
  for (let k = 0; k < rows * 3; k++) { const c = k % 3, r = Math.floor(k / 3); const a = R2(clamp(p * (rows * 3 + 3) / 3 - k / 3));
    tile(cx + (c - 1) * (w + g), y0 + r * (h + g) + h / 2, w, h, colOf(k), a, playOf(k)); } }
/** a profile header strip (avatar circle + three bars) */
function header(cx, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(cx, y); ctx.scale(s, s);
  cut(P_circ(-280, 0, 80), P.skin, { shadow: 0.5, edge: 4 }); cut(() => { ctx.beginPath(); ctx.arc(-280, -10, 82, Math.PI, TAU); ctx.closePath(); }, M.hair, { shadow: 0, edge: 0 });
  [0, 1, 2].forEach((k) => cut(P_rr(-140 + k * 150, -30, 110, 60, 12), P.stone, { shadow: 0.3, edge: 2 })); ctx.restore(); }
/** a three-dots menu card with one highlighted row */
function menu(x, y, s, rowWord, hi) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-300, -200, 600, 400, 26), '#FFFBF0', { shadow: 0.8, edge: 6 });
  for (let k = 0; k < 3; k++) { const yy = -120 + k * 120; if (k === 1 && hi > 0) cut(P_rr(-280, yy - 50, 560 * clamp(hi), 100, 14), 'rgba(200,149,47,0.45)', { shadow: 0, edge: 0 });
    if (k === 1) K.label(rowWord, 0, yy + 4, 46, P.crimson); else cut(P_rr(-200, yy - 14, 400, 28, 14), P.stone, { shadow: 0, edge: 0 }); }
  ctx.restore(); }
/** three dots */
function dots(x, y, s) { if (s <= 0) return; for (let k = -1; k <= 1; k++) circle(x + k * 44 * s, y, 16 * s, P.ink); }
/** a paper plane (send) */
function plane(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_poly([[-120, 10], [130, -70], [-30, 60]]), '#FFFBF0', { shadow: 0.6, edge: 4 }); cut(P_poly([[-30, 60], [130, -70], [-10, 110]]), P.stone, { shadow: 0.3, edge: 3 }); ctx.restore(); }
/** a dumbbell */
function dumbbell(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-120, -14, 240, 28, 10), P.stoneDark, { shadow: 0.4, edge: 3 }); for (const k of [-1, 1]) cut(P_rr(k * 120 - 30, -70, 60, 140, 14), P.ink, { shadow: 0.5, edge: 3 }); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · a brand opens your profile and first sees your weakest reel?
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.12, note: 'BRAND slip; a figure with a magnifier looks at a big phone showing a profile', draw(lt, d, t) {
      room(2);
      phoneBig(660, 860, 1.05 * R2(seg(lt, 0.02, 0.18)), 0.02, () => { cut(P_rr(-186, -370, 372, 740, 0), '#FFFBF0', { shadow: 0, edge: 0 }); header(0, -290, 0.5); grid(0, -200, 110, 146, 3, seg(lt, d * 0.15, d * 0.55)); });
      person({ x: 170, y: 1400, h: 540, arm: 80, top: P.royal, phone: false });
      magnifier(lerp(300, 520, eio(seg(lt, d * 0.4, d * 0.8))), 760, 0.7 * R2(seg(lt, d * 0.3, d * 0.42)));
      K.slip('BRAND', 190, 680, R2(seg(lt, d * 0.08, d * 0.2)), -0.04, 64);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.18, note: 'one dull grey reel tile fills the screen; crimson WEAKEST REEL? ribbon', draw(lt, d, t) {
      dayPage(3);
      tile(540, 820, 520, 700, P.stoneDark, R2(seg(lt, 0.02, 0.2)), true);
      bigMark('?', 860, 420, R2(seg(lt, d * 0.2, d * 0.35)), 0.1, P.crimson, 300);
      K.ribbon('WEAKEST REEL?', 540, 1460, R2(seg(lt, d * 0.35, d * 0.6)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.3, 'slide', { gain: 0.4, dur: 0.6 }); cue(st + d0 * 0.5 * 0.7, 'sparkle', { gain: 0.4 });
    cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.1, 'thud', { gain: 0.8 }); cue(mid + d0 * 0.5 * 0.3, 'pop', { gain: 0.6 }); cue(mid + d0 * 0.5 * 0.5, 'slam', { gain: 0.8 }); }

  // 1 · simply put: your profile grid is your portfolio
  { const st = cs(1), d1 = len(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip; a 3x3 grid pops in, then a leather portfolio cover closes around it: PORTFOLIO', draw(lt, d, t) {
      room(5);
      K.slip('SIMPLY PUT', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      const f = eio(seg(lt, d * 0.5, d * 0.7)); if (f > 0) cut(P_rr(540 - 360 - 30 * f, 470 - 30 * f, 720 + 60 * f, 760 + 60 * f, 30), '#8C5E3C', { shadow: 0.9 * f, edge: 6 });
      grid(540, 500, 210, 230, 3, seg(lt, d * 0.08, d * 0.45));
      K.ribbon('PORTFOLIO', 540, 1580, R2(seg(lt, d * 0.65, d * 0.88)), 124);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d1 * 0.2, 'slide', { gain: 0.4, dur: 0.6 }); cue(st + d1 * 0.6, 'thud', { gain: 0.7 }); cue(st + d1 * 0.8, 'slam', { gain: 0.8 }); }

  // 2 · grid isn't squares anymore: tall rectangles, because most photos and videos are vertical
  { const st = cs(2), d2 = len(2), mid = st + d2 * 0.55;
    add({ id: 'S02a', at: st, cam: [540, 960], zoom: 0.14, note: 'a grid of squares stretches into tall rectangles; SQUARE slip struck, TALL ribbon', draw(lt, d, t) {
      dayPage(6);
      const g = eio(seg(lt, d * 0.35, d * 0.65));
      grid(540, 380, 230, lerp(230, 307, g), 3, seg(lt, 0.02, 0.3));
      K.slip('SQUARE', 540, 250, R2(seg(lt, d * 0.05, d * 0.18)), -0.03, 64); strike(400, 262, 280, seg(lt, d * 0.35, d * 0.5));
      K.ribbon('TALL', 540, 1650, R2(seg(lt, d * 0.65, d * 0.9)), 140);
    } });
    add({ id: 'S02b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a phone stands upright; a VERTICAL arrow runs top to bottom; gold MOST UPLOADS slip', draw(lt, d, t) {
      room(7);
      phoneBig(420, 860, 1.0 * R2(seg(lt, 0.02, 0.2)), 0, () => { cut(P_rr(-186, -370, 372, 740, 0), P.sea, { shadow: 0, edge: 0 }); person({ x: 0, y: 370, h: 460, arm: 40, top: P.wine, phone: false }); });
      const a = seg(lt, d * 0.2, d * 0.5); if (a > 0) { line([[820, 460], [820, 460 + 820 * a]], P.crimson, 22); if (a >= 1) cut(P_poly([[770, 1270], [870, 1270], [820, 1350]]), P.crimson, { shadow: 0.4, edge: 0 }); }
      K.ribbon('MOST ARE VERTICAL', 540, 1600, R2(seg(lt, d * 0.5, d * 0.8)), 84);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d2 * 0.55 * 0.45, 'zip', { gain: 0.6 }); cue(st + d2 * 0.55 * 0.55, 'slide', { gain: 0.5, dur: 0.6 }); cue(st + d2 * 0.55 * 0.8, 'slam', { gain: 0.8 });
    cue(mid, 'whoosh'); cue(mid + d2 * 0.45 * 0.3, 'slide', { gain: 0.5, dur: 0.5 }); cue(mid + d2 * 0.45 * 0.65, 'slam', { gain: 0.7 }); }

  // 3 · keep your reel cover clear in a tall frame
  { const st = cs(3), d3 = len(3);
    add({ id: 'S03', at: st, cam: [540, 960], zoom: 0.16, note: 'a tall frame; a cover card slides in: big clear title bar inside the frame; tick: CLEAR COVER', draw(lt, d, t) {
      dayPage(8);
      const g = R2(seg(lt, 0.02, 0.2)); if (g > 0) { ctx.save(); ctx.translate(540, 860); ctx.scale(g, g); ctx.lineWidth = 16; ctx.setLineDash([40, 24]); ctx.strokeStyle = P.ink; ctx.strokeRect(-270, -360, 540, 720); ctx.setLineDash([]); ctx.restore(); }
      const f = eo(seg(lt, d * 0.2, d * 0.45)); if (f > 0) { tile(lerp(1300, 540, f), 860, 520, 700, P.royal, 1, false); cut(P_rr(lerp(1300, 540, f) - 200, 620, 400, 110, 16), P.gold, { shadow: 0.5, edge: 4 }); K.label('TITLE', lerp(1300, 540, f), 680, 60, P.ink); }
      const tk = R2(seg(lt, d * 0.55, d * 0.68)); if (tk > 0) { ctx.save(); ctx.translate(840, 1260); ctx.scale(tk, tk); line([[-80, 0], [-20, 60], [100, -80]], P.green, 34); ctx.restore(); }
      K.ribbon('CLEAR COVER', 540, 1600, R2(seg(lt, d * 0.62, d * 0.88)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d3 * 0.3, 'slide', { gain: 0.6, dur: 0.5 }); cue(st + d3 * 0.62, 'tock', { gain: 0.8 }); cue(st + d3 * 0.8, 'slam', { gain: 0.8 }); }

  // 4 · you: fitness creator in Bengaluru, best reel is three months old
  { const st = cs(4), d4 = len(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.14, note: 'YOU + BENGALURU slips; creator with a dumbbell; a gold BEST REEL tile; gold 3 MONTHS stamp', draw(lt, d, t) {
      dayPage(10); ground(1450);
      K.slip('YOU', 300, 220, R2(seg(lt, 0.02, 0.18)), -0.03, 70); K.slip('BENGALURU', 740, 240, R2(seg(lt, d * 0.1, d * 0.22)), 0.04, 62);
      person({ x: 300, y: 1450, h: 620, arm: 100 + 40 * Math.sin(t * 5), top: P.green, phone: false });
      dumbbell(430, 900 - 30 * Math.sin(t * 5), 0.8 * R2(seg(lt, d * 0.15, d * 0.28)), 0.2);
      tile(780, 820, 300, 400, P.gold, R2(seg(lt, d * 0.35, d * 0.5)), true); K.slip('BEST', 780, 580, R2(seg(lt, d * 0.42, d * 0.55)), 0.05, 50);
      bigMark('3 MONTHS', 730, 1300, R2(seg(lt, d * 0.62, d * 0.78)), -0.05, P.gold, 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d4 * 0.25, 'tock', { gain: 0.5 }); cue(st + d4 * 0.45, 'pop', { gain: 0.6 }); cue(st + d4 * 0.72, 'thud', { gain: 0.9 }); }

  // 5 · buried at the bottom, random posts on top
  { const st = cs(5), d5 = len(5);
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.14, note: 'a long grid; the gold best tile sinks to the bottom row; grey RANDOM tiles fill the top: BURIED', draw(lt, d, t) {
      room(11);
      const sink = eio(seg(lt, d * 0.15, d * 0.5));
      grid(540, 280, 230, 300, 4, seg(lt, 0.02, 0.25), (k) => (k < 6 ? P.stone : COLS[k % COLS.length]));
      tile(540, lerp(430, 1372, sink), 230, 300, P.gold, R2(seg(lt, 0.05, 0.2)), true);
      K.slip('RANDOM', 540, 200, R2(seg(lt, d * 0.45, d * 0.58)), -0.03, 64);
      K.ribbon('BURIED', 540, 1700, R2(seg(lt, d * 0.6, d * 0.85)), 130);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d5 * 0.2, 'slide', { gain: 0.6, dur: 0.8 }); cue(st + d5 * 0.52, 'thud', { gain: 0.8 }); cue(st + d5 * 0.75, 'slam', { gain: 0.8 }); }

  // 6 · game changer: pin any post or reel, it stays at the very top
  { const st = cs(6), d6 = len(6);
    add({ id: 'S06', at: st, cam: [540, 960], zoom: 0.14, note: 'GAME CHANGER slip; the gold tile flies from the bottom to the top-left of the grid; a crimson pin stabs it: PINNED', draw(lt, d, t) {
      nightPage(12);
      K.slip('GAME CHANGER', 540, 200, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      grid(540, 380, 230, 300, 3, 1, () => P.stone);
      const f = eio(seg(lt, d * 0.15, d * 0.45)); tile(lerp(540, 296, f), lerp(1500, 530, f) - Math.sin(f * Math.PI) * 120, 230, 300, P.gold, 1, true);
      pin(296 + 60, 430 + 20, R2(seg(lt, d * 0.45, d * 0.58)) * 1.2);
      K.ribbon('PINNED ON TOP', 540, 1600, R2(seg(lt, d * 0.62, d * 0.88)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d6 * 0.2, 'whoosh', { gain: 0.5 }); cue(st + d6 * 0.5, 'tock', { gain: 0.9 }); cue(st + d6 * 0.8, 'slam', { gain: 0.8 }); }

  // 7 · craziest: change the order of the whole grid: hold a post, tap Reorder grid
  { const st = cs(7), d7 = len(7), mid = st + d7 * 0.45;
    add({ id: 'S07a', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip; a finger holds a tile, a menu pops with REORDER GRID highlighted', draw(lt, d, t) {
      dayPage(15);
      K.slip('CRAZIEST PART', 540, 200, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      grid(540, 380, 230, 300, 3, seg(lt, 0.02, 0.25));
      const press = seg(lt, d * 0.25, d * 0.45); hand(560, lerp(1300, 720, eio(seg(lt, d * 0.1, d * 0.3))), 0.8 * R2(seg(lt, d * 0.08, d * 0.2)), 0, true);
      if (press > 0) { ctx.save(); ctx.globalAlpha = 0.5 * press; ctx.lineWidth = 12; ctx.strokeStyle = P.gold; ctx.beginPath(); ctx.arc(540, 690, 60 + 40 * press, 0, TAU); ctx.stroke(); ctx.restore(); }
      menu(540, 1260, R2(seg(lt, d * 0.5, d * 0.65)), 'REORDER GRID', seg(lt, d * 0.7, d * 0.85));
    } });
    add({ id: 'S07b', at: mid, cam: [540, 960], zoom: 0.18, note: 'tiles swap places along curved paths; gold ribbon YOUR ORDER', draw(lt, d, t) {
      room(14);
      const f = eio(seg(lt, d * 0.15, d * 0.55)), cx = (c) => 540 + (c - 1) * 244, cy = (r) => 380 + r * 314 + 150;
      for (let k = 0; k < 9; k++) { const c = k % 3, r = Math.floor(k / 3); const tk = [8, 1, 6, 3, 4, 5, 2, 7, 0][k]; const c2 = tk % 3, r2 = Math.floor(tk / 3);
        const x = lerp(cx(c), cx(c2), f), y = lerp(cy(r), cy(r2), f) - Math.sin(f * Math.PI) * (k !== tk ? 160 : 0); tile(x, y, 230, 300, k === 8 ? P.gold : COLS[k], 1, k === 8); }
      K.ribbon('YOUR ORDER', 540, 1650, R2(seg(lt, d * 0.55, d * 0.8)), 116);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d7 * 0.45 * 0.35, 'tock', { gain: 0.8 }); cue(st + d7 * 0.45 * 0.6, 'pop', { gain: 0.6 }); cue(st + d7 * 0.45 * 0.8, 'sparkle', { gain: 0.5 });
    cue(mid, 'whoosh'); cue(mid + d7 * 0.55 * 0.2, 'slide', { gain: 0.6, dur: 0.8 }); cue(mid + d7 * 0.55 * 0.6, 'slam', { gain: 0.8 }); }

  // 8 · careful: rolling out gradually, might not see it yet
  { const st = cs(8), d8 = len(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.16, note: 'a row of phones, a gold wave of light reaches them one by one, the last one still grey: ROLLING OUT', draw(lt, d, t) {
      nightPage(16);
      for (let k = 0; k < 4; k++) { const on = seg(lt, d * (0.2 + k * 0.15), d * (0.3 + k * 0.15)) * (k < 3 ? 1 : 0);
        phoneBig(195 + k * 230, 860, 0.45 * R2(seg(lt, d * (0.02 + k * 0.05), d * (0.15 + k * 0.05))), 0, () => cut(P_rr(-186, -370, 372, 740, 0), on > 0.5 ? P.gold : P.stoneDark, { shadow: 0, edge: 0 })); }
      K.slip('NOT YET?', 885, 1150, R2(seg(lt, d * 0.65, d * 0.78)), 0.05, 48);
      K.ribbon('ROLLING OUT', 540, 1560, R2(seg(lt, d * 0.7, d * 0.92)), 110);
    } });
    cue(st, 'whoosh'); [0.25, 0.4, 0.55].forEach((a) => cue(st + d8 * a, 'sparkle', { gain: 0.4 })); cue(st + d8 * 0.72, 'plop', { gain: 0.6 }); cue(st + d8 * 0.85, 'slam', { gain: 0.7 }); }

  // 9 · step 1: pick the reels that clearly show what you do
  { const st = cs(9), d9 = len(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '1 PICK card; a magnifier moves over a grid and three tiles turn gold: YOUR BEST', draw(lt, d, t) {
      room(18);
      rankCard(1, 'PICK', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 520);
      const best = [1, 4, 6]; grid(540, 440, 230, 300, 3, seg(lt, 0.02, 0.3), (k) => { const j = best.indexOf(k); return j >= 0 && lt > d * (0.35 + j * 0.12) ? P.gold : P.stone; }, (k) => best.includes(k));
      const m = eio(seg(lt, d * 0.25, d * 0.65)); magnifier(lerp(300, 780, m), lerp(600, 1180, m), 0.7 * R2(seg(lt, d * 0.2, d * 0.3)));
      K.ribbon('YOUR BEST', 540, 1600, R2(seg(lt, d * 0.7, d * 0.92)), 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); [0.37, 0.49, 0.61].forEach((a) => cue(st + d9 * a, 'pop', { gain: 0.6 })); cue(st + d9 * 0.82, 'slam', { gain: 0.7 }); }

  // 10 · step 2: three dots, Pin to your profile
  { const st = cs(10), d10 = len(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: '2 PIN card; three dots pulse above a gold reel tile; a menu pops with PIN TO PROFILE highlighted; a pin drops', draw(lt, d, t) {
      dayPage(19);
      rankCard(2, 'PIN', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 480);
      tile(540, 720, 360, 460, P.gold, R2(seg(lt, d * 0.05, d * 0.18)), true);
      dots(760, 540, (1 + 0.15 * Math.sin(t * 8)) * R2(seg(lt, d * 0.15, d * 0.28)));
      menu(540, 1230, R2(seg(lt, d * 0.35, d * 0.5)), 'PIN TO PROFILE', seg(lt, d * 0.55, d * 0.7));
      pin(720, 560, 1.2 * R2(seg(lt, d * 0.75, d * 0.88)));
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d10 * 0.22, 'tock', { gain: 0.7 }); cue(st + d10 * 0.45, 'pop', { gain: 0.6 }); cue(st + d10 * 0.62, 'zip', { gain: 0.5 }); cue(st + d10 * 0.82, 'tock', { gain: 0.9 }); }

  // 11 · step 3: arrange the rest so a brand gets it at a glance
  { const st = cs(11), d11 = len(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: '3 ARRANGE card; the grid snaps into neat colour rows; the brand figure nods with a tick: AT A GLANCE', draw(lt, d, t) {
      room(20);
      rankCard(3, 'ARRANGE', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 600);
      const ord = seg(lt, d * 0.3, d * 0.5);
      grid(540, 440, 230, 300, 3, seg(lt, 0.02, 0.25), (k) => (ord > 0.5 ? [P.gold, P.gold, P.gold, P.sea, P.sea, P.sea, P.green, P.green, P.green][k] : COLS[(k * 4) % 9]), (k) => ord > 0.5 && k < 3);
      const tk = R2(seg(lt, d * 0.6, d * 0.72)); if (tk > 0) { ctx.save(); ctx.translate(900, 1450); ctx.scale(tk, tk); cut(P_circ(0, 0, 90), '#FFFBF0', { shadow: 0.6, edge: 4 }); line([[-45, 0], [-12, 34], [50, -40]], P.green, 22); ctx.restore(); }
      K.ribbon('AT A GLANCE', 480, 1640, R2(seg(lt, d * 0.7, d * 0.92)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d11 * 0.4, 'slide', { gain: 0.6, dur: 0.4 }); cue(st + d11 * 0.66, 'tock', { gain: 0.8 }); cue(st + d11 * 0.85, 'slam', { gain: 0.7 }); }

  // 12 · loop: the first look is your portfolio
  { const st = cs(12), d12 = len(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.16, note: 'back to the brand + magnifier from the hook; now the phone shows the gold pinned top row: FIRST LOOK', draw(lt, d, t) {
      room(2);
      phoneBig(660, 860, 1.05 * R2(seg(lt, 0.02, 0.15)), 0.02, () => { cut(P_rr(-186, -370, 372, 740, 0), '#FFFBF0', { shadow: 0, edge: 0 }); header(0, -290, 0.5); grid(0, -200, 110, 146, 3, 1, (k) => (k < 3 ? P.gold : COLS[k]), (k) => k < 3); });
      person({ x: 170, y: 1400, h: 540, arm: 80, top: P.royal, phone: false });
      magnifier(520, 760, 0.7 * R2(seg(lt, d * 0.1, d * 0.25)));
      K.ribbon('FIRST LOOK', 540, 1620, R2(seg(lt, d * 0.35, d * 0.65)), 124);
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'pop', { gain: 0.6 }); cue(st + d12 * 0.25, 'sparkle', { gain: 0.6 }); cue(st + d12 * 0.5, 'slam', { gain: 0.9 }); }

  // 13 · follow + send to the friend whose profile is still a mess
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
