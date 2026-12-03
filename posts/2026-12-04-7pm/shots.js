// 4 Dec 7pm: REELS TEMPLATES: RIDE A TREND IN ONE TAP. Paper style.
// Facts (opened 3 Dec 2026): Instagram, "Introducing New Ways to Find Inspiration and Easily Create Reels with Templates"
// (about.instagram.com, 18 Jul 2023): tap "Use Template" on a reel; "the audio, number of clips, duration of the clips, and
// AR effects" are added automatically; a template browser in the Reels camera organised by "Recommended, Trending, and
// templates or audio you've saved"; you can add or remove clips, adjust the timing of individual clips, or edit any preloaded
// element. Instagram Help Center: templates let you "create your own version of an Instagram reel ... including music and
// timing"; "When you create a reel on Instagram, it may be shared as a template."
// The Pune fashion creator is a generic invented example. No real person's likeness, no logos.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, postCard, bigMark, rankCard, clock, hand, skyline, ringLight, magnifier } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

const CLIPCOL = [P.sea, P.forest, P.wine, P.royal, P.sepia];
/** a row of n clip tiles (filled 0..1 each: 0 = dashed empty slot, 1 = coloured clip), with beat ticks under it */
function clipRow(x, y, s, n, fill, ticks = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const w = 150, g = 20, x0 = -(n * w + (n - 1) * g) / 2;
  for (let k = 0; k < n; k++) { const bx = x0 + k * (w + g), f = typeof fill === 'function' ? fill(k) : fill;
    ctx.save(); ctx.setLineDash([18, 12]); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(62,44,30,0.55)'; ctx.strokeRect(bx, -120, w, 240); ctx.restore();
    if (f > 0) { ctx.save(); ctx.translate(bx + w / 2, 0); ctx.scale(f, f); cut(P_rr(-w / 2, -120, w, 240, 10), CLIPCOL[k % 5], { shadow: 0.4, edge: 3 }); circle(0, -30, 30, '#F2D7CF'); cut(P_rr(-40, 10, 80, 80, 20), '#F7EFDC', { shadow: 0, edge: 0 }); ctx.restore(); }
    if (ticks > 0) { ctx.save(); ctx.globalAlpha = clamp(ticks); line([[bx + w + g / 2, -150], [bx + w + g / 2, 150]], P.crimson, 6); ctx.restore(); } }
  ctx.restore(); }
/** a paper music note */
function mNote(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.ellipse(-30, 60, 46, 34, -0.4, 0, TAU); }, P.ink, { shadow: 0.4, edge: 3 });
  cut(P_rr(6, -110, 20, 175, 6), P.ink, { shadow: 0.3, edge: 2 }); cut(P_poly([[6, -110], [90, -70], [90, -30], [26, -60]]), P.ink, { shadow: 0.3, edge: 2 }); ctx.restore(); }
/** an AR effect: sparkly paper star */
function sparkStar(x, y, s, t = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(t); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, r = i % 2 ? 40 : 110; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); }, P.gold); ctx.restore(); }
/** a "Use template" pill button */
function useBtn(x, y, s, press = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * (1 - 0.1 * press), s * (1 - 0.1 * press));
  cut(P_rr(-200, -50, 400, 100, 50), press > 0.5 ? P.wine : P.crimson, { shadow: 0.6, edge: 4 }); K.label('Use template', 0, 4, 46, '#F7EFDC'); ctx.restore(); }
