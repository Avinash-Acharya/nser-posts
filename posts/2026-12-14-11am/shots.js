// 14 Dec 11am: YOUTUBE POSTS (COMMUNITY POSTS): KEEP SUBSCRIBERS WARM BETWEEN VIDEOS. Paper style.
// Facts (opened 13 Dec 2026): YouTube Help "Learn about posts" (answer 9409631): "create posts to connect and interact with
// your viewers through polls, quizzes, GIFs, text, music, images, and video"; "Posts may also show up on their homepage and
// Subscriptions feed, and image posts may additionally show on the Shorts feed"; "If they're subscribed to your channel, they
// may get a notification when you post." YouTube Help "Create a post" (answer 7124474): "upload up to 10 images with your post";
// "Click the down arrow next to Post and select Schedule Post" then "Choose a date, time, and time zone".
// The Pune cooking channel and the two-week gap are our own example. Generic play tiles only, no logos, faceless figures.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, bigMark, rankCard, hand, magnifier, strike, clock, pin, pot } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

const PAPER = '#FFFBF0';
/** a generic video tile: coloured card + play triangle */
function vid(x, y, w, h, col, s = 1, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-w / 2, -h / 2, w, h, 18), col, { shadow: 0.6, edge: 4 });
  cut(P_poly([[-w * 0.08, -h * 0.17], [w * 0.12, 0], [-w * 0.08, h * 0.17]]), PAPER, { shadow: 0.2, edge: 0 }); ctx.restore(); }
/** a 14-day wall calendar; crossed = days crossed off; last day = a gold video day */
function calendar(x, y, s, crossed = 0, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-380, -300, 760, 600, 20), PAPER, { shadow: 0.8, edge: 5 }); cut(P_rr(-380, -300, 760, 100, 20), P.crimson, { shadow: 0, edge: 0 });
  for (let k = 0; k < 14; k++) { const c = k % 7, r = Math.floor(k / 7), cx = -321 + c * 107, cy = -120 + r * 190;
    cut(P_rr(cx - 45, cy - 70, 90, 140, 10), k === 13 ? P.gold : P.stone, { shadow: 0, edge: 0 });
    if (k === 13) cut(P_poly([[cx - 14, cy - 22], [cx + 20, cy], [cx - 14, cy + 22]]), PAPER, { shadow: 0, edge: 0 });
    if (k < crossed && k < 13) { line([[cx - 30, cy - 45], [cx + 30, cy + 45]], P.ink, 9); line([[cx + 30, cy - 45], [cx - 30, cy + 45]], P.ink, 9); } }
  ctx.restore(); }
/** a channel post card: avatar + name bar on top, body by kind: text | image | gif | poll | quiz */
function post(x, y, s, kind, rot = 0, col = P.sea, p = 1) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-230, -280, 460, 560, 22), PAPER, { shadow: 0.7, edge: 5 });
  cut(P_circ(-170, -220, 30), P.skin, { shadow: 0.2, edge: 2 }); cut(P_rr(-120, -234, 180, 26, 13), P.stone, { shadow: 0, edge: 0 });
  if (kind === 'text') for (let k = 0; k < 5; k++) cut(P_rr(-190, -140 + k * 70, k === 4 ? 220 : 380, 30, 15), P.stoneDark, { shadow: 0, edge: 0 });
  if (kind === 'image' || kind === 'gif') { cut(P_rr(-200, -160, 400, 400, 14), col, { shadow: 0, edge: 0 }); circle(90, -70, 44, '#EFC66A');
    ctx.beginPath(); ctx.moveTo(-200, 200); ctx.lineTo(-80, 40); ctx.lineTo(20, 140); ctx.lineTo(100, 70); ctx.lineTo(200, 200); ctx.closePath(); ctx.fillStyle = P.forest; ctx.fill();
    if (kind === 'gif') { cut(P_rr(-180, 150, 150, 70, 12), P.crimson, { shadow: 0.3, edge: 3 }); K.label('GIF', -105, 188, 44, PAPER); } }
  if (kind === 'poll') [0.35, 0.65].forEach((v, k) => { const yy = -80 + k * 150; cut(P_rr(-190, yy - 50, 380, 100, 20), P.stone, { shadow: 0, edge: 0 }); const w = 380 * v * eo(clamp(p)); if (w > 40) cut(P_rr(-190, yy - 50, w, 100, 20), k ? P.crimson : P.sea, { shadow: 0, edge: 0 }); });
  if (kind === 'quiz') { K.label('?', 0, -90, 150, P.crimson); [0, 1, 2].forEach((k) => cut(P_rr(-190, 30 + k * 80, 380, 60, 16), k === 1 ? P.green : P.stone, { shadow: 0, edge: 0 })); }
  ctx.restore(); }
