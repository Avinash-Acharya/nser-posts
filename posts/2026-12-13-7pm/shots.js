// 13 Dec 7pm: INSTAGRAM STORY HIGHLIGHTS: TURN OLD STORIES INTO A PERMANENT MENU. Paper style.
// Facts (opened 12 Dec 2026): Instagram Business blog "Introducing Stories Highlights and Stories Archive" (2017): highlights
// "appear in a new section on your profile below your bio"; "Highlights stay on your profile until you remove them, and you can
// have as many highlights as you'd like"; stories "automatically save into a private Stories Archive"; "tap the "New" circle ...
// choose any stories from your archive, select a cover ... give it a name". Techlicious (23 Jun 2023): highlights "don't disappear
// after 24 hours"; "Highlight" icon on a current story. Digit (9 Jan 2024): "Highlight" option at the bottom of the story.
// The Jaipur jewellery seller is our own example. Faceless figures, no logos, no real profiles.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, bigMark, rankCard, hand, magnifier, strike, clock, pin } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

const COLS = [P.sea, P.wine, P.green, P.royal, P.forest, P.sepia, P.seaDark, P.stoneDark];
/** a highlight bubble: ring + coloured cover + name below */
function hl(x, y, r, col, s = 1, name = '', mark = null) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_circ(0, 0, r + 12), P.stone, { shadow: 0.5, edge: 3 }); cut(P_circ(0, 0, r), col, { shadow: 0.2, edge: 3 });
  if (mark) K.label(mark, 0, 4, r * 0.8, '#FFFBF0');
  if (name) K.label(name, 0, r + 40 + r * 0.1, Math.max(28, r * 0.5), P.ink);
  ctx.restore(); }
/** a gold necklace: bead arc + crimson pendant */
function necklace(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let k = 0; k <= 12; k++) { const a = Math.PI * (0.1 + 0.8 * k / 12); cut(P_circ(Math.cos(a) * 150, Math.sin(a) * 110 - 60, 16), P.gold, { shadow: 0.3, edge: 2 }); }
  cut(P_poly([[0, 40], [-36, 80], [0, 140], [36, 80]]), P.crimson, { shadow: 0.5, edge: 3 }); ctx.restore(); }
/** a story card (tall), with a progress bar on top; inner() draws content; fade 0..1 makes it vanish */
function story(x, y, w, h, col, s = 1, fade = 0, inner = null, rot = 0) { if (s <= 0 || fade >= 1) return; ctx.save(); ctx.globalAlpha = 1 - fade; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-w / 2, -h / 2, w, h, 22), col, { shadow: 0.7, edge: 5 });
  cut(P_rr(-w / 2 + 24, -h / 2 + 22, w - 48, 10, 5), 'rgba(255,251,240,0.8)', { shadow: 0, edge: 0 });
  if (inner) inner(); ctx.restore(); }
/** profile phone: avatar + bio bars + a row of highlight bubbles (n popped by p) + a grid stub */
function profile(x, y, s, p, names = [], cols = COLS, rot = 0) { phoneBig(x, y, s, rot, () => { cut(P_rr(-186, -370, 372, 740, 0), '#FFFBF0', { shadow: 0, edge: 0 });
  cut(P_circ(-110, -270, 56), P.skin, { shadow: 0.3, edge: 3 }); [0, 1].forEach((k) => cut(P_rr(-30, -300 + k * 50, 180 - k * 50, 24, 12), P.stone, { shadow: 0, edge: 0 }));
  cut(P_rr(-150, -180, 300, 20, 10), P.stoneDark, { shadow: 0, edge: 0 }); cut(P_rr(-150, -145, 220, 20, 10), P.stoneDark, { shadow: 0, edge: 0 });
  for (let k = 0; k < 4; k++) hl(-135 + k * 90, -50, 32, cols[k % cols.length], R2(clamp(p * 5 - k)), names[k] || '');
  for (let k = 0; k < 6; k++) cut(P_rr(-180 + (k % 3) * 122, 60 + Math.floor(k / 3) * 160, 116, 154, 6), P.stone, { shadow: 0, edge: 0 }); }); }
