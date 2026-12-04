// 5 Dec 11am: INSTAGRAM LIVE WITH A GUEST: GROW WITH A CO-HOST. Paper style.
// Facts (opened 4 Dec 2026): Instagram, "All about Instagram Live" (about.instagram.com, 22 Jul 2024): "You can choose to add up
// to 3 co-hosts to go live with you, but you must follow each other"; tap the "Add people" icon once you've started a live, search
// the username, tap Send Request; "schedule a live in advance so people can view the Live details and get reminders"; after the
// live you can "save it to your camera roll or share it as a reel on your profile". Instagram, "Doubling Up on Instagram Live with
// Live Rooms" (2 Mar 2021): "guests' followers can also be notified".
// The Jaipur fitness creator and the nutrition creator are generic invented examples. No real person's likeness, no logos.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, postCard, bigMark, rankCard, clock, hand, ringLight, magnifier, pin, indiaMap, geo, CITY } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

const TILE = [P.sea, P.forest, P.wine, P.royal];
/** a red LIVE pill */
function liveBadge(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-110, -42, 220, 84, 18), P.crimson, { shadow: 0.5, edge: 4 }); K.label('LIVE', 0, 4, 52, '#F7EFDC'); ctx.restore(); }
/** inside a phone screen: n faceless people in a split grid (n = 1..4), each tile scaled by f(k) */
function liveGrid(n, f = () => 1, cols = TILE) {
  const tiles = n === 1 ? [[0, 0, 372, 740]] : n === 2 ? [[0, -185, 372, 370], [0, 185, 372, 370]] : n === 3 ? [[0, -185, 372, 370], [-93, 185, 186, 370], [93, 185, 186, 370]] : [[-93, -185, 186, 370], [93, -185, 186, 370], [-93, 185, 186, 370], [93, 185, 186, 370]];
  tiles.forEach(([x, y, w, h], k) => { const s = typeof f === 'function' ? f(k) : f; if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cut(P_rr(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6, 8), cols[k % 4], { shadow: 0, edge: 2 });
    const r = Math.min(w, h) * 0.17; circle(0, -r * 0.6, r, P.skin); cut(P_rr(-r * 1.4, r * 0.7, r * 2.8, r * 2.4, r), k % 2 ? M.hoodie : M.hoodie2, { shadow: 0, edge: 2 }); ctx.restore(); });
}
/** a paper notification bell */
function bell(x, y, s, swing = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(swing); ctx.scale(s, s);
  cut(P_poly([[-90, 60], [-70, -40], [-40, -90], [0, -105], [40, -90], [70, -40], [90, 60], [110, 80], [-110, 80]]), P.gold, { shadow: 0.6, edge: 4 });
  circle(0, 100, 24, P.ink); circle(0, -110, 14, P.ink); ctx.restore(); }
