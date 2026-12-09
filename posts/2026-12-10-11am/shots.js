// 10 Dec 11am: COLLAB WITH SMALL BRANDS IN YOUR CITY (local D2C deals in India). Paper style.
// Facts (opened 9 Dec 2026): indiantelevision.com (10 Dec 2025) on the "Zero to Rs 100 crore playbook" by DSG Consumer Partners,
// Meta and ViralMint: "Three in four D2C brands now rely on creators for acquisition and sales"; "Some 54 per cent of brands now
// devote 10–25 per cent of their marketing budgets to influencers"; "Nano and micro creators generate engagement rates five- to
// six-times higher than larger talent". MediaNews4U (9 Dec 2025): dataset of "over 100 founders and thousands of campaigns".
// MediaNews4U (9 Dec 2025), KlugKlug: "the remaining 75% occurs directly between brands and creators".
// The pickle/soap brand is an invented example; steps are our own advice. Faceless figures only, no real brand logos.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, postCard, bigMark, rankCard, hand, hut, magnifier, skyline, note, coins, strike, barPair, pin } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

/** a pickle jar */
function jar(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-110, -150, 220, 290, 40), '#C9A574', { shadow: 0.7, edge: 5 }); cut(P_rr(-90, -120, 180, 240, 30), P.forest, { shadow: 0, edge: 0 });
  cut(P_rr(-120, -200, 240, 60, 14), P.crimson, { shadow: 0.4, edge: 4 }); cut(P_rr(-80, -40, 160, 90, 10), '#FFFBF0', { shadow: 0.2, edge: 3 });
  K.label('ACHAAR', 0, 6, 30, P.crimson); ctx.restore(); }
/** a bar of handmade soap */
function soap(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-130, -70, 260, 140, 50), '#E8C7B8', { shadow: 0.7, edge: 5 }); cut(P_rr(-80, -30, 160, 60, 20), '#F3DCCF', { shadow: 0, edge: 0 });
  K.label('SOAP', 0, 2, 32, P.wine); ctx.restore(); }
/** a cardboard parcel */
function parcel(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-150, -110, 300, 220, 8), '#B98B57', { shadow: 0.7, edge: 5 }); cut(P_rr(-24, -110, 48, 220, 2), '#D9B27A', { shadow: 0, edge: 0 }); ctx.restore(); }
/** a tall tower (big brand) */
function tower(x, y, s, col = P.stoneDark) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-150, -900, 300, 900, 6), col, { shadow: 0.8, edge: 5 });
  for (let r = 0; r < 11; r++) for (let q = 0; q < 3; q++) { rr(-110 + q * 80, -860 + r * 76, 50, 44, 4); ctx.fillStyle = 'rgba(62,44,30,0.4)'; ctx.fill(); } ctx.restore(); }
/** a little shopfront with striped awning */
function shop(x, y, s, col = P.crimson) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-200, -360, 400, 360, 8), '#E7D7AE', { shadow: 0.7, edge: 5 });
  for (let k = 0; k < 5; k++) cut(P_rr(-220 + k * 88, -420, 88, 90, 4), k % 2 ? '#FFFBF0' : col, { shadow: 0.3, edge: 3 });
  cut(P_rr(-60, -220, 120, 220, 6), P.sepia, { shadow: 0.3, edge: 3 }); cut(P_rr(-170, -260, 90, 90, 6), P.sea, { shadow: 0.2, edge: 3 }); ctx.restore(); }
