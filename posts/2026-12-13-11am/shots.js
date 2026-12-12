// 13 Dec 11am: COLLAB POSTS WITH BRANDS: ONE REEL, BOTH SETS OF FOLLOWERS. Paper style.
// Facts (opened 12 Dec 2026): Buffer "How to Use Instagram Collab Posts" (2 Jul 2025): "up to five other Instagram accounts";
// "The post is shared with followers of all collaborators"; "appears on every collaborator's profile grid"; "Likes, comments,
// and shares are combined"; "Every collaborator can view the post's Insights"; invite via "Invite Collaborators", not "Add Tag".
// HubSpot "How to Collab Post on Instagram" (updated 11 Dec 2023): if declined, "the invitee will still be tagged in your post but
// will not be listed as a co-author and it will not show up on their feed". The Jaipur food creator + cafe is our own example.
// Faceless figures, no logos, no real profiles.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bigMark, rankCard, hand, magnifier, strike, note, cup, laptop } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

const COLS = [P.sea, P.wine, P.green, P.stone, P.royal, P.forest, P.sky, P.sepia, P.seaDark];
/** one grid tile; play = reel triangle */
function tile(x, y, w, h, col, s = 1, play = false) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-w / 2, -h / 2, w, h, 10), col, { shadow: 0.5, edge: 4 });
  if (play) { cut(P_circ(0, 0, Math.min(w, h) * 0.18), '#FFFBF0', { shadow: 0.3, edge: 2 }); const r = Math.min(w, h) * 0.08; cut(P_poly([[-r * 0.7, -r], [-r * 0.7, r], [r, 0]]), P.crimson, { shadow: 0, edge: 0 }); }
  ctx.restore(); }
/** a 3 x rows grid centred on cx, top y0 */
function grid(cx, y0, w, h, rows, p, colOf = (k) => COLS[k % COLS.length], playOf = () => false, g = 14) {
  for (let k = 0; k < rows * 3; k++) { const c = k % 3, r = Math.floor(k / 3); const a = R2(clamp(p * (rows * 3 + 3) / 3 - k / 3));
    tile(cx + (c - 1) * (w + g), y0 + r * (h + g) + h / 2, w, h, colOf(k), a, playOf(k)); } }
/** a round avatar (head + shoulders) in a circle frame */
function avatar(x, y, r, col, s = 1, ring = null) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_circ(0, 0, r), '#FFFBF0', { shadow: 0.5, edge: 4 });
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r - 6, 0, TAU); ctx.clip();
  cut(P_circ(0, -r * 0.15, r * 0.36), P.skin, { shadow: 0, edge: 0 }); cut(P_circ(0, r * 0.85, r * 0.62), col, { shadow: 0, edge: 0 }); ctx.restore();
  if (ring) { ctx.lineWidth = 12; ctx.strokeStyle = ring; ctx.beginPath(); ctx.arc(0, 0, r + 4, 0, TAU); ctx.stroke(); }
  ctx.restore(); }
/** a small crowd of tiny figures around (cx, cy); lit 0..1 turns them from grey to colour */
function crowd(cx, cy, lit, s = 1, seed = 0) { if (s <= 0) return; for (let k = 0; k < 6; k++) { const c = k % 3, r = Math.floor(k / 3);
  const x = cx + (c - 1) * 110 * s + (r ? 55 * s : 0), y = cy + r * 120 * s; const col = lit > 0.5 ? COLS[(k + seed) % 9] : P.stoneDark;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-36, -10, 72, 90, 30), col, { shadow: 0.4, edge: 3 }); cut(P_circ(0, -40, 28), lit > 0.5 ? P.skin : P.stone, { shadow: 0.3, edge: 3 }); ctx.restore(); } }
/** a menu card with one text row highlighted */
function menu(x, y, s, rowWord, hi, size = 46) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-330, -200, 660, 400, 26), '#FFFBF0', { shadow: 0.8, edge: 6 });
  for (let k = 0; k < 3; k++) { const yy = -120 + k * 120; if (k === 1 && hi > 0) cut(P_rr(-310, yy - 50, 620 * clamp(hi), 100, 14), 'rgba(200,149,47,0.45)', { shadow: 0, edge: 0 });
    if (k === 1) K.label(rowWord, 0, yy + 4, size, P.crimson); else cut(P_rr(-200, yy - 14, 400, 28, 14), P.stone, { shadow: 0, edge: 0 }); }
  ctx.restore(); }
