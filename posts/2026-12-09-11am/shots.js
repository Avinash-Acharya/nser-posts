// 9 Dec 11am: YOUTUBE SHORTS VS LONG VIDEOS: HOW ONE FEEDS THE OTHER (YouTube's own words). Paper style.
// Facts (opened 8 Dec 2026): YouTube Blog, "How to convert YouTube Shorts views into long-form channel growth" (14 Jul 2026):
// the Related Videos link "allows you to attach a clickable link directly to your Short that routes traffic to any long-form
// video, livestream, or secondary Short on your channel"; "Shorts-Only viewers" "may never naturally click on a 10-minute
// video"; the first 5 to 10 seconds of the long video should "directly address the topic, question, or hook promised in the
// Short"; suggests a verbal call to action. YouTube Help, "Add a related video to your YouTube Shorts": steps Studio > Content
// > the Short > Related video from your channel > Save; "Viewers will see a clickable link below your channel handle"; video
// must be public or unlisted; needs advanced feature access. The paneer tikka Short is an invented example.
// Generic paper shapes only: no YouTube logo, no real UI, faceless figures.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, laptop, bigMark, rankCard, hand, strike, clock } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

/** a play button: cream circle with a crimson triangle */
function playBtn(x, y, s, col = P.crimson) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_circ(0, 0, 70), '#FFFBF0', { shadow: 0.5, edge: 4 }); cut(P_poly([[-22, -36], [-22, 36], [38, 0]]), col, { shadow: 0, edge: 0 }); ctx.restore(); }
/** a Short: a tall card with a play button, a faceless handle dot and a short progress bar; inner() draws the content */
function shortCard(x, y, s, col, rot = 0, inner, handle = true) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-150, -265, 300, 530, 26), col, { shadow: 0.6, edge: 5 });
  if (inner) inner();
  if (handle) { circle(-105, 200, 20, '#F7EFDC'); circle(-105, 195, 8, P.ink); cut(P_rr(-75, 190, 120, 18, 9), 'rgba(247,239,220,0.85)', { shadow: 0, edge: 0 }); }
  ctx.restore(); }
/** a long video: a wide screen card with a play button and a long progress bar (p fills it) */
function longCard(x, y, s, rot = 0, p = 0, inner) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-330, -200, 660, 400, 24), M.screen, { shadow: 0.8, edge: 6 });
  if (inner) inner(); else playBtn(0, -20, 1.0);
  cut(P_rr(-290, 150, 580, 16, 8), 'rgba(247,239,220,0.35)', { shadow: 0, edge: 0 });
  if (p > 0) cut(P_rr(-290, 150, 580 * clamp(p), 16, 8), P.crimson, { shadow: 0, edge: 0 });
  ctx.restore(); }
/** the related-video link chip: cream pill with a small play mark and text */
function linkChip(x, y, s, text = 'FULL VIDEO', rot = -0.03) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.font = '700 46px Caladea'; const w = ctx.measureText(text).width + 150;
  cut(P_rr(-w / 2, -50, w, 100, 50), '#FFFBF0', { shadow: 0.6, edge: 5 });
  cut(P_poly([[-w / 2 + 40, -22], [-w / 2 + 40, 22], [-w / 2 + 78, 0]]), P.crimson, { shadow: 0, edge: 0 });
  ctx.fillStyle = P.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 30, 4); ctx.restore(); }
/** a paneer tikka skewer */
function tikka(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-230, -8, 460, 16, 8), P.stoneDark, { shadow: 0.4, edge: 2 });
  [['#F2E2B8', -150], [P.crimson, -75], ['#F2E2B8', 0], [P.forest, 75], ['#F2E2B8', 150]].forEach(([c, dx]) => cut(P_rr(dx - 32, -34, 64, 68, 12), c, { shadow: 0.4, edge: 3 }));
  ctx.restore(); }