/** a paper archive box with a lid; open 0..1 */
function box(x, y, s, open = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-260, -140, 520, 300, 18), '#8C5E3C', { shadow: 0.8, edge: 6 }); cut(P_rr(-120, -60, 240, 60, 12), '#FFFBF0', { shadow: 0.3, edge: 3 });
  ctx.save(); ctx.translate(-280, -150); ctx.rotate(-1.1 * clamp(open)); cut(P_rr(0, -40, 560, 50, 14), '#6E4A2E', { shadow: 0.6, edge: 4 }); ctx.restore(); ctx.restore(); }
/** a padlock */
function lock(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 22; ctx.strokeStyle = P.ink; ctx.beginPath(); ctx.arc(0, -40, 50, Math.PI, 0); ctx.stroke();
  cut(P_rr(-80, -40, 160, 130, 18), P.gold, { shadow: 0.6, edge: 4 }); circle(0, 15, 16, P.ink); ctx.restore(); }
/** a paper plane (send) */
function plane(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_poly([[-120, 10], [130, -70], [-30, 60]]), '#FFFBF0', { shadow: 0.6, edge: 4 }); cut(P_poly([[-30, 60], [130, -70], [-10, 110]]), P.stone, { shadow: 0.3, edge: 3 }); ctx.restore(); }
const neckInner = () => necklace(0, -40, 0.9);

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · a new follower lands on your profile, your best story vanished yesterday?
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.12, note: 'NEW FOLLOWER slip; a figure with a magnifier looks at a big profile phone', draw(lt, d, t) {
      room(2);
      profile(660, 860, 1.05 * R2(seg(lt, 0.02, 0.18)), 0, [], [P.stone]);
      person({ x: 170, y: 1400, h: 540, arm: 80, top: P.royal, phone: false });
      magnifier(lerp(300, 520, eio(seg(lt, d * 0.4, d * 0.8))), 760, 0.7 * R2(seg(lt, d * 0.3, d * 0.42)));
      K.slip('NEW FOLLOWER', 540, 220, R2(seg(lt, d * 0.08, d * 0.2)), -0.03, 64);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a gold story card with a necklace fades away as a clock hand spins: GONE?', draw(lt, d, t) {
      nightPage(3);
      story(540, 820, 500, 820, P.gold, R2(seg(lt, 0.02, 0.18)), seg(lt, d * 0.35, d * 0.7), neckInner);
      clock(860, 380, 0.8 * R2(seg(lt, d * 0.1, d * 0.25)), t * 3);
      K.ribbon('GONE?', 540, 1500, R2(seg(lt, d * 0.55, d * 0.8)), 130);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.4, 'slide', { gain: 0.4, dur: 0.6 });
    cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.2, 'tock', { gain: 0.6 }); cue(mid + d0 * 0.5 * 0.5, 'plop', { gain: 0.6 }); cue(mid + d0 * 0.5 * 0.7, 'slam', { gain: 0.8 }); }

  // 1 · simply put: highlights = stories that don't disappear after 24 hours
  { const st = cs(1), d1 = len(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip; gold 24H mark gets struck; the story card shrinks into a highlight circle that stays: NO EXPIRY', draw(lt, d, t) {
      room(5);
      K.slip('SIMPLY PUT', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      bigMark('24H', 540, 460, R2(seg(lt, d * 0.1, d * 0.25)), -0.04, P.gold, 200); strike(360, 470, 360, seg(lt, d * 0.35, d * 0.5));
      const f = eio(seg(lt, d * 0.4, d * 0.65));
      if (f < 1) story(540, 980, 420, 680, P.gold, lerp(1, 0.35, f), 0, neckInner);
      hl(540, 980, 150, P.gold, R2(seg(lt, d * 0.6, d * 0.72)), '', null); if (f >= 1) necklace(540, 990, 0.7);
      K.ribbon('NO EXPIRY', 540, 1560, R2(seg(lt, d * 0.7, d * 0.9)), 116);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d1 * 0.2, 'thud', { gain: 0.7 }); cue(st + d1 * 0.42, 'zip', { gain: 0.6 }); cue(st + d1 * 0.65, 'pop', { gain: 0.7 }); cue(st + d1 * 0.82, 'slam', { gain: 0.8 }); }

  // 2 · round buttons right below your bio, until you remove them
  { const st = cs(2), d2 = len(2);
    add({ id: 'S02', at: st, cam: [540, 960], zoom: 0.14, note: 'big profile phone; BIO slip points at the bio bars; four highlight circles pop in a row under it: BELOW YOUR BIO', draw(lt, d, t) {
      dayPage(6);
      profile(540, 900, 1.35 * R2(seg(lt, 0.02, 0.18)), seg(lt, d * 0.3, d * 0.65), [], [P.gold, P.sea, P.wine, P.green]);
      K.slip('BIO', 860, 360, R2(seg(lt, d * 0.12, d * 0.25)), 0.05, 60);
      pin(735, 860, 1.0 * R2(seg(lt, d * 0.6, d * 0.72)));
      K.ribbon('BELOW YOUR BIO', 540, 1640, R2(seg(lt, d * 0.65, d * 0.88)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d2 * 0.2, 'tock', { gain: 0.5 }); [0.35, 0.43, 0.51, 0.59].forEach((a) => cue(st + d2 * a, 'pop', { gain: 0.5 })); cue(st + d2 * 0.8, 'slam', { gain: 0.8 }); }

  // 3 · as many highlights as you like
  { const st = cs(3), d3 = len(3);
    add({ id: 'S03', at: st, cam: [540, 960], zoom: 0.16, note: 'highlight circles keep popping in rows, filling the page: NO LIMIT', draw(lt, d, t) {
      nightPage(8);
      for (let k = 0; k < 16; k++) { const c = k % 4, r = Math.floor(k / 4); hl(195 + c * 230, 420 + r * 260, 80, COLS[(k * 3) % COLS.length], R2(seg(lt, d * (0.05 + k * 0.035), d * (0.15 + k * 0.035)))); }
      K.ribbon('NO LIMIT', 540, 1560, R2(seg(lt, d * 0.65, d * 0.88)), 130);
    } });
    cue(st, 'whoosh'); [0.1, 0.2, 0.3, 0.4, 0.5].forEach((a) => cue(st + d3 * a, 'pop', { gain: 0.45 })); cue(st + d3 * 0.8, 'slam', { gain: 0.8 }); }

  // 4 · you: handmade jewellery from Jaipur, new pieces in your story every day
  { const st = cs(4), d4 = len(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.14, note: 'YOU + JAIPUR slips; seller holds up a phone; story cards with necklaces stack in one by one: DAILY STORIES', draw(lt, d, t) {
      dayPage(10); ground(1450);
      K.slip('YOU', 280, 220, R2(seg(lt, 0.02, 0.18)), -0.03, 70); K.slip('JAIPUR', 720, 240, R2(seg(lt, d * 0.1, d * 0.22)), 0.04, 64);
      person({ x: 260, y: 1450, h: 620, arm: 100, top: P.wine, phone: true, glow: 1 });
      necklace(330, 1000, 0.6 * R2(seg(lt, d * 0.15, d * 0.28)));
      [P.sea, P.green, P.gold].forEach((c, k) => story(720 + k * 30, 820 + k * 30, 340, 560, c, R2(seg(lt, d * (0.3 + k * 0.12), d * (0.42 + k * 0.12))), 0, neckInner, 0.06 - k * 0.05));
      K.slip('HANDMADE', 760, 1260, R2(seg(lt, d * 0.7, d * 0.82)), -0.04, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d4 * 0.22, 'sparkle', { gain: 0.4 }); [0.36, 0.48, 0.6].forEach((a) => cue(st + d4 * a, 'slide', { gain: 0.4, dur: 0.3 })); cue(st + d4 * 0.76, 'pop', { gain: 0.6 }); }

  // 5 · someone asks price / how to order: the answer is lost in old stories
  { const st = cs(5), d5 = len(5);
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.14, note: 'chat bubbles PRICE? and HOW TO ORDER? pop; old story cards slide away and fade off-screen: LOST', draw(lt, d, t) {
      room(11);
      bubble('PRICE?', 120, 360, R2(seg(lt, d * 0.05, d * 0.18)), false, 64);
      bubble('HOW TO ORDER?', 960, 540, R2(seg(lt, d * 0.2, d * 0.32)), true, 60);
      for (let k = 0; k < 4; k++) { const f = eio(seg(lt, d * (0.35 + k * 0.06), d * (0.65 + k * 0.06))); story(lerp(540 + (k - 1.5) * 150, -400, f), 1000 + (k % 2) * 40, 300, 480, COLS[k], 1, f * 0.8, neckInner, (k - 1.5) * 0.08); }
      bigMark('?', 860, 1150, R2(seg(lt, d * 0.6, d * 0.72)), 0.1, P.crimson, 260);
      K.ribbon('LOST', 540, 1600, R2(seg(lt, d * 0.7, d * 0.9)), 140);
    } });
    cue(st, 'whoosh'); cue(st + d5 * 0.1, 'pop', { gain: 0.6 }); cue(st + d5 * 0.26, 'pop', { gain: 0.6 }); cue(st + d5 * 0.45, 'slide', { gain: 0.6, dur: 0.8 }); cue(st + d5 * 0.8, 'slam', { gain: 0.8 }); }

  // 6 · game changer: stories into highlights, the profile becomes a menu
  { const st = cs(6), d6 = len(6), mid = st + d6 * 0.5;
    add({ id: 'S06a', at: st, cam: [540, 960], zoom: 0.14, note: 'GAME CHANGER slip; three story cards fly up into three highlight circles named PRICE, ORDER, REVIEWS', draw(lt, d, t) {
      nightPage(12);
      K.slip('GAME CHANGER', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      const names = ['PRICE', 'ORDER', 'REVIEWS'], cols = [P.gold, P.sea, P.wine];
      for (let k = 0; k < 3; k++) { const f = eio(seg(lt, d * (0.2 + k * 0.12), d * (0.45 + k * 0.12))); const x = 220 + k * 320;
        if (f < 1) story(lerp(540, x, f), lerp(1300, 700, f), 300, 480, cols[k], lerp(1, 0.3, f), 0, neckInner); else { hl(x, 700, 110, cols[k], 1); K.slip(names[k], x, 880, 1, 0, 46); } }
    } });
    add({ id: 'S06b', at: mid, cam: [540, 960], zoom: 0.18, note: 'the profile phone now shows the named highlight row; a paper menu card beside it: A MENU', draw(lt, d, t) {
      room(14);
      profile(540, 780, 1.15 * R2(seg(lt, 0.02, 0.18)), 1, [], [P.gold, P.sea, P.wine, P.green]);
      K.slip('PRICE', 220, 1350, R2(seg(lt, d * 0.15, d * 0.27)), -0.05, 54); K.slip('ORDER', 540, 1380, R2(seg(lt, d * 0.22, d * 0.34)), 0.03, 54); K.slip('REVIEWS', 860, 1350, R2(seg(lt, d * 0.29, d * 0.41)), 0.05, 54);
      K.ribbon('A MENU', 540, 1600, R2(seg(lt, d * 0.4, d * 0.7)), 140);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.4, 0.52, 0.64].forEach((a) => cue(st + d6 * 0.5 * a, 'zip', { gain: 0.5 }));
    cue(mid, 'whoosh'); cue(mid + d6 * 0.5 * 0.2, 'pop', { gain: 0.6 }); cue(mid + d6 * 0.5 * 0.55, 'slam', { gain: 0.8 }); }

  // 7 · craziest: old stories auto-save to a private archive
  { const st = cs(7), d7 = len(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip; story cards drop one by one into an ARCHIVE box; a gold padlock: PRIVATE; AUTO SAVED ribbon', draw(lt, d, t) {
      dayPage(15);
      K.slip('CRAZIEST PART', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      box(540, 1100, 1.2 * R2(seg(lt, d * 0.05, d * 0.18)), seg(lt, d * 0.15, d * 0.25));
      for (let k = 0; k < 3; k++) { const f = eio(seg(lt, d * (0.25 + k * 0.1), d * (0.42 + k * 0.1))); if (f > 0 && f < 1) story(450 + k * 90, lerp(420, 1020, f), 240, 380, COLS[k], 0.9, 0, neckInner); }
      if (lt > d * 0.18) K.label('ARCHIVE', 540, 1066, 50, P.ink);
      lock(870, 820, 0.8 * R2(seg(lt, d * 0.6, d * 0.72))); K.slip('PRIVATE', 860, 650, R2(seg(lt, d * 0.62, d * 0.74)), 0.05, 50);
      K.ribbon('AUTO SAVED', 540, 1600, R2(seg(lt, d * 0.72, d * 0.92)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.4, 0.5, 0.6].forEach((a) => cue(st + d7 * a, 'plop', { gain: 0.5 })); cue(st + d7 * 0.66, 'tock', { gain: 0.8 }); cue(st + d7 * 0.85, 'slam', { gain: 0.8 }); }

  // 8 · even a months-old story can become a highlight today
  { const st = cs(8), d8 = len(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.16, note: 'a faded sepia story rises out of the box and turns into a gold highlight circle; MONTHS OLD slip: TODAY', draw(lt, d, t) {
      room(16);
      box(540, 1250, 1.0, 1);
      const f = eio(seg(lt, d * 0.1, d * 0.4)), g = eio(seg(lt, d * 0.45, d * 0.65));
      if (g < 1) story(540, lerp(1150, 720, f), 320, 520, P.sepia, lerp(1, 0.4, g), 0, neckInner);
      hl(540, 720, 140, P.gold, R2(seg(lt, d * 0.6, d * 0.72))); if (g >= 1) necklace(540, 730, 0.65);
      K.slip('MONTHS OLD', 540, 300, R2(seg(lt, d * 0.05, d * 0.18)), -0.04, 64);
      K.ribbon('TODAY', 540, 1640, R2(seg(lt, d * 0.7, d * 0.9)), 130);
    } });
    cue(st, 'whoosh'); cue(st + d8 * 0.15, 'slide', { gain: 0.5, dur: 0.6 }); cue(st + d8 * 0.62, 'sparkle', { gain: 0.6 }); cue(st + d8 * 0.8, 'slam', { gain: 0.8 }); }

  // 9 · step 1: tap the New circle on your profile
  { const st = cs(9), d9 = len(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '1 NEW card; a big dashed circle with + pulses; a finger taps it', draw(lt, d, t) {
      room(18);
      rankCard(1, 'NEW', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 440);
      const s = R2(seg(lt, d * 0.1, d * 0.25)) * (1 + 0.05 * Math.sin(t * 7)); if (s > 0) { ctx.save(); ctx.translate(540, 820); ctx.scale(s, s); cut(P_circ(0, 0, 230), '#FFFBF0', { shadow: 0.6, edge: 5 });
        ctx.lineWidth = 14; ctx.setLineDash([30, 20]); ctx.strokeStyle = P.ink; ctx.beginPath(); ctx.arc(0, 0, 200, 0, TAU); ctx.stroke(); ctx.setLineDash([]); line([[-80, 0], [80, 0]], P.crimson, 26); line([[0, -80], [0, 80]], P.crimson, 26); ctx.restore(); }
      hand(720, lerp(1500, 1020, eio(seg(lt, d * 0.3, d * 0.55))), 0.8 * R2(seg(lt, d * 0.25, d * 0.35)), 0, true);
      K.ribbon('TAP NEW', 540, 1600, R2(seg(lt, d * 0.65, d * 0.88)), 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d9 * 0.2, 'pop', { gain: 0.6 }); cue(st + d9 * 0.56, 'tock', { gain: 0.9 }); cue(st + d9 * 0.8, 'slam', { gain: 0.7 }); }

  // 10 · step 2: pick stories from the archive, set a cover and a name (Price, Reviews)
  { const st = cs(10), d10 = len(10), mid = st + d10 * 0.5;
    add({ id: 'S10a', at: st, cam: [540, 960], zoom: 0.14, note: '2 PICK card; a grid of archived stories, three get gold ticks', draw(lt, d, t) {
      dayPage(19);
      rankCard(2, 'PICK', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 440);
      for (let k = 0; k < 6; k++) { const c = k % 3, r = Math.floor(k / 3), x = 230 + c * 310, y = 640 + r * 520;
        story(x, y, 270, 460, COLS[k], R2(seg(lt, d * (0.05 + k * 0.04), d * (0.18 + k * 0.04))), 0, neckInner);
        if ([0, 2, 4].includes(k)) { const tk = R2(seg(lt, d * (0.45 + k * 0.05), d * (0.55 + k * 0.05))); if (tk > 0) { ctx.save(); ctx.translate(x + 90, y - 170); ctx.scale(tk, tk); cut(P_circ(0, 0, 44), P.gold, { shadow: 0.5, edge: 3 }); line([[-20, 0], [-5, 16], [22, -18]], '#FFFBF0', 10); ctx.restore(); } } }
    } });
    add({ id: 'S10b', at: mid, cam: [540, 960], zoom: 0.18, note: 'COVER + NAME slip; a big highlight circle gets a necklace cover, then the name PRICE, then a second one REVIEWS', draw(lt, d, t) {
      room(19);
      K.slip('COVER + NAME', 540, 240, R2(seg(lt, 0.02, 0.18)), -0.03, 64);
      hl(320, 800, 170, P.gold, R2(seg(lt, d * 0.05, d * 0.2)), seg(lt, d * 0.35, d * 0.45) >= 1 ? 'PRICE' : ''); if (lt > d * 0.2) necklace(320, 810, 0.75);
      hl(780, 800, 170, P.wine, R2(seg(lt, d * 0.5, d * 0.62)), seg(lt, d * 0.65, d * 0.75) >= 1 ? 'REVIEWS' : '');
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); [0.45, 0.55, 0.65].forEach((a) => cue(st + d10 * 0.5 * a, 'tock', { gain: 0.6 }));
    cue(mid, 'whoosh'); cue(mid + d10 * 0.5 * 0.15, 'pop', { gain: 0.6 }); cue(mid + d10 * 0.5 * 0.42, 'zip', { gain: 0.5 }); cue(mid + d10 * 0.5 * 0.58, 'pop', { gain: 0.6 }); cue(mid + d10 * 0.5 * 0.72, 'zip', { gain: 0.5 }); }

  // 11 · step 3: tap Highlight at the bottom of every useful story
  { const st = cs(11), d11 = len(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: '3 HIGHLIGHT card; a big story card with a HIGHLIGHT button at the bottom; a finger taps it, a small circle pops out', draw(lt, d, t) {
      nightPage(20);
      rankCard(3, 'HIGHLIGHT', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 580);
      story(540, 900, 520, 860, P.sea, R2(seg(lt, d * 0.05, d * 0.2)), 0, () => { necklace(0, -120, 1.1); const on = seg(lt, d * 0.55, d * 0.6) >= 1;
        cut(P_rr(-170, 300, 340, 80, 40), on ? P.gold : '#FFFBF0', { shadow: 0.5, edge: 3 }); K.label('HIGHLIGHT', 0, 342, 40, on ? '#FFFBF0' : P.ink); });
      hand(640, lerp(1650, 1300, eio(seg(lt, d * 0.3, d * 0.55))), 0.75 * R2(seg(lt, d * 0.25, d * 0.35)), 0, true);
      hl(880, 560, 80, P.gold, R2(seg(lt, d * 0.65, d * 0.78)));
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d11 * 0.58, 'tock', { gain: 0.9 }); cue(st + d11 * 0.72, 'pop', { gain: 0.7 }); }

  // 12 · loop: a story lasts 24 hours, a highlight stays
  { const st = cs(12), d12 = len(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.16, note: 'back to the hook story card: left it fades under a 24H clock, right the gold highlight stays: STAYS', draw(lt, d, t) {
      nightPage(3);
      clock(270, 470, 0.7 * R2(seg(lt, 0.02, 0.15)), t * 3); K.slip('24H', 270, 680, R2(seg(lt, 0.05, 0.18)), -0.04, 60);
      story(270, 1040, 320, 520, P.gold, 1, seg(lt, d * 0.2, d * 0.55), neckInner);
      hl(800, 900, 160, P.gold, R2(seg(lt, d * 0.3, d * 0.45))); if (lt > d * 0.45) necklace(800, 910, 0.7);
      K.ribbon('HIGHLIGHT STAYS', 540, 1600, R2(seg(lt, d * 0.5, d * 0.78)), 90);
    } });
    cue(st, 'whoosh'); cue(st + d12 * 0.25, 'plop', { gain: 0.6 }); cue(st + d12 * 0.4, 'sparkle', { gain: 0.6 }); cue(st + d12 * 0.65, 'slam', { gain: 0.9 }); }

  // 13 · follow + send to the friend with zero highlights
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