/** a paper calendar page with a date and a time */
function calPage(x, y, s, top = 'SAT', mid = '7 PM') { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-180, -200, 360, 400, 18), '#FFFBF0'); cut(P_rr(-180, -200, 360, 110, 18), P.crimson, { shadow: 0, edge: 2 });
  K.label(top, 0, -140, 64, '#F7EFDC'); K.label(mid, 0, 40, 96, P.ink); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · going live alone, nobody comes? bring someone along
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.1, note: 'night room, a phone with one lonely person + LIVE badge, viewer count 0: ALONE?', draw(lt, d, t) {
      nightPage(2);
      phoneBig(540, 980, 1.1 * R2(seg(lt, 0.02, 0.2)), -0.03, () => { liveGrid(1); });
      liveBadge(540, 470, R2(seg(lt, d * 0.2, d * 0.35)));
      K.slip('0 VIEWERS', 540, 330, R2(seg(lt, d * 0.35, d * 0.5)), 0.05, 64);
      K.ribbon('ALONE?', 540, 1600, R2(seg(lt, d * 0.5, d * 0.8)), 100);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.16, note: 'the screen splits, a second person pops in: + GUEST', draw(lt, d, t) {
      dayPage(4);
      phoneBig(540, 980, 1.1, 0.02, () => { liveGrid(2, (k) => k === 0 ? 1 : R2(seg(lt, d * 0.1, d * 0.35))); });
      liveBadge(540, 470, 1);
      bigMark('+ GUEST', 540, 1600, R2(seg(lt, d * 0.4, d * 0.6)), -0.03, P.crimson, 150);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.4, 'tock', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.6, 'slam', { gain: 0.6 }); cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.2, 'pop', { gain: 0.8 }); cue(mid + d0 * 0.5 * 0.5, 'slam', { gain: 0.8 }); }

  // 1 · simply put: up to 3 co-hosts
  { const st = cs(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip, phone grid fills to 4 tiles one by one, gold UP TO 3 CO-HOSTS', draw(lt, d, t) {
      dayPage(5);
      K.slip('SIMPLY PUT', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      phoneBig(540, 950, 1.0 * R2(seg(lt, 0.05, 0.2)), 0, () => { liveGrid(4, (k) => k === 0 ? 1 : R2(seg(lt, d * (0.25 + k * 0.1), d * (0.35 + k * 0.1)))); });
      bigMark('+3', 880, 560, R2(seg(lt, d * 0.6, d * 0.75)), 0.08, P.gold, 200);
      K.ribbon('CO-HOSTS', 540, 1560, R2(seg(lt, d * 0.65, d * 0.85)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.35, 0.45, 0.55].forEach((a) => cue(st + len(1) * a, 'plop', { gain: 0.5 })); cue(st + len(1) * 0.65, 'slam', { gain: 0.7 }); }

  // 2 · per Instagram, guest's followers can get notified too
  { const st = cs(2);
    add({ id: 'S02', at: st, cam: [540, 960], zoom: 0.16, note: 'INSTAGRAM SAYS slip, a guest figure with a crowd of small phones; bells ring over them: GUEST\'S FOLLOWERS', draw(lt, d, t) {
      room(6);
      K.slip('INSTAGRAM SAYS', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 62);
      person({ x: 540, y: 1150, h: 520, arm: 60, top: P.wine, glow: 0.7 });
      for (let k = 0; k < 5; k++) { const x = 140 + k * 200, s = R2(seg(lt, d * (0.25 + k * 0.05), d * (0.37 + k * 0.05)));
        phoneBig(x, 1420, 0.25 * s, (k - 2) * 0.05, () => { cut(P_rr(-186, -370, 372, 740, 0), M.screen, { shadow: 0, edge: 0 }); });
        bell(x, 1250, 0.4 * R2(seg(lt, d * (0.45 + k * 0.05), d * (0.55 + k * 0.05))), Math.sin(t * 12 + k) * 0.2); }
      K.ribbon("GUEST'S FANS", 540, 1680, R2(seg(lt, d * 0.65, d * 0.85)), 80);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.45, 0.5, 0.55, 0.6, 0.65].forEach((a) => cue(st + len(2) * a, 'tock', { gain: 0.35 })); cue(st + len(2) * 0.7, 'slam', { gain: 0.6 }); }

  // 3 · you: fitness creator in Jaipur, live Q&A with a nutrition creator
  { const st = cs(3), d3 = len(3), mid = st + d3 * 0.45;
    add({ id: 'S03a', at: st, cam: [540, 960], zoom: 0.12, note: 'YOU slip, India map with a pin on Jaipur, FITNESS · JAIPUR', draw(lt, d, t) {
      dayPage(8);
      K.slip('YOU', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      indiaMap(3); const [jx, jy] = geo(...CITY.JAIPUR);
      pin(jx, jy, R2(seg(lt, d * 0.3, d * 0.45)));
      K.slip('FITNESS · JAIPUR', 540, 1600, R2(seg(lt, d * 0.5, d * 0.7)), 0.03, 58);
    } });
    add({ id: 'S03b', at: mid, cam: [540, 960], zoom: 0.16, note: 'phone split: you (dumbbell slip) + nutrition guest (bowl): LIVE Q&A with question bubbles', draw(lt, d, t) {
      nightPage(9);
      phoneBig(540, 950, 1.05 * R2(seg(lt, 0.02, 0.18)), 0.02, () => { liveGrid(2, 1, [P.forest, P.wine]); });
      liveBadge(540, 470, R2(seg(lt, d * 0.1, d * 0.25)));
      K.slip('FITNESS', 170, 760, R2(seg(lt, d * 0.2, d * 0.32)), -0.05, 48);
      K.slip('NUTRITION', 910, 1140, R2(seg(lt, d * 0.3, d * 0.42)), 0.05, 48);
      bubble('?', 880, 650, R2(seg(lt, d * 0.5, d * 0.6)), false, 70);
      bubble('?', 200, 1250, R2(seg(lt, d * 0.58, d * 0.68)), true, 70);
      K.ribbon('LIVE Q&A', 540, 1600, R2(seg(lt, d * 0.6, d * 0.85)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.4 }); cue(st + d3 * 0.45 * 0.4, 'plop', { gain: 0.6 }); cue(st + d3 * 0.45 * 0.6, 'pop', { gain: 0.5 }); cue(mid, 'whoosh'); cue(mid + d3 * 0.55 * 0.5, 'pop', { gain: 0.5 }); cue(mid + d3 * 0.55 * 0.65, 'slam', { gain: 0.6 }); }

  // 4 · her audience sees you, yours sees her: new people both sides
  { const st = cs(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.14, note: 'two crowds of small figures left and right, dashed routes crossing over to the other creator: NEW FANS ×2', draw(lt, d, t) {
      dayPage(10);
      person({ x: 300, y: 900, h: 420, arm: 50, top: P.forest, phone: false });
      person({ x: 780, y: 900, h: 420, arm: 50, dir: -1, top: P.wine, phone: false });
      for (let k = 0; k < 4; k++) { person({ x: 120 + k * 90, y: 1450, h: 200 * R2(seg(lt, d * (0.05 + k * 0.04), d * (0.18 + k * 0.04))) || 0.01, arm: 30, top: P.forest, phone: false });
        person({ x: 690 + k * 90, y: 1450, h: 200 * R2(seg(lt, d * (0.1 + k * 0.04), d * (0.23 + k * 0.04))) || 0.01, arm: 30, top: P.wine, phone: false }); }
      K.dashedRoute([[260, 1230], [540, 1050], [760, 960]], eio(seg(lt, d * 0.3, d * 0.55)));
      K.dashedRoute([[820, 1230], [540, 1120], [320, 960]], eio(seg(lt, d * 0.45, d * 0.7)));
      K.ribbon('NEW FANS ×2', 540, 300, R2(seg(lt, d * 0.7, d * 0.9)), 90);
    } });
    cue(st, 'whoosh'); [0.05, 0.1, 0.15, 0.2].forEach((a) => cue(st + len(4) * a + 0.1, 'plop', { gain: 0.35 })); cue(st + len(4) * 0.3, 'zip', { gain: 0.4 }); cue(st + len(4) * 0.45, 'zip', { gain: 0.4 }); cue(st + len(4) * 0.72, 'slam', { gain: 0.8 }); }

  // 5 · game changer: schedule a live in advance, people get reminders
  { const st = cs(5);
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.14, note: 'GAME CHANGER slip, calendar page SAT 7 PM, bells ring around it: SCHEDULE + REMINDER', draw(lt, d, t) {
      room(12);
      K.slip('GAME CHANGER', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      calPage(540, 820, 1.2 * R2(seg(lt, d * 0.1, d * 0.28)));
      K.slip('SCHEDULE', 540, 1150, R2(seg(lt, d * 0.3, d * 0.45)), 0.03, 64);
      [[200, 1380], [540, 1420], [880, 1380]].forEach(([x, y], k) => bell(x, y, 0.6 * R2(seg(lt, d * (0.5 + k * 0.06), d * (0.6 + k * 0.06))), Math.sin(t * 12 + k) * 0.25));
      K.ribbon('REMINDERS', 540, 1660, R2(seg(lt, d * 0.7, d * 0.88)), 84);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(5) * 0.15, 'plop', { gain: 0.6 }); cue(st + len(5) * 0.35, 'pop', { gain: 0.5 }); [0.5, 0.56, 0.62].forEach((a) => cue(st + len(5) * a, 'tock', { gain: 0.4 })); cue(st + len(5) * 0.75, 'slam', { gain: 0.6 }); }

  // 6 · craziest: after the live, share it as a reel on your profile
  { const st = cs(6);
    add({ id: 'S06', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART, the split live phone shrinks and flies (dashed route) into a reel card on a profile grid: LIVE TO REEL', draw(lt, d, t) {
      nightPage(14);
      K.slip('CRAZIEST PART', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      const f = eio(seg(lt, d * 0.3, d * 0.6));
      phoneBig(lerp(300, 540, f), lerp(800, 1250, f), lerp(0.7, 0.3, f) * R2(seg(lt, 0.05, 0.2)), 0, () => { liveGrid(2); });
      if (f < 0.6) liveBadge(lerp(300, 540, f), lerp(450, 1100, f), (1 - f) * R2(seg(lt, d * 0.1, d * 0.2)));
      for (let k = 0; k < 3; k++) postCard(250 + k * 290, 1350, 0.55 * R2(seg(lt, d * (0.15 + k * 0.05), d * (0.28 + k * 0.05))), 0, k === 1 ? seg(lt, d * 0.65, d * 0.75) : 0);
      K.ribbon('LIVE TO REEL', 540, 1700, R2(seg(lt, d * 0.65, d * 0.85)), 84);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.15, 0.2, 0.25].forEach((a) => cue(st + len(6) * a, 'plop', { gain: 0.4 })); cue(st + len(6) * 0.3, 'zip', { gain: 0.5 }); cue(st + len(6) * 0.65, 'slam', { gain: 0.8 }); cue(st + len(6) * 0.75, 'sparkle', { gain: 0.5 }); }

  // 7 · step 1: pick a creator whose audience matches yours; you both follow each other
  { const st = cs(7), d7 = len(7), mid = st + d7 * 0.5;
    add({ id: 'S07a', at: st, cam: [540, 960], zoom: 0.14, note: '1 PICK A MATCH card, a magnifier over three creator figures, stops on the matching one: ✓ SAME AUDIENCE', draw(lt, d, t) {
      dayPage(16);
      rankCard(1, 'PICK A MATCH', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 640);
      [P.royal, P.wine, P.sepia].forEach((c, k) => person({ x: 230 + k * 310, y: 1350, h: 440 * R2(seg(lt, d * (0.1 + k * 0.05), d * (0.22 + k * 0.05))) || 0.01, arm: 40, top: c, phone: false }));
      const f = eio(seg(lt, d * 0.25, d * 0.6)); magnifier(lerp(230, 540, f), 900, 0.8 * R2(seg(lt, d * 0.2, d * 0.32)));
      K.slip('✓ SAME AUDIENCE', 540, 1600, R2(seg(lt, d * 0.65, d * 0.8)), 0.03, 58);
    } });
    add({ id: 'S07b', at: mid, cam: [540, 960], zoom: 0.16, note: 'two profile cards with FOLLOWING buttons, arrows both ways: FOLLOW EACH OTHER', draw(lt, d, t) {
      nightPage(17);
      [[280, -0.04, P.forest], [800, 0.04, P.wine]].forEach(([x, r, c], k) => { const s = R2(seg(lt, 0.02 + k * 0.08, 0.2 + k * 0.08)); if (s <= 0) return; ctx.save(); ctx.translate(x, 850); ctx.rotate(r); ctx.scale(s, s);
        cut(P_rr(-200, -260, 400, 520, 20), '#FFFBF0'); circle(0, -110, 90, c); circle(0, -130, 40, P.skin);
        cut(P_rr(-150, 60, 300, 80, 16), P.crimson, { shadow: 0.4, edge: 3 }); K.label('Following', 0, 104, 40, '#F7EFDC'); ctx.restore(); });
      K.dashedRoute([[420, 760], [540, 700], [660, 760]], eio(seg(lt, d * 0.3, d * 0.5)));
      K.dashedRoute([[660, 960], [540, 1020], [420, 960]], eio(seg(lt, d * 0.4, d * 0.6)));
      K.ribbon('FOLLOW EACH OTHER', 540, 1450, R2(seg(lt, d * 0.55, d * 0.8)), 72);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d7 * 0.5 * 0.25, 'slide', { gain: 0.4, dur: 0.8 }); cue(st + d7 * 0.5 * 0.65, 'pop', { gain: 0.7 }); cue(mid, 'whoosh'); cue(mid + d7 * 0.5 * 0.35, 'zip', { gain: 0.4 }); cue(mid + d7 * 0.5 * 0.6, 'slam', { gain: 0.6 }); }

  // 8 · step 2: start the live, tap Add people, search username, send request
  { const st = cs(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.14, note: '2 ADD PEOPLE card, a live phone, a finger taps the + people icon bottom right, a search bar types @username, SEND REQUEST button', draw(lt, d, t) {
      room(18);
      rankCard(2, 'ADD PEOPLE', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 600);
      phoneBig(400, 1000, 1.0 * R2(seg(lt, 0.05, 0.2)), -0.02, () => { liveGrid(1);
        cut(P_circ(120, 300, 46), '#F7EFDC', { shadow: 0.4, edge: 3 }); K.label('+', 120, 316, 70, P.ink);
        const s = R2(seg(lt, d * 0.35, d * 0.45)); if (s > 0) { ctx.save(); ctx.scale(s, s); cut(P_rr(-160, -60, 320, 90, 20), '#FFFBF0', { shadow: 0.4, edge: 3 }); K.label('@username', 0, -6, 40, P.sepia); ctx.restore(); } });
      liveBadge(400, 510, R2(seg(lt, d * 0.1, d * 0.2)));
      hand(560, lerp(1500, 1330, eio(seg(lt, d * 0.15, d * 0.3))), 0.9, -0.15, true);
      K.slip('SEARCH', 860, 900, R2(seg(lt, d * 0.4, d * 0.52)), 0.05, 54);
      const s2 = R2(seg(lt, d * 0.62, d * 0.78)); if (s2 > 0) { ctx.save(); ctx.translate(540, 1620); ctx.scale(s2, s2); cut(P_rr(-260, -60, 520, 120, 60), P.crimson, { shadow: 0.6, edge: 4 }); K.label('Send request', 0, 8, 52, '#F7EFDC'); ctx.restore(); }
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(8) * 0.3, 'tock', { gain: 0.6 }); cue(st + len(8) * 0.4, 'pop', { gain: 0.5 }); cue(st + len(8) * 0.7, 'pop', { gain: 0.8 }); }

  // 9 · step 3: share the live as a reel so people who missed it can watch
  { const st = cs(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '3 SHARE AS REEL card, a sleeping clock (missed it) then a reel card with a play button; viewers pop up: MISSED IT? WATCH LATER', draw(lt, d, t) {
      dayPage(19);
      rankCard(3, 'SHARE AS REEL', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 680);
      clock(280, 750, 0.9 * R2(seg(lt, d * 0.1, d * 0.25)), t * 3);
      K.slip('MISSED IT?', 280, 1000, R2(seg(lt, d * 0.2, d * 0.35)), -0.04, 52);
      postCard(780, 850, 0.9 * R2(seg(lt, d * 0.35, d * 0.5)), 0.04, seg(lt, d * 0.55, d * 0.7));
      for (let k = 0; k < 4; k++) person({ x: 220 + k * 210, y: 1600, h: 260 * R2(seg(lt, d * (0.6 + k * 0.05), d * (0.7 + k * 0.05))) || 0.01, arm: 60, top: TILE[k], glow: 0.8 });
      K.ribbon('WATCH LATER', 540, 1260, R2(seg(lt, d * 0.55, d * 0.75)), 80);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(9) * 0.15, 'tock', { gain: 0.5 }); cue(st + len(9) * 0.4, 'pop', { gain: 0.6 }); [0.6, 0.65, 0.7, 0.75].forEach((a) => cue(st + len(9) * a, 'plop', { gain: 0.35 })); }

  // 10 · loop: live alone, one audience; live together, two audiences
  { const st = cs(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: 'split: left a 1-tile phone + gold 1×, right a 2-tile phone + gold 2×; ALONE vs TOGETHER slips', draw(lt, d, t) {
      nightPage(1);
      line([[540, 450], [540, 1500]], 'rgba(247,239,220,0.35)', 6);
      phoneBig(270, 900, 0.6 * R2(seg(lt, 0.02, 0.18)), -0.04, () => { liveGrid(1); });
      K.slip('ALONE', 270, 1250, R2(seg(lt, d * 0.1, d * 0.25)), -0.04, 56);
      bigMark('1×', 270, 1450, R2(seg(lt, d * 0.2, d * 0.35)), -0.04, P.gold, 160);
      phoneBig(810, 900, 0.6 * R2(seg(lt, d * 0.45, d * 0.6)), 0.04, () => { liveGrid(2); });
      K.slip('TOGETHER', 810, 1250, R2(seg(lt, d * 0.55, d * 0.7)), 0.04, 56);
      bigMark('2×', 810, 1450, R2(seg(lt, d * 0.65, d * 0.8)), 0.04, P.crimson, 160);
      liveBadge(540, 320, R2(seg(lt, d * 0.75, d * 0.9)) * 1.3);
    } });
    cue(st, 'whoosh'); cue(st + len(10) * 0.1, 'pop', { gain: 0.6 }); cue(st + len(10) * 0.25, 'slam', { gain: 0.6 }); cue(st + len(10) * 0.5, 'pop', { gain: 0.6 }); cue(st + len(10) * 0.7, 'slam', { gain: 0.9 }); }

  // 11 · follow + send to the creator friend you want to go live with
  { const st = cs(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, a LIVE badge flies to a friend with a phone, handle slip', draw(lt, d, t) {
      dayPage(20); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 60, dir: -1, top: P.wine, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      const f = eio(seg(lt, d * 0.4, d * 0.8)); if (f > 0 && f < 1) liveBadge(lerp(200, 640, f), lerp(1250, 1150, f) - Math.sin(f * Math.PI) * 120, 0.8);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(11) * 0.5, 'zip', { gain: 0.4 }); cue(st + len(11) * 0.8, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
