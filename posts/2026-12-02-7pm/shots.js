// 2 Dec 7pm: BRAND DEAL PAYMENTS IN INDIA: GETTING PAID ON TIME. Paper style.
// Facts (opened 1 Dec 2026): Ministry of MSME (DC-MSME), "Legal Framework" note: buyer must pay for "supplies of goods
// or services"; if not paid in time, "compound interest with the monthly rests" at "three times of the bank rate
// notified by RBI"; "every reference made to MSEFC shall be decided within a period of ninety days".
// LawBhoomi (2026), MSMED Act s.15: pay on the date agreed in writing, else within 15 days of acceptance; an agreed
// period "cannot exceed forty-five days"; s.18: either party "may make a reference to" the MSE Facilitation Council.
// Cashfree (29 May 2026): "within 45 days if any written agreement exists, and within 15 days if there is no written
// agreement"; buyers check the supplier's Udyam registration to see whether the rule applies.
// The Indore food creator is a generic invented example; advance / invoice / reminder steps are nser's advice.
// No real person's likeness, no logos. Not legal advice (said in the caption).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, postCard, bigMark, rankCard, note, coins, wallet, clock, strike } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

/** a paper calendar page with a big day number on it */
function calPage(txt, x, y, s, rot = 0, top = P.crimson, ink = P.ink, size = 150) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-150, -170, 300, 340, 14), '#FFFBF0'); cut(P_rr(-150, -170, 300, 80, 14), top, { shadow: 0.2, edge: 3 }); circle(-80, -170, 14, P.ink); circle(80, -170, 14, P.ink);
  K.label(txt, 0, 50, size, ink); ctx.restore(); }
/** a paper invoice / contract sheet; lines = labels shown on it */
function sheet(title, lines, x, y, s, rot = 0, w = 420, h = 540) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-w / 2, -h / 2, w, h, 10), '#FFFBF0'); K.label(title, 0, -h / 2 + 60, 48, P.ink); line([[-w / 2 + 40, -h / 2 + 100], [w / 2 - 40, -h / 2 + 100]], P.ink, 4);
  lines.forEach((l, k) => { if (l) K.label(l, 0, -h / 2 + 170 + k * 80, 40, k === 0 ? P.crimson : P.ink); else line([[-w / 2 + 50, -h / 2 + 170 + k * 80], [w / 2 - 80, -h / 2 + 170 + k * 80]], 'rgba(62,44,30,0.25)', 12); }); ctx.restore(); }
/** a round rubber stamp */
function stamp(txt, x, y, s, rot = -0.2, col = P.crimson) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.arc(0, 0, 120, 0, TAU); ctx.lineWidth = 12; ctx.strokeStyle = col; ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 96, 0, TAU); ctx.lineWidth = 4; ctx.stroke(); K.label(txt, 0, 4, 44, col); ctx.restore(); }
/** a pillared government building (council) */
function hall(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-300, -40, 600, 40, 4), P.stoneDark); for (let i = 0; i < 5; i++) cut(P_rr(-250 + i * 115, -330, 50, 290, 6), '#F3E9D2', { shadow: 0.4, edge: 3 });
  cut(P_rr(-290, -370, 580, 50, 4), P.stone); cut(P_poly([[-310, -370], [0, -520], [310, -370]]), P.stone); ctx.restore(); }