/** a film ticket / trailer clapper */
function clapper(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-150, -60, 300, 200, 14), P.ink, { shadow: 0.6, edge: 4 });
  cut(P_poly([[-150, -70], [150, -110], [150, -60], [-150, -20]]), '#FFFBF0', { shadow: 0.4, edge: 3 });
  for (let i = 0; i < 4; i++) cut(P_poly([[-120 + i * 75, -76 - i * 10], [-85 + i * 75, -82 - i * 10], [-110 + i * 75, -34 - i * 10], [-145 + i * 75, -28 - i * 10]]), P.ink, { shadow: 0, edge: 0 });
  ctx.restore(); }
/** a swipe-up arrow */
function swipe(x, y, s, a = 1) { if (s <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
  cut(P_poly([[0, -120], [70, -40], [25, -40], [25, 100], [-25, 100], [-25, -40], [-70, -40]]), P.gold, { shadow: 0.5, edge: 4 }); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · Shorts get views, long videos get nobody? add this one link
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.12, note: 'a Short card with a big gold view count vs a long video screen with 0: SHORTS vs LONG', draw(lt, d, t) {
      room(2);
      shortCard(270, 760, 0.95 * R2(seg(lt, 0.02, 0.2)), P.sea, -0.05, () => { playBtn(0, -40, 1.1); });
      K.slip('LOTS OF VIEWS', 300, 1140, R2(seg(lt, d * 0.2, d * 0.35)), -0.03, 50);
      longCard(760, 760, 0.62 * R2(seg(lt, d * 0.3, d * 0.48)), 0.04, 0);
      bigMark('0', 760, 1110, R2(seg(lt, d * 0.5, d * 0.62)), 0.05, P.crimson, 200);
      K.ribbon('LONG VIDEO?', 540, 1620, R2(seg(lt, d * 0.62, d * 0.85)), 96);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a hand sticks a FULL VIDEO link chip onto a Short: ADD 1 LINK', draw(lt, d, t) {
      dayPage(3);
      shortCard(540, 860, 1.2 * R2(seg(lt, 0.02, 0.2)), P.sea, -0.03, () => { playBtn(0, -60, 1.1); });
      const f = eio(seg(lt, d * 0.15, d * 0.45)); linkChip(lerp(900, 540, f), lerp(300, 1080, f), lerp(1.2, 0.85, f) * R2(seg(lt, d * 0.1, d * 0.2)));
      hand(lerp(980, 660, f), lerp(220, 1180, f), 0.9 * R2(seg(lt, d * 0.1, d * 0.2)) * (1 - seg(lt, d * 0.55, d * 0.7)), 0.4, true);
      K.ribbon('ADD 1 LINK', 540, 1620, R2(seg(lt, d * 0.55, d * 0.85)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.3, 'plop', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.55, 'thud', { gain: 0.7 }); cue(st + d0 * 0.5 * 0.7, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.42, 'slam', { gain: 0.8 }); cue(mid + d0 * 0.5 * 0.6, 'pop', { gain: 0.6 }); }

  // 1 · simply put: Short = trailer, long video = full movie
  { const st = cs(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip; a Short with a clapper = TRAILER, arrow to a wide screen = FULL MOVIE', draw(lt, d, t) {
      room(5);
      K.slip('SIMPLY PUT', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      shortCard(250, 820, 0.8 * R2(seg(lt, d * 0.08, d * 0.25)), P.royal, -0.05, () => { clapper(0, -20, 0.9); });
      K.slip('TRAILER', 250, 1180, R2(seg(lt, d * 0.2, d * 0.35)), -0.04, 58);
      K.dashedRoute([[390, 820], [500, 820]], eio(seg(lt, d * 0.35, d * 0.5)));
      longCard(770, 820, 0.62 * R2(seg(lt, d * 0.45, d * 0.62)), 0.04, eo(seg(lt, d * 0.6, d)));
      K.slip('FULL MOVIE', 770, 1120, R2(seg(lt, d * 0.55, d * 0.7)), 0.04, 58);
      K.ribbon('SHORT, THEN LONG', 540, 1620, R2(seg(lt, d * 0.7, d * 0.9)), 78);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(1) * 0.15, 'plop', { gain: 0.5 }); cue(st + len(1) * 0.4, 'slide', { gain: 0.4, dur: 0.6 }); cue(st + len(1) * 0.5, 'plop', { gain: 0.5 }); cue(st + len(1) * 0.75, 'slam', { gain: 0.7 }); }

  // 2 · YouTube says: some viewers only watch Shorts, may never click a 10-minute video
  { const st = cs(2), d2 = len(2), mid = st + d2 * 0.5;
    add({ id: 'S02a', at: st, cam: [540, 960], zoom: 0.12, note: 'YOUTUBE SAYS slip, a viewer figure watching a stack of Shorts cards: SHORTS ONLY', draw(lt, d, t) {
      dayPage(6);
      K.slip('YOUTUBE SAYS', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      [P.sea, P.forest, P.gold].forEach((c, k) => shortCard(640 + k * 60, 820 - k * 40, 0.75 * R2(seg(lt, d * (0.1 + k * 0.1), d * (0.25 + k * 0.1))), c, 0.06 + k * 0.04, () => playBtn(0, -40, 0.9)));
      person({ x: 260, y: 1420, h: 600, arm: 70, top: P.royal, glow: 0.6 });
      K.ribbon('SHORTS ONLY', 540, 1620, R2(seg(lt, d * 0.5, d * 0.8)), 104);
    } });
    add({ id: 'S02b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a 10 MIN long video with a clock, a finger hovers but never taps, crimson X: NO CLICK', draw(lt, d, t) {
      nightPage(7);
      longCard(540, 700, 0.95 * R2(seg(lt, 0.02, 0.2)), -0.02, 0);
      clock(840, 470, 0.8 * R2(seg(lt, d * 0.1, d * 0.25)), t);
      K.slip('10 MIN', 300, 470, R2(seg(lt, d * 0.15, d * 0.3)), -0.05, 64);
      hand(560, lerp(1300, 1050, eio(seg(lt, d * 0.2, d * 0.45))) + Math.sin(t * 5) * 10, 0.8, -0.1, true);
      bigMark('✕', 540, 700, R2(seg(lt, d * 0.55, d * 0.68)), 0, P.crimson, 300);
      K.ribbon('NO CLICK', 540, 1620, R2(seg(lt, d * 0.62, d * 0.85)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'pop', { gain: 0.5 }); [0.1, 0.2, 0.3].forEach((a) => cue(st + d2 * 0.5 * a, 'plop', { gain: 0.4 })); cue(st + d2 * 0.5 * 0.55, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + d2 * 0.5 * 0.15, 'tock', { gain: 0.4 }); cue(mid + d2 * 0.5 * 0.58, 'thud', { gain: 0.9 }); cue(mid + d2 * 0.5 * 0.7, 'slam', { gain: 0.6 }); }

  // 3 · you: a 15-second Short with one paneer tikka tip
  { const st = cs(3), d3 = len(3);
    add({ id: 'S03', at: st, cam: [540, 960], zoom: 0.14, note: 'YOU slip, a creator holds a big phone with a Short showing a paneer tikka skewer, gold 15 SEC: TIKKA TIP', draw(lt, d, t) {
      room(8);
      K.slip('YOU', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      person({ x: 220, y: 1500, h: 520, arm: 70, top: P.crimson, glow: 0.5 });
      phoneBig(640, 880, 1.0 * R2(seg(lt, 0.05, 0.22)), 0.04, () => { shortCard(0, 0, 1.05, P.sea, 0, () => { tikka(0, -40, 0.55 * R2(seg(lt, d * 0.2, d * 0.35)), -0.2); }); });
      bigMark('15s', 880, 420, R2(seg(lt, d * 0.35, d * 0.5)), 0.06, P.gold, 170);
      K.ribbon('TIKKA TIP', 540, 1650, R2(seg(lt, d * 0.55, d * 0.8)), 104);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.4 }); cue(st + d3 * 0.28, 'sizzle', { gain: 0.4 }); cue(st + d3 * 0.42, 'thud', { gain: 0.7 }); cue(st + d3 * 0.65, 'slam', { gain: 0.6 }); }

  // 4 · they watch, like, swipe on; the full-recipe video just sits there
  { const st = cs(4), d4 = len(4), mid = st + d4 * 0.5;
    add({ id: 'S04a', at: st, cam: [540, 960], zoom: 0.12, note: 'the tikka Short gets a heart, then slides up and away with a gold swipe arrow: WATCH, LIKE, SWIPE', draw(lt, d, t) {
      dayPage(10);
      const up = eio(seg(lt, d * 0.5, d * 0.8));
      shortCard(540, lerp(860, -400, up), 1.1 * R2(seg(lt, 0.02, 0.18)), P.sea, -0.02, () => { tikka(0, -40, 0.55, -0.2); });
      bigMark('♥', 760, lerp(1000, -260, up), R2(seg(lt, d * 0.2, d * 0.32)), 0, P.crimson, 200);
      swipe(540, 1300, R2(seg(lt, d * 0.4, d * 0.55)), 1);
      K.slip('WATCH', 220, 420, R2(seg(lt, d * 0.05, d * 0.18)), -0.05, 56);
      K.slip('LIKE', 860, 420, R2(seg(lt, d * 0.2, d * 0.32)), 0.05, 56);
      K.ribbon('SWIPE', 540, 1620, R2(seg(lt, d * 0.5, d * 0.75)), 120);
    } });
    add({ id: 'S04b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a lonely long video FULL RECIPE on a dusty desk laptop, a cobweb, 0 views slip', draw(lt, d, t) {
      room(11);
      laptop(540, 1150, 1.1 * R2(seg(lt, 0.02, 0.2)), () => { ctx.fillStyle = M.screen; ctx.fillRect(-306, -418, 612, 376); playBtn(0, -240, 1.0); tikka(0, -100, 0.4, 0); });
      K.slip('FULL RECIPE', 540, 460, R2(seg(lt, d * 0.15, d * 0.3)), -0.03, 68);
      const w = eo(seg(lt, d * 0.35, d * 0.7)); if (w > 0) { ctx.save(); ctx.globalAlpha = w; for (let k = 0; k < 5; k++) line([[880, 560], [880 - Math.cos(k * 0.35) * 200, 560 + Math.sin(k * 0.35) * 200]], 'rgba(62,44,30,0.5)', 3); for (let r = 60; r <= 180; r += 60) { ctx.beginPath(); ctx.arc(880, 560, r, Math.PI / 2, Math.PI); ctx.strokeStyle = 'rgba(62,44,30,0.5)'; ctx.lineWidth = 3; ctx.stroke(); } ctx.restore(); }
      K.ribbon('0 VIEWS', 540, 1600, R2(seg(lt, d * 0.55, d * 0.8)), 110);
    } });
    cue(st, 'whoosh'); cue(st + d4 * 0.5 * 0.25, 'pop', { gain: 0.6 }); cue(st + d4 * 0.5 * 0.5, 'zip', { gain: 0.5 }); cue(st + d4 * 0.5 * 0.65, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + d4 * 0.5 * 0.2, 'pop', { gain: 0.5 }); cue(mid + d4 * 0.5 * 0.6, 'thud', { gain: 0.7 }); }

  // 5 · game changer: Related video, a link on the Short straight to the long video
  { const st = cs(5), d5 = len(5);
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.14, note: 'GAME CHANGER slip, a RELATED VIDEO chip on a Short, a crimson dashed route runs from it to a long video that starts playing', draw(lt, d, t) {
      nightPage(12);
      K.slip('GAME CHANGER', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      shortCard(260, 760, 0.85 * R2(seg(lt, d * 0.05, d * 0.2)), P.sea, -0.04, () => { tikka(0, -60, 0.5, -0.2); });
      linkChip(300, 1080, 0.8 * R2(seg(lt, d * 0.2, d * 0.35)), 'RELATED', -0.03);
      K.dashedRoute([[420, 1080], [600, 1000], [700, 900]], eio(seg(lt, d * 0.35, d * 0.6)));
      longCard(790, 760, 0.5 * R2(seg(lt, d * 0.5, d * 0.65)), 0.04, eo(seg(lt, d * 0.65, d)), () => { tikka(0, -20, 0.8, 0); });
      K.ribbon('RELATED VIDEO', 540, 1620, R2(seg(lt, d * 0.65, d * 0.88)), 92);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d5 * 0.28, 'plop', { gain: 0.6 }); cue(st + d5 * 0.4, 'slide', { gain: 0.5, dur: 0.7 }); cue(st + d5 * 0.58, 'pop', { gain: 0.6 }); cue(st + d5 * 0.75, 'slam', { gain: 0.8 }); }

  // 6 · the link shows below your channel handle; can point to a live or another Short
  { const st = cs(6), d6 = len(6), mid = st + d6 * 0.5;
    add({ id: 'S06a', at: st, cam: [540, 960], zoom: 0.14, note: 'a big Short with a magnified handle row; the link chip slides in just below it, gold arrow: BELOW HANDLE', draw(lt, d, t) {
      dayPage(13);
      phoneBig(540, 880, 1.05 * R2(seg(lt, 0.02, 0.18)), -0.02, () => { shortCard(0, 0, 1.05, P.sea, 0, () => { tikka(0, -80, 0.55, -0.2); }, false);
        circle(-120, 150, 26, '#F7EFDC'); circle(-120, 144, 10, P.ink); cut(P_rr(-82, 138, 160, 24, 12), 'rgba(247,239,220,0.9)', { shadow: 0, edge: 0 });
        const f = eo(seg(lt, d * 0.3, d * 0.5)); if (f > 0) linkChip(lerp(-400, 0, f), 240, 0.6, 'FULL VIDEO', 0); });
      K.slip('@HANDLE', 830, 1010, R2(seg(lt, d * 0.15, d * 0.3)), 0.04, 50);
      K.ribbon('BELOW HANDLE', 540, 1650, R2(seg(lt, d * 0.6, d * 0.85)), 92);
    } });
    add({ id: 'S06b', at: mid, cam: [540, 960], zoom: 0.16, note: 'the chip fans out to three targets: LONG, LIVE (red dot), SHORT', draw(lt, d, t) {
      room(14);
      linkChip(540, 360, R2(seg(lt, 0.02, 0.18)), 'RELATED', -0.02);
      const tg = [[230, 900], [540, 1000], [850, 900]];
      tg.forEach(([x, y], k) => K.dashedRoute([[540, 430], [x, y - 220]], eio(seg(lt, d * (0.1 + k * 0.12), d * (0.3 + k * 0.12)))));
      longCard(230, 900, 0.36 * R2(seg(lt, d * 0.25, d * 0.38)), -0.04, 0.5);
      { const s = R2(seg(lt, d * 0.37, d * 0.5)); longCard(540, 1000, 0.36 * s, 0.02, 0, () => { circle(0, -20, 60, P.crimson); }); }
      shortCard(850, 900, 0.42 * R2(seg(lt, d * 0.49, d * 0.62)), P.forest, 0.05, () => playBtn(0, -40, 1));
      K.slip('LONG', 230, 1150, R2(seg(lt, d * 0.3, d * 0.42)), -0.04, 52);
      K.slip('LIVE', 540, 1250, R2(seg(lt, d * 0.42, d * 0.55)), 0.03, 52);
      K.slip('SHORT', 850, 1200, R2(seg(lt, d * 0.55, d * 0.68)), 0.04, 52);
      K.ribbon('3 TARGETS', 540, 1620, R2(seg(lt, d * 0.68, d * 0.9)), 104);
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'pop', { gain: 0.5 }); cue(st + d6 * 0.5 * 0.3, 'slide', { gain: 0.5, dur: 0.5 }); cue(st + d6 * 0.5 * 0.65, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); [0.3, 0.43, 0.55].forEach((a) => cue(mid + d6 * 0.5 * a, 'plop', { gain: 0.5 })); cue(mid + d6 * 0.5 * 0.75, 'slam', { gain: 0.8 }); }

  // 7 · craziest: first 5-10 s of the long video must deliver what the Short promised
  { const st = cs(7), d7 = len(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip, a long video whose progress bar has the first part glowing gold 5-10s, a tikka pops out at the start, tick: KEEP THE PROMISE', draw(lt, d, t) {
      nightPage(15);
      K.slip('CRAZIEST PART', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      longCard(540, 760, 1.15 * R2(seg(lt, d * 0.05, d * 0.2)), -0.02, 0.12 * eo(seg(lt, d * 0.25, d * 0.5)), () => { if (lt < d * 0.3) playBtn(0, -20, 1.0); tikka(0, -20, 0.9 * R2(seg(lt, d * 0.3, d * 0.45)), 0); });
      bigMark('5-10s', 330, 1110, R2(seg(lt, d * 0.25, d * 0.4)), -0.05, P.gold, 150);
      bigMark('✓', 800, 1110, R2(seg(lt, d * 0.55, d * 0.67)), 0, P.forest, 180);
      K.ribbon('KEEP THE PROMISE', 540, 1620, R2(seg(lt, d * 0.65, d * 0.88)), 82);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d7 * 0.3, 'thud', { gain: 0.7 }); cue(st + d7 * 0.45, 'sparkle', { gain: 0.5 }); cue(st + d7 * 0.6, 'pop', { gain: 0.7 }); cue(st + d7 * 0.75, 'slam', { gain: 0.8 }); }

  // 8 · step 1: open YouTube Studio, pick your Short under Content
  { const st = cs(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.14, note: '1 OPEN STUDIO card, a laptop with a CONTENT list of rows, a finger taps the Short row (tikka thumbnail)', draw(lt, d, t) {
      room(18);
      rankCard(1, 'OPEN STUDIO', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 660);
      laptop(540, 1180, 1.15 * R2(seg(lt, 0.02, 0.18)), () => {
        ctx.fillStyle = '#F7EFDC'; ctx.fillRect(-306, -418, 612, 376); K.label('CONTENT', -150, -380, 34, P.ink);
        for (let k = 0; k < 3; k++) { const y = -320 + k * 95, on = k === 1 && seg(lt, d * 0.45, d * 0.55) > 0;
          cut(P_rr(-280, y, 560, 80, 10), on ? '#F2E2B8' : '#FFFBF0', { shadow: 0.2, edge: 2 }); cut(P_rr(-265, y + 8, 40, 64, 6), [P.royal, P.sea, P.forest][k], { shadow: 0, edge: 0 });
          if (k === 1) tikka(-245, y + 40, 0.12, -0.3); cut(P_rr(-200, y + 30, 260, 20, 10), 'rgba(62,44,30,0.25)', { shadow: 0, edge: 0 }); } });
      hand(lerp(820, 600, eio(seg(lt, d * 0.15, d * 0.45))), lerp(1350, 1010, eio(seg(lt, d * 0.15, d * 0.45))), 0.7 * (1 - seg(lt, d * 0.65, d * 0.75)), -0.4, true);
      K.ribbon('PICK YOUR SHORT', 540, 1640, R2(seg(lt, d * 0.6, d * 0.85)), 84);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(8) * 0.45, 'tock', { gain: 0.7 }); cue(st + len(8) * 0.7, 'slam', { gain: 0.7 }); }

  // 9 · step 2: Related video, pick a long video from your channel, save
  { const st = cs(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '2 RELATED VIDEO card, a dropdown of 3 of your long videos, one gets a gold tick, a SAVE button stamps', draw(lt, d, t) {
      dayPage(19);
      rankCard(2, 'RELATED VIDEO', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 700);
      const op = eo(seg(lt, d * 0.1, d * 0.3)); if (op > 0) { cut(P_rr(160, 420, 760, 640 * op, 22), '#FFFBF0', { shadow: 0.6, edge: 5 });
        for (let k = 0; k < 3; k++) { const s = R2(seg(lt, d * (0.2 + k * 0.08), d * (0.32 + k * 0.08))); if (s <= 0) continue; const y = 530 + k * 190;
          longCard(330, y, 0.25 * s, 0, 0.4, () => playBtn(0, -20, 1.4)); cut(P_rr(460, y - 20, 300, 36, 18), 'rgba(62,44,30,0.2)', { shadow: 0, edge: 0 });
          if (k === 0) circle(840, y, 40 * R2(seg(lt, d * 0.5, d * 0.6)), P.gold); } }
      const sv = R2(seg(lt, d * 0.62, d * 0.75)); if (sv > 0) { ctx.save(); ctx.translate(540, 1230); ctx.scale(sv, sv); cut(P_rr(-180, -65, 360, 130, 65), P.crimson, { shadow: 0.6, edge: 5 }); K.label('SAVE', 0, 4, 64, '#FFFBF0'); ctx.restore(); }
      K.ribbon('YOUR CHANNEL', 540, 1620, R2(seg(lt, d * 0.7, d * 0.9)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(9) * 0.15, 'slide', { gain: 0.4, dur: 0.5 }); [0.25, 0.33, 0.41].forEach((a) => cue(st + len(9) * a, 'plop', { gain: 0.4 })); cue(st + len(9) * 0.55, 'pop', { gain: 0.6 }); cue(st + len(9) * 0.68, 'thud', { gain: 0.8 }); }

  // 10 · step 3: say it in the Short: full recipe in the link below
  { const st = cs(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: '3 SAY IT card, a creator with a speech bubble FULL RECIPE ↓ pointing down to the link chip', draw(lt, d, t) {
      nightPage(20);
      rankCard(3, 'SAY IT', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 520);
      person({ x: 300, y: 1450, h: 600, arm: 120, top: P.crimson, phone: false });
      bubble('LINK BELOW!', 330, 620, R2(seg(lt, d * 0.2, d * 0.35)), false, 58);
      linkChip(700, 1180, R2(seg(lt, d * 0.45, d * 0.6)) * (1 + 0.06 * Math.sin(t * 8)), 'FULL RECIPE', 0.03);
      K.dashedRoute([[620, 700], [700, 1100]], eio(seg(lt, d * 0.35, d * 0.5)));
      K.ribbon('FULL RECIPE', 540, 1640, R2(seg(lt, d * 0.62, d * 0.85)), 104);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(10) * 0.28, 'pop', { gain: 0.6 }); cue(st + len(10) * 0.5, 'plop', { gain: 0.6 }); cue(st + len(10) * 0.7, 'slam', { gain: 0.7 }); }

  // 11 · loop: the Short pulls them in, the long video keeps them
  { const st = cs(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: 'a Short with a gold magnet arrow PULLS small figures in; they settle on a sofa in front of the long video: KEEPS THEM', draw(lt, d, t) {
      room(1);
      shortCard(230, 720, 0.7 * R2(seg(lt, 0.02, 0.18)), P.sea, -0.05, () => { tikka(0, -40, 0.5, -0.2); });
      K.slip('PULLS', 230, 1040, R2(seg(lt, d * 0.08, d * 0.2)), -0.04, 58);
      longCard(760, 720, 0.5 * R2(seg(lt, d * 0.2, d * 0.35)), 0.03, eo(seg(lt, d * 0.4, d)), () => { tikka(0, -20, 0.8, 0); });
      [P.royal, P.forest, P.wine].forEach((c, k) => { const f = eio(seg(lt, d * (0.25 + k * 0.08), d * (0.6 + k * 0.08))); person({ x: lerp(160 + k * 70, 640 + k * 120, f), y: 1390, h: 300, arm: 40, top: c, phone: false }); });
      K.slip('KEEPS', 760, 1040, R2(seg(lt, d * 0.5, d * 0.62)), 0.04, 58);
      K.ribbon('PULL, THEN KEEP', 540, 1600, R2(seg(lt, d * 0.65, d * 0.88)), 88);
    } });
    cue(st, 'whoosh'); cue(st + len(11) * 0.12, 'pop', { gain: 0.6 }); cue(st + len(11) * 0.3, 'pop', { gain: 0.6 }); [0.35, 0.45, 0.55].forEach((a) => cue(st + len(11) * a, 'tock', { gain: 0.3 })); cue(st + len(11) * 0.75, 'slam', { gain: 0.9 }); }

  // 12 · follow + send to a friend whose Shorts work but long videos don't
  { const st = cs(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, a link chip flies to a friend, handle slip', draw(lt, d, t) {
      dayPage(20); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 60, dir: -1, top: P.wine, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      const f = eio(seg(lt, d * 0.4, d * 0.8)); if (f > 0 && f < 1) linkChip(lerp(240, 620, f), lerp(1250, 1150, f) - Math.sin(f * Math.PI) * 120, 0.5, 'FULL VIDEO', 0);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(12) * 0.5, 'zip', { gain: 0.4 }); cue(st + len(12) * 0.8, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