/** a paper outfit (hanger + kurta-ish top) */
function outfit(x, y, s, col = P.wine) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  line([[0, -230], [0, -190]], P.ink, 8); line([[-120, -130], [0, -190], [120, -130]], P.ink, 8);
  cut(P_poly([[-120, -130], [-60, -150], [60, -150], [120, -130], [160, -20], [100, 0], [90, 200], [-90, 200], [-100, 0], [-160, -20]]), col); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · a trend is blowing up, editing feels like a full day? one tap is enough
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.1, note: 'TREND slip over a fan of reel cards, a laptop with a spinning clock: FULL DAY?', draw(lt, d, t) {
      nightPage(2);
      for (let k = 0; k < 3; k++) postCard(280 + k * 260, 650, 0.6 * R2(seg(lt, 0.02 + k * 0.05, 0.18 + k * 0.05)), (k - 1) * 0.12, 1);
      K.slip('TREND', 540, 260, R2(seg(lt, 0.05, 0.25)), -0.03, 70);
      clock(540, 1200, 1.2 * R2(seg(lt, d * 0.4, d * 0.55)), t * 6);
      K.ribbon('FULL DAY?', 540, 1600, R2(seg(lt, d * 0.55, d * 0.8)), 92);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a finger taps a big Use template button: ONE TAP', draw(lt, d, t) {
      dayPage(4);
      useBtn(540, 900, 1.6 * R2(seg(lt, 0.02, 0.2)), seg(lt, d * 0.35, d * 0.45));
      hand(600, lerp(1400, 1060, eio(seg(lt, d * 0.15, d * 0.4))), 1.1, -0.15, true);
      bigMark('1 TAP', 540, 400, R2(seg(lt, d * 0.45, d * 0.65)), -0.03, P.gold, 230);
    } });
    cue(st, 'whoosh'); [0.02, 0.07, 0.12].forEach((a) => cue(st + a + 0.1, 'plop', { gain: 0.4 })); cue(st + d0 * 0.5 * 0.45, 'tock', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.6, 'slam', { gain: 0.6 }); cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.4, 'pop', { gain: 0.8 }); cue(mid + d0 * 0.5 * 0.5, 'slam', { gain: 0.8 }); }

  // 1 · simply put: a template = someone's reel skeleton, with your clips
  { const st = cs(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT, a row of dashed empty clip slots (SKELETON), then your coloured clips drop into them: YOUR CLIPS', draw(lt, d, t) {
      dayPage(5);
      K.slip('SIMPLY PUT', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      clipRow(540, 800, 1.15 * R2(seg(lt, d * 0.08, d * 0.22)), 4, 0);
      K.ribbon('SKELETON', 540, 520, R2(seg(lt, d * 0.2, d * 0.4)), 84);
      clipRow(540, 1250, 1.15 * R2(seg(lt, d * 0.45, d * 0.55)), 4, (k) => R2(seg(lt, d * (0.5 + k * 0.07), d * (0.6 + k * 0.07))));
      K.slip('YOUR CLIPS', 540, 1560, R2(seg(lt, d * 0.75, d * 0.9)), 0.03, 64);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(1) * 0.25, 'slam', { gain: 0.6 }); [0.5, 0.57, 0.64, 0.71].forEach((a) => cue(st + len(1) * a, 'plop', { gain: 0.45 })); cue(st + len(1) * 0.8, 'pop', { gain: 0.5 }); }

  // 2 · tap Use template: audio, number of clips, each clip's timing, all automatic
  { const st = cs(2);
    add({ id: 'S02', at: st, cam: [540, 960], zoom: 0.14, note: 'a reel on a phone with a Use template button; three ticked slips pop out: ✓ AUDIO (music note) / ✓ CLIPS / ✓ TIMING (clock)', draw(lt, d, t) {
      room(6);
      phoneBig(300, 900, 0.95 * R2(seg(lt, 0.02, 0.18)), -0.04, () => { cut(P_rr(-186, -370, 372, 740, 0), '#FFFBF0', { shadow: 0, edge: 0 }); postCard(0, -80, 0.85, 0, 1); useBtn(0, 260, 0.8, seg(lt, d * 0.15, d * 0.25)); });
      [['✓ AUDIO', 0.3], ['✓ CLIPS', 0.48], ['✓ TIMING', 0.66]].forEach(([w, a], k) => K.slip(w, 790, 620 + k * 280, R2(seg(lt, d * a, d * (a + 0.12))), (k - 1) * 0.04, 60));
      mNote(940, 470, 0.6 * R2(seg(lt, d * 0.32, d * 0.42)), 0.1);
      clipRow(540, 1530, 0.8 * R2(seg(lt, d * 0.5, d * 0.6)), 5, 1, seg(lt, d * 0.68, d * 0.85));
    } });
    cue(st, 'whoosh'); cue(st + len(2) * 0.2, 'pop', { gain: 0.7 }); [0.3, 0.48, 0.66].forEach((a) => cue(st + len(2) * a, 'pop', { gain: 0.6 })); cue(st + len(2) * 0.72, 'tock', { gain: 0.5 }); }

  // 3 · per Instagram, AR effects come along too
  { const st = cs(3);
    add({ id: 'S03', at: st, cam: [540, 960], zoom: 0.16, note: 'INSTAGRAM SAYS slip, a faceless figure on a phone screen gets sparkly star effects: + AR EFFECTS', draw(lt, d, t) {
      nightPage(7);
      K.slip('INSTAGRAM SAYS', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      phoneBig(540, 1000, 1.1 * R2(seg(lt, 0.05, 0.22)), 0.02, () => { cut(P_rr(-186, -370, 372, 740, 0), P.sea, { shadow: 0, edge: 0 }); circle(0, -60, 80, P.skin); cut(P_rr(-120, 40, 240, 300, 60), M.hoodie2, { shadow: 0, edge: 2 });
        for (let k = 0; k < 4; k++) sparkStar(Math.cos(k * 1.6 + t) * 130, -60 + Math.sin(k * 1.6 + t) * 120, 0.35 * R2(seg(lt, d * (0.3 + k * 0.06), d * (0.42 + k * 0.06))), t * 2); });
      K.ribbon('+ AR EFFECTS', 540, 1650, R2(seg(lt, d * 0.5, d * 0.75)), 84);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(3) * 0.35, 'sparkle', { gain: 0.6 }); cue(st + len(3) * 0.55, 'slam', { gain: 0.6 }); }

  // 4 · you: fashion creator in Pune, transition trend, hours cutting on the beat
  { const st = cs(4), d4 = len(4), mid = st + d4 * 0.48;
    add({ id: 'S04a', at: st, cam: [540, 960], zoom: 0.12, note: 'YOU slip, a creator by a ring light with two outfits: FASHION · PUNE, TRANSITION TREND', draw(lt, d, t) {
      room(9);
      ringLight(820, 1500, 0.9 * R2(seg(lt, 0.05, 0.2)));
      person({ x: 360, y: 1640, h: 620, arm: 70, top: M.hoodie2, glow: 0.8 });
      outfit(640, 1000, 0.8 * R2(seg(lt, d * 0.3, d * 0.42)), P.wine);
      outfit(880, 900, 0.7 * R2(seg(lt, d * 0.38, d * 0.5)), P.forest);
      K.slip('YOU', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      K.slip('FASHION · PUNE', 540, 400, R2(seg(lt, d * 0.2, d * 0.4)), 0.03, 58);
      K.slip('TRANSITION TREND', 540, 560, R2(seg(lt, d * 0.55, d * 0.75)), -0.03, 52);
    } });
    add({ id: 'S04b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a laptop timeline with messy clips, crimson beat lines off by a bit, clock spinning: HOURS', draw(lt, d, t) {
      nightPage(10);
      const jit = (k) => Math.sin(t * 7 + k * 2) * 30;
      ctx.save(); for (let k = 0; k < 5; k++) { const s = R2(seg(lt, 0.02 + k * 0.05, 0.15 + k * 0.05)); if (s > 0) { ctx.save(); ctx.translate(180 + k * 175 + jit(k) * 0.6, 1150); ctx.scale(s, s); cut(P_rr(-70, -110, 140 + (k % 2) * 40, 220, 10), CLIPCOL[k], { shadow: 0.4, edge: 3 }); ctx.restore(); } } ctx.restore();
      for (let k = 0; k < 5; k++) line([[170 + k * 175, 980], [170 + k * 175, 1320]], P.crimson, 6);
      clock(540, 650, 1.0 * R2(seg(lt, d * 0.25, d * 0.4)), t * 10);
      K.ribbon('HOURS', 540, 330, R2(seg(lt, d * 0.4, d * 0.6)), 100);
      K.slip('CUT ON BEAT?', 540, 1550, R2(seg(lt, d * 0.6, d * 0.78)), 0.03, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.4 }); cue(st + d4 * 0.48 * 0.35, 'plop', { gain: 0.5 }); cue(st + d4 * 0.48 * 0.6, 'pop', { gain: 0.5 }); cue(mid, 'whoosh'); [0.05, 0.1, 0.15, 0.2].forEach((a) => cue(mid + a + 0.05, 'tock', { gain: 0.4 })); cue(mid + d4 * 0.52 * 0.45, 'slam', { gain: 0.6 }); }

  // 5 · with a template, drop your clips: cuts already on the beat
  { const st = cs(5);
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.14, note: 'TEMPLATE ribbon, the beat lines already placed, clips drop and snap neatly between them: ON BEAT ✓', draw(lt, d, t) {
      dayPage(11);
      K.ribbon('TEMPLATE', 540, 280, R2(seg(lt, 0.02, 0.2)), 90);
      clipRow(540, 950, 1.0, 5, (k) => R2(seg(lt, d * (0.25 + k * 0.08), d * (0.33 + k * 0.08))), seg(lt, d * 0.05, d * 0.2));
      for (let k = 0; k < 5; k++) { const f = seg(lt, d * (0.25 + k * 0.08), d * (0.33 + k * 0.08)); if (f > 0 && f < 1) mNote(150 + k * 195, 700 - f * 80, 0.3, 0.1); }
      bigMark('ON BEAT ✓', 540, 1450, R2(seg(lt, d * 0.7, d * 0.85)), -0.02, P.gold, 140);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); [0.25, 0.33, 0.41, 0.49, 0.57].forEach((a) => cue(st + len(5) * a, 'plop', { gain: 0.5 })); cue(st + len(5) * 0.72, 'slam', { gain: 0.8 }); }

  // 6 · game changer: Templates section in the Reels camera: Recommended, Trending, Saved
  { const st = cs(6), d6 = len(6), mid = st + d6 * 0.4;
    add({ id: 'S06a', at: st, cam: [540, 960], zoom: 0.12, note: 'GAME CHANGER slip, a phone camera screen with a big TEMPLATES tab', draw(lt, d, t) {
      room(13);
      K.slip('GAME CHANGER', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      phoneBig(540, 1050, 1.15 * R2(seg(lt, 0.08, 0.25)), 0.02, () => { cut(P_rr(-186, -370, 372, 740, 0), '#3A3A3A', { shadow: 0, edge: 0 }); circle(0, 270, 50, '#F7EFDC'); circle(0, 270, 38, P.crimson);
        const s = R2(seg(lt, d * 0.4, d * 0.6)); if (s > 0) { ctx.save(); ctx.translate(0, -80); ctx.scale(s, s); cut(P_rr(-160, -50, 320, 100, 14), P.gold, { shadow: 0.4, edge: 3 }); K.label('TEMPLATES', 0, 4, 44, P.ink); ctx.restore(); } });
      K.slip('REELS CAMERA', 540, 1700, R2(seg(lt, d * 0.25, d * 0.45)), 0.03, 58);
    } });
    add({ id: 'S06b', at: mid, cam: [540, 960], zoom: 0.16, note: 'three shelves of template cards: RECOMMENDED / TRENDING / SAVED', draw(lt, d, t) {
      dayPage(14);
      [['RECOMMENDED', 0.05], ['TRENDING', 0.3], ['SAVED', 0.55]].forEach(([w, a], k) => {
        K.slip(w, 540, 420 + k * 450, R2(seg(lt, d * a, d * (a + 0.12))), (k - 1) * 0.03, 60);
        for (let j = 0; j < 3; j++) postCard(260 + j * 280, 640 + k * 450, 0.45 * R2(seg(lt, d * (a + 0.08 + j * 0.04), d * (a + 0.18 + j * 0.04))), (j - 1) * 0.05, 0); });
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d6 * 0.4 * 0.5, 'slam', { gain: 0.6 }); cue(mid, 'whoosh'); [0.05, 0.3, 0.55].forEach((a) => cue(mid + d6 * 0.6 * a, 'pop', { gain: 0.6 })); }

  // 7 · craziest: your own reel can be shared as a template, people build on your skeleton
  { const st = cs(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART, YOUR REEL card in the middle, dashed routes out to four smaller copies in other colours: YOUR TEMPLATE', draw(lt, d, t) {
      nightPage(16);
      K.slip('CRAZIEST PART', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      postCard(540, 760, 0.9 * R2(seg(lt, d * 0.08, d * 0.22)), 0, 1);
      K.slip('YOUR REEL', 540, 1040, R2(seg(lt, d * 0.15, d * 0.3)), 0.03, 54);
      const pts = [[190, 1350], [420, 1450], [660, 1450], [890, 1350]];
      pts.forEach(([x, y], k) => { const f = eio(seg(lt, d * (0.35 + k * 0.06), d * (0.5 + k * 0.06))); if (f > 0) K.dashedRoute([[540, 1080], [x, y - 120]], f);
        clipRow(x, y, 0.35 * R2(seg(lt, d * (0.48 + k * 0.06), d * (0.58 + k * 0.06))), 2, 1); });
      K.ribbon('YOUR TEMPLATE', 540, 1680, R2(seg(lt, d * 0.7, d * 0.9)), 80);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(7) * 0.15, 'pop', { gain: 0.5 }); [0.35, 0.41, 0.47, 0.53].forEach((a) => cue(st + len(7) * a, 'zip', { gain: 0.35 })); cue(st + len(7) * 0.72, 'slam', { gain: 0.8 }); cue(st + len(7) * 0.8, 'sparkle', { gain: 0.5 }); }

  // 8 · step 1: pick a trending template that matches your niche
  { const st = cs(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.14, note: '1 MATCH YOUR NICHE card, a magnifier slides over three template cards and stops on the outfit one (crimson ✓)', draw(lt, d, t) {
      dayPage(17);
      rankCard(1, 'MATCH YOUR NICHE', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.02, 760);
      for (let k = 0; k < 3; k++) postCard(230 + k * 310, 950, 0.65 * R2(seg(lt, d * (0.08 + k * 0.05), d * (0.2 + k * 0.05))), (k - 1) * 0.05, 0);
      outfit(540, 1000, 0.45 * R2(seg(lt, d * 0.2, d * 0.3)), P.wine);
      const f = eio(seg(lt, d * 0.25, d * 0.6)); magnifier(lerp(200, 560, f), 1300 - Math.sin(f * Math.PI) * 60, 0.8 * R2(seg(lt, d * 0.2, d * 0.32)));
      K.slip('✓ FASHION', 540, 1600, R2(seg(lt, d * 0.65, d * 0.8)), 0.03, 64);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(8) * 0.25, 'slide', { gain: 0.4, dur: 0.8 }); cue(st + len(8) * 0.65, 'pop', { gain: 0.7 }); }

  // 9 · step 2: add/remove clips, change timing, your own text: yours, not a copy
  { const st = cs(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '2 MAKE IT YOURS card, a clip row: one clip pops out, a new one drops in, a ± timing slip, then a YOUR TEXT slip; COPY struck out', draw(lt, d, t) {
      nightPage(18);
      rankCard(2, 'MAKE IT YOURS', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.02, 680);
      clipRow(540, 750, 1.0 * R2(seg(lt, d * 0.05, d * 0.15)), 4, (k) => k === 1 ? 1 - seg(lt, d * 0.2, d * 0.3) : k === 3 ? R2(seg(lt, d * 0.3, d * 0.4)) : 1);
      K.slip('+ / − CLIPS', 300, 1050, R2(seg(lt, d * 0.2, d * 0.32)), -0.04, 56);
      K.slip('TIMING', 780, 1050, R2(seg(lt, d * 0.4, d * 0.52)), 0.04, 56);
      K.slip('YOUR TEXT', 540, 1250, R2(seg(lt, d * 0.55, d * 0.67)), -0.03, 64);
      K.slip('COPY', 540, 1520, R2(seg(lt, d * 0.68, d * 0.78)), 0.03, 70);
      line([[400, 1545], [680, 1495]], P.crimson, 14 * clamp(seg(lt, d * 0.8, d * 0.9) * 2));
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(9) * 0.22, 'plop', { gain: 0.5 }); cue(st + len(9) * 0.33, 'pop', { gain: 0.5 }); cue(st + len(9) * 0.45, 'pop', { gain: 0.5 }); cue(st + len(9) * 0.6, 'pop', { gain: 0.5 }); cue(st + len(9) * 0.82, 'slam', { gain: 0.8 }); }

  // 10 · loop: their trend, your story (back to the beat-0 trend cards + Use template)
  { const st = cs(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: 'split: trend reel cards + TREND slip | your clip row + YOU slip; THEIR TREND · YOUR STORY ribbon', draw(lt, d, t) {
      dayPage(1);
      line([[540, 500], [540, 1500]], 'rgba(62,44,30,0.35)', 6);
      postCard(270, 900, 0.75 * R2(seg(lt, 0.02, 0.18)), -0.05, 1);
      K.slip('THEIR TREND', 270, 1250, R2(seg(lt, d * 0.1, d * 0.25)), -0.04, 50);
      clipRow(810, 900, 0.6 * R2(seg(lt, d * 0.35, d * 0.5)), 2, 1);
      K.slip('YOUR STORY', 810, 1250, R2(seg(lt, d * 0.45, d * 0.6)), 0.04, 50);
      useBtn(540, 1600, 0.9 * R2(seg(lt, d * 0.6, d * 0.75)), 0);
      K.ribbon('1 TAP', 540, 320, R2(seg(lt, d * 0.7, d * 0.95)), 96);
    } });
    cue(st, 'whoosh'); cue(st + len(10) * 0.1, 'pop', { gain: 0.6 }); cue(st + len(10) * 0.4, 'pop', { gain: 0.6 }); cue(st + len(10) * 0.65, 'pop', { gain: 0.5 }); cue(st + len(10) * 0.75, 'slam', { gain: 0.8 }); }

  // 11 · follow + send to the friend who spends all day editing
  { const st = cs(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, a friend at a laptop, a Use template card flies to them, handle slip', draw(lt, d, t) {
      dayPage(20); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 40, dir: -1, top: P.forest, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      const f = eio(seg(lt, d * 0.4, d * 0.8)); if (f > 0 && f < 1) useBtn(lerp(200, 600, f), lerp(1250, 1100, f) - Math.sin(f * Math.PI) * 120, 0.45);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(11) * 0.5, 'zip', { gain: 0.4 }); cue(st + len(11) * 0.8, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