/** a paper weighing scale (justice) */
function scale(x, y, s, tilt = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-14, -260, 28, 260, 8), P.sepia); cut(P_rr(-90, -20, 180, 30, 8), P.sepia); ctx.save(); ctx.translate(0, -250); ctx.rotate(tilt); cut(P_rr(-200, -10, 400, 20, 8), P.ink, { shadow: 0.3, edge: 2 });
  for (const k of [-1, 1]) { const yy = 100 + k * 0; line([[k * 190, 0], [k * 190 - 60, yy], [k * 190 + 60, yy], [k * 190, 0]], P.ink, 4); ctx.save(); ctx.translate(k * 190, yy); ctx.rotate(-tilt); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 80, 22, 0, 0, Math.PI); ctx.closePath(); }, P.gold, { shadow: 0.3, edge: 3 }); ctx.restore(); }
  ctx.restore(); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · deal done, reel posted, payment still not here?
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.1, note: 'DEAL ✓ and POSTED ✓ ticks land on a phone with the reel', draw(lt, d, t) {
      room(1);
      phoneBig(540, 980, 1.2 * R2(seg(lt, 0.02, 0.2)), -0.03, () => { cut(P_rr(-186, -370, 372, 740, 0), P.sea, { shadow: 0, edge: 0 }); postCard(0, -20, 0.9, 0, 1); });
      K.slip('DEAL ✓', 260, 360, R2(seg(lt, d * 0.15, d * 0.3)), -0.05, 66);
      K.slip('POSTED ✓', 800, 360, R2(seg(lt, d * 0.4, d * 0.55)), 0.04, 66);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.16, note: 'an empty open wallet, a clock ticking, crimson ?: PAYMENT?', draw(lt, d, t) {
      nightPage(2);
      wallet(540, 1050, 1.5 * R2(seg(lt, 0.02, 0.18)), eo(seg(lt, d * 0.15, d * 0.35)));
      clock(830, 600, 0.9 * R2(seg(lt, d * 0.2, d * 0.35)), t * 3);
      bigMark('?', 280, 620, R2(seg(lt, d * 0.35, d * 0.5)), 0.06 * Math.sin(t * 3), P.crimson, 260);
      K.ribbon('PAYMENT?', 540, 1500, R2(seg(lt, d * 0.5, d * 0.85)), 100);
    } });
    cue(st, 'whoosh'); cue(st + d0 * 0.5 * 0.25, 'pop', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.5, 'pop', { gain: 0.5 }); cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.25, 'slide', { gain: 0.4, dur: 0.5 }); cue(mid + d0 * 0.5 * 0.55, 'slam', { gain: 0.7 }); }

  // 1 · simply put: fix the payment date in writing before you start
  { const st = cs(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip, a deal sheet gets a PAY BY date written on and a calendar page pinned: IN WRITING, FIRST', draw(lt, d, t) {
      dayPage(3);
      K.slip('SIMPLY PUT', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      sheet('DEAL', ['PAY BY', '', '', ''], 400, 900, 1.15 * R2(seg(lt, d * 0.1, d * 0.25)), -0.03);
      calPage('DATE', 800, 700, 0.9 * R2(seg(lt, d * 0.35, d * 0.5)), 0.08, P.crimson, P.gold, 90);
      const p = eo(seg(lt, d * 0.3, d * 0.5)); if (p > 0) line([[260, 1020], [260 + 280 * p, 1020]], P.crimson, 10);
      K.ribbon('IN WRITING, FIRST', 540, 1520, R2(seg(lt, d * 0.6, d * 0.9)), 84);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(1) * 0.12, 'plop', { gain: 0.5 }); cue(st + len(1) * 0.35, 'zip', { gain: 0.5 }); cue(st + len(1) * 0.62, 'slam', { gain: 0.8 }); }

  // 2 · few know: Udyam-registered micro or small business: law is on your side
  { const st = cs(2);
    add({ id: 'S02', at: st, cam: [540, 960], zoom: 0.14, note: 'a creator figure gets an MSE stamp on a UDYAM on a certificate, scale tips to their side: LAW ON YOUR SIDE', draw(lt, d, t) {
      room(4);
      person({ x: 250, y: 1560, h: 620, arm: 60, top: M.tee, phone: false });
      sheet('UDYAM', ['MICRO / SMALL', '', ''], 740, 720, 0.95 * R2(seg(lt, 0.05, 0.22)), 0.04, 440, 420);
      stamp('MSE', 860, 860, R2(seg(lt, d * 0.3, d * 0.42)), -0.2, P.crimson);
      scale(700, 1380, 1.0 * R2(seg(lt, d * 0.45, d * 0.6)), -0.15 * eo(seg(lt, d * 0.6, d * 0.8)));
      K.ribbon('LAW ON YOUR SIDE', 540, 260, R2(seg(lt, d * 0.65, d * 0.92)), 84);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(2) * 0.35, 'slam', { gain: 0.7 }); cue(st + len(2) * 0.65, 'slide', { gain: 0.4, dur: 0.5 }); cue(st + len(2) * 0.72, 'slam', { gain: 0.6 }); }

  // 3 · MSMED Act: written agreement: max 45 days; otherwise 15 days
  { const st = cs(3), d3 = len(3), mid = st + d3 * 0.5;
    add({ id: 'S03a', at: st, cam: [540, 960], zoom: 0.12, note: 'MSMED ACT slip; a signed agreement sheet + gold calendar 45: MAX 45 DAYS', draw(lt, d, t) {
      dayPage(5);
      K.slip('MSMED ACT', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      sheet('AGREEMENT', ['SIGNED ✓', '', '', ''], 300, 900, 1.0 * R2(seg(lt, d * 0.1, d * 0.25)), -0.05);
      calPage('45', 790, 900, 1.2 * R2(seg(lt, d * 0.35, d * 0.5)), 0.05, P.crimson, P.gold, 170);
      K.ribbon('MAX 45 DAYS', 540, 1520, R2(seg(lt, d * 0.55, d * 0.85)), 96);
    } });
    add({ id: 'S03b', at: mid, cam: [540, 960], zoom: 0.16, note: 'agreement sheet struck out, calendar flips to 15: NO AGREEMENT: 15 DAYS', draw(lt, d, t) {
      room(6);
      sheet('AGREEMENT', ['', '', '', ''], 300, 880, 0.9 * R2(seg(lt, 0.02, 0.15)), -0.05); strike(110, 900, 380, eo(seg(lt, d * 0.15, d * 0.35)));
      calPage('15', 790, 880, 1.2 * R2(seg(lt, d * 0.3, d * 0.45)), -0.05, P.crimson, P.gold, 170);
      K.slip('NO AGREEMENT?', 540, 300, R2(seg(lt, d * 0.05, d * 0.2)), 0.03, 64);
      K.ribbon('15 DAYS', 540, 1520, R2(seg(lt, d * 0.5, d * 0.8)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d3 * 0.5 * 0.4, 'pop', { gain: 0.6 }); cue(st + d3 * 0.5 * 0.6, 'slam', { gain: 0.7 }); cue(mid, 'whoosh'); cue(mid + d3 * 0.5 * 0.2, 'zip', { gain: 0.5 }); cue(mid + d3 * 0.5 * 0.55, 'slam', { gain: 0.8 }); }

  // 4 · applies to services too, not just goods
  { const st = cs(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.14, note: 'GOODS box ✓ and SERVICES (a reel card + camera) ✓ side by side: SERVICES TOO', draw(lt, d, t) {
      nightPage(7);
      const sb = R2(seg(lt, 0.02, 0.2)); if (sb > 0) { ctx.save(); ctx.translate(280, 860); ctx.scale(sb, sb); cut(P_rr(-170, -150, 340, 300, 10), '#B08A5E'); cut(P_rr(-170, -150, 340, 60, 6), '#C9A574', { shadow: 0.2, edge: 3 }); line([[0, -150], [0, 150]], 'rgba(62,44,30,0.4)', 8); ctx.restore(); }
      K.slip('GOODS ✓', 280, 1120, R2(seg(lt, d * 0.1, d * 0.25)), -0.04, 60);
      postCard(800, 830, 1.0 * R2(seg(lt, d * 0.3, d * 0.45)), 0.05, 1);
      K.slip('SERVICES ✓', 800, 1120, R2(seg(lt, d * 0.45, d * 0.6)), 0.04, 60);
      K.ribbon('YOUR REEL COUNTS', 540, 1480, R2(seg(lt, d * 0.62, d * 0.9)), 84);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(4) * 0.35, 'pop', { gain: 0.5 }); cue(st + len(4) * 0.5, 'plop', { gain: 0.5 }); cue(st + len(4) * 0.65, 'slam', { gain: 0.8 }); }

  // 5 · you: food creator in Indore, reel posted, brand: "we'll see next month"
  { const st = cs(5), d5 = len(5), mid = st + d5 * 0.45;
    add({ id: 'S05a', at: st, cam: [540, 960], zoom: 0.12, note: 'YOU slip, creator at a table with a steaming plate (cup + pot), FOOD · INDORE', draw(lt, d, t) {
      room(8);
      K.slip('YOU', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      person({ x: 280, y: 1560, h: 640, arm: 70, top: M.hoodie2, glow: 0.8 });
      cut(P_rr(500, 1160, 480, 40, 8), P.sepia); cut(P_rr(540, 1200, 30, 300, 6), P.sepia); cut(P_rr(910, 1200, 30, 300, 6), P.sepia);
      cut(() => { ctx.beginPath(); ctx.ellipse(740, 1140, 150 * R2(seg(lt, d * 0.15, d * 0.3)), 34, 0, 0, TAU); }, '#FFFBF0', { shadow: 0.5, edge: 4 });
      for (let k = 0; k < 4; k++) circle(680 + k * 40, 1120 - (k % 2) * 14, 26 * R2(seg(lt, d * (0.25 + k * 0.04), d * (0.35 + k * 0.04))), k % 2 ? P.gold : '#D98C3A');
      K.slip('FOOD · INDORE', 540, 400, R2(seg(lt, d * 0.35, d * 0.55)), 0.03, 60);
    } });
    add({ id: 'S05b', at: mid, cam: [540, 960], zoom: 0.16, note: 'DM on phone: me "Payment?" brand "next month", calendar page flips', draw(lt, d, t) {
      dayPage(9);
      phoneBig(540, 900, 1.2 * R2(seg(lt, 0.02, 0.18)), 0.02, () => { cut(P_rr(-186, -370, 372, 740, 0), '#F3E9D2', { shadow: 0, edge: 0 }); cut(P_rr(-186, -370, 372, 90, 0), P.sea, { shadow: 0, edge: 0 }); K.label('BRAND', 0, -322, 44); });
      bubble('Payment?', 700, 760, R2(seg(lt, d * 0.15, d * 0.28)), true, 60);
      bubble('next month', 390, 960, R2(seg(lt, d * 0.4, d * 0.55)), false, 60);
      calPage('NEXT', 870, 1450, 0.8 * R2(seg(lt, d * 0.6, d * 0.75)), 0.1, P.crimson, P.ink, 70);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.4 }); cue(st + d5 * 0.45 * 0.4, 'pop', { gain: 0.5 }); cue(mid, 'whoosh'); cue(mid + d5 * 0.55 * 0.2, 'bubbles', { gain: 0.4, dur: 0.3 }); cue(mid + d5 * 0.55 * 0.45, 'bubbles', { gain: 0.4, dur: 0.3 }); cue(mid + d5 * 0.55 * 0.65, 'slam', { gain: 0.6 }); }

  // 6 · two months go by, you keep sending follow-ups
  { const st = cs(6);
    add({ id: 'S06', at: st, cam: [540, 960], zoom: 0.18, note: 'calendar pages fly off (2 MONTHS), a stack of grey "follow up" bubbles piles up, no reply', draw(lt, d, t) {
      nightPage(10);
      for (let k = 0; k < 6; k++) { const f = eio(seg(lt, d * (0.05 + k * 0.08), d * (0.2 + k * 0.08))); calPage(String(k + 1), 300 + 500 * f, 560 - 300 * f, 0.7 * (1 - f * 0.5), f * 1.5, P.crimson, P.ink, 110); }
      for (let k = 0; k < 4; k++) bubble('following up…', 960, 900 + k * 140, R2(seg(lt, d * (0.3 + k * 0.1), d * (0.4 + k * 0.1))), true, 50);
      K.slip('NO REPLY', 300, 1500, R2(seg(lt, d * 0.75, d * 0.88)), -0.04, 60);
      K.ribbon('2 MONTHS', 540, 260, R2(seg(lt, d * 0.2, d * 0.45)), 96);
    } });
    cue(st, 'whoosh'); [0.1, 0.18, 0.26, 0.34].forEach((a) => cue(st + len(6) * a, 'slide', { gain: 0.3, dur: 0.3 })); [0.35, 0.45, 0.55, 0.65].forEach((a) => cue(st + len(6) * a, 'bubbles', { gain: 0.3, dur: 0.2 })); cue(st + len(6) * 0.8, 'tock', { gain: 0.6 }); }

  // 7 · game changer: late payment = compound interest at 3x the RBI bank rate
  { const st = cs(7), d7 = len(7), mid = st + d7 * 0.45;
    add({ id: 'S07a', at: st, cam: [540, 960], zoom: 0.12, note: 'GAME CHANGER slip, a LATE stamp on the invoice, coins start stacking', draw(lt, d, t) {
      room(11);
      K.slip('GAME CHANGER', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      sheet('INVOICE', ['₹ DUE', '', '', ''], 360, 880, 1.05 * R2(seg(lt, 0.02, d * 0.15)), -0.04);
      stamp('LATE', 470, 1050, R2(seg(lt, d * 0.3, d * 0.42)), -0.25);
      coins(820, 1250, 1.0 * R2(seg(lt, d * 0.5, d * 0.62)), 1 + Math.floor(5 * eo(seg(lt, d * 0.5, d * 0.95))));
    } });
    add({ id: 'S07b', at: mid, cam: [540, 960], zoom: 0.16, note: 'BANK RATE coin stack ×3 = three stacks, gold "3×": COMPOUND INTEREST', draw(lt, d, t) {
      dayPage(12);
      K.slip('RBI BANK RATE', 540, 300, R2(seg(lt, 0.02, 0.15)), -0.03, 60);
      for (let k = 0; k < 3; k++) coins(260 + k * 280, 1150, 1.0 * R2(seg(lt, d * (0.15 + k * 0.12), d * (0.25 + k * 0.12))), 4 + k * 2);
      bigMark('3×', 540, 650, R2(seg(lt, d * 0.45, d * 0.6)), -0.03, P.gold, 300);
      K.ribbon('COMPOUND INTEREST', 540, 1500, R2(seg(lt, d * 0.6, d * 0.9)), 80);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d7 * 0.45 * 0.35, 'slam', { gain: 0.8 }); cue(st + d7 * 0.45 * 0.6, 'plop', { gain: 0.4 }); cue(mid, 'whoosh'); [0.2, 0.32, 0.44].forEach((a) => cue(mid + d7 * 0.55 * a, 'plop', { gain: 0.5 })); cue(mid + d7 * 0.55 * 0.5, 'slam', { gain: 0.8 }); cue(mid + d7 * 0.55 * 0.65, 'sparkle', { gain: 0.5 }); }

  // 8 · craziest: dispute -> your state's MSE Facilitation Council, decides within 90 days
  { const st = cs(8), d8 = len(8), mid = st + d8 * 0.5;
    add({ id: 'S08a', at: st, cam: [540, 960], zoom: 0.12, note: 'CRAZIEST PART slip, a pillared council hall, creator walks up: MSE COUNCIL', draw(lt, d, t) {
      dayPage(13); ground(1450);
      K.slip('CRAZIEST PART', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      hall(620, 1450, 1.1 * R2(seg(lt, d * 0.1, d * 0.28)));
      person({ x: lerp(60, 220, eo(seg(lt, d * 0.2, d * 0.7))), y: 1640, h: 560, arm: 60, top: M.hoodie2, phone: false, walk: lt * 8 });
      K.ribbon('MSE COUNCIL', 540, 420, R2(seg(lt, d * 0.45, d * 0.75)), 96);
    } });
    add({ id: 'S08b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a calendar with gold 90 and a ticking clock: DECIDED IN 90 DAYS', draw(lt, d, t) {
      nightPage(14);
      calPage('90', 400, 880, 1.4 * R2(seg(lt, 0.02, 0.18)), -0.05, P.crimson, P.gold, 180);
      clock(820, 640, 0.9 * R2(seg(lt, d * 0.2, d * 0.35)), t * 2);
      scale(820, 1280, 0.9 * R2(seg(lt, d * 0.3, d * 0.45)), 0.08 * Math.sin(t * 2));
      K.ribbon('DECIDED IN 90 DAYS', 540, 1560, R2(seg(lt, d * 0.5, d * 0.85)), 76);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d8 * 0.5 * 0.2, 'slam', { gain: 0.6 }); cue(st + d8 * 0.5 * 0.5, 'pop', { gain: 0.5 }); cue(mid, 'whoosh'); cue(mid + d8 * 0.5 * 0.1, 'slam', { gain: 0.7 }); cue(mid + d8 * 0.5 * 0.3, 'tock', { gain: 0.5 }); cue(mid + d8 * 0.5 * 0.55, 'slam', { gain: 0.8 }); }

  // 9 · step 1: on big deals, ask for part in advance
  { const st = cs(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '1 ASK FOR ADVANCE card: the fee splits into two notes, the first slides into the wallet before the camera rolls', draw(lt, d, t) {
      dayPage(15);
      rankCard(1, 'ASK FOR ADVANCE', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.02, 720);
      wallet(300, 1250, 1.0 * R2(seg(lt, d * 0.1, d * 0.25)), 1);
      const f = eio(seg(lt, d * 0.4, d * 0.7)); note(lerp(640, 300, f), lerp(780, 1150, f), 1.1 * R2(seg(lt, d * 0.2, d * 0.32)), lerp(0.1, 0, f));
      note(780, 950, 1.1 * R2(seg(lt, d * 0.25, d * 0.37)), -0.08);
      K.slip('BEFORE', 300, 1520, R2(seg(lt, d * 0.65, d * 0.78)), -0.04, 56); K.slip('AFTER', 780, 1150, R2(seg(lt, d * 0.7, d * 0.82)), 0.04, 56);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(9) * 0.25, 'pop', { gain: 0.5 }); cue(st + len(9) * 0.5, 'zip', { gain: 0.5 }); cue(st + len(9) * 0.7, 'plop', { gain: 0.6 }); }

  // 10 · step 2: due date + Udyam number on the invoice; polite reminder the day it passes
  { const st = cs(10), d10 = len(10), mid = st + d10 * 0.5;
    add({ id: 'S10a', at: st, cam: [540, 960], zoom: 0.12, note: '2 SMART INVOICE card: invoice gets DUE DATE and UDYAM NO. lines', draw(lt, d, t) {
      nightPage(16);
      rankCard(2, 'SMART INVOICE', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.02, 680);
      sheet('INVOICE', ['', '', '', ''], 540, 950, 1.3 * R2(seg(lt, 0.05, 0.2)), 0.02);
      K.slip('DUE DATE', 540, 820, R2(seg(lt, d * 0.3, d * 0.45)), -0.03, 60);
      K.slip('UDYAM NO.', 540, 1000, R2(seg(lt, d * 0.55, d * 0.7)), 0.03, 60);
    } });
    add({ id: 'S10b', at: mid, cam: [540, 960], zoom: 0.16, note: 'calendar DUE page, then a polite reminder bubble with a gold plane', draw(lt, d, t) {
      dayPage(17);
      calPage('DUE', 300, 700, 1.0 * R2(seg(lt, 0.02, 0.15)), -0.05, P.crimson, P.crimson, 100);
      bubble('Gentle reminder!', 960, 1150, R2(seg(lt, d * 0.3, d * 0.45)), true, 56);
      K.ribbon('SAME DAY', 540, 1500, R2(seg(lt, d * 0.5, d * 0.8)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d10 * 0.5 * 0.4, 'pop', { gain: 0.6 }); cue(st + d10 * 0.5 * 0.62, 'pop', { gain: 0.6 }); cue(mid, 'whoosh'); cue(mid + d10 * 0.5 * 0.35, 'bubbles', { gain: 0.4, dur: 0.3 }); cue(mid + d10 * 0.5 * 0.55, 'slam', { gain: 0.7 }); }

  // 11 · loop: reel on time, money on time (back to the beat-0 wallet, now full)
  { const st = cs(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: 'beat-0 phone + wallet; wallet fills with notes: REEL ON TIME / MONEY ON TIME', draw(lt, d, t) {
      room(1);
      phoneBig(290, 860, 0.85 * R2(seg(lt, 0.02, 0.15)), -0.05, () => { cut(P_rr(-186, -370, 372, 740, 0), P.sea, { shadow: 0, edge: 0 }); postCard(0, -20, 0.9, 0, 1); });
      wallet(780, 1000, 1.1 * R2(seg(lt, d * 0.1, d * 0.22)), 1);
      for (let k = 0; k < 3; k++) { const f = eo(seg(lt, d * (0.2 + k * 0.07), d * (0.32 + k * 0.07))); if (f > 0) note(780 + (k - 1) * 30, lerp(500, 900 - k * 20, f), 0.8, (k - 1) * 0.1); }
      K.slip('REEL ON TIME', 290, 1420, R2(seg(lt, 0.02, d * 0.15)), -0.04, 56);
      K.slip('MONEY ON TIME', 780, 1420, R2(seg(lt, d * 0.35, d * 0.5)), 0.04, 56);
      K.ribbon('BOTH ✓', 540, 300, R2(seg(lt, d * 0.45, d * 0.7)), 110);
    } });
    cue(st, 'whoosh'); cue(st + len(11) * 0.1, 'pop', { gain: 0.6 }); [0.25, 0.32, 0.39].forEach((a) => cue(st + len(11) * a, 'plop', { gain: 0.5 })); cue(st + len(11) * 0.5, 'slam', { gain: 0.8 }); }

  // 12 · follow + send to the friend whose payment is stuck
  { const st = cs(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, a friend with an empty wallet and a clock, handle slip', draw(lt, d, t) {
      dayPage(20); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 40, dir: -1, top: P.forest, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      wallet(330, 1350, 0.8 * R2(seg(lt, d * 0.3, d * 0.45)), 1);
      clock(330, 1080, 0.6 * R2(seg(lt, d * 0.4, d * 0.55)), t * 3);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(12) * 0.4, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
