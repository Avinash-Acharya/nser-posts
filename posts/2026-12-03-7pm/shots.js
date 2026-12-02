// 3 Dec 7pm: USAGE RIGHTS AND WHITELISTING FEES IN INDIA. Paper style.
// Facts (opened 2 Dec 2026): exchange4media, "A creator's fee vs a brand's reach" (12 Oct 2026): usage rights = the right to
// run the creator's post as paid ads; Ruchika Mehta (CultureNXT): "paid usage rights can add around 20 to 40% to the creator
// fee for 30 days and 40 to 75% for 90 days"; Kushal Bhuva (White Rivers Media): "define duration, platforms and uses
// upfront"; "Extended or perpetual rights without added pay put the creator at a disadvantage."
// Lumanu (5 Nov 2026): "Whitelisting gives a brand permission to run paid ads through a creator's own account".
// ₹1 lakh × 40% = ₹40,000 is plain arithmetic on the sourced range. The Delhi skincare creator is a generic invented
// example. No real person's likeness, no logos.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, postCard, bigMark, rankCard, clock, note, coins, skyline, strike } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

/** a small faceless avatar */
function face(x, y, s, col) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_circ(0, -30, 34), P.skin, { shadow: 0.4, edge: 3 }); cut(P_rr(-46, 10, 92, 60, 28), col, { shadow: 0.4, edge: 3 }); ctx.restore(); }
/** a paper billboard / ad frame with a reel card inside and a crimson AD tag */
function adBoard(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-20, 0, 40, 260, 6), P.sepia); cut(P_rr(-300, -400, 600, 420, 14), '#FFFBF0'); ctx.save(); ctx.translate(0, -190); postCard(0, 0, 0.78, 0, 1); ctx.restore();
  cut(P_rr(150, -440, 150, 80, 10), P.crimson, { shadow: 0.5, edge: 3 }); K.label('AD', 225, -398, 52, '#F7EFDC'); ctx.restore(); }
/** a contract sheet with text lines, an optional stamp word and a signature */
function contract(x, y, s, rot = 0, stamp = '', ps = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-230, -300, 460, 600, 8), '#FFFBF0'); K.label('CONTRACT', 0, -240, 44);
  for (let k = 0; k < 6; k++) line([[-180, -160 + k * 60], [k % 3 === 2 ? 60 : 180, -160 + k * 60]], 'rgba(62,44,30,0.3)', 12);
  ctx.beginPath(); ctx.moveTo(-170, 240); ctx.bezierCurveTo(-120, 190, -80, 280, -30, 230); ctx.bezierCurveTo(10, 200, 40, 260, 90, 230); ctx.lineWidth = 6; ctx.strokeStyle = P.royal; ctx.stroke();
  if (stamp && ps > 0) { ctx.save(); ctx.translate(20, 60); ctx.rotate(-0.15); ctx.scale(ps, ps); ctx.font = '700 64px Caladea'; const w = ctx.measureText(stamp).width + 50;
    ctx.lineWidth = 8; ctx.strokeStyle = P.crimson; ctx.strokeRect(-w / 2, -50, w, 100); ctx.fillStyle = P.crimson; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(stamp, 0, 4); ctx.restore(); }
  ctx.restore(); }
