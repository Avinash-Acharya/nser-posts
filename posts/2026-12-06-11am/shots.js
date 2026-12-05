// 6 Dec 11am: WATCH TIME: WHY THE FIRST 3 SECONDS MATTER (Instagram's own words). Paper style.
// Facts (opened 5 Dec 2026): Instagram, "Instagram Ranking Explained" (about.instagram.com, 31 May 2023): for Reels, "The most
// important predictions we make are how likely you are to reshare a reel, watch a reel all the way through, like it...".
// Instagram for Creators, "Helping creators of all sizes break through" (26 Feb 2025): "Signals include user activity like watch
// time, retention, shares, likes, and comments."; "your reel is initially recommended and shown to a small audience of people we
// think will enjoy it"; "the best-performing reels are then shown to a slightly wider audience"; "Start with a compelling hook in
// the first 3 seconds"; "monitor your View Rate within Insights to understand what percentage of people continue to watch after
// the first 3 seconds". The Hyderabad cooking creator is a generic invented example. No real person's likeness, no logos.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, postCard, bigMark, rankCard, clock, hand, magnifier, pin, indiaMap, geo, CITY, retention, fishHook, strike, pot } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

/** a reel progress bar inside a phone screen (p 0..1 = how much was watched) */
function progress(p, y = 330) { cut(P_rr(-160, y - 8, 320, 16, 8), 'rgba(247,239,220,0.3)', { shadow: 0, edge: 0 }); if (p > 0) cut(P_rr(-160, y - 8, 320 * clamp(p), 16, 8), P.crimson, { shadow: 0, edge: 0 }); }
/** a big play triangle on a screen */
function play(s) { if (s <= 0) return; ctx.save(); ctx.scale(s, s); cut(P_poly([[-50, -70], [80, 0], [-50, 70]]), '#F7EFDC', { shadow: 0.3, edge: 3 }); ctx.restore(); }
/** an up-swipe arrow (scroll away) */
function swipeUp(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_poly([[-30, 120], [30, 120], [30, -40], [80, -40], [0, -140], [-80, -40], [-30, -40]]), P.crimson, { shadow: 0.5, edge: 4 }); ctx.restore(); }
/** a small paper chip with a word (signals list) */
function chip(text, x, y, s, col = '#FFFBF0', fg = P.ink) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.font = '700 76px Caladea';
  const w = ctx.measureText(text).width + 120; cut(P_rr(-w / 2, -66, w, 132, 66), col, { shadow: 0.5, edge: 3 }); K.label(text, 0, 4, 76, fg); ctx.restore(); }