/** a small paper heart */
function heart(x, y, s, col = P.crimson) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(0, 40); ctx.bezierCurveTo(-90, -20, -45, -90, 0, -40); ctx.bezierCurveTo(45, -90, 90, -20, 0, 40); ctx.closePath(); }, col, { shadow: 0.5, edge: 3 }); ctx.restore(); }
/** a tick in a cream circle */
function tick(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_circ(0, 0, 90), '#FFFBF0', { shadow: 0.6, edge: 4 }); line([[-45, 0], [-12, 34], [50, -40]], P.green, 22); ctx.restore(); }
/** a cross in a cream circle */
function cross(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_circ(0, 0, 90), '#FFFBF0', { shadow: 0.6, edge: 4 }); line([[-40, -40], [40, 40]], P.crimson, 22); line([[40, -40], [-40, 40]], P.crimson, 22); ctx.restore(); }
/** a profile phone: avatar + a 3x2 grid; topCol = first tile colour (null = grey) */
function profilePhone(x, y, s, avCol, topCol, rot = 0) { phoneBig(x, y, s, rot, () => { cut(P_rr(-186, -370, 372, 740, 0), '#FFFBF0', { shadow: 0, edge: 0 });
  avatar(0, -250, 70, avCol, 1); grid(0, -130, 110, 146, 3, 1, (k) => (k === 0 && topCol ? topCol : P.stone), (k) => k === 0 && !!topCol, 10); }); }
