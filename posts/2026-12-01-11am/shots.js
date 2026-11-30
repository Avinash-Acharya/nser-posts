// 1 Dec 11am: HASHTAGS IN 2026: WHY 5 TARGETED TAGS BEAT 30. Paper style.
// Facts (opened 30 Nov 2026): Social Media Today, "Instagram Implements New Limits on Hashtag Use" (18 Dec 2025):
// Instagram (@creators): "Instagram will gradually update the number of hashtags that you can include in a caption for a
// reel or post to five"; using "fewer (up to 5) more targeted hashtags, rather than many generic ones" can improve
// performance; Mosseri (Feb 2025 reel) said hashtags "don't work" to increase reach, (May 2025) they "don't improve
// visibility" but tell people what a post is about; Threads is limited to one hashtag per post.
// Social Samosa (19 Dec 2025): five per post and reel, gradual rollout, avoid generic tags like #reels and #explore.
// Business Today (19 Dec 2025): the cap went "from 30 to just 5".
// The Pune home baker is a generic invented example; "Pune baker" tag advice is nser's. No real person, no logos.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, postCard, bigMark, rankCard, strike, magnifier } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

/** a hashtag chip (paper pill with #text) */
function tag(text, x, y, s, rot = 0, col = '#FFFBF0', ink = P.ink, size = 48) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.font = `700 ${size}px Caladea`; const w = ctx.measureText(text).width + 56;
  cut(P_rr(-w / 2, -size * 0.75, w, size * 1.5, size * 0.75), col, { shadow: 0.5, edge: 4 }); K.label(text, 0, 2, size, ink); ctx.restore(); }
/** a paper cake */
function cake(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-170, -40, 340, 150, 18), '#C98A5A', { shadow: 0.7, edge: 4 }); cut(P_rr(-170, -60, 340, 50, 20), '#FFFBF0', { shadow: 0.2, edge: 3 });
  cut(P_rr(-120, -170, 240, 120, 16), '#E3B98F', { shadow: 0.5, edge: 4 }); cut(P_rr(-120, -190, 240, 40, 18), '#F3C9C9', { shadow: 0.2, edge: 3 });
  cut(P_rr(-10, -270, 20, 80, 8), P.gold, { shadow: 0.2, edge: 2 }); circle(0, -285, 16, P.crimson); ctx.restore(); }
