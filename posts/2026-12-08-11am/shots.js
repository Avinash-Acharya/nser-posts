// 8 Dec 11am: INSTAGRAM "ADD YOURS" STICKERS: START A CHAIN YOUR AUDIENCE JOINS. Paper style.
// Facts (opened 7 Dec 2026): TechCrunch, "Instagram rolls out an 'Add Yours' sticker in Stories to create threads users can
// respond to" (1 Nov 2021): rolled out globally after a test in Indonesia and Japan; start it from the sticker tool, select
// "Add Yours"; tap a sticker to "see everyone who has taken part in the thread and view their Stories"; "a content chain
// where each user adds their own Story" (example: "Outfit of the Day"). TechCrunch, "Instagram launches customizable 'Add
// Yours' templates" (15 Dec 2023): people sharing your template "can't change what you selected, but they can add to it".
// About Instagram, "Instagram Drops Four New Stickers in Stories" (3 May 2024): Add Yours Music, share a song, followers
// "can add theirs too". Steps 2-3 are our own advice. Faceless generic paper figures only; no logos, no real UI.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, postCard, bigMark, rankCard, hand, strike, indiaMap } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

/** a story card (tall), colour `col`, with a progress bar, a tiny faceless avatar dot and an optional inner drawing */
function story(x, y, s, col, rot = 0, inner) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-150, -265, 300, 530, 26), col, { shadow: 0.6, edge: 5 });
  cut(P_rr(-125, -245, 250, 10, 5), 'rgba(247,239,220,0.8)', { shadow: 0, edge: 0 });
  circle(-105, -205, 20, '#F7EFDC'); circle(-105, -210, 8, P.ink);
  if (inner) inner(); ctx.restore(); }
/** the Add Yours sticker: a cream pill with a small camera dot and text */
function addSticker(x, y, s, text = 'ADD YOURS', rot = -0.04) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-210, -62, 420, 124, 30), '#FFFBF0', { shadow: 0.6, edge: 5 });
  circle(-150, 0, 34, P.crimson); circle(-150, 0, 14, '#FFFBF0');
  K.label(text, 40, 6, 52, P.ink); ctx.restore(); }
/** a tiny outfit (shirt shape) */
function shirt(x, y, s, col) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_poly([[-90, -100], [-30, -120], [0, -95], [30, -120], [90, -100], [130, -40], [90, -10], [80, 120], [-80, 120], [-90, -10], [-130, -40]]), col, { shadow: 0.5, edge: 4 });
  ctx.restore(); }
/** a music note */
function noteMark(x, y, s, col = P.gold) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(20, -150, 22, 170, 8), col, { shadow: 0.4, edge: 3 }); cut(P_poly([[20, -150], [110, -120], [110, -80], [42, -105]]), col, { shadow: 0.3, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 20, 48, 36, -0.3, 0, TAU); }, col, { shadow: 0.4, edge: 3 }); ctx.restore(); }
/** a lock */
function lock(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.lineWidth = 22; ctx.strokeStyle = P.stoneDark; ctx.beginPath(); ctx.arc(0, -40, 55, Math.PI, 0); ctx.stroke();
  cut(P_rr(-85, -40, 170, 130, 18), P.gold, { shadow: 0.5, edge: 4 }); circle(0, 20, 16, P.ink); ctx.restore(); }