/** a paper plane (send) */
function plane(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_poly([[-120, 10], [130, -70], [-30, 60]]), '#FFFBF0', { shadow: 0.6, edge: 4 }); cut(P_poly([[-30, 60], [130, -70], [-10, 110]]), P.stone, { shadow: 0.3, edge: 3 }); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · made a reel with a brand, but only your own followers saw it?
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.12, note: 'creator holds a big phone with a reel; BRAND slip beside a cafe cup', draw(lt, d, t) {
      room(2);
      person({ x: 240, y: 1400, h: 600, arm: 70, top: P.green, phone: false });
      phoneBig(680, 800, 0.9 * R2(seg(lt, 0.02, 0.2)), 0.03, () => { cut(P_rr(-186, -370, 372, 740, 0), P.gold, { shadow: 0, edge: 0 }); tile(0, 0, 260, 360, P.wine, 1, true); });
      cup(700, 1370, 0.9 * R2(seg(lt, d * 0.2, d * 0.35)), t);
      K.slip('BRAND REEL', 540, 220, R2(seg(lt, d * 0.1, d * 0.25)), -0.03, 70);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.18, note: 'two crowds: yours lights up, the brand crowd stays grey: ONLY YOURS?', draw(lt, d, t) {
      dayPage(3);
      K.slip('YOURS', 290, 430, R2(seg(lt, 0.02, 0.15)), -0.04, 60); K.slip('BRAND', 790, 430, R2(seg(lt, 0.05, 0.18)), 0.04, 60);
      crowd(290, 700, seg(lt, d * 0.2, d * 0.35) > 0.5 ? 1 : 0, 1, 0); crowd(790, 700, 0, 1, 3);
      cross(790, 1080, R2(seg(lt, d * 0.4, d * 0.55)));
      K.ribbon('ONLY YOURS?', 540, 1460, R2(seg(lt, d * 0.5, d * 0.75)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.3, 'sparkle', { gain: 0.4 });
    cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.3, 'pop', { gain: 0.6 }); cue(mid + d0 * 0.5 * 0.5, 'thud', { gain: 0.7 }); cue(mid + d0 * 0.5 * 0.7, 'slam', { gain: 0.8 }); }

  // 1 · simply put: one post, two owners
  { const st = cs(1), d1 = len(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip; one gold reel tile, two avatars pop on its header: 1 POST, 2 OWNERS', draw(lt, d, t) {
      room(5);
      K.slip('SIMPLY PUT', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      tile(540, 900, 520, 680, P.gold, R2(seg(lt, d * 0.08, d * 0.25)), true);
      avatar(400, 520, 90, P.green, R2(seg(lt, d * 0.3, d * 0.42))); avatar(560, 520, 90, P.royal, R2(seg(lt, d * 0.42, d * 0.54)));
      bigMark('1', 880, 760, R2(seg(lt, d * 0.25, d * 0.38)), 0.1, P.gold, 220);
      K.ribbon('2 OWNERS', 540, 1520, R2(seg(lt, d * 0.6, d * 0.85)), 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d1 * 0.35, 'pop', { gain: 0.6 }); cue(st + d1 * 0.47, 'pop', { gain: 0.6 }); cue(st + d1 * 0.75, 'slam', { gain: 0.8 }); }

  // 2 · goes to followers of both accounts + shows on both grids
  { const st = cs(2), d2 = len(2), mid = st + d2 * 0.5;
    add({ id: 'S02a', at: st, cam: [540, 960], zoom: 0.14, note: 'the gold tile in the middle sends dashed routes to two crowds, both light up: BOTH FOLLOWERS', draw(lt, d, t) {
      dayPage(6);
      tile(540, 560, 260, 340, P.gold, R2(seg(lt, 0.02, 0.15)), true);
      const a = seg(lt, d * 0.15, d * 0.5);
      if (a > 0) { K.dashedRoute([[460, 700], [330, 860], [270, 980]], a, P.crimson); K.dashedRoute([[620, 700], [750, 860], [810, 980]], a, P.crimson); }
      crowd(260, 1080, a >= 1 ? 1 : 0, 1, 0); crowd(820, 1080, a >= 1 ? 1 : 0, 1, 4);
      K.ribbon('BOTH FOLLOWERS', 540, 1560, R2(seg(lt, d * 0.55, d * 0.8)), 90);
    } });
    add({ id: 'S02b', at: mid, cam: [540, 960], zoom: 0.18, note: 'two profile phones side by side, the same gold reel tile lands top-left on both: BOTH GRIDS', draw(lt, d, t) {
      room(7);
      const g = seg(lt, d * 0.25, d * 0.45) >= 1;
      profilePhone(300, 800, 0.95 * R2(seg(lt, 0.02, 0.18)), P.green, g ? P.gold : null, -0.04);
      profilePhone(780, 800, 0.95 * R2(seg(lt, 0.08, 0.24)), P.royal, g ? P.gold : null, 0.04);
      K.ribbon('BOTH GRIDS', 540, 1560, R2(seg(lt, d * 0.5, d * 0.78)), 116);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d2 * 0.5 * 0.3, 'zip', { gain: 0.6 }); cue(st + d2 * 0.5 * 0.55, 'sparkle', { gain: 0.5 }); cue(st + d2 * 0.5 * 0.7, 'slam', { gain: 0.8 });
    cue(mid, 'whoosh'); cue(mid + d2 * 0.5 * 0.35, 'tock', { gain: 0.8 }); cue(mid + d2 * 0.5 * 0.65, 'slam', { gain: 0.7 }); }

  // 3 · likes, comments and shares all add up on one post
  { const st = cs(3), d3 = len(3);
    add({ id: 'S03', at: st, cam: [540, 960], zoom: 0.16, note: 'hearts, comment bubbles and planes fly from both sides into one gold tile; a gold counter grows: COMBINED', draw(lt, d, t) {
      nightPage(8);
      tile(540, 820, 360, 480, P.gold, R2(seg(lt, 0.02, 0.18)), true);
      for (let k = 0; k < 6; k++) { const f = eio(seg(lt, d * (0.15 + k * 0.07), d * (0.35 + k * 0.07))); if (f <= 0 || f >= 1) continue; const left = k % 2 === 0, x0 = left ? 120 : 960, y0 = 500 + (k % 3) * 300;
        const x = lerp(x0, 540, f), y = lerp(y0, 820, f); if (k % 3 === 0) heart(x, y, 0.8); else if (k % 3 === 1) K.slip('...', x, y, 0.8, 0, 50); else plane(x, y, 0.45, -0.2); }
      const n = Math.round(lerp(0, 3, seg(lt, d * 0.2, d * 0.7)));
      K.slip(['LIKES', 'COMMENTS', 'SHARES'].slice(0, n).join(' + ') || ' ', 540, 340, n > 0 ? 1 : 0, -0.02, 54);
      K.ribbon('ALL ON ONE POST', 540, 1500, R2(seg(lt, d * 0.7, d * 0.92)), 90);
    } });
    cue(st, 'whoosh'); [0.3, 0.45, 0.6].forEach((a) => cue(st + d3 * a, 'pop', { gain: 0.5 })); cue(st + d3 * 0.82, 'slam', { gain: 0.8 }); }

  // 4 · you: food creator in Jaipur making a reel for a local cafe brand
  { const st = cs(4), d4 = len(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.14, note: 'YOU + JAIPUR slips; creator with phone filming a cafe cup on a table; CAFE BRAND slip', draw(lt, d, t) {
      dayPage(10); ground(1450);
      K.slip('YOU', 280, 220, R2(seg(lt, 0.02, 0.18)), -0.03, 70); K.slip('JAIPUR', 720, 240, R2(seg(lt, d * 0.1, d * 0.22)), 0.04, 64);
      person({ x: 300, y: 1450, h: 640, arm: 95 + 10 * Math.sin(t * 3), top: P.wine, phone: true, glow: 1 });
      cut(P_rr(560, 1120, 400, 40, 12), '#8C5E3C', { shadow: 0.6, edge: 4 }); cut(P_rr(740, 1160, 40, 290, 8), '#8C5E3C', { shadow: 0.4, edge: 3 });
      cup(760, 1110, 1.0 * R2(seg(lt, d * 0.3, d * 0.45)), t);
      K.slip('LOCAL CAFE', 760, 780, R2(seg(lt, d * 0.55, d * 0.7)), -0.04, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d4 * 0.25, 'tock', { gain: 0.5 }); cue(st + d4 * 0.4, 'plop', { gain: 0.6 }); cue(st + d4 * 0.65, 'pop', { gain: 0.7 }); }

  // 5 · you just tag the brand, the reel sits only on your profile
  { const st = cs(5), d5 = len(5);
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.14, note: 'your phone gets the reel with a small TAG slip; the brand phone stays grey with a cross: JUST A TAG', draw(lt, d, t) {
      room(11);
      profilePhone(300, 800, 0.95 * R2(seg(lt, 0.02, 0.15)), P.green, seg(lt, d * 0.15, d * 0.3) >= 1 ? P.gold : null, -0.04);
      profilePhone(780, 800, 0.95 * R2(seg(lt, 0.06, 0.2)), P.royal, null, 0.04);
      K.slip('@ TAG', 300, 300, R2(seg(lt, d * 0.3, d * 0.42)), -0.05, 56);
      cross(780, 820, R2(seg(lt, d * 0.5, d * 0.62)));
      K.ribbon('JUST A TAG', 540, 1560, R2(seg(lt, d * 0.62, d * 0.85)), 116);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d5 * 0.25, 'tock', { gain: 0.6 }); cue(st + d5 * 0.36, 'pop', { gain: 0.6 }); cue(st + d5 * 0.56, 'thud', { gain: 0.8 }); cue(st + d5 * 0.78, 'slam', { gain: 0.8 }); }

  // 6 · game changer: Invite collaborator, brand accepts, live on their feed too
  { const st = cs(6), d6 = len(6), mid = st + d6 * 0.5;
    add({ id: 'S06a', at: st, cam: [540, 960], zoom: 0.14, note: 'GAME CHANGER slip; ADD TAG slip struck out; a menu with INVITE COLLABORATOR highlighted, a finger taps it', draw(lt, d, t) {
      nightPage(12);
      K.slip('GAME CHANGER', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      K.slip('ADD TAG', 540, 470, R2(seg(lt, d * 0.1, d * 0.22)), 0.03, 64); strike(400, 482, 280, seg(lt, d * 0.25, d * 0.38));
      menu(540, 960, R2(seg(lt, d * 0.3, d * 0.45)), 'INVITE COLLABORATOR', seg(lt, d * 0.6, d * 0.8), 44);
      hand(820, lerp(1600, 1120, eio(seg(lt, d * 0.45, d * 0.65))), 0.8 * R2(seg(lt, d * 0.4, d * 0.5)), 0, true);
    } });
    add({ id: 'S06b', at: mid, cam: [540, 960], zoom: 0.18, note: 'the brand phone shows ACCEPT with a tick; the gold reel flies into its grid: LIVE ON BOTH', draw(lt, d, t) {
      room(14);
      const f = eio(seg(lt, d * 0.3, d * 0.55));
      profilePhone(300, 800, 0.95, P.green, P.gold, -0.04);
      profilePhone(780, 800, 0.95, P.royal, f >= 1 ? P.gold : null, 0.04);
      if (f > 0 && f < 1) tile(lerp(300, 780, f) - 120, lerp(560, 560, f) - Math.sin(f * Math.PI) * 220, 104, 138, P.gold, 1, true);
      K.slip('ACCEPT', 780, 330, R2(seg(lt, d * 0.05, d * 0.2)), 0.04, 60); tick(930, 330, 0.6 * R2(seg(lt, d * 0.15, d * 0.28)));
      K.ribbon('LIVE ON BOTH', 540, 1560, R2(seg(lt, d * 0.6, d * 0.85)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d6 * 0.5 * 0.3, 'zip', { gain: 0.6 }); cue(st + d6 * 0.5 * 0.6, 'tock', { gain: 0.8 });
    cue(mid, 'whoosh'); cue(mid + d6 * 0.5 * 0.2, 'tock', { gain: 0.8 }); cue(mid + d6 * 0.5 * 0.4, 'whoosh', { gain: 0.5 }); cue(mid + d6 * 0.5 * 0.7, 'slam', { gain: 0.8 }); }

  // 7 · craziest: up to five more accounts on one post
  { const st = cs(7), d7 = len(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip; one gold tile, your avatar plus five more pop around it one by one; gold +5', draw(lt, d, t) {
      dayPage(15);
      K.slip('CRAZIEST PART', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      tile(540, 900, 300, 400, P.gold, R2(seg(lt, d * 0.05, d * 0.2)), true);
      avatar(540, 560, 80, P.green, R2(seg(lt, d * 0.1, d * 0.22)), P.gold);
      const pos = [[250, 720], [830, 720], [220, 1100], [860, 1100], [540, 1260]];
      pos.forEach(([x, y], k) => avatar(x, y, 78, COLS[(k * 2 + 1) % 9], R2(seg(lt, d * (0.25 + k * 0.08), d * (0.35 + k * 0.08)))));
      K.ribbon('UP TO 5 MORE', 540, 1580, R2(seg(lt, d * 0.7, d * 0.92)), 104);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.3, 0.38, 0.46, 0.54, 0.62].forEach((a) => cue(st + d7 * a, 'pop', { gain: 0.5 })); cue(st + d7 * 0.82, 'slam', { gain: 0.8 }); }

  // 8 · careful: if the brand declines, it stays just a tag, not on their feed
  { const st = cs(8), d8 = len(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.16, note: 'the brand phone gets a crimson DECLINE stamp, its grid stays grey; a small TAG slip hangs on: ONLY A TAG', draw(lt, d, t) {
      nightPage(16);
      profilePhone(540, 820, 1.0 * R2(seg(lt, 0.02, 0.18)), P.royal, null, 0.02);
      bigMark('DECLINE', 540, 760, R2(seg(lt, d * 0.25, d * 0.4)), -0.12, P.crimson, 120);
      K.slip('@ TAG', 840, 320, R2(seg(lt, d * 0.45, d * 0.58)), 0.06, 56);
      K.ribbon('NOT ON THEIR FEED', 540, 1560, R2(seg(lt, d * 0.6, d * 0.85)), 82);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d8 * 0.32, 'slam', { gain: 0.9 }); cue(st + d8 * 0.52, 'pop', { gain: 0.5 }); cue(st + d8 * 0.78, 'slam', { gain: 0.7 }); }

  // 9 · step 1: put "collab post" in the deal
  { const st = cs(9), d9 = len(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '1 DEAL card; a paper deal note, a line COLLAB POST gets a gold highlight and a crimson seal: IN THE DEAL', draw(lt, d, t) {
      room(18);
      rankCard(1, 'DEAL', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 480);
      const s = R2(seg(lt, d * 0.08, d * 0.25)); if (s > 0) { ctx.save(); ctx.translate(540, 860); ctx.scale(s, s); cut(P_rr(-300, -400, 600, 800, 18), '#FFFBF0', { shadow: 0.8, edge: 6 });
        for (let k = 0; k < 6; k++) if (k !== 2) cut(P_rr(-230, -300 + k * 110, 460, 26, 13), P.stone, { shadow: 0, edge: 0 });
        const h = seg(lt, d * 0.35, d * 0.55); if (h > 0) cut(P_rr(-250, -110, 500 * h, 100, 12), 'rgba(200,149,47,0.5)', { shadow: 0, edge: 0 });
        K.label('COLLAB POST', 0, -58, 54, P.crimson); ctx.restore(); }
      const sl = R2(seg(lt, d * 0.6, d * 0.72)); if (sl > 0) K.seal(780, 1160, 0.9 * sl, 'N');
      K.ribbon('IN THE DEAL', 540, 1580, R2(seg(lt, d * 0.7, d * 0.92)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d9 * 0.4, 'slide', { gain: 0.5, dur: 0.5 }); cue(st + d9 * 0.65, 'thud', { gain: 0.8 }); cue(st + d9 * 0.85, 'slam', { gain: 0.7 }); }

  // 10 · step 2: tap Invite collaborator, not just Add tag
  { const st = cs(10), d10 = len(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: '2 INVITE card; a menu with INVITE COLLABORATOR highlighted (tick), ADD TAG slip struck below', draw(lt, d, t) {
      dayPage(19);
      rankCard(2, 'INVITE', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 500);
      menu(540, 760, R2(seg(lt, d * 0.1, d * 0.25)), 'INVITE COLLABORATOR', seg(lt, d * 0.3, d * 0.5), 44);
      tick(880, 560, 0.6 * R2(seg(lt, d * 0.5, d * 0.62)));
      K.slip('ADD TAG', 540, 1200, R2(seg(lt, d * 0.55, d * 0.68)), 0.03, 64); strike(400, 1212, 280, seg(lt, d * 0.7, d * 0.85));
      hand(820, lerp(1500, 920, eio(seg(lt, d * 0.2, d * 0.4))), 0.75 * R2(seg(lt, d * 0.15, d * 0.25)), 0, true);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d10 * 0.4, 'zip', { gain: 0.5 }); cue(st + d10 * 0.56, 'tock', { gain: 0.8 }); cue(st + d10 * 0.78, 'slide', { gain: 0.5, dur: 0.4 }); }

  // 11 · step 3: check Insights together; every collaborator can see them
  { const st = cs(11), d11 = len(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: '3 INSIGHTS card; a laptop with growing bars; your avatar and the brand avatar both look on: BOTH SEE IT', draw(lt, d, t) {
      room(20);
      rankCard(3, 'INSIGHTS', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 560);
      laptop(540, 1050, 1.15 * R2(seg(lt, d * 0.05, d * 0.2)), () => { const g = eo(seg(lt, d * 0.25, d * 0.65)); [0.4, 0.6, 0.8, 1].forEach((v, k) => cut(P_rr(-220 + k * 120, -80 - 260 * v * g, 80, 260 * v * g, 6), k === 3 ? P.gold : P.sea, { shadow: 0, edge: 0 })); });
      avatar(200, 430, 85, P.green, R2(seg(lt, d * 0.5, d * 0.6))); avatar(880, 430, 85, P.royal, R2(seg(lt, d * 0.55, d * 0.65)));
      magnifier(820, 820, 0.55 * R2(seg(lt, d * 0.4, d * 0.5)));
      K.ribbon('BOTH SEE IT', 540, 1600, R2(seg(lt, d * 0.7, d * 0.92)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d11 * 0.3, 'slide', { gain: 0.5, dur: 0.8 }); cue(st + d11 * 0.55, 'pop', { gain: 0.6 }); cue(st + d11 * 0.6, 'pop', { gain: 0.6 }); cue(st + d11 * 0.82, 'slam', { gain: 0.7 }); }

  // 12 · loop: one post, two audiences
  { const st = cs(12), d12 = len(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.16, note: 'back to the two crowds from the hook; now both light up around one gold tile: 1 POST 2 AUDIENCES', draw(lt, d, t) {
      dayPage(3);
      tile(540, 600, 260, 340, P.gold, R2(seg(lt, 0.02, 0.15)), true);
      crowd(260, 1000, seg(lt, d * 0.15, d * 0.3) >= 1 ? 1 : 0, 1, 0); crowd(820, 1000, seg(lt, d * 0.25, d * 0.4) >= 1 ? 1 : 0, 1, 4);
      K.ribbon('2 AUDIENCES', 540, 1500, R2(seg(lt, d * 0.4, d * 0.7)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'pop', { gain: 0.6 }); cue(st + d12 * 0.25, 'sparkle', { gain: 0.5 }); cue(st + d12 * 0.35, 'sparkle', { gain: 0.5 }); cue(st + d12 * 0.55, 'slam', { gain: 0.9 }); }

  // 13 · follow + send to the friend whose next brand deal is coming
  { const st = cs(13);
    add({ id: 'S13', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, a paper plane flies to a friend, handle slip', draw(lt, d, t) {
      dayPage(21); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 60, dir: -1, top: P.wine, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      const f = eio(seg(lt, d * 0.4, d * 0.8)); if (f > 0 && f < 1) plane(lerp(240, 620, f), lerp(1250, 1150, f) - Math.sin(f * Math.PI) * 120, 0.6, -0.2);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(13) * 0.5, 'zip', { gain: 0.4 }); cue(st + len(13) * 0.8, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
