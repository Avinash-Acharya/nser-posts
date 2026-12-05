// 6 Dec 7pm: INSTAGRAM'S "YOUR ALGORITHM": SEE AND CHANGE WHAT REELS SHOWS YOU. Paper style.
// Facts (opened 5 Dec 2026): TechCrunch, "Instagram's new 'Your Algorithm' tool gives you more control over the Reels you see"
// (10 Dec 2025): "lets you view the topics that shape your Reels recommendations"; interests "determined by your activity and
// summarized by AI"; "an icon in the upper right corner that looks like two lines with hearts"; "select which topics you want to
// see more or less of"; "type it in to add it to your list of interests"; "share this description to your Story"; "available
// starting Wednesday in the U.S.". Social Media Today, "Instagram Rolls Out Algorithm Control Option to All English-Speaking
// Users" (13 Jan 2026): "all English-speaking users globally will now be able to access" it. The viewer and the creators are
// generic invented examples; topic names on screen are generic. No real person's likeness, no logos.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, postCard, bigMark, rankCard, clock, hand, magnifier, pin, indiaMap, geo, CITY, strike } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;
const TILE = [P.sea, P.forest, P.wine, P.royal];

/** a small heart */
function heart(x, y, s, col = P.crimson) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 18); ctx.bezierCurveTo(-40, -10, -20, -40, 0, -18); ctx.bezierCurveTo(20, -40, 40, -10, 0, 18); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
/** the "Your Algorithm" icon: two lines with hearts as knobs */
function algoIcon(x, y, s, wig = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-110, -110, 220, 220, 40), '#FFFBF0', { shadow: 0.6, edge: 4 });
  line([[-70, -35], [70, -35]], P.ink, 12); line([[-70, 40], [70, 40]], P.ink, 12);
  heart(-25 + wig * 40, -35, 1.6); heart(30 - wig * 40, 40, 1.6); ctx.restore(); }
/** a topic row: name + more/less toggle (state: 1 more, -1 less, 0 none) */
function topicRow(text, x, y, s, state = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-330, -60, 660, 120, 20), '#FFFBF0', { shadow: 0.5, edge: 3 }); ctx.font = '700 54px Caladea'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = P.ink; ctx.fillText(text, -290, 4);
  if (state) { cut(P_rr(130, -40, 170, 80, 40), state > 0 ? P.forest : P.stone, { shadow: 0.3, edge: 2 }); K.label(state > 0 ? 'MORE' : 'LESS', 215, 4, 38, '#F7EFDC'); }
  ctx.restore(); }