/** inside a phone: a cooking reel frame (a pot on a stove) */
function cookScreen(t) { cut(P_rr(-186, -370, 372, 740, 0), P.forest, { shadow: 0, edge: 0 }); pot(0, 120, 0.9, t); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · views come, but people scroll away in 2 seconds? the real game is watch time
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.55;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.1, note: 'night: a phone plays a reel, progress bar barely moves, a big up-swipe arrow: gold 2 SEC + GONE', draw(lt, d, t) {
      nightPage(2);
      phoneBig(540, 960, 1.05 * R2(seg(lt, 0.02, 0.2)), -0.03, () => { cookScreen(t); progress(seg(lt, d * 0.1, d * 0.45) * 0.08); });
      swipeUp(880, lerp(1300, 900, eio(seg(lt, d * 0.45, d * 0.7))), R2(seg(lt, d * 0.4, d * 0.55)));
      bigMark('2 SEC', 540, 330, R2(seg(lt, d * 0.25, d * 0.4)), -0.04, P.gold, 170);
      K.ribbon('SCROLLED AWAY', 540, 1620, R2(seg(lt, d * 0.6, d * 0.85)), 80);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a clock spins over the phone; crimson WATCH TIME ribbon', draw(lt, d, t) {
      dayPage(4);
      phoneBig(540, 1000, 0.9, 0.02, () => { cookScreen(t); progress(0.2 + 0.8 * eio(seg(lt, d * 0.1, d * 0.9))); });
      clock(830, 520, 0.9 * R2(seg(lt, 0.05, 0.25)), t * 3);
      K.ribbon('WATCH TIME', 540, 1620, R2(seg(lt, d * 0.3, d * 0.6)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d0 * 0.55 * 0.3, 'slam', { gain: 0.6 }); cue(st + d0 * 0.55 * 0.5, 'zip', { gain: 0.6 }); cue(mid, 'whoosh'); cue(mid + 0.15, 'tock', { gain: 0.5 }); cue(mid + d0 * 0.45 * 0.35, 'slam', { gain: 0.8 }); }

  // 1 · simply put: Instagram says watch time, retention, shares, likes, comments are signals
  { const st = cs(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip, INSTAGRAM SAYS slip, five chips pop one by one (WATCH TIME crimson first): SIGNALS ribbon', draw(lt, d, t) {
      dayPage(5);
      K.slip('SIMPLY PUT', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      K.slip('INSTAGRAM SAYS', 540, 400, R2(seg(lt, d * 0.08, d * 0.2)), 0.03, 56);
      [['WATCH TIME', 540, 620, P.crimson, '#F7EFDC'], ['RETENTION', 540, 800], ['SHARES', 290, 980], ['LIKES', 800, 980], ['COMMENTS', 540, 1160]].forEach(([w, x, y, c, f], k) =>
        chip(w, x, y, R2(seg(lt, d * (0.2 + k * 0.1), d * (0.3 + k * 0.1))), c, f));
      K.ribbon('= SIGNALS', 540, 1500, R2(seg(lt, d * 0.75, d * 0.92)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.2, 0.3, 0.4, 0.5, 0.6].forEach((a) => cue(st + len(1) * a, 'plop', { gain: 0.5 })); cue(st + len(1) * 0.75, 'slam', { gain: 0.7 }); }

  // 2 · top predictions: will you reshare it, watch it all the way through, like it
  { const st = cs(2), d2 = len(2), mid = st + d2 * 0.45;
    add({ id: 'S02a', at: st, cam: [540, 960], zoom: 0.12, note: 'a paper page "RANKING EXPLAINED" with a magnifier, gold 2023 slip: MOST IMPORTANT', draw(lt, d, t) {
      room(6);
      const s = R2(seg(lt, 0.02, 0.2)); if (s > 0) { ctx.save(); ctx.translate(540, 900); ctx.rotate(-0.03); ctx.scale(s, s);
        cut(P_rr(-300, -380, 600, 760, 18), '#FFFBF0'); K.label('RANKING', 0, -280, 64, P.ink); K.label('EXPLAINED', 0, -200, 64, P.ink);
        for (let k = 0; k < 6; k++) line([[-220, -80 + k * 70], [k === 2 ? 220 : 160, -80 + k * 70]], k === 2 ? P.crimson : 'rgba(62,44,30,0.3)', 14); ctx.restore(); }
      magnifier(lerp(820, 700, eio(seg(lt, d * 0.3, d * 0.7))), 920, 0.9 * R2(seg(lt, d * 0.25, d * 0.4)));
      K.slip('2023', 220, 430, R2(seg(lt, d * 0.35, d * 0.5)), -0.06, 70);
      K.ribbon('MOST IMPORTANT', 540, 1600, R2(seg(lt, d * 0.55, d * 0.85)), 84);
    } });
    add({ id: 'S02b', at: mid, cam: [540, 960], zoom: 0.16, note: 'rankCards 1 RESHARE, 2 WATCH TO END (crimson tick), 3 LIKE drop in one by one', draw(lt, d, t) {
      dayPage(7);
      [['RESHARE', 560], ['WATCH TO END', 1000], ['LIKE', 1440]].forEach(([w, y], k) => rankCard(k + 1, w, 540, y - 180, R2(seg(lt, d * (0.05 + k * 0.22), d * (0.2 + k * 0.22))), (k - 1) * 0.02, 720));
      bigMark('✓', 930, 820, R2(seg(lt, d * 0.4, d * 0.55)), 0.1, P.crimson, 160);
      K.slip('PREDICTIONS', 540, 220, R2(seg(lt, 0.02, 0.18)), -0.03, 64);
      K.ribbon('FULL WATCH', 540, 1640, R2(seg(lt, d * 0.7, d * 0.9)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d2 * 0.45 * 0.3, 'slide', { gain: 0.4, dur: 0.7 }); cue(st + d2 * 0.45 * 0.55, 'slam', { gain: 0.6 }); cue(mid, 'whoosh'); [0.05, 0.27, 0.49].forEach((a) => cue(mid + d2 * 0.55 * a, 'pop', { gain: 0.6 })); cue(mid + d2 * 0.55 * 0.4, 'tock', { gain: 0.6 }); cue(mid + d2 * 0.55 * 0.7, 'slam', { gain: 0.7 }); }

  // 3 · you: cooking creator in Hyderabad, first 10 seconds just intro
  { const st = cs(3), d3 = len(3), mid = st + d3 * 0.45;
    add({ id: 'S03a', at: st, cam: [540, 960], zoom: 0.12, note: 'YOU slip, India map, pin on Hyderabad: COOKING · HYDERABAD', draw(lt, d, t) {
      dayPage(8);
      K.slip('YOU', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      indiaMap(3); const [hx, hy] = geo(...CITY.HYDERABAD);
      pin(hx, hy, R2(seg(lt, d * 0.3, d * 0.45)));
      K.slip('COOKING · HYDERABAD', 540, 1600, R2(seg(lt, d * 0.5, d * 0.7)), 0.03, 56);
    } });
    add({ id: 'S03b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a creator figure at a pot talks into a ring of bubbles "Hi guys..." while a gold 10 SEC timer ticks: INTRO', draw(lt, d, t) {
      room(9);
      person({ x: 360, y: 1380, h: 560, arm: 70, top: P.wine, phone: false });
      pot(700, 1300, 1.1 * R2(seg(lt, 0.05, 0.2)), t);
      bubble('Hi guys...', 500, 650, R2(seg(lt, d * 0.15, d * 0.3)), false, 60);
      bubble('so today...', 620, 820, R2(seg(lt, d * 0.35, d * 0.5)), true, 52);
      bigMark('10 SEC', 700, 400, R2(seg(lt, d * 0.5, d * 0.65)), 0.06, P.gold, 150);
      K.ribbon('JUST INTRO', 540, 1640, R2(seg(lt, d * 0.62, d * 0.85)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.4 }); cue(st + d3 * 0.45 * 0.4, 'plop', { gain: 0.6 }); cue(mid, 'whoosh'); cue(mid + d3 * 0.55 * 0.15, 'pop', { gain: 0.5 }); cue(mid + d3 * 0.55 * 0.35, 'pop', { gain: 0.5 }); cue(mid + d3 * 0.55 * 0.5, 'slam', { gain: 0.6 }); }

  // 4 · people leave before second 3; Instagram gets the signal nobody stayed
  { const st = cs(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.16, note: 'retention chart draws, crashes in 0-3s (highlighted); small viewers walk off left; NOBODY STAYED', draw(lt, d, t) {
      dayPage(10);
      retention(140, 330, 800, 640, eio(seg(lt, d * 0.05, d * 0.5)), 0.8, seg(lt, d * 0.35, d * 0.5));
      for (let k = 0; k < 4; k++) { const f = eio(seg(lt, d * (0.3 + k * 0.05), d * (0.7 + k * 0.05)));
        person({ x: lerp(300 + k * 160, -200, f), y: 1450, h: 260, arm: 40, dir: -1, top: [P.sea, P.forest, P.royal, P.sepia][k], walk: t * 8 + k, phone: false }); }
      K.ribbon('NOBODY STAYED', 540, 1660, R2(seg(lt, d * 0.6, d * 0.85)), 86);
    } });
    cue(st, 'whoosh'); cue(st + len(4) * 0.1, 'slide', { gain: 0.4, dur: 1 }); cue(st + len(4) * 0.4, 'thud', { gain: 0.7 }); cue(st + len(4) * 0.65, 'slam', { gain: 0.7 }); }

  // 5 · game changer: first shown to a small group of non-followers, then wider if it does well
  { const st = cs(5), d5 = len(5), mid = st + d5 * 0.45;
    add({ id: 'S05a', at: st, cam: [540, 960], zoom: 0.14, note: 'GAME CHANGER slip, a reel card in the middle, dashed routes to a small ring of 4 figures: NON-FOLLOWERS', draw(lt, d, t) {
      nightPage(12);
      K.slip('GAME CHANGER', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      postCard(540, 760, 0.8 * R2(seg(lt, 0.05, 0.2)), 0);
      [[200, 1400], [420, 1460], [660, 1460], [880, 1400]].forEach(([x, y], k) => { K.dashedRoute([[540, 1000], [x, y - 280]], eio(seg(lt, d * (0.25 + k * 0.05), d * (0.45 + k * 0.05))));
        person({ x, y, h: 260 * R2(seg(lt, d * (0.35 + k * 0.05), d * (0.48 + k * 0.05))) || 0.01, arm: 60, top: TILE[k], glow: 0.8 }); });
      K.ribbon('SMALL TEST', 540, 1660, R2(seg(lt, d * 0.6, d * 0.85)), 90);
    } });
    add({ id: 'S05b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a tick, then the crowd grows ring by ring (more figures pop): WIDER AUDIENCE', draw(lt, d, t) {
      dayPage(13);
      postCard(540, 560, 0.6, 0, seg(lt, d * 0.05, d * 0.2));
      bigMark('✓', 800, 430, R2(seg(lt, d * 0.05, d * 0.2)), 0.1, P.forest, 150);
      for (let r = 0; r < 3; r++) for (let k = 0; k < 4 + r * 2; k++) { const n = 4 + r * 2, x = 540 + (k - (n - 1) / 2) * (200 - r * 30), y = 1000 + r * 180;
        person({ x, y, h: (170 + r * 20) * R2(seg(lt, d * (0.15 + r * 0.15 + k * 0.02), d * (0.28 + r * 0.15 + k * 0.02))) || 0.01, arm: 60, top: TILE[(k + r) % 4], glow: 0.8 }); }
      K.ribbon('WIDER AUDIENCE', 540, 1660, R2(seg(lt, d * 0.62, d * 0.85)), 84);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.25, 0.3, 0.35, 0.4].forEach((a) => cue(st + d5 * 0.45 * a, 'zip', { gain: 0.3 })); cue(st + d5 * 0.45 * 0.6, 'slam', { gain: 0.6 }); cue(mid, 'whoosh'); cue(mid + 0.2, 'tock', { gain: 0.6 }); [0.2, 0.35, 0.5].forEach((a) => cue(mid + d5 * 0.55 * a, 'plop', { gain: 0.5 })); cue(mid + d5 * 0.55 * 0.62, 'slam', { gain: 0.8 }); }

  // 6 · craziest: Insights shows View Rate, how many keep watching after 3 seconds
  { const st = cs(6), d6 = len(6), mid = st + d6 * 0.45;
    add({ id: 'S06a', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip, a phone opens an INSIGHTS screen with a bar: VIEW RATE slip', draw(lt, d, t) {
      nightPage(14);
      K.slip('CRAZIEST PART', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      phoneBig(540, 980, 1.0 * R2(seg(lt, 0.05, 0.22)), 0.02, () => { cut(P_rr(-186, -370, 372, 740, 0), '#FFFBF0', { shadow: 0, edge: 0 });
        K.label('INSIGHTS', 0, -290, 46, P.ink); for (let k = 0; k < 3; k++) { cut(P_rr(-150, -180 + k * 150, 300 * [0.8, 0.55, 0.35][k] * eio(seg(lt, d * (0.3 + k * 0.08), d * (0.5 + k * 0.08))) + 1, 60, 10), k === 0 ? P.crimson : P.sea, { shadow: 0, edge: 2 }); } });
      K.slip('VIEW RATE', 540, 1620, R2(seg(lt, d * 0.55, d * 0.75)), 0.03, 80);
    } });
    add({ id: 'S06b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a 3 SEC line on a timeline; figures past it stay (crimson), rest fade: STILL WATCHING', draw(lt, d, t) {
      dayPage(15);
      bigMark('3 SEC', 540, 420, R2(seg(lt, 0.02, 0.2)), -0.03, P.gold, 170);
      line([[540, 620], [540, 1400]], P.crimson, 10 * R2(seg(lt, d * 0.1, d * 0.25)));
      for (let k = 0; k < 6; k++) { const left = k < 3, x = left ? 160 + k * 120 : 660 + (k - 3) * 140;
        ctx.save(); ctx.globalAlpha = left ? 1 - 0.7 * seg(lt, d * 0.4, d * 0.6) : 1; person({ x, y: 1350, h: 340 * R2(seg(lt, d * (0.1 + k * 0.04), d * (0.22 + k * 0.04))) || 0.01, arm: 60, top: left ? P.stone : P.crimson, glow: left ? 0 : 0.9 }); ctx.restore(); }
      K.ribbon('STILL WATCHING?', 540, 1640, R2(seg(lt, d * 0.55, d * 0.8)), 84);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.3, 0.38, 0.46].forEach((a) => cue(st + d6 * 0.45 * a, 'slide', { gain: 0.3, dur: 0.4 })); cue(st + d6 * 0.45 * 0.6, 'slam', { gain: 0.6 }); cue(mid, 'whoosh'); cue(mid + 0.2, 'slam', { gain: 0.6 }); cue(mid + d6 * 0.55 * 0.6, 'slam', { gain: 0.7 }); }

  // 7 · step 1: a straight hook in 3 seconds; no intro, result first
  { const st = cs(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.14, note: '1 HOOK IN 3 SEC card, a fish hook drops, "INTRO" slip struck out, finished dish (pot) shown first: RESULT FIRST', draw(lt, d, t) {
      dayPage(16);
      rankCard(1, 'HOOK IN 3 SEC', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 680);
      fishHook(300, lerp(380, 760, eio(seg(lt, d * 0.1, d * 0.3))), 1.0, 300);
      K.slip('INTRO', 300, 1040, R2(seg(lt, d * 0.3, d * 0.42)), -0.04, 70); strike(180, 1060, 240, seg(lt, d * 0.42, d * 0.55));
      pot(760, 1050, 1.1 * R2(seg(lt, d * 0.5, d * 0.65)), t);
      K.ribbon('RESULT FIRST', 540, 1600, R2(seg(lt, d * 0.65, d * 0.85)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(7) * 0.15, 'slide', { gain: 0.4, dur: 0.6 }); cue(st + len(7) * 0.45, 'zip', { gain: 0.6 }); cue(st + len(7) * 0.55, 'pop', { gain: 0.6 }); cue(st + len(7) * 0.7, 'slam', { gain: 0.7 }); }

  // 8 · step 2: check View Rate after every reel, make more of what holds
  { const st = cs(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.14, note: '2 CHECK VIEW RATE card, three reel cards with % slips; magnifier picks the best (crimson): MAKE MORE ×3 copies pop', draw(lt, d, t) {
      room(18);
      rankCard(2, 'CHECK VIEW RATE', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 720);
      [[230, 'LOW'], [540, 'HIGH'], [850, 'LOW']].forEach(([x, w], k) => { postCard(x, 760, 0.65 * R2(seg(lt, d * (0.08 + k * 0.06), d * (0.2 + k * 0.06))), (k - 1) * 0.05, k === 1 ? seg(lt, d * 0.45, d * 0.55) : 0);
        K.slip(w, x, 1000, R2(seg(lt, d * (0.25 + k * 0.05), d * (0.35 + k * 0.05))), (k - 1) * 0.05, 48); });
      magnifier(lerp(230, 540, eio(seg(lt, d * 0.3, d * 0.5))), 680, 0.6 * R2(seg(lt, d * 0.28, d * 0.36)));
      for (let k = 0; k < 3; k++) postCard(330 + k * 210, 1300, 0.42 * R2(seg(lt, d * (0.6 + k * 0.05), d * (0.7 + k * 0.05))), (k - 1) * 0.08, 1);
      K.ribbon('MAKE MORE', 540, 1650, R2(seg(lt, d * 0.7, d * 0.88)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); [0.08, 0.14, 0.2].forEach((a) => cue(st + len(8) * a, 'plop', { gain: 0.4 })); cue(st + len(8) * 0.3, 'slide', { gain: 0.4, dur: 0.6 }); cue(st + len(8) * 0.5, 'pop', { gain: 0.7 }); [0.6, 0.65, 0.7].forEach((a) => cue(st + len(8) * a, 'plop', { gain: 0.5 })); }

  // 9 · step 3: cut the extra seconds, only as long as the point
  { const st = cs(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '3 CUT EXTRA SECONDS card, a long film strip, scissors (two crossing blades) snip the tail, which falls: WATCH TO THE END', draw(lt, d, t) {
      dayPage(19);
      rankCard(3, 'CUT EXTRA SECONDS', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 760);
      const fall = eio(seg(lt, d * 0.45, d * 0.75));
      for (let k = 0; k < 7; k++) { const tail = k >= 4, s = R2(seg(lt, d * (0.05 + k * 0.03), d * (0.15 + k * 0.03))); if (s <= 0) continue;
        ctx.save(); ctx.translate(150 + k * 130, 800 + (tail ? fall * 900 : 0)); ctx.rotate(tail ? fall * (k - 3) * 0.3 : 0); ctx.scale(s, s);
        ctx.scale(1, 1.2); cut(P_rr(-60, -90, 120, 180, 8), tail ? P.stone : P.sepia, { shadow: 0.5, edge: 3 }); cut(P_rr(-40, -55, 80, 110, 6), tail ? '#D9CDB0' : P.sea, { shadow: 0, edge: 0 }); ctx.restore(); }
      const sc = R2(seg(lt, d * 0.25, d * 0.4)); if (sc > 0) { const o = 0.35 - 0.3 * seg(lt, d * 0.4, d * 0.48); ctx.save(); ctx.translate(725, 800); ctx.scale(sc, sc);
        [o, -o].forEach((r) => { ctx.save(); ctx.rotate(r); cut(P_poly([[0, -300], [26, -40], [26, 40], [-26, 40], [-26, -40]]), '#B9BEC4', { shadow: 0.5, edge: 3 });
          ctx.translate(0, 130); cut(P_circ(0, 0, 70), P.crimson, { shadow: 0.4, edge: 4 }); circle(0, 0, 36, '#F7EFDC'); ctx.restore(); }); ctx.restore(); }
      K.slip('SNIP', 725, 560, R2(seg(lt, d * 0.4, d * 0.5)), 0.06, 60);
      K.ribbon('TO THE END', 540, 1300, R2(seg(lt, d * 0.65, d * 0.85)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(9) * 0.1, 'slide', { gain: 0.4, dur: 0.6 }); cue(st + len(9) * 0.44, 'zip', { gain: 0.7 }); cue(st + len(9) * 0.6, 'thud', { gain: 0.6 }); cue(st + len(9) * 0.7, 'slam', { gain: 0.7 }); }

  // 10 · loop: two seconds is just a view, watched to the end is growth
  { const st = cs(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: 'split: left phone with tiny progress + 2 SEC = VIEW; right phone full progress + growing bars = GROWTH', draw(lt, d, t) {
      nightPage(1);
      line([[540, 450], [540, 1500]], 'rgba(247,239,220,0.35)', 6);
      phoneBig(270, 880, 0.6 * R2(seg(lt, 0.02, 0.18)), -0.04, () => { cookScreen(t); progress(0.1); });
      bigMark('2 SEC', 270, 1250, R2(seg(lt, d * 0.1, d * 0.25)), -0.04, P.gold, 110);
      K.slip('= VIEW', 270, 1430, R2(seg(lt, d * 0.2, d * 0.35)), -0.04, 60);
      phoneBig(810, 880, 0.6 * R2(seg(lt, d * 0.4, d * 0.55)), 0.04, () => { cookScreen(t); progress(eio(seg(lt, d * 0.5, d * 0.7))); });
      bigMark('END', 810, 1250, R2(seg(lt, d * 0.55, d * 0.7)), 0.04, P.gold, 110);
      K.ribbon('GROWTH', 810, 1440, R2(seg(lt, d * 0.7, d * 0.88)), 80);
    } });
    cue(st, 'whoosh'); cue(st + len(10) * 0.1, 'pop', { gain: 0.6 }); cue(st + len(10) * 0.25, 'slam', { gain: 0.6 }); cue(st + len(10) * 0.45, 'pop', { gain: 0.6 }); cue(st + len(10) * 0.72, 'slam', { gain: 0.9 }); }

  // 11 · follow + send to the friend with long intros
  { const st = cs(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, a reel card flies to a friend with a phone, handle slip', draw(lt, d, t) {
      dayPage(20); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 60, dir: -1, top: P.wine, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      const f = eio(seg(lt, d * 0.4, d * 0.8)); if (f > 0 && f < 1) postCard(lerp(200, 640, f), lerp(1250, 1150, f) - Math.sin(f * Math.PI) * 120, 0.4, f * 0.5);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(11) * 0.5, 'zip', { gain: 0.4 }); cue(st + len(11) * 0.8, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
const TILE = [P.sea, P.forest, P.wine, P.royal];