/** a paper skincare bottle */
function bottle(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-70, -260, 140, 260, 30), '#F2D7CF'); cut(P_rr(-30, -330, 60, 80, 10), P.wine, { shadow: 0.4, edge: 3 }); cut(P_rr(-50, -170, 100, 80, 8), '#FFFBF0', { shadow: 0.2, edge: 2 }); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · a brand ran your reel as an ad, you got not one rupee more?
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.1, note: 'your reel card flips into a big AD billboard over a city', draw(lt, d, t) {
      dayPage(2); skyline(3, 1500);
      const f = seg(lt, d * 0.3, d * 0.5);
      if (f < 1) postCard(540, 900, 1.3 * R2(seg(lt, 0.02, 0.2)) * (1 - f), -0.03, 1);
      adBoard(540, 1100, 1.3 * R2(seg(lt, d * 0.45, d * 0.62)), 0.02);
      K.slip('YOUR REEL', 540, 260, R2(seg(lt, 0.05, 0.25)), -0.03, 70);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.16, note: 'an empty open wallet, a crimson ₹0: NOT ONE RUPEE MORE?', draw(lt, d, t) {
      nightPage(4);
      bigMark('₹0', 540, 950, R2(seg(lt, d * 0.1, d * 0.3)), 0.05 * Math.sin(t * 3), P.crimson, 360);
      for (let k = 0; k < 3; k++) { const u = (lt * 0.6 + k / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - u; note(300 + k * 240, 1300 + u * 300, 0.6, 0.2 * k); ctx.restore(); }
      K.ribbon('₹ EXTRA?', 540, 330, R2(seg(lt, d * 0.4, d * 0.75)), 100);
    } });
    cue(st, 'whoosh'); cue(st + d0 * 0.5 * 0.35, 'slide', { gain: 0.4, dur: 0.4 }); cue(st + d0 * 0.5 * 0.5, 'slam', { gain: 0.7 }); cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.2, 'thud', { gain: 0.7 }); cue(mid + d0 * 0.5 * 0.45, 'slam', { gain: 0.7 }); }

  // 1 · simply put: your fee = make + post; running it as an ad is separate
  { const st = cs(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT, two cards: MAKE + POST (₹ tick) | AD (separate, crimson)', draw(lt, d, t) {
      dayPage(5);
      K.slip('SIMPLY PUT', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      const a = R2(seg(lt, d * 0.1, d * 0.25)); if (a > 0) { ctx.save(); ctx.translate(290, 950); ctx.scale(a, a); cut(P_rr(-220, -330, 440, 660, 16), '#FFFBF0'); postCard(0, -60, 0.8, 0, 1); K.label('MAKE + POST', 0, 240, 44); ctx.restore(); }
      coins(290, 1450, 0.8 * R2(seg(lt, d * 0.3, d * 0.42)), 4);
      const b = R2(seg(lt, d * 0.55, d * 0.7)); if (b > 0) { ctx.save(); ctx.translate(790, 950); ctx.scale(b, b); cut(P_rr(-220, -330, 440, 660, 16), '#FFF1D6'); adBoard(0, 80, 0.55, 0); K.label('AD', 0, 240, 56, P.crimson); ctx.restore(); }
      K.ribbon('SEPARATE', 790, 1480, R2(seg(lt, d * 0.72, d * 0.92)), 64);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(1) * 0.15, 'pop', { gain: 0.5 }); cue(st + len(1) * 0.35, 'plop', { gain: 0.5 }); cue(st + len(1) * 0.6, 'pop', { gain: 0.6 }); cue(st + len(1) * 0.75, 'slam', { gain: 0.7 }); }

  // 2 · usage rights = the brand uses your reel in its own paid ads
  { const st = cs(2);
    add({ id: 'S02', at: st, cam: [540, 960], zoom: 0.14, note: 'USAGE RIGHTS ribbon, your reel copied onto three brand ad boards (feed, web, poster)', draw(lt, d, t) {
      room(6);
      postCard(540, 760, 0.9 * R2(seg(lt, 0.02, 0.18)), -0.02, 1);
      for (let k = 0; k < 3; k++) { const f = eio(seg(lt, d * (0.25 + k * 0.08), d * (0.45 + k * 0.08))); if (f > 0) { K.dashedRoute([[540, 900], [200 + k * 340, 1200]], f); } adBoard(200 + k * 340, 1300, 0.42 * R2(seg(lt, d * (0.4 + k * 0.08), d * (0.5 + k * 0.08))), (k - 1) * 0.05); }
      K.ribbon('USAGE RIGHTS', 540, 300, R2(seg(lt, d * 0.1, d * 0.35)), 92);
      K.slip('BRAND ADS', 540, 1650, R2(seg(lt, d * 0.65, d * 0.8)), 0.03, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(2) * 0.2, 'slam', { gain: 0.6 }); [0.42, 0.5, 0.58].forEach((a) => cue(st + len(2) * a, 'pop', { gain: 0.5 })); }

  // 3 · whitelisting = the brand pays to run ads through YOUR account
  { const st = cs(3);
    add({ id: 'S03', at: st, cam: [540, 960], zoom: 0.16, note: 'a phone shows YOUR handle profile with a "Sponsored" ad, brand coins pour in from the side: WHITELISTING', draw(lt, d, t) {
      nightPage(7);
      phoneBig(540, 1000, 1.15 * R2(seg(lt, 0.02, 0.18)), 0.02, () => { cut(P_rr(-186, -370, 372, 740, 0), '#FFFBF0', { shadow: 0, edge: 0 }); circle(-120, -290, 40, P.skin); K.label('@you', 20, -290, 44, P.ink);
        postCard(0, 20, 0.85, 0, 1); const s = R2(seg(lt, d * 0.35, d * 0.5)); if (s > 0) { ctx.save(); ctx.translate(0, 300); ctx.scale(s, s); cut(P_rr(-150, -36, 300, 72, 10), P.crimson, { shadow: 0.3, edge: 2 }); K.label('SPONSORED', 0, 2, 34, '#F7EFDC'); ctx.restore(); } });
      for (let k = 0; k < 4; k++) { const f = eio(seg(lt, d * (0.4 + k * 0.06), d * (0.6 + k * 0.06))); if (f > 0 && f < 1) note(lerp(1100, 760, f), lerp(600 + k * 120, 1300, f), 0.45, -0.3); }
      coins(860, 1550, 0.7 * R2(seg(lt, d * 0.6, d * 0.72)), 4);
      K.ribbon('WHITELISTING', 540, 300, R2(seg(lt, d * 0.1, d * 0.35)), 92);
      K.slip('YOUR ACCOUNT', 360, 1650, R2(seg(lt, d * 0.6, d * 0.78)), -0.03, 54);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(3) * 0.2, 'slam', { gain: 0.6 }); cue(st + len(3) * 0.42, 'pop', { gain: 0.5 }); [0.5, 0.56, 0.62, 0.68].forEach((a) => cue(st + len(3) * a, 'plop', { gain: 0.35 })); }

  // 4 · you: skincare creator in Delhi, got paid, three months later the reel is an ad everywhere
  { const st = cs(4), d4 = len(4), mid = st + d4 * 0.45;
    add({ id: 'S04a', at: st, cam: [540, 960], zoom: 0.12, note: 'YOU slip, a creator holding a skincare bottle, coins: SKINCARE · DELHI, PAID ✓', draw(lt, d, t) {
      room(9);
      person({ x: 300, y: 1640, h: 620, arm: 70, top: M.hoodie2, glow: 0.8 });
      bottle(640, 1400, 1.2 * R2(seg(lt, 0.08, 0.25)));
      coins(860, 1400, 0.7 * R2(seg(lt, d * 0.6, d * 0.75)), 3);
      K.slip('YOU', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      K.slip('SKINCARE · DELHI', 540, 400, R2(seg(lt, d * 0.25, d * 0.45)), 0.03, 58);
      K.slip('PAID ✓', 800, 1080, R2(seg(lt, d * 0.65, d * 0.8)), -0.04, 56);
    } });
    add({ id: 'S04b', at: mid, cam: [540, 960], zoom: 0.16, note: 'calendar pages flip to +3 MONTHS (gold), then the same reel on ad boards across a city skyline: EVERYWHERE', draw(lt, d, t) {
      dayPage(10); skyline(11, 1550);
      K.ribbon('+3 MONTHS', 540, 300, R2(seg(lt, 0.02, 0.2)), 96);
      for (let k = 0; k < 4; k++) adBoard(170 + k * 250, 1000 + (k % 2) * 160, 0.4 * R2(seg(lt, d * (0.3 + k * 0.08), d * (0.42 + k * 0.08))), (k - 1.5) * 0.05);
      K.slip('EVERYWHERE', 540, 1700, R2(seg(lt, d * 0.7, d * 0.88)), 0.03, 64);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.4 }); cue(st + d4 * 0.45 * 0.65, 'plop', { gain: 0.5 }); cue(mid, 'whoosh'); cue(mid + 0.15, 'slam', { gain: 0.6 }); [0.3, 0.38, 0.46, 0.54].forEach((a) => cue(mid + d4 * 0.55 * a, 'pop', { gain: 0.45 })); }

  // 5 · and the contract said: forever, no extra pay
  { const st = cs(5);
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.16, note: 'a contract slides in, a crimson FOREVER stamp slams, a ∞ and ₹0 slips', draw(lt, d, t) {
      room(12);
      contract(540, 950, 1.3 * R2(seg(lt, 0.02, 0.18)), -0.03, 'FOREVER', R2(seg(lt, d * 0.3, d * 0.42)));
      bigMark('∞', 540, 400, R2(seg(lt, d * 0.4, d * 0.55)), 0.05, P.crimson, 240);
      K.slip('₹0 EXTRA', 540, 1650, R2(seg(lt, d * 0.6, d * 0.78)), 0.03, 72);
    } });
    cue(st, 'whoosh'); cue(st + len(5) * 0.1, 'slide', { gain: 0.4, dur: 0.4 }); cue(st + len(5) * 0.33, 'slam', { gain: 0.9 }); cue(st + len(5) * 0.62, 'thud', { gain: 0.6 }); }

  // 6 · game changer: per an Indian agency, 30 days of paid usage = +20-40% on the fee
  { const st = cs(6), d6 = len(6), mid = st + d6 * 0.45;
    add({ id: 'S06a', at: st, cam: [540, 960], zoom: 0.12, note: 'GAME CHANGER + INDIAN AGENCY slips, a calendar 30 DAYS', draw(lt, d, t) {
      dayPage(13);
      K.slip('GAME CHANGER', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      K.slip('INDIAN AGENCY', 540, 380, R2(seg(lt, d * 0.15, d * 0.3)), 0.03, 54);
      const s = R2(seg(lt, d * 0.35, d * 0.5)); if (s > 0) { ctx.save(); ctx.translate(540, 1050); ctx.scale(s, s); cut(P_rr(-260, -280, 520, 560, 18), '#FFFBF0'); cut(P_rr(-260, -280, 520, 130, 18), P.crimson, { shadow: 0, edge: 3 }); K.label('PAID ADS', 0, -215, 52, '#F7EFDC');
        ctx.restore(); bigMark('30', 540, 1080, s, 0, P.gold, 280); K.label('DAYS', 540, 1260, 60 * s || 1, P.ink); }
    } });
    add({ id: 'S06b', at: mid, cam: [540, 960], zoom: 0.16, note: 'two bars: base fee (stone) vs base + usage (crimson top slice), gold +20-40%', draw(lt, d, t) {
      room(14);
      const g = eo(seg(lt, 0.02, d * 0.3)); if (g > 0) cut(P_rr(160, 1400 - 500 * g, 260, 500 * g, 10), P.stone);
      K.label('FEE', 290, 1460, 48);
      const g2 = eo(seg(lt, d * 0.15, d * 0.45)); if (g2 > 0) { cut(P_rr(640, 1400 - 500 * g2, 260, 500 * g2, 10), P.stone); }
      const g3 = eo(seg(lt, d * 0.45, d * 0.65)); if (g3 > 0) cut(P_rr(640, 900 - 200 * g3, 260, 200 * g3, 10), P.crimson);
      K.label('FEE + ADS', 770, 1460, 48);
      bigMark('+20-40%', 540, 420, R2(seg(lt, d * 0.55, d * 0.72)), -0.02, P.gold, 170);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d6 * 0.45 * 0.2, 'pop', { gain: 0.5 }); cue(st + d6 * 0.45 * 0.4, 'slam', { gain: 0.6 }); cue(mid, 'whoosh'); cue(mid + d6 * 0.55 * 0.2, 'slide', { gain: 0.4, dur: 0.6 }); cue(mid + d6 * 0.55 * 0.6, 'slam', { gain: 0.8 }); }

  // 7 · and 90 days: +40-75%
  { const st = cs(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.16, note: 'calendar 90 DAYS (gold), the crimson slice on the bar grows taller: +40-75%', draw(lt, d, t) {
      room(15);
      cut(P_rr(160, 900, 260, 500, 10), P.stone); K.label('FEE', 290, 1460, 48);
      cut(P_rr(640, 900, 260, 500, 10), P.stone); const g = eo(seg(lt, d * 0.25, d * 0.6)); cut(P_rr(640, 900 - lerp(200, 380, g), 260, lerp(200, 380, g), 10), P.crimson);
      K.label('FEE + ADS', 770, 1460, 48);
      K.ribbon('90 DAYS', 540, 200, R2(seg(lt, 0.02, 0.2)), 96);
      bigMark('+40-75%', 540, 400, R2(seg(lt, d * 0.5, d * 0.68)), -0.02, P.gold, 170);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.6 }); cue(st + len(7) * 0.3, 'slide', { gain: 0.4, dur: 0.6 }); cue(st + len(7) * 0.55, 'slam', { gain: 0.8 }); }

  // 8 · craziest: ₹1 lakh reel × 40% = ₹40,000 extra
  { const st = cs(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip, ₹1 LAKH card × 40% → coins pile, gold ₹40,000', draw(lt, d, t) {
      nightPage(16);
      K.slip('CRAZIEST PART', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      K.slip('₹1 LAKH REEL', 540, 470, R2(seg(lt, d * 0.1, d * 0.25)), 0.03, 64);
      bigMark('× 40%', 540, 720, R2(seg(lt, d * 0.3, d * 0.45)), 0.03, P.crimson, 170);
      for (let k = 0; k < 4; k++) note(300 + k * 160, 1180 - k * 30, 0.7 * R2(seg(lt, d * (0.45 + k * 0.05), d * (0.55 + k * 0.05))), (k - 1.5) * 0.15);
      coins(540, 1420, 0.9 * R2(seg(lt, d * 0.5, d * 0.62)), 5);
      K.ribbon('₹40,000', 540, 1660, R2(seg(lt, d * 0.65, d * 0.88)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(8) * 0.15, 'pop', { gain: 0.5 }); cue(st + len(8) * 0.35, 'slam', { gain: 0.6 }); [0.48, 0.53, 0.58, 0.63].forEach((a) => cue(st + len(8) * a, 'plop', { gain: 0.35 })); cue(st + len(8) * 0.7, 'sparkle', { gain: 0.6 }); }

  // 9 · step 1: get it in writing: how many days, which platforms, what use
  { const st = cs(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '1 IN WRITING card, a contract with three ticked slips: DAYS / PLATFORMS / USE', draw(lt, d, t) {
      dayPage(17);
      rankCard(1, 'IN WRITING', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.02, 600);
      contract(330, 1000, 1.05 * R2(seg(lt, d * 0.05, d * 0.2)), -0.04);
      [['30 DAYS', 0.3], ['PLATFORMS', 0.48], ['WHICH USE', 0.66]].forEach(([w, a], k) => K.slip('✓ ' + w, 760, 720 + k * 260, R2(seg(lt, d * a, d * (a + 0.12))), (k - 1) * 0.04, 54));
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(9) * 0.1, 'slide', { gain: 0.4, dur: 0.3 }); [0.3, 0.48, 0.66].forEach((a) => cue(st + len(9) * a, 'pop', { gain: 0.6 })); }

  // 10 · step 2: if they ask for forever, say clearly: separate fee
  { const st = cs(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: '2 FOREVER = EXTRA card, brand bubble "forever?", your bubble "extra fee", ∞ with a ₹ tag', draw(lt, d, t) {
      nightPage(18);
      rankCard(2, 'FOREVER = EXTRA', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.02, 720);
      bubble('forever?', 100, 600, R2(seg(lt, d * 0.15, d * 0.3)), false, 64);
      bubble('separate fee', 980, 820, R2(seg(lt, d * 0.45, d * 0.6)), true, 64);
      bigMark('∞', 420, 1250, R2(seg(lt, d * 0.55, d * 0.7)), 0.04, P.crimson, 300);
      bigMark('= ₹', 720, 1250, R2(seg(lt, d * 0.65, d * 0.8)), -0.04, P.gold, 220);
      person({ x: 540, y: 1780, h: 340, arm: 120, top: M.hoodie2, phone: false });
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(10) * 0.2, 'bubbles', { gain: 0.4, dur: 0.3 }); cue(st + len(10) * 0.5, 'bubbles', { gain: 0.4, dur: 0.3 }); cue(st + len(10) * 0.6, 'pop', { gain: 0.6 }); cue(st + len(10) * 0.7, 'slam', { gain: 0.8 }); }

  // 11 · loop: one fee for the post, a separate fee for the ad (back to beat-0 reel → billboard)
  { const st = cs(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: 'split: reel card + ₹ | the beat-0 billboard + its own ₹ coins', draw(lt, d, t) {
      dayPage(1); skyline(3, 1650);
      line([[540, 420], [540, 1500]], 'rgba(62,44,30,0.35)', 6);
      postCard(270, 800, 0.9 * R2(seg(lt, 0.02, 0.18)), -0.04, 1);
      coins(270, 1250, 0.6 * R2(seg(lt, d * 0.15, d * 0.3)), 3);
      K.slip('POST ₹', 270, 1400, R2(seg(lt, d * 0.2, d * 0.35)), -0.04, 50);
      adBoard(810, 1000, 0.5 * R2(seg(lt, d * 0.4, d * 0.55)), 0.03);
      coins(810, 1250, 0.6 * R2(seg(lt, d * 0.55, d * 0.68)), 3);
      K.slip('AD ₹', 810, 1400, R2(seg(lt, d * 0.6, d * 0.72)), 0.04, 50);
      K.ribbon('TWO FEES', 540, 300, R2(seg(lt, d * 0.7, d * 0.95)), 96);
    } });
    cue(st, 'whoosh'); cue(st + len(11) * 0.1, 'pop', { gain: 0.6 }); cue(st + len(11) * 0.25, 'plop', { gain: 0.5 }); cue(st + len(11) * 0.45, 'pop', { gain: 0.6 }); cue(st + len(11) * 0.6, 'plop', { gain: 0.5 }); cue(st + len(11) * 0.75, 'slam', { gain: 0.8 }); }

  // 12 · follow + send to the creator friend whose reel is running as an ad
  { const st = cs(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, a friend looking at a small AD board, gold note flies to them, handle slip', draw(lt, d, t) {
      dayPage(20); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 40, dir: -1, top: P.forest, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      adBoard(330, 1330, 0.42 * R2(seg(lt, d * 0.3, d * 0.45)), -0.03);
      const f = eio(seg(lt, d * 0.45, d * 0.8)); if (f > 0 && f < 1) note(lerp(150, 620, f), lerp(1050, 1000, f) - Math.sin(f * Math.PI) * 120, 0.5, -0.1);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(12) * 0.5, 'zip', { gain: 0.4 }); cue(st + len(12) * 0.8, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