const GENERIC = ['#reels', '#explore', '#viral', '#trending', '#instagood', '#fyp', '#love', '#reelitfeelit', '#follow', '#like4like'];

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · thirty hashtags and still no views?
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.1, note: 'phone caption floods with hashtag chips, counter 30', draw(lt, d, t) {
      room(1);
      phoneBig(540, 960, 1.2 * R2(seg(lt, 0.02, 0.2)), -0.03, () => { cut(P_rr(-186, -370, 372, 300, 0), P.sea, { shadow: 0, edge: 0 }); });
      for (let k = 0; k < 10; k++) tag(GENERIC[k], 540 + ((k % 2) ? 130 : -110), 760 + Math.floor(k / 2) * 120, 0.95 * R2(seg(lt, d * (0.1 + k * 0.05), d * (0.2 + k * 0.05))), (k % 3 - 1) * 0.06);
      const n = Math.round(30 * eo(seg(lt, d * 0.1, d * 0.7))); bigMark(String(n), 870, 360, R2(seg(lt, d * 0.1, d * 0.2)), 0.05, P.gold, 200);
      K.slip('# x', 640, 360, R2(seg(lt, d * 0.1, d * 0.2)), -0.04, 64);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.16, note: 'views meter stays at 0, crimson ? : STILL NO VIEWS', draw(lt, d, t) {
      nightPage(2);
      postCard(540, 900, 1.5 * R2(seg(lt, 0.02, 0.18)), 0.03, 0);
      K.slip('VIEWS: 0', 540, 1460, R2(seg(lt, d * 0.2, d * 0.35)), -0.03, 80);
      bigMark('?', 860, 470, R2(seg(lt, d * 0.4, d * 0.55)), 0.06 * Math.sin(t * 3), P.crimson, 260);
      K.ribbon('STILL NO VIEWS?', 540, 300, R2(seg(lt, d * 0.55, d * 0.9)), 90);
    } });
    cue(st, 'whoosh'); [0.15, 0.3, 0.45].forEach((a) => cue(st + d0 * 0.5 * a, 'plop', { gain: 0.4 })); cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.25, 'tock', { gain: 0.5 }); cue(mid + d0 * 0.5 * 0.5, 'pop', { gain: 0.6 }); cue(mid + d0 * 0.5 * 0.65, 'slam', { gain: 0.7 }); }

  // 1 · simply put: only five hashtags on a reel or post
  { const st = cs(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip, five gold fingers-count chips 1..5 line up: ONLY 5', draw(lt, d, t) {
      dayPage(3);
      K.slip('SIMPLY PUT', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      for (let k = 0; k < 5; k++) tag('#', 220 + k * 160, 760, 1.3 * R2(seg(lt, d * (0.15 + k * 0.08), d * (0.28 + k * 0.08))), (k - 2) * 0.05, P.gold, P.ink, 80);
      bigMark('5', 540, 1160, R2(seg(lt, d * 0.55, d * 0.7)), -0.03, P.crimson, 380);
      K.ribbon('ONLY 5 PER POST', 540, 1600, R2(seg(lt, d * 0.6, d * 0.9)), 86);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.15, 0.23, 0.31, 0.39, 0.47].forEach((a) => cue(st + len(1) * a, 'plop', { gain: 0.4 })); cue(st + len(1) * 0.6, 'slam', { gain: 0.8 }); }

  // 2 · it was up to thirty, now five, rolling out gradually
  { const st = cs(2);
    add({ id: 'S02', at: st, cam: [540, 960], zoom: 0.14, note: '30 gets struck in crimson, 5 lands in gold; a slow progress ribbon ROLLING OUT', draw(lt, d, t) {
      room(4);
      K.slip('BEFORE', 280, 380, R2(seg(lt, 0.02, 0.15)), -0.04, 60); K.slip('NOW', 800, 380, R2(seg(lt, d * 0.35, d * 0.5)), 0.04, 60);
      bigMark('30', 280, 750, R2(seg(lt, 0.05, 0.2)), -0.04, P.stone, 300); strike(110, 760, 340, eo(seg(lt, d * 0.25, d * 0.4)));
      bigMark('5', 800, 750, R2(seg(lt, d * 0.4, d * 0.55)), 0.04, P.gold, 340);
      const p = eo(seg(lt, d * 0.55, d * 0.95)); cut(P_rr(140, 1180, 800, 70, 35), '#FFFBF0', { shadow: 0.4, edge: 3 }); if (p > 0.02) cut(P_rr(150, 1190, 780 * p, 50, 25), P.crimson, { shadow: 0, edge: 2 });
      K.ribbon('ROLLING OUT', 540, 1480, R2(seg(lt, d * 0.6, d * 0.9)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(2) * 0.3, 'zip', { gain: 0.6 }); cue(st + len(2) * 0.45, 'slam', { gain: 0.7 }); cue(st + len(2) * 0.6, 'slide', { gain: 0.4, dur: 0.8 }); }

  // 3 · Instagram's head: hashtags don't increase reach
  { const st = cs(3);
    add({ id: 'S03', at: st, cam: [540, 960], zoom: 0.14, note: 'INSTAGRAM HEAD SAID slip, a speech bubble "hashtags ≠ reach", a # chip with a reach arrow that stays flat', draw(lt, d, t) {
      nightPage(5);
      K.slip('INSTAGRAM HEAD SAID', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.03, 58);
      bubble('# ≠ reach', 250, 560, R2(seg(lt, d * 0.15, d * 0.3)), false, 90);
      tag('#', 300, 1000, 1.6 * R2(seg(lt, d * 0.3, d * 0.45)), -0.05, P.gold, P.ink, 90);
      const p = eo(seg(lt, d * 0.4, d * 0.7)); if (p > 0) { line([[450, 1000], [450 + 450 * p, 1000]], P.ink, 14); if (p > 0.95) { ctx.beginPath(); ctx.moveTo(920, 1000); ctx.lineTo(880, 970); ctx.lineTo(880, 1030); ctx.closePath(); ctx.fillStyle = P.ink; ctx.fill(); } }
      K.slip('REACH', 700, 920, R2(seg(lt, d * 0.5, d * 0.6)), 0.03, 50);
      K.ribbon('NO EXTRA REACH', 540, 1450, R2(seg(lt, d * 0.65, d * 0.95)), 92);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(3) * 0.2, 'bubbles', { gain: 0.4, dur: 0.3 }); cue(st + len(3) * 0.45, 'slide', { gain: 0.4, dur: 0.6 }); cue(st + len(3) * 0.7, 'slam', { gain: 0.8 }); }

  // 4 · so what are hashtags for? they tell people what your post is about
  { const st = cs(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.14, note: 'a post card with a # label tied on like a luggage tag: WHAT IT IS ABOUT', draw(lt, d, t) {
      dayPage(6);
      bigMark('?', 860, 330, R2(seg(lt, 0.02, 0.15)), 0.05 * Math.sin(t * 3), P.gold, 220);
      postCard(480, 900, 1.5 * R2(seg(lt, d * 0.1, d * 0.25)), -0.03, 1);
      const f = eo(seg(lt, d * 0.35, d * 0.55)); if (f > 0) line([[680, 760], [760, 700 + 80 * f]], P.sepia, 6);
      tag('#cake', 820, 760 + 40 * f, 1.2 * R2(seg(lt, d * 0.35, d * 0.5)), 0.12, '#FFFBF0', P.crimson, 56);
      K.ribbon('WHAT IT’S ABOUT', 540, 1520, R2(seg(lt, d * 0.6, d * 0.9)), 92);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(4) * 0.4, 'zip', { gain: 0.5 }); cue(st + len(4) * 0.65, 'slam', { gain: 0.7 }); }

  // 5 · you: home baker in Pune, every cake reel gets #reels #explore #viral
  { const st = cs(5), d5 = len(5), mid = st + d5 * 0.45;
    add({ id: 'S05a', at: st, cam: [540, 960], zoom: 0.12, note: 'YOU slip, a baker figure next to a cake, PUNE slip', draw(lt, d, t) {
      room(8);
      K.slip('YOU', 540, 260, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      person({ x: 280, y: 1560, h: 640, arm: 70, top: P.royal, glow: 0, phone: false });
      cake(720, 1250, 1.2 * R2(seg(lt, d * 0.15, d * 0.3)));
      K.slip('HOME BAKER · PUNE', 540, 420, R2(seg(lt, d * 0.35, d * 0.55)), 0.03, 58);
    } });
    add({ id: 'S05b', at: mid, cam: [540, 960], zoom: 0.16, note: 'the cake reel on a phone gets #reels #explore #viral stamped on', draw(lt, d, t) {
      dayPage(9);
      phoneBig(540, 820, 1.15 * R2(seg(lt, 0.02, 0.18)), 0.02, () => { cut(P_rr(-186, -370, 372, 740, 0), P.sea, { shadow: 0, edge: 0 }); cake(0, 160, 0.9); });
      ['#reels', '#explore', '#viral'].forEach((s, k) => tag(s, [300, 780, 540][k], 1330 + (k === 2 ? 150 : 0), 1.1 * R2(seg(lt, d * (0.2 + k * 0.18), d * (0.32 + k * 0.18))), (k - 1) * 0.07, '#FFFBF0', P.ink, 62));
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.4 }); cue(st + d5 * 0.45 * 0.3, 'pop', { gain: 0.5 }); cue(mid, 'whoosh'); [0.2, 0.38, 0.56].forEach((a) => cue(mid + d5 * 0.55 * a, 'slam', { gain: 0.5 })); }

  // 6 · your cake gets lost in that crowd
  { const st = cs(6);
    add({ id: 'S06', at: st, cam: [540, 960], zoom: 0.18, note: 'a sea of post cards piles over the cake card, a magnifier searches: LOST IN THE CROWD', draw(lt, d, t) {
      nightPage(10);
      for (let k = 0; k < 14; k++) { const r = rnd(k * 7 + 3); postCard(160 + (k % 5) * 190 + r * 40, 560 + Math.floor(k / 5) * 330 + rnd(k) * 30, 0.62 * R2(seg(lt, d * (0.02 + k * 0.035), d * (0.12 + k * 0.035))), (r - 0.5) * 0.4, 0); }
      magnifier(lerp(300, 760, 0.5 + 0.5 * Math.sin(t * 1.6)), 1000, 1.1 * R2(seg(lt, d * 0.45, d * 0.6)));
      K.ribbon('LOST IN THE CROWD', 540, 1600, R2(seg(lt, d * 0.55, d * 0.9)), 84);
    } });
    cue(st, 'whoosh'); [0.1, 0.2, 0.3, 0.4].forEach((a) => cue(st + len(6) * a, 'plop', { gain: 0.35 })); cue(st + len(6) * 0.6, 'slam', { gain: 0.7 }); }

  // 7 · game changer: Instagram says a few targeted tags can beat lots of generic ones
  { const st = cs(7), d7 = len(7), mid = st + d7 * 0.45;
    add({ id: 'S07a', at: st, cam: [540, 960], zoom: 0.12, note: 'GAME CHANGER slip, INSTAGRAM SAYS: a big pile of grey generic chips vs a small neat stack of gold chips', draw(lt, d, t) {
      room(11);
      K.slip('GAME CHANGER', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      K.slip('INSTAGRAM SAYS', 540, 380, R2(seg(lt, d * 0.15, d * 0.3)), 0.03, 56);
      for (let k = 0; k < 8; k++) tag(GENERIC[k], 280 + (k % 2) * 40 - 20, 600 + k * 120, 1.0 * R2(seg(lt, d * (0.3 + k * 0.03), d * (0.4 + k * 0.03))), (rnd(k) - 0.5) * 0.3, P.stone, P.ink, 54);
      for (let k = 0; k < 3; k++) tag('#target', 790, 860 + k * 150, 1.15 * R2(seg(lt, d * (0.55 + k * 0.08), d * (0.65 + k * 0.08))), 0, P.gold, P.ink, 46);
    } });
    add({ id: 'S07b', at: mid, cam: [540, 960], zoom: 0.16, note: 'scale tips: few gold targeted chips outweigh the grey pile; FEW + TARGETED ribbon', draw(lt, d, t) {
      dayPage(12);
      const tilt = 0.18 * eo(seg(lt, d * 0.25, d * 0.6));
      cut(P_poly([[500, 1500], [580, 1500], [560, 900], [520, 900]]), P.sepia, { shadow: 0.5, edge: 3 });
      ctx.save(); ctx.translate(540, 900); ctx.rotate(tilt); cut(P_rr(-400, -14, 800, 28, 14), P.ink, { shadow: 0.4, edge: 2 });
      for (let k = 0; k < 6; k++) tag('#', -300 + (k % 3) * 95 - 95, -80 - Math.floor(k / 3) * 95, 1.25, (rnd(k) - 0.5) * 0.4, P.stone, P.ink, 46);
      tag('#target', 280, -70, 1.4 * R2(seg(lt, 0.05, 0.2)), 0, P.gold, P.ink, 50); ctx.restore();
      K.ribbon('FEW + TARGETED', 540, 330, R2(seg(lt, d * 0.55, d * 0.85)), 96);
      bigMark('✓', 860, 1250, R2(seg(lt, d * 0.65, d * 0.8)), 0, P.green, 220);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d7 * 0.45 * 0.3, 'plop', { gain: 0.4 }); cue(st + d7 * 0.45 * 0.6, 'sparkle', { gain: 0.5 }); cue(mid, 'whoosh'); cue(mid + d7 * 0.55 * 0.3, 'slide', { gain: 0.5, dur: 0.6 }); cue(mid + d7 * 0.55 * 0.6, 'slam', { gain: 0.8 }); }

  // 8 · craziest: on Threads a post gets just one hashtag
  { const st = cs(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip, a text post card with a single # chip, big gold 1: THREADS = 1 TAG', draw(lt, d, t) {
      nightPage(13);
      K.slip('CRAZIEST PART', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      const s = 1.1 * R2(seg(lt, 0.05, 0.2)); if (s > 0) { ctx.save(); ctx.translate(400, 880); ctx.rotate(-0.04); ctx.scale(s, s); cut(P_rr(-260, -300, 520, 600, 22), '#FFFBF0');
        circle(-190, -230, 36, P.royal); for (let k = 0; k < 4; k++) line([[-200, -110 + k * 70], [k === 3 ? 60 : 200, -110 + k * 70]], 'rgba(62,44,30,0.3)', 14); ctx.restore(); }
      tag('#cake', 400, 1100, 1.1 * R2(seg(lt, d * 0.3, d * 0.45)), 0.04, P.gold, P.ink, 56);
      bigMark('1', 850, 760, R2(seg(lt, d * 0.4, d * 0.55)), 0.05, P.crimson, 360);
      K.ribbon('THREADS: 1 TAG', 540, 1550, R2(seg(lt, d * 0.6, d * 0.9)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(8) * 0.35, 'pop', { gain: 0.5 }); cue(st + len(8) * 0.47, 'slam', { gain: 0.8 }); }

  // 9 · step 1: drop generic tags like reels and explore
  { const st = cs(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '1 DROP GENERIC card: #reels #explore chips fly into a paper bin', draw(lt, d, t) {
      dayPage(14);
      rankCard(1, 'DROP GENERIC', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.02, 640);
      cut(P_poly([[360, 1150], [720, 1150], [680, 1550], [400, 1550]]), P.stoneDark, { shadow: 0.8, edge: 5 }); cut(P_rr(340, 1120, 400, 50, 14), P.stone, { shadow: 0.4, edge: 4 });
      ['#reels', '#explore'].forEach((s, k) => { const f = eio(seg(lt, d * (0.3 + k * 0.2), d * (0.55 + k * 0.2))); const x = lerp(k ? 800 : 280, 540, f), y = lerp(700, 1200, f) - 220 * Math.sin(f * Math.PI); if (f < 0.98) tag(s, x, y, 1.1 * R2(seg(lt, d * 0.1, d * 0.25)) * (1 - f * 0.6), f * 2 * (k ? -1 : 1), '#FFFBF0', P.ink, 60); });
      K.ribbon('BYE BYE', 540, 1640, R2(seg(lt, d * 0.7, d * 0.95)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(9) * 0.45, 'zip', { gain: 0.5 }); cue(st + len(9) * 0.65, 'zip', { gain: 0.5 }); cue(st + len(9) * 0.78, 'plop', { gain: 0.6 }); }

  // 10 · step 2: pick 3-5 tags for what you do and where, like Pune baker
  { const st = cs(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: '2 PICK 3-5 card: gold chips #punebaker #homebaker #eggless cake land on the cake reel', draw(lt, d, t) {
      nightPage(15);
      rankCard(2, 'PICK 3-5', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.02, 560);
      cake(540, 900, 1.2 * R2(seg(lt, 0.05, 0.2)));
      ['#punebaker', '#homebaker', '#egglesscake'].forEach((s, k) => tag(s, [300, 780, 540][k], 1130 + k * 150, 1.0 * R2(seg(lt, d * (0.3 + k * 0.15), d * (0.42 + k * 0.15))), (k - 1) * 0.05, P.gold, P.ink, 58));
      K.slip('WHAT + WHERE', 540, 520, R2(seg(lt, d * 0.75, d * 0.92)), 0.03, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); [0.33, 0.48, 0.63].forEach((a) => cue(st + len(10) * a, 'pop', { gain: 0.6 })); cue(st + len(10) * 0.8, 'sparkle', { gain: 0.5 }); }

  // 11 · loop: not thirty, five, the right ones (back to the beat-0 phone)
  { const st = cs(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: 'beat-0 phone again, 30 grey chips pop away leaving 5 gold ones: NOT 30 / 5 / RIGHT ONES', draw(lt, d, t) {
      room(1);
      phoneBig(540, 960, 1.2 * R2(seg(lt, 0.02, 0.15)), -0.03, () => { cut(P_rr(-186, -370, 372, 300, 0), P.sea, { shadow: 0, edge: 0 }); cake(0, -110, 0.6); });
      const gone = eo(seg(lt, d * 0.15, d * 0.4));
      for (let k = 0; k < 10; k++) { const keep = k < 5; const s = keep ? 0.75 : 0.75 * (1 - gone); tag(keep ? '#' + ['punebaker', 'homebaker', 'cake', 'pune', 'eggless'][k] : GENERIC[k], 540 + ((k % 2) ? 120 : -110), 760 + (keep ? k : k - 5) * 110 + (keep ? 0 : 55), s, 0, keep && gone > 0.5 ? P.gold : '#FFFBF0', P.ink, 44); }
      [['NOT 30', 250, 330], ['5', 830, 330], ['THE RIGHT ONES', 540, 1600]].forEach(([s, x, y], k) => K.slip(s, x, y, R2(seg(lt, d * (0.1 + k * 0.25), d * (0.25 + k * 0.25))), (k - 1) * 0.04, k === 1 ? 110 : 66));
    } });
    cue(st, 'whoosh'); cue(st + len(11) * 0.12, 'pop', { gain: 0.6 }); cue(st + len(11) * 0.3, 'zip', { gain: 0.5 }); cue(st + len(11) * 0.37, 'pop', { gain: 0.6 }); cue(st + len(11) * 0.62, 'slam', { gain: 0.8 }); }

  // 12 · follow + send to the friend who still adds thirty hashtags
  { const st = cs(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, a friend buried under hashtag chips, handle slip', draw(lt, d, t) {
      dayPage(20); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 40, dir: -1, top: P.forest, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      for (let k = 0; k < 5; k++) tag(GENERIC[k], 280 + (k % 2) * 60, 1040 + k * 110, 0.95 * R2(seg(lt, d * (0.3 + k * 0.06), d * (0.4 + k * 0.06))), (rnd(k) - 0.5) * 0.3, '#FFFBF0', P.ink, 44);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(12) * 0.4, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