/** the poll card for the story: two labelled bars; p fills them; winner b */
function poll(x, y, s, p, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-320, -230, 640, 460, 26), PAPER, { shadow: 0.8, edge: 5 });
  cut(P_circ(-250, -160, 32), P.skin, { shadow: 0.2, edge: 2 }); cut(P_rr(-200, -174, 220, 28, 14), P.stone, { shadow: 0, edge: 0 });
  [['PANEER', 0.38, P.sea], ['BIRYANI', 0.62, P.crimson]].forEach(([n, v, c], k) => { const yy = -40 + k * 140; cut(P_rr(-280, yy - 50, 560, 100, 22), P.stone, { shadow: 0, edge: 0 });
    const w = 560 * v * eo(clamp(p)); if (w > 44) cut(P_rr(-280, yy - 50, w, 100, 22), c, { shadow: 0, edge: 0 }); K.label(n, -120, yy + 4, 50, k && w > 200 ? PAPER : P.ink); });
  ctx.restore(); }
/** a gold notification bell; ring 0..1 swings it */
function bell(x, y, s, ring = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(ring * 18) * 0.25 * (1 - ring)); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(-120, 90); ctx.bezierCurveTo(-90, 40, -110, -130, 0, -140); ctx.bezierCurveTo(110, -130, 90, 40, 120, 90); ctx.closePath(); }, P.gold, { shadow: 0.7, edge: 5 });
  cut(P_circ(0, 118, 30), P.gold, { shadow: 0.4, edge: 3 }); cut(P_circ(0, -150, 20), P.gold, { shadow: 0.3, edge: 3 }); ctx.restore(); }
/** paneer cubes */
function paneer(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  [[-80, 0], [80, 0], [0, -120]].forEach(([a, b]) => cut(P_rr(a - 70, b - 70, 140, 140, 14), '#F4EAD0', { shadow: 0.6, edge: 4 })); ctx.restore(); }
/** a feed phone: top bar + stack of video tiles; one channel post card slides in (p) */
function feedPhone(x, y, s, p, tag) { phoneBig(x, y, s, 0, () => { cut(P_rr(-186, -370, 372, 740, 0), PAPER, { shadow: 0, edge: 0 });
  cut(P_rr(-186, -370, 372, 70, 0), P.stoneDark, { shadow: 0, edge: 0 });
  const off = eio(clamp(p)) * 250;
  vid(0, -170 + off, 330, 190, P.sea); vid(0, 60 + off, 330, 190, P.green); vid(0, 290 + off, 330, 190, P.stone);
  if (p > 0) { ctx.save(); ctx.globalAlpha = clamp(p * 2); post(0, -170 + off - 250, 0.6, 'poll', 0, P.sea, 1); ctx.restore(); } }); }