/** a paper plane (DM / send) */
function plane(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_poly([[-120, 10], [130, -70], [-30, 60]]), '#FFFBF0', { shadow: 0.6, edge: 4 }); cut(P_poly([[-30, 60], [130, -70], [-10, 110]]), P.stone, { shadow: 0.3, edge: 3 }); ctx.restore(); }
/** a reel card with a play triangle */
function reel(x, y, s, col, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-150, -265, 300, 530, 26), col, { shadow: 0.6, edge: 5 });
  cut(P_circ(0, -30, 62), '#FFFBF0', { shadow: 0.4, edge: 3 }); cut(P_poly([[-18, -62], [-18, 2], [34, -30]]), P.crimson, { shadow: 0, edge: 0 }); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · big brands don't reply? pitch the small brands in your own city
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.12, note: 'a creator sends a paper plane to a tall BIG BRAND tower; it bounces off, a grey "seen" with no reply: NO REPLY', draw(lt, d, t) {
      dayPage(2); ground(1500);
      tower(800, 1500, R2(seg(lt, 0.02, 0.2)));
      K.slip('BIG BRAND', 800, 470, R2(seg(lt, d * 0.1, d * 0.25)), 0.03, 54);
      person({ x: 220, y: 1500, h: 480, arm: 80, top: P.royal });
      const f = seg(lt, d * 0.2, d * 0.6); if (f > 0 && f < 1) plane(lerp(320, 700, f < 0.7 ? f / 0.7 : 1) - (f > 0.7 ? (f - 0.7) * 600 : 0), 1000 - Math.sin(Math.min(f / 0.7, 1) * Math.PI) * 200 + (f > 0.7 ? (f - 0.7) * 1200 : 0), 0.6, f > 0.7 ? 1.2 : -0.2);
      bigMark('…', 560, 760, R2(seg(lt, d * 0.55, d * 0.7)), 0, P.stoneDark, 220);
      K.ribbon('NO REPLY', 540, 1700, R2(seg(lt, d * 0.6, d * 0.85)), 100);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a map pin drops on a small shopfront in a city street, YOUR CITY slip, gold tick', draw(lt, d, t) {
      dayPage(3); ground(1450);
      skyline(4, 1450);
      shop(540, 1450, 1.4 * R2(seg(lt, 0.02, 0.2)));
      pin(540, lerp(300, 760, eo(seg(lt, d * 0.2, d * 0.4))), R2(seg(lt, d * 0.2, d * 0.3)) * 1.6);
      K.slip('SMALL BRAND', 540, 300, R2(seg(lt, d * 0.35, d * 0.5)), -0.03, 62);
      K.ribbon('YOUR CITY', 540, 1660, R2(seg(lt, d * 0.55, d * 0.8)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.3, 'zip', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.6, 'thud', { gain: 0.6 }); cue(st + d0 * 0.5 * 0.75, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.35, 'thud', { gain: 0.8 }); cue(mid + d0 * 0.5 * 0.45, 'pop', { gain: 0.6 }); cue(mid + d0 * 0.5 * 0.7, 'slam', { gain: 0.8 }); }

  // 1 · simply put: D2C = sells directly online, no shop, no middlemen
  { const st = cs(1), d1 = len(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip; a parcel travels along a dashed route from a phone straight to a buyer; a middleman figure in the middle gets struck out: DIRECT', draw(lt, d, t) {
      room(5);
      K.slip('SIMPLY PUT', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      phoneBig(200, 760, 0.55 * R2(seg(lt, d * 0.05, d * 0.2)), -0.05, () => { K.label('SHOP', 0, -200, 44, P.sepia); jar(0, 60, 0.8, 0); });
      person({ x: 880, y: 1300, h: 420, arm: 60, top: P.wine, dir: -1, phone: false });
      const mm = R2(seg(lt, d * 0.15, d * 0.28)); if (mm > 0) person({ x: 540, y: 1300, h: 360 * mm, arm: 40, top: P.stone, phone: false });
      strike(400, 1060, 280, seg(lt, d * 0.45, d * 0.6));
      K.slip('MIDDLEMAN', 540, 1380, R2(seg(lt, d * 0.2, d * 0.32)), 0.03, 44);
      K.dashedRoute([[300, 600], [540, 520], [800, 760]], eio(seg(lt, d * 0.5, d * 0.75)));
      const f = eio(seg(lt, d * 0.5, d * 0.78)); if (f > 0) parcel(lerp(300, 800, f), lerp(600, 760, f) - Math.sin(f * Math.PI) * 120, 0.45, 0.05);
      K.ribbon('D2C = DIRECT', 540, 1640, R2(seg(lt, d * 0.7, d * 0.9)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d1 * 0.22, 'plop', { gain: 0.5 }); cue(st + d1 * 0.5, 'zip', { gain: 0.5 }); cue(st + d1 * 0.6, 'slide', { gain: 0.4, dur: 0.8 }); cue(st + d1 * 0.78, 'slam', { gain: 0.7 }); }

  // 2 · 3 out of 4 D2C brands rely on creators for sales
  { const st = cs(2), d2 = len(2);
    add({ id: 'S02', at: st, cam: [540, 960], zoom: 0.14, note: 'four shopfronts pop up; three of them get a crimson creator figure standing in front: gold 3 OF 4', draw(lt, d, t) {
      dayPage(6); ground(1350);
      K.slip('REPORT', 540, 240, R2(seg(lt, 0.02, 0.18)), -0.03, 62);
      for (let k = 0; k < 4; k++) { const x = 150 + k * 260, s = R2(seg(lt, d * (0.05 + k * 0.07), d * (0.18 + k * 0.07)));
        shop(x, 1350, 0.55 * s, k === 3 ? P.stoneDark : P.crimson);
        if (k < 3) { const g = R2(seg(lt, d * (0.4 + k * 0.08), d * (0.52 + k * 0.08))); if (g > 0) person({ x: x + 70, y: 1400, h: 300 * g, arm: 80, top: P.crimson, glow: 0.6 }); } }
      bigMark('3 OF 4', 540, 500, R2(seg(lt, d * 0.62, d * 0.75)), -0.03, P.gold, 170);
      K.ribbon('RELY ON CREATORS', 540, 1620, R2(seg(lt, d * 0.7, d * 0.9)), 76);
    } });
    cue(st, 'whoosh'); [0.1, 0.17, 0.24, 0.31].forEach((a) => cue(st + d2 * a, 'plop', { gain: 0.4 })); [0.45, 0.53, 0.61].forEach((a) => cue(st + d2 * a, 'pop', { gain: 0.5 })); cue(st + d2 * 0.68, 'thud', { gain: 0.9 }); cue(st + d2 * 0.82, 'slam', { gain: 0.7 }); }

  // 3 · Meta + two firms, Dec 2025, data from 100+ founders
  { const st = cs(3), d3 = len(3);
    add({ id: 'S03', at: st, cam: [540, 960], zoom: 0.14, note: 'gold DEC 2025 stamp, a report booklet with META + 2 FIRMS, a crowd of small founder figures fills in: 100+ FOUNDERS', draw(lt, d, t) {
      nightPage(8);
      bigMark('DEC 2025', 540, 300, R2(seg(lt, 0.03, 0.18)), -0.04, P.gold, 160);
      const g = R2(seg(lt, d * 0.12, d * 0.28)); if (g > 0) { ctx.save(); ctx.translate(540, 720); ctx.rotate(0.03); ctx.scale(g, g); cut(P_rr(-280, -230, 560, 460, 16), '#FFFBF0', { shadow: 0.8, edge: 6 });
        K.label('PLAYBOOK', 0, -150, 50, P.sepia); K.label('META', 0, -40, 72, P.royal); K.label('+ 2 FIRMS', 0, 60, 54, P.ink); ctx.restore(); }
      for (let k = 0; k < 10; k++) { const s = R2(seg(lt, d * (0.4 + k * 0.03), d * (0.5 + k * 0.03))); if (s > 0) person({ x: 110 + k * 96, y: 1340, h: 220 * s, arm: 60, top: k % 3 ? P.stone : P.wine, phone: false }); }
      K.ribbon('100+ FOUNDERS', 540, 1620, R2(seg(lt, d * 0.72, d * 0.92)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'thud', { gain: 0.9 }); cue(st + d3 * 0.2, 'pop', { gain: 0.6 }); for (let k = 0; k < 10; k += 2) cue(st + d3 * (0.42 + k * 0.03), 'plop', { gain: 0.3 }); cue(st + d3 * 0.8, 'slam', { gain: 0.8 }); }

  // 4 · you: a pickle / handmade soap brand from your city, already in your home
  { const st = cs(4), d4 = len(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.14, note: 'YOU slip; at home a creator looks at a shelf: a pickle jar and a handmade soap pop on it, a map pin on the jar: ALREADY HOME', draw(lt, d, t) {
      room(9);
      K.slip('YOU', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      person({ x: 170, y: 1450, h: 520, arm: 30, top: P.crimson, phone: false });
      cut(P_rr(380, 1000, 600, 40, 6), '#8C5E3C', { shadow: 0.6, edge: 4 });
      jar(530, 830, 0.85 * R2(seg(lt, d * 0.12, d * 0.28)), -0.03);
      soap(830, 935, 0.9 * R2(seg(lt, d * 0.35, d * 0.5)), 0.04);
      K.slip('PICKLE', 530, 1130, R2(seg(lt, d * 0.2, d * 0.32)), -0.03, 48);
      K.slip('SOAP', 830, 1130, R2(seg(lt, d * 0.42, d * 0.54)), 0.03, 48);
      pin(530, 560, R2(seg(lt, d * 0.55, d * 0.66)) * 1.1);
      K.ribbon('ALREADY HOME', 540, 1660, R2(seg(lt, d * 0.65, d * 0.88)), 92);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.4 }); cue(st + d4 * 0.2, 'plop', { gain: 0.6 }); cue(st + d4 * 0.42, 'plop', { gain: 0.6 }); cue(st + d4 * 0.6, 'pop', { gain: 0.6 }); cue(st + d4 * 0.75, 'slam', { gain: 0.7 }); }

  // 5 · another study: 75% of influencer spend in India is directly brand ↔ creator
  { const st = cs(5), d5 = len(5), mid = st + d5 * 0.45;
    add({ id: 'S05a', at: st, cam: [540, 960], zoom: 0.12, note: 'ANOTHER STUDY slip, an India map-like card with rupee notes, gold 75% stamp', draw(lt, d, t) {
      K.parchment(10);
      K.slip('ANOTHER STUDY', 540, 260, R2(seg(lt, 0.02, 0.2)), -0.03, 62);
      [0, 1, 2].forEach((k) => note(360 + k * 180, 1050 - k * 40, 0.9 * R2(seg(lt, d * (0.1 + k * 0.08), d * (0.25 + k * 0.08))), -0.1 + k * 0.1));
      bigMark('75%', 540, 700, R2(seg(lt, d * 0.4, d * 0.55)), -0.04, P.gold, 280);
      K.ribbon('OF THE SPEND', 540, 1500, R2(seg(lt, d * 0.6, d * 0.85)), 96);
    } });
    add({ id: 'S05b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a brand shop on the left, a creator on the right; rupee note flies straight across; an AGENCY box above gets skipped: DIRECT', draw(lt, d, t) {
      dayPage(11); ground(1400);
      shop(230, 1400, 0.85 * R2(seg(lt, 0.02, 0.18)));
      person({ x: 860, y: 1400, h: 460, arm: 70, top: P.crimson, dir: -1, glow: 0.5 });
      const g = R2(seg(lt, d * 0.1, d * 0.25)); if (g > 0) { ctx.save(); ctx.translate(540, 520); ctx.scale(g, g); cut(P_rr(-170, -80, 340, 160, 14), P.stone, { shadow: 0.6, edge: 5 }); K.label('AGENCY', 0, 4, 50, P.ink); ctx.restore(); }
      strike(380, 540, 320, seg(lt, d * 0.3, d * 0.42));
      K.dashedRoute([[360, 1050], [540, 980], [760, 1050]], eio(seg(lt, d * 0.35, d * 0.6)));
      const f = eio(seg(lt, d * 0.4, d * 0.7)); if (f > 0) note(lerp(360, 760, f), 950 - Math.sin(f * Math.PI) * 100, 0.6, Math.sin(f * 6) * 0.2);
      K.ribbon('DIRECT', 540, 1640, R2(seg(lt, d * 0.65, d * 0.88)), 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.15, 0.23, 0.31].forEach((a) => cue(st + d5 * 0.45 * a, 'plop', { gain: 0.4 })); cue(st + d5 * 0.45 * 0.45, 'thud', { gain: 0.9 }); cue(st + d5 * 0.45 * 0.7, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + d5 * 0.55 * 0.15, 'pop', { gain: 0.5 }); cue(mid + d5 * 0.55 * 0.35, 'zip', { gain: 0.5 }); cue(mid + d5 * 0.55 * 0.5, 'zip', { gain: 0.5 }); cue(mid + d5 * 0.55 * 0.75, 'slam', { gain: 0.7 }); }

  // 6 · game changer: small creators get 5-6x the engagement of big ones
  { const st = cs(6), d6 = len(6);
    add({ id: 'S06', at: st, cam: [540, 960], zoom: 0.14, note: 'GAME CHANGER slip; a small crimson creator beside a giant stone one; engagement bars: SMALL bar towers over BIG: gold 5-6X', draw(lt, d, t) {
      nightPage(12);
      K.slip('GAME CHANGER', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      barPair({ v: 5.5, label: 'SMALL', txt: '5-6X', hot: true }, { v: 1, label: 'BIG', txt: '1X' }, 360, 1250, seg(lt, d * 0.2, d * 0.6), 700);
      bigMark('♥', 360, 470, R2(seg(lt, d * 0.55, d * 0.66)), 0, P.crimson, 140);
      K.ribbon('ENGAGEMENT', 540, 1620, R2(seg(lt, d * 0.65, d * 0.88)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d6 * 0.25, 'slide', { gain: 0.5, dur: 0.9 }); cue(st + d6 * 0.55, 'sparkle', { gain: 0.6 }); cue(st + d6 * 0.75, 'slam', { gain: 0.8 }); }

  // 7 · craziest: more than half of brands put 10-25% of marketing budget into influencers
  { const st = cs(7), d7 = len(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip, gold 54% OF BRANDS, a budget pile of coins: a slice slides to a creator figure: 10-25% OF BUDGET', draw(lt, d, t) {
      dayPage(15);
      K.slip('CRAZIEST PART', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      bigMark('54%', 540, 470, R2(seg(lt, d * 0.1, d * 0.25)), -0.03, P.gold, 200);
      K.slip('OF BRANDS', 540, 640, R2(seg(lt, d * 0.18, d * 0.3)), 0.03, 52);
      coins(300, 1150, 1.3 * R2(seg(lt, d * 0.3, d * 0.42)), 7);
      const f = eio(seg(lt, d * 0.45, d * 0.7)); if (seg(lt, d * 0.4, d * 0.45) > 0) coins(lerp(300, 620, f), lerp(900, 1150, f), 0.8, 2);
      person({ x: 820, y: 1300, h: 420, arm: 70, top: P.crimson, dir: -1, glow: 0.5 * f });
      K.ribbon('10-25% BUDGET', 540, 1620, R2(seg(lt, d * 0.65, d * 0.88)), 84);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d7 * 0.15, 'thud', { gain: 0.9 }); cue(st + d7 * 0.35, 'tock', { gain: 0.5 }); cue(st + d7 * 0.5, 'slide', { gain: 0.4, dur: 0.6 }); cue(st + d7 * 0.75, 'slam', { gain: 0.8 }); }

  // 8 · step 1: list 5 local brands from your city on Instagram
  { const st = cs(8), d8 = len(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.14, note: '1 MAKE A LIST card; a paper list with 5 lines gets ticked one by one, map pins pop beside them', draw(lt, d, t) {
      room(18);
      rankCard(1, 'MAKE A LIST', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 640);
      const g = R2(seg(lt, d * 0.05, d * 0.2)); if (g > 0) { ctx.save(); ctx.translate(540, 900); ctx.rotate(-0.02); ctx.scale(g, g); cut(P_rr(-330, -420, 660, 840, 16), '#FFFBF0', { shadow: 0.8, edge: 6 });
        for (let k = 0; k < 5; k++) { const y = -310 + k * 150; line([[-150, y], [-150 + 400 * eo(seg(lt, d * (0.2 + k * 0.1), d * (0.3 + k * 0.1))), y]], P.stoneDark, 14); pin(-240, y + 40, R2(seg(lt, d * (0.2 + k * 0.1), d * (0.28 + k * 0.1))) * 0.8); } ctx.restore(); }
      bigMark('5', 900, 520, R2(seg(lt, d * 0.7, d * 0.8)), 0.06, P.gold, 200);
      K.ribbon('LOCAL BRANDS', 540, 1650, R2(seg(lt, d * 0.7, d * 0.9)), 92);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); for (let k = 0; k < 5; k++) cue(st + d8 * (0.22 + k * 0.1), 'plop', { gain: 0.4 }); cue(st + d8 * 0.75, 'thud', { gain: 0.7 }); }

  // 9 · step 2: use the product, make a sample reel, send it in a DM
  { const st = cs(9), d9 = len(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '2 SAMPLE REEL card; the pickle jar appears on a reel card in a phone, then a paper plane carries it to the shopfront: DM IT', draw(lt, d, t) {
      dayPage(19); ground(1450);
      rankCard(2, 'SAMPLE REEL', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 640);
      phoneBig(300, 850, 0.75 * R2(seg(lt, d * 0.05, d * 0.2)), -0.04, () => { reel(0, 0, 1.15, P.sea, 0); jar(0, 150, 0.6 * R2(seg(lt, d * 0.2, d * 0.35)), 0.1); });
      shop(820, 1450, 0.7 * R2(seg(lt, d * 0.3, d * 0.45)));
      const f = eio(seg(lt, d * 0.5, d * 0.78)); if (f > 0 && f < 1) plane(lerp(420, 800, f), lerp(800, 1000, f) - Math.sin(f * Math.PI) * 200, 0.6, -0.2);
      bigMark('✓', 820, 860, R2(seg(lt, d * 0.78, d * 0.88)), 0, P.forest, 150);
      K.ribbon('DM IT', 540, 1660, R2(seg(lt, d * 0.65, d * 0.88)), 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d9 * 0.25, 'pop', { gain: 0.6 }); cue(st + d9 * 0.38, 'plop', { gain: 0.5 }); cue(st + d9 * 0.55, 'zip', { gain: 0.6 }); cue(st + d9 * 0.82, 'sparkle', { gain: 0.6 }); }

  // 10 · step 3: small paid package: 1 reel, 1 story, clear price
  { const st = cs(10), d10 = len(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: '3 PAID PACKAGE card; a price tag card lists 1 REEL + 1 STORY, a rupee note slaps down on it: CLEAR PRICE', draw(lt, d, t) {
      nightPage(20);
      rankCard(3, 'PAID PACKAGE', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 680);
      const g = R2(seg(lt, d * 0.05, d * 0.2)); if (g > 0) { ctx.save(); ctx.translate(540, 850); ctx.rotate(0.03); ctx.scale(g, g); cut(P_rr(-320, -330, 640, 660, 20), '#FFFBF0', { shadow: 0.8, edge: 6 }); circle(0, -270, 22, P.stoneDark);
        if (lt > d * 0.2) K.label('1 REEL', 0, -140, 80, P.ink); if (lt > d * 0.35) K.label('+', 0, -40, 70, P.gold); if (lt > d * 0.42) K.label('1 STORY', 0, 60, 80, P.ink); ctx.restore(); }
      note(540, lerp(600, 1110, eo(seg(lt, d * 0.55, d * 0.68))), 1.1 * R2(seg(lt, d * 0.55, d * 0.62)), -0.06);
      K.ribbon('CLEAR PRICE', 540, 1650, R2(seg(lt, d * 0.7, d * 0.9)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d10 * 0.22, 'pop', { gain: 0.6 }); cue(st + d10 * 0.42, 'pop', { gain: 0.6 }); cue(st + d10 * 0.66, 'thud', { gain: 0.9 }); cue(st + d10 * 0.82, 'slam', { gain: 0.7 }); }

  // 11 · loop: big brands later, your first brand is on your street
  { const st = cs(11), d11 = len(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: 'the big tower far away and faded (LATER); camera on a street: the creator shakes hands at the little shopfront: YOUR STREET', draw(lt, d, t) {
      dayPage(1); ground(1450);
      ctx.save(); ctx.globalAlpha = 0.5; tower(900, 1450, 0.7 * R2(seg(lt, 0.02, 0.15))); ctx.restore();
      K.slip('LATER', 900, 700, R2(seg(lt, d * 0.08, d * 0.22)), 0.04, 56);
      shop(380, 1450, 1.0 * R2(seg(lt, d * 0.2, d * 0.35)));
      const f = eio(seg(lt, d * 0.3, d * 0.6)); person({ x: lerp(1100, 680, f), y: 1450, h: 440, arm: 70, top: P.crimson, dir: -1, walk: f > 0 && f < 1 ? t * 9 : 0 });
      bigMark('★', 380, 820, R2(seg(lt, d * 0.6, d * 0.7)), 0, P.gold, 150);
      K.ribbon('YOUR STREET', 540, 1680, R2(seg(lt, d * 0.65, d * 0.9)), 100);
    } });
    cue(st, 'whoosh'); cue(st + d11 * 0.15, 'pop', { gain: 0.5 }); cue(st + d11 * 0.28, 'plop', { gain: 0.6 }); cue(st + d11 * 0.62, 'sparkle', { gain: 0.6 }); cue(st + d11 * 0.8, 'slam', { gain: 0.9 }); }

  // 12 · follow + send to a friend who only DMs big brands
  { const st = cs(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, a paper plane flies to a friend, handle slip', draw(lt, d, t) {
      dayPage(20); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 60, dir: -1, top: P.wine, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      const f = eio(seg(lt, d * 0.4, d * 0.8)); if (f > 0 && f < 1) plane(lerp(240, 620, f), lerp(1250, 1150, f) - Math.sin(f * Math.PI) * 120, 0.6, -0.2);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(12) * 0.5, 'zip', { gain: 0.4 }); cue(st + len(12) * 0.8, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