/** a desk with a laptop-ish screen and a mug */
function desk(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-260, 0, 520, 40, 10), M.floor, { shadow: 0.6, edge: 4 }); cut(P_rr(-230, 40, 30, 180, 8), M.floor, { shadow: 0.4, edge: 3 }); cut(P_rr(200, 40, 30, 180, 8), M.floor, { shadow: 0.4, edge: 3 });
  cut(P_rr(-150, -190, 240, 160, 14), M.screen, { shadow: 0.5, edge: 4 }); cut(P_rr(-40, -30, 20, 30, 4), P.stoneDark, { shadow: 0, edge: 0 });
  cut(P_rr(140, -80, 70, 80, 14), P.crimson, { shadow: 0.4, edge: 3 }); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · you post stories but nobody replies? try this sticker
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.12, note: 'a creator holds a big phone with a story; reply counter stays 0, crickets: 0 REPLIES', draw(lt, d, t) {
      room(2);
      person({ x: 230, y: 1500, h: 520, arm: 70, top: P.royal, glow: 0.5 });
      phoneBig(640, 880, 1.0 * R2(seg(lt, 0.02, 0.2)), 0.04, () => { story(0, 0, 1.05, P.sea, 0, () => { circle(0, 20, 80, P.gold); }); });
      bigMark('0', 880, 520, R2(seg(lt, d * 0.3, d * 0.45)), 0.05, P.crimson, 220);
      K.ribbon('0 REPLIES', 540, 1650, R2(seg(lt, d * 0.45, d * 0.75)), 104);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a hand slaps an ADD YOURS sticker onto the story: TRY THIS', draw(lt, d, t) {
      dayPage(3);
      story(540, 860, 1.25 * R2(seg(lt, 0.02, 0.2)), P.sea, -0.03, () => { circle(0, -20, 80, P.gold); });
      const f = eio(seg(lt, d * 0.15, d * 0.45)); addSticker(lerp(900, 540, f), lerp(300, 1080, f), lerp(1.3, 0.95, f) * R2(seg(lt, d * 0.1, d * 0.2)));
      hand(lerp(980, 640, f), lerp(220, 1180, f), 0.9 * R2(seg(lt, d * 0.1, d * 0.2)) * (1 - seg(lt, d * 0.55, d * 0.7)), 0.4, true);
      K.ribbon('TRY THIS', 540, 1620, R2(seg(lt, d * 0.55, d * 0.85)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.35, 'thud', { gain: 0.7 }); cue(st + d0 * 0.5 * 0.5, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.42, 'slam', { gain: 0.8 }); cue(mid + d0 * 0.5 * 0.6, 'pop', { gain: 0.6 }); }

  // 1 · simply put: a prompt people answer with their own story
  { const st = cs(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip, a prompt bubble "?" on a story, an arrow to a second story that answers: PROMPT → STORY', draw(lt, d, t) {
      room(5);
      K.slip('SIMPLY PUT', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      story(290, 860, 0.85 * R2(seg(lt, d * 0.08, d * 0.25)), P.royal, -0.05, () => { addSticker(0, 60, 0.6, 'PROMPT', 0); bigMark('?', 0, -90, 1, 0, P.gold, 150); });
      K.dashedRoute([[440, 860], [640, 860]], eio(seg(lt, d * 0.3, d * 0.5)));
      story(790, 860, 0.85 * R2(seg(lt, d * 0.45, d * 0.62)), P.forest, 0.05, () => { person({ x: 0, y: 200, h: 300, arm: 120, top: P.gold, phone: false }); });
      K.slip('THEIR STORY', 790, 1250, R2(seg(lt, d * 0.55, d * 0.7)), 0.04, 52);
      K.ribbon('ADD YOURS', 540, 1620, R2(seg(lt, d * 0.7, d * 0.9)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(1) * 0.15, 'plop', { gain: 0.5 }); cue(st + len(1) * 0.35, 'slide', { gain: 0.4, dur: 0.8 }); cue(st + len(1) * 0.5, 'plop', { gain: 0.5 }); cue(st + len(1) * 0.75, 'slam', { gain: 0.7 }); }

  // 2 · launched worldwide Nov 2021, after a test in Indonesia and Japan
  { const st = cs(2), d2 = len(2), mid = st + d2 * 0.5;
    add({ id: 'S02a', at: st, cam: [540, 960], zoom: 0.12, note: 'gold NOV 2021 stamps on a parchment, a globe circle with pins popping all over: WORLDWIDE', draw(lt, d, t) {
      K.parchment(6);
      bigMark('NOV 2021', 540, 500, R2(seg(lt, 0.05, 0.22)), -0.04, P.gold, 190);
      const g = R2(seg(lt, d * 0.15, d * 0.35)); if (g > 0) { cut(P_circ(540, 1050, 300 * g), P.sea, { shadow: 0.6, edge: 5 }); cut(() => { ctx.beginPath(); ctx.ellipse(470, 980, 120 * g, 90 * g, 0.4, 0, TAU); }, P.land, { shadow: 0.2, edge: 3 }); cut(() => { ctx.beginPath(); ctx.ellipse(650, 1130, 90 * g, 120 * g, -0.3, 0, TAU); }, P.land, { shadow: 0.2, edge: 3 }); }
      [[420, 920], [520, 1010], [680, 1080], [620, 1190], [460, 1120], [720, 960]].forEach(([x, y], k) => { const s = R2(seg(lt, d * (0.4 + k * 0.05), d * (0.5 + k * 0.05))); if (s > 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_circ(0, 0, 22), P.crimson, { shadow: 0.4, edge: 3 }); ctx.restore(); } });
      K.ribbon('WORLDWIDE', 540, 1620, R2(seg(lt, d * 0.55, d * 0.8)), 110);
    } });
    add({ id: 'S02b', at: mid, cam: [540, 960], zoom: 0.16, note: 'two TEST slips first: INDONESIA, JAPAN, each with a little story card and a tick', draw(lt, d, t) {
      dayPage(7);
      K.slip('FIRST, A TEST', 540, 260, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      story(300, 820, 0.7 * R2(seg(lt, d * 0.1, d * 0.25)), P.wine, -0.05, () => { addSticker(0, 60, 0.6, 'ADD YOURS', 0); });
      story(780, 820, 0.7 * R2(seg(lt, d * 0.3, d * 0.45)), P.royal, 0.05, () => { addSticker(0, 60, 0.6, 'ADD YOURS', 0); });
      K.slip('INDONESIA', 300, 1180, R2(seg(lt, d * 0.2, d * 0.35)), -0.04, 56);
      K.slip('JAPAN', 780, 1180, R2(seg(lt, d * 0.4, d * 0.55)), 0.04, 56);
      bigMark('✓', 540, 1420, R2(seg(lt, d * 0.6, d * 0.72)), 0, P.forest, 160);
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'thud', { gain: 0.9 }); [0.4, 0.45, 0.5, 0.55, 0.6, 0.65].forEach((a) => cue(st + d2 * 0.5 * a, 'plop', { gain: 0.4 })); cue(st + d2 * 0.5 * 0.6, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + 0.15, 'pop', { gain: 0.5 }); cue(mid + d2 * 0.5 * 0.25, 'plop', { gain: 0.5 }); cue(mid + d2 * 0.5 * 0.45, 'plop', { gain: 0.5 }); cue(mid + d2 * 0.5 * 0.62, 'pop', { gain: 0.7 }); }

  // 3 · you: post today's outfit, the sticker says SHOW YOURS
  { const st = cs(3), d3 = len(3), mid = st + d3 * 0.5;
    add({ id: 'S03a', at: st, cam: [540, 960], zoom: 0.12, note: 'YOU slip, a creator in front of a mirror holding a phone, a crimson outfit floats: TODAY\'S OUTFIT', draw(lt, d, t) {
      room(8);
      K.slip('YOU', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      cut(P_rr(560, 420, 380, 900, 190), '#DDE6E2', { shadow: 0.6, edge: 6 });
      person({ x: 750, y: 1280, h: 560 * R2(seg(lt, d * 0.05, d * 0.2)) || 0.01, arm: 70, top: P.crimson, glow: 0.4 });
      person({ x: 330, y: 1500, h: 640, arm: 70, top: P.crimson, glow: 0.6 });
      K.ribbon("TODAY'S OUTFIT", 540, 1660, R2(seg(lt, d * 0.4, d * 0.7)), 90);
    } });
    add({ id: 'S03b', at: mid, cam: [540, 960], zoom: 0.18, note: 'the outfit story on a phone with the sticker reading SHOW YOURS', draw(lt, d, t) {
      nightPage(9);
      phoneBig(540, 900, 1.15 * R2(seg(lt, 0.02, 0.18)), -0.02, () => { story(0, 0, 1.05, P.sea, 0, () => { shirt(0, -40, 1.0, P.crimson); addSticker(0, 170, 0.6, 'SHOW YOURS', 0); }); });
      K.ribbon('SHOW YOURS', 540, 1650, R2(seg(lt, d * 0.4, d * 0.7)), 104);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.4 }); cue(st + d3 * 0.5 * 0.2, 'plop', { gain: 0.5 }); cue(st + d3 * 0.5 * 0.5, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + 0.15, 'pop', { gain: 0.5 }); cue(mid + d3 * 0.5 * 0.5, 'slam', { gain: 0.7 }); }

  // 4 · a follower adds theirs, then their friend, then theirs: a chain
  { const st = cs(4), d4 = len(4), mid = st + d4 * 0.55;
    add({ id: 'S04a', at: st, cam: [540, 960], zoom: 0.12, note: 'story cards with different shirts pop in one after another, linked by a dashed line zig-zagging down: +1 +1 +1', draw(lt, d, t) {
      dayPage(10);
      const pos = [[250, 520], [780, 720], [270, 1000], [790, 1230]], cols = [P.crimson, P.forest, P.gold, P.royal];
      K.dashedRoute(pos.map(([x, y]) => [x, y]), eio(seg(lt, d * 0.05, d * 0.85)));
      pos.forEach(([x, y], k) => { const s = R2(seg(lt, d * (0.05 + k * 0.2), d * (0.18 + k * 0.2))); story(x, y, 0.5 * s, P.sea, (k % 2 ? 0.05 : -0.05), () => { shirt(0, 0, 1.0, cols[k]); });
        if (k) K.slip('+1', x + (k % 2 ? -210 : 210), y, s, 0.05, 60); });
    } });
    add({ id: 'S04b', at: mid, cam: [540, 960], zoom: 0.16, note: 'the cards join into a paper chain of links: CHAIN', draw(lt, d, t) {
      room(11);
      for (let k = 0; k < 5; k++) { const s = R2(seg(lt, d * (0.02 + k * 0.08), d * (0.14 + k * 0.08))); if (s <= 0) continue; ctx.save(); ctx.translate(200 + k * 170, 860 + (k % 2) * 40); ctx.scale(s, s);
        ctx.lineWidth = 34; ctx.strokeStyle = [P.crimson, P.forest, P.gold, P.royal, P.wine][k]; ctx.beginPath(); ctx.ellipse(0, 0, 120, 70, k % 2 ? 0.2 : -0.2, 0, TAU); ctx.stroke(); ctx.restore(); }
      K.ribbon('A CHAIN', 540, 1500, R2(seg(lt, d * 0.5, d * 0.8)), 120);
    } });
    cue(st, 'whoosh'); [0.1, 0.3, 0.5, 0.7].forEach((a) => cue(st + d4 * 0.55 * a, 'plop', { gain: 0.5 })); cue(mid, 'whoosh'); [0.05, 0.13, 0.21, 0.29, 0.37].forEach((a) => cue(mid + d4 * 0.45 * a, 'tock', { gain: 0.4 })); cue(mid + d4 * 0.45 * 0.6, 'slam', { gain: 0.8 }); }

  // 5 · game changer: tap the sticker, see everyone's stories
  { const st = cs(5);
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.14, note: 'GAME CHANGER slip, a finger taps the sticker on a phone; a grid of 6 story cards fans out: SEE EVERYONE', draw(lt, d, t) {
      nightPage(12);
      K.slip('GAME CHANGER', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      const a = 1 - seg(lt, d * 0.35, d * 0.5);
      if (a > 0) { phoneBig(540, 900, 1.0 * R2(seg(lt, 0.02, 0.18)) * a, 0, () => { story(0, 0, 1.05, P.sea, 0, () => { addSticker(0, 60, 0.7, 'ADD YOURS', 0); }); });
        hand(600, lerp(1300, 1020, eio(seg(lt, d * 0.1, d * 0.28))), 0.8 * a, -0.2, true); }
      const cols = [P.crimson, P.forest, P.gold, P.royal, P.wine, P.sea];
      for (let k = 0; k < 6; k++) { const s = R2(seg(lt, d * (0.42 + k * 0.05), d * (0.52 + k * 0.05))); story(230 + (k % 3) * 310, 640 + Math.floor(k / 3) * 560, 0.48 * s, cols[k], (k - 2.5) * 0.03, () => { shirt(0, 0, 0.9, '#FFFBF0'); }); }
      K.ribbon('SEE EVERYONE', 540, 1650, R2(seg(lt, d * 0.7, d * 0.9)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(5) * 0.28, 'tock', { gain: 0.7 }); [0.42, 0.47, 0.52, 0.57, 0.62, 0.67].forEach((a) => cue(st + len(5) * a, 'plop', { gain: 0.4 })); cue(st + len(5) * 0.75, 'slam', { gain: 0.8 }); }

  // 6 · since Dec 2023: your own template; they can't change it, only add
  { const st = cs(6), d6 = len(6), mid = st + d6 * 0.45;
    add({ id: 'S06a', at: st, cam: [540, 960], zoom: 0.14, note: 'gold DEC 2023 stamp, a story card gets a GIF star + text pinned on it with gold pins: YOUR TEMPLATE', draw(lt, d, t) {
      dayPage(13);
      bigMark('DEC 2023', 540, 380, R2(seg(lt, 0.03, 0.2)), -0.04, P.gold, 170);
      story(540, 1000, 0.95 * R2(seg(lt, d * 0.15, d * 0.3)), P.royal, 0.02, () => {
        bigMark('★', 0, -60, R2(seg(lt, d * 0.35, d * 0.5)), 0, P.gold, 170);
        K.slip('MY DESK?', 0, 120, R2(seg(lt, d * 0.5, d * 0.62)), -0.03, 46); });
      K.ribbon('YOUR TEMPLATE', 540, 1620, R2(seg(lt, d * 0.6, d * 0.85)), 96);
    } });
    add({ id: 'S06b', at: mid, cam: [540, 960], zoom: 0.18, note: 'the template gets a gold lock (CAN\'T CHANGE, struck pen), then a + tab adds a photo below: ONLY ADD', draw(lt, d, t) {
      room(14);
      story(380, 860, 0.9 * R2(seg(lt, 0.02, 0.18)), P.royal, -0.03, () => { bigMark('★', 0, -60, 1, 0, P.gold, 170); K.slip('MY DESK?', 0, 120, 1, -0.03, 46); });
      lock(380, 480, 0.9 * R2(seg(lt, d * 0.12, d * 0.28)));
      K.slip("CAN'T CHANGE", 380, 1250, R2(seg(lt, d * 0.2, d * 0.35)), -0.03, 52);
      bigMark('+', 800, 760, R2(seg(lt, d * 0.45, d * 0.58)), 0, P.forest, 220);
      story(800, 1060, 0.5 * R2(seg(lt, d * 0.55, d * 0.7)), P.forest, 0.05, () => { desk(0, 60, 0.45); });
      K.ribbon('ONLY ADD', 540, 1620, R2(seg(lt, d * 0.65, d * 0.88)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'thud', { gain: 0.9 }); cue(st + d6 * 0.45 * 0.4, 'pop', { gain: 0.6 }); cue(st + d6 * 0.45 * 0.55, 'pop', { gain: 0.5 }); cue(st + d6 * 0.45 * 0.65, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + d6 * 0.55 * 0.2, 'tock', { gain: 0.8 }); cue(mid + d6 * 0.55 * 0.5, 'pop', { gain: 0.6 }); cue(mid + d6 * 0.55 * 0.7, 'slam', { gain: 0.8 }); }

  // 7 · craziest: Add Yours Music, share one song, followers add theirs
  { const st = cs(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip, a story with a big gold note, then notes in other colours fly in from small faceless figures: ADD YOURS MUSIC', draw(lt, d, t) {
      nightPage(15);
      K.slip('CRAZIEST PART', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      story(540, 820, 0.85 * R2(seg(lt, d * 0.05, d * 0.2)), P.wine, -0.02, () => { noteMark(-10, 0, 1.3 * R2(seg(lt, d * 0.15, d * 0.3)), P.gold); });
      [[170, 1270, P.sea], [390, 1330, P.forest], [690, 1330, P.crimson], [910, 1270, P.royal]].forEach(([x, y, c], k) => { const s = R2(seg(lt, d * (0.3 + k * 0.06), d * (0.42 + k * 0.06)));
        person({ x, y: y + 120, h: 260 * s || 0.01, arm: 130, top: c, phone: false });
        const f = eio(seg(lt, d * (0.4 + k * 0.06), d * (0.65 + k * 0.06))); if (f > 0) noteMark(lerp(x, 540 + (k - 1.5) * 120, f), lerp(y - 300, 520, f), 0.5, c); });
      K.ribbon('ADD YOURS MUSIC', 540, 1620, R2(seg(lt, d * 0.65, d * 0.88)), 84);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(7) * 0.2, 'sparkle', { gain: 0.5 }); [0.4, 0.46, 0.52, 0.58].forEach((a) => cue(st + len(7) * a, 'zip', { gain: 0.35 })); cue(st + len(7) * 0.72, 'slam', { gain: 0.8 }); }

  // 8 · step 1: tap the sticker icon, pick Add Yours
  { const st = cs(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.14, note: '1 STICKER ICON card, a phone with a smiley-square icon top right, a finger taps it, a tray of 3 stickers slides up, ADD YOURS glows', draw(lt, d, t) {
      room(18);
      rankCard(1, 'STICKER ICON', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 680);
      phoneBig(540, 960, 1.0 * R2(seg(lt, 0.02, 0.18)), 0, () => {
        cut(P_rr(-186, -370, 372, 740, 0), M.screen, { shadow: 0, edge: 0 });
        cut(P_rr(90, -340, 70, 70, 16), '#FFFBF0', { shadow: 0.3, edge: 3 }); circle(112, -310, 6, P.ink); circle(138, -310, 6, P.ink);
        const up = eio(seg(lt, d * 0.35, d * 0.55)); if (up > 0) { cut(P_rr(-170, lerp(380, 20, up), 340, 330, 24), '#F7EFDC', { shadow: 0.4, edge: 3 });
          ['POLL', 'QUIZ'].forEach((w, k) => K.slip(w, -70 + k * 140, lerp(440, 80, up), 1, 0, 34));
          addSticker(0, lerp(560, 230, up), 0.7 * (1 + 0.08 * Math.sin(t * 8) * seg(lt, d * 0.6, d * 0.7)), 'ADD YOURS', 0); } });
      hand(lerp(760, 680, eio(seg(lt, d * 0.1, d * 0.3))), lerp(900, 640, eio(seg(lt, d * 0.1, d * 0.3))), 0.7 * (1 - seg(lt, d * 0.35, d * 0.45)), -0.5, true);
      K.ribbon('PICK ADD YOURS', 540, 1650, R2(seg(lt, d * 0.65, d * 0.88)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(8) * 0.3, 'tock', { gain: 0.7 }); cue(st + len(8) * 0.4, 'slide', { gain: 0.5, dur: 0.6 }); cue(st + len(8) * 0.62, 'pop', { gain: 0.7 }); cue(st + len(8) * 0.75, 'slam', { gain: 0.7 }); }

  // 9 · step 2: a prompt one photo can answer, like your work desk
  { const st = cs(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '2 EASY PROMPT card, sticker SHOW YOUR DESK, a desk drawing appears inside a photo frame: 1 PHOTO', draw(lt, d, t) {
      dayPage(19);
      rankCard(2, 'EASY PROMPT', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 680);
      addSticker(540, 500, 1.0 * R2(seg(lt, d * 0.1, d * 0.25)), 'YOUR DESK?', -0.03);
      const f = R2(seg(lt, d * 0.35, d * 0.55)); if (f > 0) { ctx.save(); ctx.translate(540, 1000); ctx.rotate(0.03); ctx.scale(f, f); cut(P_rr(-330, -280, 660, 520, 20), '#FFFBF0', { shadow: 0.6, edge: 6 }); cut(P_rr(-290, -240, 580, 420, 10), P.sky, { shadow: 0, edge: 0 }); desk(0, 40, 0.9); ctx.restore(); }
      K.ribbon('1 PHOTO', 540, 1580, R2(seg(lt, d * 0.65, d * 0.88)), 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(9) * 0.15, 'pop', { gain: 0.6 }); cue(st + len(9) * 0.4, 'thud', { gain: 0.6 }); cue(st + len(9) * 0.72, 'slam', { gain: 0.7 }); }

  // 10 · step 3: thank the people who join in a DM
  { const st = cs(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: '3 SAY THANKS card, a phone DM: THANK YOU! bubble, a heart pops back', draw(lt, d, t) {
      nightPage(20);
      rankCard(3, 'SAY THANKS', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 620);
      phoneBig(540, 940, 1.0 * R2(seg(lt, 0.02, 0.18)), 0.03, () => { cut(P_rr(-186, -370, 372, 740, 0), '#F7EFDC', { shadow: 0, edge: 0 }); K.label('DM', 0, -300, 44, P.ink); });
      bubble('THANK YOU!', 560, 860, R2(seg(lt, d * 0.25, d * 0.4)), true, 54);
      bigMark('♥', 400, 1100, R2(seg(lt, d * 0.5, d * 0.62)), 0, P.crimson, 160);
      K.ribbon('DM THANK YOU', 540, 1650, R2(seg(lt, d * 0.62, d * 0.85)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(10) * 0.3, 'pop', { gain: 0.6 }); cue(st + len(10) * 0.55, 'sparkle', { gain: 0.5 }); cue(st + len(10) * 0.7, 'slam', { gain: 0.7 }); }

  // 11 · loop: one story, one prompt, your chain is rolling
  { const st = cs(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: '1 STORY + 1 PROMPT, then the paper chain links pop to the right and roll on: CHAIN ON', draw(lt, d, t) {
      room(1);
      story(260, 760, 0.7 * R2(seg(lt, 0.02, 0.18)), P.sea, -0.05, () => { addSticker(0, 60, 0.6, 'ADD YOURS', 0); });
      K.slip('1 STORY', 260, 1110, R2(seg(lt, d * 0.08, d * 0.2)), -0.04, 56);
      K.slip('1 PROMPT', 260, 1230, R2(seg(lt, d * 0.25, d * 0.38)), 0.04, 56);
      for (let k = 0; k < 4; k++) { const s = R2(seg(lt, d * (0.45 + k * 0.08), d * (0.55 + k * 0.08))); if (s <= 0) continue; ctx.save(); ctx.translate(540 + k * 120, 800 + (k % 2) * 30); ctx.scale(s * 0.7, s * 0.7);
        ctx.lineWidth = 30; ctx.strokeStyle = [P.crimson, P.forest, P.gold, P.royal][k]; ctx.beginPath(); ctx.ellipse(0, 0, 120, 70, k % 2 ? 0.2 : -0.2, 0, TAU); ctx.stroke(); ctx.restore(); }
      K.ribbon('CHAIN ROLLING', 540, 1600, R2(seg(lt, d * 0.65, d * 0.88)), 96);
    } });
    cue(st, 'whoosh'); cue(st + len(11) * 0.12, 'pop', { gain: 0.6 }); cue(st + len(11) * 0.3, 'pop', { gain: 0.6 }); [0.5, 0.58, 0.66, 0.74].forEach((a) => cue(st + len(11) * a, 'tock', { gain: 0.4 })); cue(st + len(11) * 0.8, 'slam', { gain: 0.9 }); }

  // 12 · follow + send to a friend whose stories get no replies
  { const st = cs(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, an Add Yours sticker flies to a friend, handle slip', draw(lt, d, t) {
      dayPage(20); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 60, dir: -1, top: P.wine, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      const f = eio(seg(lt, d * 0.4, d * 0.8)); if (f > 0 && f < 1) addSticker(lerp(240, 620, f), lerp(1250, 1150, f) - Math.sin(f * Math.PI) * 120, 0.5, 'ADD YOURS', 0);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(12) * 0.5, 'zip', { gain: 0.4 }); cue(st + len(12) * 0.8, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