/** a paper plane (send) */
function plane(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_poly([[-120, 10], [130, -70], [-30, 60]]), PAPER, { shadow: 0.6, edge: 4 }); cut(P_poly([[-30, 60], [130, -70], [-10, 110]]), P.stone, { shadow: 0.3, edge: 3 }); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · next video is two weeks away: will subscribers forget you?
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.12, note: '2 WEEKS slip; a 14-day calendar crosses off days towards a gold video day', draw(lt, d, t) {
      room(2);
      K.slip('NEXT VIDEO', 540, 230, R2(seg(lt, 0.02, 0.18)), -0.03, 66);
      calendar(540, 860, 1.1 * R2(seg(lt, d * 0.05, d * 0.2)), Math.floor(lerp(0, 13, seg(lt, d * 0.3, d * 0.9))));
      K.ribbon('2 WEEKS', 540, 1500, R2(seg(lt, d * 0.55, d * 0.8)), 120);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.18, note: 'subscribers drift away from a faded play tile: FORGOTTEN?', draw(lt, d, t) {
      nightPage(3);
      ctx.save(); ctx.globalAlpha = 1 - 0.6 * seg(lt, d * 0.2, d * 0.7); vid(540, 620, 600, 340, P.stone, R2(seg(lt, 0.02, 0.18))); ctx.restore();
      [200, 540, 880].forEach((x, k) => person({ x: lerp(x, x + (k - 1) * 260 + (k === 1 ? 260 : 0), eio(seg(lt, d * 0.3, d * 0.85))), y: 1420, h: 460, arm: 10, top: [P.royal, P.wine, P.green][k], dir: k === 0 ? -1 : 1, walk: t * 8 }));
      bigMark('?', 860, 380, R2(seg(lt, d * 0.4, d * 0.55)), 0.1, P.crimson, 240);
      K.ribbon('FORGOTTEN?', 540, 1600, R2(seg(lt, d * 0.55, d * 0.8)), 104);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.4, 0.55, 0.7, 0.85].forEach((a) => cue(st + d0 * 0.5 * a, 'tock', { gain: 0.4 }));
    cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.35, 'slide', { gain: 0.4, dur: 0.6 }); cue(mid + d0 * 0.5 * 0.45, 'plop', { gain: 0.6 }); cue(mid + d0 * 0.5 * 0.7, 'slam', { gain: 0.8 }); }

  // 1 · simply put: YouTube posts = your channel's own little feed, no video needed
  { const st = cs(1), d1 = len(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip; a play tile gets struck, a text post card pops beside it: NO VIDEO', draw(lt, d, t) {
      room(5);
      K.slip('SIMPLY PUT', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      vid(290, 720, 400, 240, P.sea, R2(seg(lt, d * 0.08, d * 0.22)), -0.05); strike(110, 720, 360, seg(lt, d * 0.55, d * 0.7));
      post(720, 980, 1.0 * R2(seg(lt, d * 0.25, d * 0.42)), 'text', 0.04);
      K.slip('POSTS', 720, 600, R2(seg(lt, d * 0.35, d * 0.48)), 0.04, 60);
      K.ribbon('NO VIDEO', 540, 1600, R2(seg(lt, d * 0.7, d * 0.9)), 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d1 * 0.15, 'pop', { gain: 0.5 }); cue(st + d1 * 0.33, 'pop', { gain: 0.7 }); cue(st + d1 * 0.62, 'zip', { gain: 0.6 }); cue(st + d1 * 0.82, 'slam', { gain: 0.8 }); }

  // 2 · text, photos, GIFs, polls, quizzes
  { const st = cs(2), d2 = len(2);
    add({ id: 'S02', at: st, cam: [540, 960], zoom: 0.16, note: 'five post cards fan in one by one, each with its slip: TEXT, PHOTO, GIF, POLL, QUIZ', draw(lt, d, t) {
      dayPage(6);
      const kinds = ['text', 'image', 'gif', 'poll', 'quiz'], names = ['TEXT', 'PHOTO', 'GIF', 'POLL', 'QUIZ'], pos = [[250, 600], [790, 600], [540, 1040], [250, 1480], [790, 1480]];
      kinds.forEach((k, i) => { const a = d * (0.04 + i * 0.15), sc = R2(seg(lt, a, a + d * 0.12)); post(pos[i][0], pos[i][1], 0.62 * sc, k, (i - 2) * 0.04, [P.sea, P.royal, P.wine, P.sea, P.sea][i]); if (sc > 0) K.slip(names[i], pos[i][0], pos[i][1] - 215, sc, (i % 2 ? 0.04 : -0.04), 48); });
    } });
    cue(st, 'whoosh'); [0.05, 0.2, 0.35, 0.5, 0.65].forEach((a) => cue(st + d2 * a, 'pop', { gain: 0.55 })); }

  // 3 · one post can carry up to 10 images
  { const st = cs(3), d3 = len(3);
    add({ id: 'S03', at: st, cam: [540, 960], zoom: 0.16, note: 'photo cards stack up one by one to a gold 10: UP TO 10 IMAGES', draw(lt, d, t) {
      nightPage(8);
      const cols = [P.sea, P.green, P.wine, P.royal, P.forest, P.sepia, P.seaDark, P.stoneDark, P.gold, P.crimson];
      for (let k = 0; k < 10; k++) { const sc = R2(seg(lt, d * (0.05 + k * 0.05), d * (0.13 + k * 0.05))); if (sc <= 0) continue;
        ctx.save(); ctx.translate(540 + (k - 4.5) * 26, 1000 - k * 22); ctx.rotate((k - 4.5) * 0.04); ctx.scale(sc * 0.8, sc * 0.8); cut(P_rr(-200, -200, 400, 400, 14), cols[k], { shadow: 0.5, edge: 5 }); circle(80, -80, 40, '#EFC66A'); ctx.restore(); }
      bigMark('10', 540, 420, R2(seg(lt, d * 0.6, d * 0.72)), -0.04, P.gold, 300);
      K.ribbon('IMAGES PER POST', 540, 1560, R2(seg(lt, d * 0.65, d * 0.88)), 90);
    } });
    cue(st, 'whoosh'); [0.1, 0.2, 0.3, 0.4, 0.5].forEach((a) => cue(st + d3 * a, 'pop', { gain: 0.4 })); cue(st + d3 * 0.62, 'thud', { gain: 0.8 }); cue(st + d3 * 0.8, 'slam', { gain: 0.7 }); }

  // 4 · you: a cooking channel from Pune, next recipe needs a week of editing
  { const st = cs(4), d4 = len(4), mid = st + d4 * 0.5;
    add({ id: 'S04a', at: st, cam: [540, 960], zoom: 0.14, note: 'YOU + PUNE slips; a cook stands by a steaming pot: COOKING CHANNEL', draw(lt, d, t) {
      dayPage(10); ground(1450);
      K.slip('YOU', 280, 220, R2(seg(lt, 0.02, 0.18)), -0.03, 70); K.slip('PUNE', 760, 240, R2(seg(lt, d * 0.1, d * 0.22)), 0.04, 64);
      person({ x: 300, y: 1450, h: 640, arm: 60, top: P.wine });
      const ps = R2(seg(lt, d * 0.2, d * 0.35)); if (ps > 0) pot(740, 1450, 0.9 * ps, t);
      K.ribbon('COOKING CHANNEL', 540, 1640, R2(seg(lt, d * 0.5, d * 0.8)), 86);
    } });
    add({ id: 'S04b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a laptop with an edit timeline that crawls; a clock spins: 1 WEEK EDIT', draw(lt, d, t) {
      room(11);
      const s = R2(seg(lt, 0.02, 0.18)); if (s > 0) { ctx.save(); ctx.translate(540, 1050); ctx.scale(1.1 * s, 1.1 * s);
        cut(P_rr(-330, -440, 660, 420, 22), '#3A3A3A'); rr(-306, -418, 612, 376, 10); ctx.fillStyle = '#F3E9D2'; ctx.fill();
        vid(0, -300, 300, 160, P.sea); [P.sea, P.green, P.wine].forEach((c, k) => cut(P_rr(-270, -180 + k * 40, 540 * (0.3 + 0.7 * seg(lt, d * 0.2, d * 0.9)) * (1 - k * 0.2), 26, 8), c, { shadow: 0, edge: 0 }));
        cut(P_poly([[-380, -20], [380, -20], [420, 20], [-420, 20]]), P.stone, { shadow: 0.7, edge: 4 }); ctx.restore(); }
      clock(860, 420, 0.75 * R2(seg(lt, d * 0.1, d * 0.25)), t * 4);
      K.ribbon('1 WEEK EDIT', 540, 1520, R2(seg(lt, d * 0.4, d * 0.7)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d4 * 0.5 * 0.3, 'sparkle', { gain: 0.4 }); cue(st + d4 * 0.5 * 0.6, 'slam', { gain: 0.7 });
    cue(mid, 'whoosh'); cue(mid + d4 * 0.5 * 0.2, 'tock', { gain: 0.6 }); cue(mid + d4 * 0.5 * 0.5, 'slam', { gain: 0.7 }); }

  // 5 · post a poll today: paneer or biryani?
  { const st = cs(5), d5 = len(5);
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.16, note: 'paneer cubes vs biryani pot, a poll card fills with votes: TODAY', draw(lt, d, t) {
      dayPage(12);
      paneer(250, 540, 0.9 * R2(seg(lt, d * 0.05, d * 0.18))); const ps = R2(seg(lt, d * 0.12, d * 0.25)); if (ps > 0) pot(800, 640, 0.75 * ps, t);
      K.slip('OR', 540, 480, R2(seg(lt, d * 0.2, d * 0.3)), 0.05, 64);
      poll(540, 1080, 1.1 * R2(seg(lt, d * 0.3, d * 0.45)), seg(lt, d * 0.45, d * 0.85));
      K.ribbon('POLL TODAY', 540, 1580, R2(seg(lt, d * 0.7, d * 0.9)), 110);
    } });
    cue(st, 'whoosh'); cue(st + d5 * 0.1, 'pop', { gain: 0.6 }); cue(st + d5 * 0.2, 'pop', { gain: 0.6 }); cue(st + d5 * 0.38, 'pop', { gain: 0.7 }); cue(st + d5 * 0.5, 'slide', { gain: 0.5, dur: 0.8 }); cue(st + d5 * 0.82, 'slam', { gain: 0.8 }); }

  // 6 · game changer: posts show on home feed and Subscriptions feed
  { const st = cs(6), d6 = len(6), mid = st + d6 * 0.5;
    add({ id: 'S06a', at: st, cam: [540, 960], zoom: 0.14, note: 'GAME CHANGER slip; a feed phone: the poll card slides in above the videos: HOME FEED', draw(lt, d, t) {
      nightPage(12);
      K.slip('GAME CHANGER', 540, 200, R2(seg(lt, 0.02, 0.2)), -0.03, 66);
      feedPhone(540, 920, 1.25 * R2(seg(lt, 0.05, 0.2)), seg(lt, d * 0.3, d * 0.6));
      K.ribbon('HOME FEED', 540, 1580, R2(seg(lt, d * 0.6, d * 0.85)), 116);
    } });
    add({ id: 'S06b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a second phone tilted, same card slides in: SUBSCRIPTIONS', draw(lt, d, t) {
      room(14);
      feedPhone(540, 900, 1.2 * R2(seg(lt, 0.02, 0.18)), seg(lt, d * 0.15, d * 0.45));
      K.ribbon('SUBSCRIPTIONS', 540, 1580, R2(seg(lt, d * 0.4, d * 0.7)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d6 * 0.5 * 0.35, 'slide', { gain: 0.6, dur: 0.6 }); cue(st + d6 * 0.5 * 0.7, 'slam', { gain: 0.8 });
    cue(mid, 'whoosh'); cue(mid + d6 * 0.5 * 0.2, 'slide', { gain: 0.6, dur: 0.6 }); cue(mid + d6 * 0.5 * 0.55, 'slam', { gain: 0.8 }); }

  // 7 · craziest: image posts can even show in the Shorts feed
  { const st = cs(7), d7 = len(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.16, note: 'CRAZIEST PART slip; a tall phone swipes up through short tiles and lands on a photo post: SHORTS FEED', draw(lt, d, t) {
      dayPage(15);
      K.slip('CRAZIEST PART', 540, 200, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      const sw = eio(seg(lt, d * 0.2, d * 0.6));
      phoneBig(540, 920, 1.25 * R2(seg(lt, 0.05, 0.2)), 0, () => { [P.green, P.wine, P.royal].forEach((c, k) => vid(0, (k - sw * 3) * 740 + 740 * 0, 372, 740, c));
        ctx.save(); ctx.translate(0, (3 - sw * 3) * 740); cut(P_rr(-186, -370, 372, 740, 0), PAPER, { shadow: 0, edge: 0 }); post(0, 0, 0.75, 'image', 0, P.sea); ctx.restore(); });
      [0, 1].forEach((k) => { const a = seg(lt, d * (0.2 + k * 0.15), d * (0.4 + k * 0.15)); if (a > 0 && a < 1) { ctx.save(); ctx.globalAlpha = 1 - a; line([[930, 1100 - a * 300], [930, 900 - a * 300]], P.crimson, 16); ctx.restore(); } });
      K.ribbon('SHORTS FEED', 540, 1620, R2(seg(lt, d * 0.65, d * 0.88)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d7 * 0.25, 'zip', { gain: 0.5 }); cue(st + d7 * 0.4, 'zip', { gain: 0.5 }); cue(st + d7 * 0.6, 'pop', { gain: 0.7 }); cue(st + d7 * 0.8, 'slam', { gain: 0.8 }); }

  // 8 · subscribers may get a notification
  { const st = cs(8), d8 = len(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.16, note: 'a gold bell rings; subscriber figures look up at their phones: PING', draw(lt, d, t) {
      room(16);
      bell(540, 520, 1.1 * R2(seg(lt, 0.02, 0.18)), seg(lt, d * 0.15, d * 0.9));
      [180, 540, 900].forEach((x, k) => person({ x, y: 1450, h: 500, arm: 30, top: [P.royal, P.wine, P.green][k], phone: true, glow: seg(lt, d * (0.3 + k * 0.1), d * (0.45 + k * 0.1)) }));
      K.ribbon('NOTIFIED', 540, 1620, R2(seg(lt, d * 0.6, d * 0.85)), 120);
    } });
    cue(st, 'whoosh'); cue(st + d8 * 0.15, 'sparkle', { gain: 0.7 }); cue(st + d8 * 0.35, 'pop', { gain: 0.4 }); cue(st + d8 * 0.45, 'pop', { gain: 0.4 }); cue(st + d8 * 0.55, 'pop', { gain: 0.4 }); cue(st + d8 * 0.75, 'slam', { gain: 0.8 }); }

  // 9 · step 1: a poll or quiz between two videos
  { const st = cs(9), d9 = len(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '1 BETWEEN card; two video tiles with a poll card dropping into the gap between them', draw(lt, d, t) {
      room(18);
      rankCard(1, 'BETWEEN', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 500);
      vid(200, 900, 280, 180, P.sea, R2(seg(lt, d * 0.08, d * 0.2)), -0.05); vid(880, 900, 280, 180, P.green, R2(seg(lt, d * 0.12, d * 0.24)), 0.05);
      post(540, lerp(400, 920, eob(seg(lt, d * 0.3, d * 0.55))), 0.7 * R2(seg(lt, d * 0.28, d * 0.35)), 'poll', 0, P.sea, seg(lt, d * 0.55, d * 0.85));
      K.ribbon('POLL OR QUIZ', 540, 1560, R2(seg(lt, d * 0.65, d * 0.88)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d9 * 0.12, 'pop', { gain: 0.5 }); cue(st + d9 * 0.18, 'pop', { gain: 0.5 }); cue(st + d9 * 0.52, 'thud', { gain: 0.8 }); cue(st + d9 * 0.8, 'slam', { gain: 0.7 }); }

  // 10 · step 2: arrow next to Post → schedule, pick date and time
  { const st = cs(10), d10 = len(10), mid = st + d10 * 0.5;
    add({ id: 'S10a', at: st, cam: [540, 960], zoom: 0.14, note: '2 SCHEDULE card; a big POST button with a down arrow, a finger taps the arrow, a SCHEDULE menu drops', draw(lt, d, t) {
      dayPage(19);
      rankCard(2, 'SCHEDULE', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 540);
      const s = R2(seg(lt, d * 0.08, d * 0.22)); if (s > 0) { ctx.save(); ctx.translate(540, 760); ctx.scale(s, s);
        cut(P_rr(-300, -80, 420, 160, 30), P.royal, { shadow: 0.7, edge: 5 }); K.label('POST', -90, 4, 70, PAPER);
        cut(P_rr(130, -80, 170, 160, 30), P.royal, { shadow: 0.7, edge: 5 }); line([[180, -20], [215, 25], [250, -20]], PAPER, 16); ctx.restore(); }
      const m = R2(seg(lt, d * 0.55, d * 0.7)); if (m > 0) { ctx.save(); ctx.translate(600, 1020); ctx.scale(m, m); cut(P_rr(-260, -70, 520, 140, 20), PAPER, { shadow: 0.7, edge: 5 }); K.label('SCHEDULE', 0, 4, 64, P.crimson); ctx.restore(); }
      hand(800, lerp(1500, 860, eio(seg(lt, d * 0.25, d * 0.5))), 0.75 * R2(seg(lt, d * 0.2, d * 0.3)), 0, true);
    } });
    add({ id: 'S10b', at: mid, cam: [540, 960], zoom: 0.18, note: 'DATE + TIME: a calendar page gets a gold pin and a clock sets its hands', draw(lt, d, t) {
      room(19);
      K.slip('DATE + TIME', 540, 240, R2(seg(lt, 0.02, 0.18)), -0.03, 64);
      calendar(400, 860, 0.75 * R2(seg(lt, d * 0.05, d * 0.2)), 0, -0.03); pin(400 - 321 * 0.75 + 107 * 3 * 0.75, 860 - 120 * 0.75 - 40, R2(seg(lt, d * 0.35, d * 0.48)), P.gold);
      clock(820, 1260, 0.8 * R2(seg(lt, d * 0.3, d * 0.45)), lerp(0, 4, eio(seg(lt, d * 0.45, d * 0.85))));
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d10 * 0.5 * 0.15, 'pop', { gain: 0.6 }); cue(st + d10 * 0.5 * 0.52, 'tock', { gain: 0.9 }); cue(st + d10 * 0.5 * 0.62, 'slide', { gain: 0.5, dur: 0.3 });
    cue(mid, 'whoosh'); cue(mid + d10 * 0.5 * 0.42, 'pop', { gain: 0.7 }); cue(mid + d10 * 0.5 * 0.6, 'tock', { gain: 0.5 }); cue(mid + d10 * 0.5 * 0.8, 'tock', { gain: 0.5 }); }

  // 11 · step 3: the poll's winning answer becomes your next video
  { const st = cs(11), d11 = len(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: '3 WINNER card; the BIRYANI bar glows, a dashed route carries it into a gold video tile: NEXT VIDEO', draw(lt, d, t) {
      nightPage(20);
      rankCard(3, 'WINNER', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 480);
      poll(540, 680, 0.95 * R2(seg(lt, d * 0.05, d * 0.2)), 1);
      K.dashedRoute([[540, 900], [420, 1050], [540, 1150]], seg(lt, d * 0.3, d * 0.55));
      vid(540, 1300, 420, 240, P.gold, R2(seg(lt, d * 0.5, d * 0.62)));
      K.ribbon('NEXT VIDEO', 540, 1620, R2(seg(lt, d * 0.65, d * 0.88)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d11 * 0.12, 'pop', { gain: 0.5 }); cue(st + d11 * 0.35, 'slide', { gain: 0.5, dur: 0.6 }); cue(st + d11 * 0.56, 'sparkle', { gain: 0.6 }); cue(st + d11 * 0.8, 'slam', { gain: 0.8 }); }

  // 12 · loop: the video in two weeks, the post today
  { const st = cs(12), d12 = len(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.16, note: 'back to the hook calendar: left 2 WEEKS under the calendar, right a poll card stamped TODAY', draw(lt, d, t) {
      room(2);
      calendar(300, 760, 0.55 * R2(seg(lt, 0.02, 0.15)), 13, -0.04); K.slip('VIDEO: 2 WEEKS', 300, 1040, R2(seg(lt, d * 0.1, d * 0.25)), -0.04, 48);
      post(790, 860, 0.8 * R2(seg(lt, d * 0.35, d * 0.5)), 'poll', 0.04, P.sea, 1);
      K.ribbon('POST TODAY', 540, 1560, R2(seg(lt, d * 0.5, d * 0.78)), 116);
    } });
    cue(st, 'whoosh'); cue(st + d12 * 0.15, 'pop', { gain: 0.6 }); cue(st + d12 * 0.42, 'pop', { gain: 0.7 }); cue(st + d12 * 0.65, 'slam', { gain: 0.9 }); }

  // 13 · follow + send to the YouTuber friend who vanishes between videos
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