/** a summary card: "Lately you've been into..." with lines */
function summaryCard(x, y, s, rot = 0, p = 1) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-320, -170, 640, 340, 24), P.royal, { shadow: 0.6, edge: 4 }); K.label('LATELY YOU\'RE INTO', 0, -100, 46, '#F7EFDC');
  for (let k = 0; k < 3; k++) { const w = [460, 380, 300][k] * clamp(p * 3 - k); if (w > 0) cut(P_rr(-230, -20 + k * 60, w, 30, 15), 'rgba(247,239,220,0.75)', { shadow: 0, edge: 0 }); }
  ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · why does your feed keep showing the same stuff? now Instagram tells you
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.55;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.1, note: 'night: a phone whose screen shows the same cat-like card three times in a row (repeats), SAME AGAIN?', draw(lt, d, t) {
      nightPage(2);
      phoneBig(540, 960, 1.05 * R2(seg(lt, 0.02, 0.2)), -0.03, () => { cut(P_rr(-186, -370, 372, 740, 0), M.screen, { shadow: 0, edge: 0 });
        for (let k = 0; k < 3; k++) { const s = R2(seg(lt, d * (0.15 + k * 0.12), d * (0.27 + k * 0.12))); if (s > 0) { ctx.save(); ctx.translate(0, -240 + k * 240); ctx.scale(s, s); cut(P_rr(-150, -100, 300, 200, 14), P.sea, { shadow: 0, edge: 2 }); circle(0, 0, 50, P.gold); ctx.restore(); } } });
      bigMark('×3', 860, 520, R2(seg(lt, d * 0.5, d * 0.62)), 0.08, P.gold, 170);
      K.ribbon('SAME AGAIN?', 540, 1620, R2(seg(lt, d * 0.55, d * 0.82)), 96);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.16, note: 'the phone flips to show a big YOUR ALGORITHM icon (lines + hearts wiggle): INSTAGRAM TELLS YOU', draw(lt, d, t) {
      dayPage(4);
      algoIcon(540, 860, 2.2 * R2(seg(lt, 0.05, 0.25)), Math.sin(t * 3) * 0.5);
      K.slip('NOW', 540, 330, R2(seg(lt, d * 0.2, d * 0.35)), -0.04, 80);
      K.ribbon('IT TELLS YOU', 540, 1500, R2(seg(lt, d * 0.4, d * 0.7)), 100);
    } });
    cue(st, 'whoosh'); [0.15, 0.27, 0.39].forEach((a) => cue(st + d0 * 0.55 * a, 'plop', { gain: 0.5 })); cue(st + d0 * 0.55 * 0.5, 'slam', { gain: 0.6 }); cue(mid, 'whoosh'); cue(mid + 0.2, 'pop', { gain: 0.8 }); cue(mid + d0 * 0.45 * 0.4, 'slam', { gain: 0.8 }); }

  // 1 · simply put: a page that shows what Instagram thinks you're into
  { const st = cs(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip, a page titled YOUR ALGORITHM, a magnifier over a viewer figure; topic chips float out of their head', draw(lt, d, t) {
      room(5);
      K.slip('SIMPLY PUT', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      K.slip('YOUR ALGORITHM', 540, 400, R2(seg(lt, d * 0.1, d * 0.25)), 0.03, 72);
      person({ x: 540, y: 1380, h: 560, arm: 60, top: P.wine, glow: 0.8 });
      [['COOKING', 230, 700], ['CRICKET', 850, 720], ['FITNESS', 260, 1050], ['TRAVEL', 830, 1060]].forEach(([w, x, y], k) => K.slip(w, x, y, R2(seg(lt, d * (0.35 + k * 0.08), d * (0.47 + k * 0.08))), (k % 2 ? 0.05 : -0.05), 54));
      magnifier(lerp(380, 560, eio(seg(lt, d * 0.3, d * 0.8))), 850, 0.7 * R2(seg(lt, d * 0.25, d * 0.35)));
      K.ribbon('WHAT YOU LIKE', 540, 1620, R2(seg(lt, d * 0.7, d * 0.9)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(1) * 0.12, 'slam', { gain: 0.5 }); [0.35, 0.43, 0.51, 0.59].forEach((a) => cue(st + len(1) * a, 'plop', { gain: 0.5 })); cue(st + len(1) * 0.7, 'slam', { gain: 0.7 }); }

  // 2 · Dec 2025 in the US; Jan 2026 for English users worldwide
  { const st = cs(2);
    add({ id: 'S02', at: st, cam: [540, 960], zoom: 0.14, note: 'a timeline DEC 2025 → JAN 2026; first a US pin, then a globe of English speech bubbles: US FIRST → WORLDWIDE (ENGLISH)', draw(lt, d, t) {
      dayPage(7);
      K.timeline(['DEC 2025', 'JAN 2026'], 220, 380, 640, eio(seg(lt, d * 0.05, d * 0.6)), lt < d * 0.45 ? 0 : 1);
      const s1 = R2(seg(lt, d * 0.1, d * 0.25)); if (s1 > 0) { bigMark('US', 300, 760, s1, -0.05, P.crimson, 200); K.slip('FIRST', 300, 940, s1, -0.04, 60); }
      const s2 = R2(seg(lt, d * 0.5, d * 0.65)); if (s2 > 0) { ctx.save(); ctx.translate(760, 860); ctx.scale(s2, s2); cut(P_circ(0, 0, 200), P.sea, { shadow: 0.6, edge: 5 });
        cut(P_poly([[-120, -60], [-30, -140], [40, -80], [0, 20], [-90, 30]]), P.forest, { shadow: 0, edge: 3 }); cut(P_poly([[40, 40], [150, -20], [140, 110], [60, 140]]), P.forest, { shadow: 0, edge: 3 }); ctx.translate(0, 0); ctx.rotate(t * 0.3); ctx.restore(); }
      bubble('EN', 620, 620, R2(seg(lt, d * 0.62, d * 0.72)), false, 56); bubble('EN', 920, 1060, R2(seg(lt, d * 0.68, d * 0.78)), true, 56);
      K.ribbon('WORLDWIDE · ENGLISH', 540, 1450, R2(seg(lt, d * 0.72, d * 0.9)), 74);
    } });
    cue(st, 'whoosh'); cue(st + len(2) * 0.05, 'slide', { gain: 0.4, dur: 1.2 }); cue(st + len(2) * 0.12, 'slam', { gain: 0.6 }); cue(st + len(2) * 0.5, 'pop', { gain: 0.7 }); cue(st + len(2) * 0.62, 'plop', { gain: 0.5 }); cue(st + len(2) * 0.68, 'plop', { gain: 0.5 }); cue(st + len(2) * 0.75, 'slam', { gain: 0.8 }); }

  // 3 · you: watching Reels at night, tap the top-right icon with two lines and hearts
  { const st = cs(3), d3 = len(3), mid = st + d3 * 0.45;
    add({ id: 'S03a', at: st, cam: [540, 960], zoom: 0.12, note: 'YOU slip, night bedroom: a figure lying with a glowing phone, a moon: REELS AT NIGHT', draw(lt, d, t) {
      nightPage(8);
      K.slip('YOU', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      circle(850, 420, 90 * R2(seg(lt, 0.05, 0.25)), '#F2E6C4');
      cut(P_rr(100, 1180, 880, 160, 30), P.royal, { shadow: 0.6, edge: 4 }); cut(P_rr(130, 1100, 220, 110, 40), '#F7EFDC', { shadow: 0.4, edge: 3 });
      ctx.save(); ctx.translate(540, 1150); ctx.rotate(-Math.PI / 2); person({ x: 0, y: 260, h: 480, arm: 80, top: P.wine, glow: 0.9 }); ctx.restore();
      K.ribbon('REELS AT NIGHT', 540, 1600, R2(seg(lt, d * 0.4, d * 0.7)), 90);
    } });
    add({ id: 'S03b', at: mid, cam: [540, 960], zoom: 0.16, note: 'close phone: Reels screen, the lines+hearts icon top right pulses, a hand taps it: TOP RIGHT', draw(lt, d, t) {
      dayPage(9);
      phoneBig(540, 980, 1.15 * R2(seg(lt, 0.02, 0.18)), 0.02, () => { cut(P_rr(-186, -370, 372, 740, 0), P.forest, { shadow: 0, edge: 0 }); circle(0, 60, 90, P.gold);
        algoIcon(120, -290, 0.42 * (1 + 0.12 * Math.sin(t * 8)) * R2(seg(lt, d * 0.15, d * 0.3)), Math.sin(t * 3) * 0.5); });
      hand(lerp(900, 720, eio(seg(lt, d * 0.35, d * 0.55))), lerp(900, 720, eio(seg(lt, d * 0.35, d * 0.55))), 0.9, -0.6, true);
      bigMark('↗', 860, 360, R2(seg(lt, d * 0.25, d * 0.4)), 0, P.crimson, 160);
      K.ribbon('TOP RIGHT', 540, 1620, R2(seg(lt, d * 0.55, d * 0.8)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.4 }); cue(st + d3 * 0.45 * 0.45, 'slam', { gain: 0.6 }); cue(mid, 'whoosh'); cue(mid + d3 * 0.55 * 0.2, 'pop', { gain: 0.5 }); cue(mid + d3 * 0.55 * 0.55, 'tock', { gain: 0.8 }); cue(mid + d3 * 0.55 * 0.6, 'slam', { gain: 0.6 }); }

  // 4 · a short summary of what you've been into, and below it your topics list
  { const st = cs(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.14, note: 'AI SUMMARY slip; the summary card writes itself; three topic rows drop in below: YOUR TOPICS', draw(lt, d, t) {
      dayPage(10);
      K.slip('AI SUMMARY', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 66);
      summaryCard(540, 560, R2(seg(lt, d * 0.05, d * 0.2)), -0.02, seg(lt, d * 0.15, d * 0.45));
      [['Cooking', 860], ['Cricket', 1010], ['Fitness', 1160]].forEach(([w, y], k) => topicRow(w, 540, y, R2(seg(lt, d * (0.45 + k * 0.08), d * (0.57 + k * 0.08)))));
      K.ribbon('YOUR TOPICS', 540, 1500, R2(seg(lt, d * 0.7, d * 0.9)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(4) * 0.15, 'slide', { gain: 0.4, dur: 1 }); [0.45, 0.53, 0.61].forEach((a) => cue(st + len(4) * a, 'plop', { gain: 0.5 })); cue(st + len(4) * 0.72, 'slam', { gain: 0.7 }); }

  // 5 · game changer: more or less of a topic; type in one that isn't listed
  { const st = cs(5), d5 = len(5), mid = st + d5 * 0.5;
    add({ id: 'S05a', at: st, cam: [540, 960], zoom: 0.14, note: 'GAME CHANGER slip, topic rows get MORE (green) / LESS (grey) toggles tapped one by one: MORE OR LESS', draw(lt, d, t) {
      nightPage(12);
      K.slip('GAME CHANGER', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      [['Cooking', 600, 1], ['Cricket', 800, -1], ['Fitness', 1000, 1]].forEach(([w, y, st2], k) => topicRow(w, 540, y, R2(seg(lt, 0.05 + k * 0.05, 0.2 + k * 0.05)), lt > d * (0.25 + k * 0.15) ? st2 : 0));
      K.ribbon('MORE OR LESS', 540, 1400, R2(seg(lt, d * 0.65, d * 0.85)), 96);
    } });
    add({ id: 'S05b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a search field types "Street food" letter by letter, a + ADD button, the new row drops in: + NEW TOPIC', draw(lt, d, t) {
      dayPage(13);
      const word = 'Street food', n = Math.floor(word.length * seg(lt, d * 0.1, d * 0.5));
      cut(P_rr(-330 + 540, 540, 660, 130, 65), '#FFFBF0', { shadow: 0.5, edge: 3 }); ctx.font = '700 60px Caladea'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = P.ink; ctx.fillText(word.slice(0, n) + (Math.sin(t * 10) > 0 ? '|' : ''), 260, 608);
      hand(560, lerp(1300, 1000, eio(seg(lt, d * 0.05, d * 0.2))), 0.8, 0, true);
      topicRow('Street food', 540, 900, R2(seg(lt, d * 0.55, d * 0.7)), lt > d * 0.62 ? 1 : 0);
      bigMark('+', 920, 620, R2(seg(lt, d * 0.5, d * 0.6)), 0, P.crimson, 180);
      K.ribbon('+ NEW TOPIC', 540, 1500, R2(seg(lt, d * 0.65, d * 0.85)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.25, 0.4, 0.55].forEach((a) => cue(st + d5 * 0.5 * a, 'tock', { gain: 0.6 })); cue(st + d5 * 0.5 * 0.65, 'slam', { gain: 0.6 }); cue(mid, 'whoosh'); [0.15, 0.25, 0.35, 0.45].forEach((a) => cue(mid + d5 * 0.5 * a, 'tock', { gain: 0.3 })); cue(mid + d5 * 0.5 * 0.55, 'pop', { gain: 0.8 }); cue(mid + d5 * 0.5 * 0.65, 'slam', { gain: 0.7 }); }

  // 6 · craziest: share the summary to your Story
  { const st = cs(6);
    add({ id: 'S06', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip, the summary card flies (dashed route) into a Story ring on a phone; small friends react with hearts: ON YOUR STORY', draw(lt, d, t) {
      nightPage(14);
      K.slip('CRAZIEST PART', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      phoneBig(720, 1000, 0.85 * R2(seg(lt, 0.05, 0.2)), 0.04, () => { cut(P_rr(-186, -370, 372, 740, 0), M.screen, { shadow: 0, edge: 0 }); ctx.lineWidth = 12; ctx.strokeStyle = P.crimson; ctx.beginPath(); ctx.arc(-120, -300, 44, 0, TAU); ctx.stroke(); circle(-120, -300, 32, P.skin);
        if (lt > d * 0.6) summaryCard(0, 0, 0.5, 0, 1); });
      const f = eio(seg(lt, d * 0.25, d * 0.6)); if (f < 1) summaryCard(lerp(330, 720, f), lerp(600, 1000, f), lerp(0.7, 0.4, f) * R2(seg(lt, 0.05, 0.2)), -0.05 * (1 - f), 1);
      K.dashedRoute([[300, 760], [520, 820], [680, 900]], eio(seg(lt, d * 0.2, d * 0.45)));
      [heart(240, 1250, 2.4 * R2(seg(lt, d * 0.65, d * 0.75))), heart(360, 1150, 1.8 * R2(seg(lt, d * 0.7, d * 0.8)))];
      K.ribbon('ON YOUR STORY', 540, 1620, R2(seg(lt, d * 0.7, d * 0.88)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(6) * 0.25, 'zip', { gain: 0.6 }); cue(st + len(6) * 0.6, 'slam', { gain: 0.7 }); cue(st + len(6) * 0.68, 'sparkle', { gain: 0.5 }); }

  // 7 · for creators: viewers now choose which topics they see more of
  { const st = cs(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.14, note: 'FOR CREATORS slip: a creator figure left holding a reel card; viewers on the right each hold a topic slip; a dashed route reaches only the matching ones: VIEWERS CHOOSE', draw(lt, d, t) {
      dayPage(15);
      K.slip('FOR CREATORS', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      person({ x: 220, y: 1250, h: 500, arm: 70, top: P.forest, phone: false });
      postCard(330, 760, 0.5 * R2(seg(lt, 0.08, 0.22)), -0.06);
      [['COOKING', 760, 680, 1], ['CRICKET', 760, 1000, 0], ['COOKING', 760, 1320, 1]].forEach(([w, x, y, ok], k) => { const s = R2(seg(lt, d * (0.15 + k * 0.08), d * (0.27 + k * 0.08)));
        person({ x: x + 170, y: y + 120, h: 230 * s || 0.01, arm: 60, top: TILE[k], glow: ok ? 0.9 : 0 }); K.slip(w, x - 40, y, s, (k - 1) * 0.04, 46);
        if (ok) K.dashedRoute([[420, 760], [600, (760 + y) / 2], [700, y]], eio(seg(lt, d * (0.45 + k * 0.05), d * (0.65 + k * 0.05)))); });
      K.ribbon('VIEWERS CHOOSE', 540, 1650, R2(seg(lt, d * 0.65, d * 0.85)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.15, 0.23, 0.31].forEach((a) => cue(st + len(7) * a, 'plop', { gain: 0.5 })); cue(st + len(7) * 0.45, 'zip', { gain: 0.4 }); cue(st + len(7) * 0.55, 'zip', { gain: 0.4 }); cue(st + len(7) * 0.68, 'slam', { gain: 0.8 }); }

  // 8 · step 1: open your own, add your niche topics, see that niche's trends
  { const st = cs(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.14, note: '1 ADD YOUR NICHE card, the icon, a topic row FITNESS gets MORE, then trend cards fan out with a rising arrow: SEE TRENDS', draw(lt, d, t) {
      room(18);
      rankCard(1, 'ADD YOUR NICHE', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 720);
      algoIcon(230, 560, 0.9 * R2(seg(lt, d * 0.05, d * 0.18)), Math.sin(t * 3) * 0.5);
      topicRow('My niche', 620, 560, 0.75 * R2(seg(lt, d * 0.15, d * 0.3)), lt > d * 0.35 ? 1 : 0);
      for (let k = 0; k < 3; k++) postCard(260 + k * 280, 1000, 0.6 * R2(seg(lt, d * (0.45 + k * 0.06), d * (0.57 + k * 0.06))), (k - 1) * 0.06, 0);
      bigMark('↑', 920, 820, R2(seg(lt, d * 0.65, d * 0.75)), 0, P.crimson, 180);
      K.ribbon('SEE TRENDS', 540, 1380, R2(seg(lt, d * 0.7, d * 0.88)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(8) * 0.08, 'pop', { gain: 0.5 }); cue(st + len(8) * 0.35, 'tock', { gain: 0.7 }); [0.45, 0.51, 0.57].forEach((a) => cue(st + len(8) * a, 'plop', { gain: 0.5 })); cue(st + len(8) * 0.7, 'slam', { gain: 0.7 }); }

  // 9 · step 2: every reel on one clear topic
  { const st = cs(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '2 ONE CLEAR TOPIC card: a messy reel card with 4 jumbled slips gets struck; a clean reel card with ONE slip gets a tick: ONE TOPIC', draw(lt, d, t) {
      dayPage(19);
      rankCard(2, 'ONE CLEAR TOPIC', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 720);
      postCard(280, 800, 0.8 * R2(seg(lt, d * 0.05, d * 0.18)), -0.06);
      [['FOOD', 160, 560], ['GYM', 400, 600], ['TRAVEL', 180, 1060], ['MEMES', 410, 1020]].forEach(([w, x, y], k) => K.slip(w, x, y, R2(seg(lt, d * (0.12 + k * 0.04), d * (0.22 + k * 0.04))), (k % 2 ? 0.12 : -0.12), 40));
      bigMark('✗', 280, 1300, R2(seg(lt, d * 0.35, d * 0.48)), 0, P.crimson, 160);
      postCard(800, 800, 0.8 * R2(seg(lt, d * 0.45, d * 0.58)), 0.05, seg(lt, d * 0.7, d * 0.8));
      K.slip('FOOD', 800, 560, R2(seg(lt, d * 0.55, d * 0.65)), 0.03, 56);
      bigMark('✓', 800, 1300, R2(seg(lt, d * 0.65, d * 0.75)), 0, P.forest, 160);
      K.ribbon('ONE TOPIC', 540, 1620, R2(seg(lt, d * 0.72, d * 0.9)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); [0.12, 0.16, 0.2, 0.24].forEach((a) => cue(st + len(9) * a, 'plop', { gain: 0.4 })); cue(st + len(9) * 0.38, 'thud', { gain: 0.6 }); cue(st + len(9) * 0.5, 'pop', { gain: 0.5 }); cue(st + len(9) * 0.68, 'slam', { gain: 0.7 }); }

  // 10 · step 3: post your summary to Story, ask followers what theirs says
  { const st = cs(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: '3 SHARE + ASK card, a story phone with the summary and a "Yours?" bubble; replies pop as small summary cards from followers', draw(lt, d, t) {
      nightPage(20);
      rankCard(3, 'SHARE + ASK', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 640);
      phoneBig(360, 980, 0.85 * R2(seg(lt, 0.05, 0.2)), -0.03, () => { cut(P_rr(-186, -370, 372, 740, 0), M.screen, { shadow: 0, edge: 0 }); summaryCard(0, -120, 0.52, 0, 1); });
      bubble('Yours?', 360, 1170, R2(seg(lt, d * 0.25, d * 0.38)), true, 64);
      [[810, 620], [840, 950], [800, 1280]].forEach(([x, y], k) => summaryCard(x, y, 0.38 * R2(seg(lt, d * (0.45 + k * 0.08), d * (0.57 + k * 0.08))), (k - 1) * 0.06, 1));
      K.ribbon('REPLIES', 540, 1620, R2(seg(lt, d * 0.72, d * 0.9)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(10) * 0.28, 'pop', { gain: 0.6 }); [0.45, 0.53, 0.61].forEach((a) => cue(st + len(10) * a, 'plop', { gain: 0.5 })); cue(st + len(10) * 0.72, 'slam', { gain: 0.7 }); }

  // 11 · loop: the algorithm used to choose for you; now you choose the algorithm
  { const st = cs(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: 'split: left the icon big, an arrow to a small figure (BEFORE: IT CHOSE); right a figure holding the icon (NOW: YOU CHOOSE), hearts slide', draw(lt, d, t) {
      nightPage(1);
      line([[540, 450], [540, 1500]], 'rgba(247,239,220,0.35)', 6);
      algoIcon(270, 640, 0.9 * R2(seg(lt, 0.02, 0.18)), 0);
      person({ x: 270, y: 1260, h: 300 * R2(seg(lt, d * 0.1, d * 0.22)) || 0.01, arm: 60, top: P.stone, glow: 0.4 });
      bigMark('↓', 270, 880, R2(seg(lt, d * 0.12, d * 0.25)), 0, P.gold, 120);
      K.slip('BEFORE', 270, 1420, R2(seg(lt, d * 0.2, d * 0.32)), -0.04, 56);
      person({ x: 810, y: 1260, h: 460 * R2(seg(lt, d * 0.45, d * 0.6)) || 0.01, arm: 120, top: P.crimson, phone: false });
      algoIcon(870, 640, 0.9 * R2(seg(lt, d * 0.5, d * 0.62)), Math.sin(t * 4) * 0.6);
      K.ribbon('NOW YOU CHOOSE', 540, 1620, R2(seg(lt, d * 0.65, d * 0.85)), 70);
    } });
    cue(st, 'whoosh'); cue(st + len(11) * 0.1, 'pop', { gain: 0.6 }); cue(st + len(11) * 0.25, 'slam', { gain: 0.6 }); cue(st + len(11) * 0.5, 'pop', { gain: 0.6 }); cue(st + len(11) * 0.7, 'slam', { gain: 0.9 }); }

  // 12 · follow + send to the friend whose feed is "ruined"
  { const st = cs(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, the algorithm icon flies to a friend with a phone, handle slip', draw(lt, d, t) {
      dayPage(20); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 60, dir: -1, top: P.wine, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      const f = eio(seg(lt, d * 0.4, d * 0.8)); if (f > 0 && f < 1) algoIcon(lerp(200, 640, f), lerp(1250, 1150, f) - Math.sin(f * Math.PI) * 120, 0.5, f);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(12) * 0.5, 'zip', { gain: 0.4 }); cue(st + len(12) * 0.8, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
