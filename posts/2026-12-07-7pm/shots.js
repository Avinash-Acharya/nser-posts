// 7 Dec 7pm: PAN, BANK AND UPI: SET UP TO RECEIVE BRAND PAYMENTS IN INDIA. Paper style.
// Facts (opened 6 Dec 2026): Income Tax Department FAQ "What is the rate of tax if provisions of Section 206AA are applicable?":
// "if the recipient fails to furnish his PAN to the deductor then tax shall be deducted at the highest of" the rate in the Act,
// the rate in force, or "the rate of 20%". Income Tax e-Filing "Instant e-PAN" FAQ: "a free, pre-login service on the e-Filing
// portal"; needs "A valid Aadhaar number", "A mobile number linked to that Aadhaar (for OTP verification)", "Access to
// DigiLocker". Instant e-PAN user manual: "Obtain digitally signed PAN in electronic format, free of cost". Wikipedia, "Unified
// Payments Interface": "multiple bank accounts can be linked to a single app"; money sent "using only a unique UPI ID".
// The ₹10,000 deal is an invented example (20% of it = ₹2,000). Cards, bank and QR are generic: no real logos, no likeness.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, postCard, bigMark, rankCard, coins, wallet, hand, note, strike } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

/** a generic PAN-style ID card (no emblem, no real layout): "PAN" title, a photo box, lines */
function panCard(x, y, s, rot = 0, glow = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (glow) { ctx.globalAlpha = glow * 0.35; circle(0, 0, 330, P.gold); ctx.globalAlpha = 1; }
  cut(P_rr(-280, -170, 560, 340, 26), '#E9DDB8', { shadow: 0.6, edge: 5 });
  K.label('PAN', -120, -100, 64, P.royal);
  cut(P_rr(110, -120, 130, 160, 12), P.stone, { shadow: 0, edge: 2 }); circle(175, -60, 34, '#E9DDB8');
  for (let k = 0; k < 3; k++) cut(P_rr(-230, -20 + k * 50, [300, 240, 280][k], 22, 11), 'rgba(40,30,20,0.35)', { shadow: 0, edge: 0 });
  ctx.restore(); }
/** a paper bank building */
function bank(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_poly([[-230, -120], [0, -260], [230, -120]]), P.wine, { shadow: 0.6, edge: 5 });
  for (let k = 0; k < 4; k++) cut(P_rr(-180 + k * 110, -100, 50, 260, 8), '#FFFBF0', { shadow: 0.3, edge: 3 });
  cut(P_rr(-240, 160, 480, 60, 10), P.stone, { shadow: 0.5, edge: 4 }); K.label('BANK', 0, -165, 46, '#F7EFDC'); ctx.restore(); }
/** a generic scan code (random squares, no logo) */
function qr(x, y, s, seed = 3) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-150, -150, 300, 300, 20), '#FFFBF0', { shadow: 0.5, edge: 4 });
  let r = seed; const rn = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) if (rn() > 0.5) cut(P_rr(-117 + i * 26, -117 + j * 26, 24, 24, 3), P.ink, { shadow: 0, edge: 0 });
  [[-117, -117], [65, -117], [-117, 65]].forEach(([a, b]) => { cut(P_rr(a, b, 52, 52, 6), P.ink, { shadow: 0, edge: 0 }); cut(P_rr(a + 12, b + 12, 28, 28, 4), '#FFFBF0', { shadow: 0, edge: 0 }); });
  ctx.restore(); }
/** a rupee note with an amount */
function rupee(text, x, y, s, rot = 0, col = P.forest) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-230, -110, 460, 220, 16), col, { shadow: 0.6, edge: 4 }); cut(P_rr(-200, -80, 400, 160, 10), 'rgba(247,239,220,0.25)', { shadow: 0, edge: 0 });
  K.label(text, 0, 6, 84, '#F7EFDC'); ctx.restore(); }
/** an invoice page */
function invoice(x, y, s, rot = 0, p = 1) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-220, -300, 440, 600, 18), '#FFFBF0', { shadow: 0.6, edge: 4 }); K.label('INVOICE', 0, -230, 54, P.ink);
  for (let k = 0; k < 4; k++) { const w = [320, 260, 300, 200][k] * clamp(p * 4 - k); if (w > 0) cut(P_rr(-170, -150 + k * 60, w, 24, 12), 'rgba(40,30,20,0.3)', { shadow: 0, edge: 0 }); }
  ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · a brand wants to pay you, but no PAN?
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.12, note: 'a brand phone chat: "Send your PAN" bubble, rupee notes waiting on the left: PAYMENT READY', draw(lt, d, t) {
      dayPage(2);
      phoneBig(560, 940, 1.0 * R2(seg(lt, 0.02, 0.2)), 0.03, () => { cut(P_rr(-186, -370, 372, 740, 0), M.screen, { shadow: 0, edge: 0 }); });
      bubble('Payment ready!', 560, 760, R2(seg(lt, d * 0.15, d * 0.3)), false, 52);
      bubble('Send your PAN', 560, 1000, R2(seg(lt, d * 0.35, d * 0.5)), false, 52);
      rupee('₹', 220, 1350, 0.6 * R2(seg(lt, d * 0.1, d * 0.25)), -0.1);
      K.ribbon('BRAND WANTS TO PAY', 540, 1640, R2(seg(lt, d * 0.55, d * 0.85)), 76);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.16, note: 'an empty dashed card outline where a PAN should be, a big crimson ?, a confused figure: NO PAN?', draw(lt, d, t) {
      nightPage(3);
      const s = R2(seg(lt, 0.02, 0.2)); ctx.save(); ctx.translate(540, 700); ctx.scale(s, s); ctx.setLineDash([30, 22]); ctx.lineWidth = 10; ctx.strokeStyle = '#F7EFDC'; ctx.beginPath(); ctx.roundRect(-280, -170, 560, 340, 26); ctx.stroke(); ctx.restore(); ctx.setLineDash([]);
      bigMark('?', 540, 700, R2(seg(lt, d * 0.2, d * 0.35)), 0.06, P.crimson, 260);
      person({ x: 540, y: 1450, h: 460, arm: 90, top: P.wine, phone: false });
      K.ribbon('NO PAN?', 540, 1650, R2(seg(lt, d * 0.45, d * 0.75)), 110);
    } });
    cue(st, 'whoosh'); cue(st + d0 * 0.5 * 0.15, 'pop', { gain: 0.6 }); cue(st + d0 * 0.5 * 0.35, 'pop', { gain: 0.6 }); cue(st + d0 * 0.5 * 0.6, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.2, 'thud', { gain: 0.8 }); cue(mid + d0 * 0.5 * 0.5, 'slam', { gain: 0.8 }); }

  // 1 · simply put: three things: PAN, bank account, UPI
  { const st = cs(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip, three items land in a row with labels: PAN card, bank, scan code; 3 THINGS', draw(lt, d, t) {
      room(5);
      K.slip('SIMPLY PUT', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      bigMark('3', 540, 450, R2(seg(lt, d * 0.08, d * 0.2)), 0, P.gold, 200);
      panCard(540, 760, 0.7 * R2(seg(lt, d * 0.25, d * 0.38)), -0.04); K.slip('PAN', 870, 650, R2(seg(lt, d * 0.3, d * 0.4)), 0.05, 54);
      bank(300, 1180, 0.6 * R2(seg(lt, d * 0.45, d * 0.58))); K.slip('BANK', 300, 1370, R2(seg(lt, d * 0.5, d * 0.6)), -0.04, 54);
      qr(790, 1160, 0.75 * R2(seg(lt, d * 0.65, d * 0.78))); K.slip('UPI', 790, 1370, R2(seg(lt, d * 0.7, d * 0.8)), 0.04, 54);
      K.ribbon('3 THINGS', 540, 1620, R2(seg(lt, d * 0.8, d * 0.95)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(1) * 0.1, 'thud', { gain: 0.6 }); [0.28, 0.48, 0.68].forEach((a) => cue(st + len(1) * a, 'plop', { gain: 0.6 })); cue(st + len(1) * 0.82, 'slam', { gain: 0.7 }); }

  // 2 · Income Tax Dept: no PAN → TDS at 20% or more
  { const st = cs(2), d2 = len(2), mid = st + d2 * 0.45;
    add({ id: 'S02a', at: st, cam: [540, 960], zoom: 0.12, note: 'INCOME TAX RULE slip, a rule book page with a crimson stamp NO PAN', draw(lt, d, t) {
      dayPage(6);
      K.slip('INCOME TAX RULE', 540, 260, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      cut(P_rr(260, 480, 560, 760, 20), '#FFFBF0', { shadow: 0.6 * R2(seg(lt, 0.05, 0.2)), edge: 4 });
      for (let k = 0; k < 7; k++) { const w = 440 * clamp(seg(lt, d * 0.1, d * 0.6) * 7 - k); if (w > 0) cut(P_rr(320, 560 + k * 80, w * (k % 3 ? 1 : 0.7), 26, 13), 'rgba(40,30,20,0.3)', { shadow: 0, edge: 0 }); }
      K.seal(540, 1150, 1.1 * R2(seg(lt, d * 0.55, d * 0.7)), '!');
      K.ribbon('NO PAN', 540, 1600, R2(seg(lt, d * 0.6, d * 0.85)), 110);
    } });
    add({ id: 'S02b', at: mid, cam: [540, 960], zoom: 0.18, note: 'giant gold 20%+ stamps; scissors-like cut line slices a rupee note: TDS CUT', draw(lt, d, t) {
      nightPage(7);
      bigMark('20%+', 540, 640, R2(seg(lt, 0.05, 0.25)), -0.04, P.gold, 260);
      const f = eio(seg(lt, d * 0.35, d * 0.65));
      rupee('₹', 460 - f * 40, 1100 + f * 30, 1.0 * R2(seg(lt, d * 0.1, d * 0.25)), -0.05);
      if (f > 0) { ctx.save(); ctx.beginPath(); ctx.rect(640, 900, 400, 400); ctx.clip(); rupee('₹', 460 + f * 120, 1100 - f * 60, 1.0, -0.05 + f * 0.3, P.crimson); ctx.restore(); }
      K.ribbon('TDS CUT', 540, 1550, R2(seg(lt, d * 0.5, d * 0.8)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d2 * 0.45 * 0.15, 'slide', { gain: 0.4, dur: 1 }); cue(st + d2 * 0.45 * 0.58, 'thud', { gain: 0.9 }); cue(st + d2 * 0.45 * 0.7, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + 0.15, 'thud', { gain: 0.9 }); cue(mid + d2 * 0.55 * 0.4, 'zip', { gain: 0.6 }); cue(mid + d2 * 0.55 * 0.6, 'slam', { gain: 0.7 }); }

  // 3 · you: a ₹10,000 deal, ₹2,000 cut
  { const st = cs(3);
    add({ id: 'S03', at: st, cam: [540, 960], zoom: 0.14, note: 'YOU slip, a ₹10,000 note splits: a crimson ₹2,000 slice flies off, the creator holds the rest; −₹2,000', draw(lt, d, t) {
      dayPage(8);
      K.slip('YOU', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      K.slip('EXAMPLE', 540, 380, R2(seg(lt, d * 0.05, d * 0.18)), 0.03, 48);
      const f = eio(seg(lt, d * 0.4, d * 0.7));
      rupee('₹10,000', 540, 700, 1.1 * R2(seg(lt, d * 0.08, d * 0.25)), -0.03);
      if (f > 0) rupee('−₹2,000', lerp(540, 760, f), lerp(700, 1050, f), 0.75, 0.15 * f, P.crimson);
      person({ x: 280, y: 1450, h: 480, arm: 110, top: P.wine, phone: false });
      K.ribbon('GONE', 540, 1640, R2(seg(lt, d * 0.65, d * 0.88)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.4 }); cue(st + len(3) * 0.15, 'thud', { gain: 0.6 }); cue(st + len(3) * 0.42, 'zip', { gain: 0.7 }); cue(st + len(3) * 0.68, 'slam', { gain: 0.8 }); }

  // 4 · game changer: instant e-PAN, free
  { const st = cs(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.16, note: 'GAME CHANGER slip, a PAN card glows out of a phone, gold ₹0 stamp: INSTANT e-PAN, FREE', draw(lt, d, t) {
      nightPage(10);
      K.slip('GAME CHANGER', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      phoneBig(540, 1000, 0.9 * R2(seg(lt, 0.05, 0.2)), -0.02, () => { cut(P_rr(-186, -370, 372, 740, 0), M.screen, { shadow: 0, edge: 0 }); });
      const f = eio(seg(lt, d * 0.2, d * 0.5)); panCard(540, lerp(1000, 640, f), 0.8 * R2(seg(lt, d * 0.2, d * 0.35)), 0.03, 0.6 + 0.4 * Math.sin(t * 4));
      bigMark('₹0', 790, 1300, R2(seg(lt, d * 0.55, d * 0.68)), 0.08, P.gold, 230);
      K.ribbon('INSTANT e-PAN', 540, 1620, R2(seg(lt, d * 0.6, d * 0.85)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(4) * 0.25, 'sparkle', { gain: 0.6 }); cue(st + len(4) * 0.58, 'thud', { gain: 0.8 }); cue(st + len(4) * 0.7, 'slam', { gain: 0.8 }); }

  // 5 · need Aadhaar, Aadhaar-linked mobile, DigiLocker
  { const st = cs(5);
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.14, note: 'checklist of 3 cards ticking in: AADHAAR (generic ID card), LINKED MOBILE (phone with link), DIGILOCKER (folder/locker)', draw(lt, d, t) {
      dayPage(12);
      K.slip('YOU NEED', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 66);
      [['AADHAAR', 560], ['LINKED MOBILE', 880], ['DIGILOCKER', 1200]].forEach(([w, y], k) => { const a = d * (0.1 + k * 0.25), s = R2(seg(lt, a, a + d * 0.12)); if (s <= 0) return;
        ctx.save(); ctx.translate(540, y); ctx.scale(s, s); cut(P_rr(-400, -110, 800, 220, 24), '#FFFBF0', { shadow: 0.5, edge: 4 });
        if (k === 0) { cut(P_rr(-360, -70, 200, 140, 12), P.sea, { shadow: 0, edge: 2 }); circle(-300, 0, 30, '#F7EFDC'); }
        if (k === 1) { cut(P_rr(-320, -85, 100, 170, 16), M.screen, { shadow: 0, edge: 2 }); line([[-205, 0], [-160, 0]], P.gold, 10); }
        if (k === 2) { cut(P_rr(-350, -70, 180, 140, 14), P.wine, { shadow: 0, edge: 2 }); circle(-260, 0, 26, P.gold); }
        K.label(w, 40, 6, 48, P.ink); ctx.restore();
        bigMark('✓', 870, y, R2(seg(lt, a + d * 0.12, a + d * 0.2)), 0, P.forest, 120); });
      K.ribbon('THAT\'S IT', 540, 1560, R2(seg(lt, d * 0.8, d * 0.95)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.1, 0.35, 0.6].forEach((a) => { cue(st + len(5) * a, 'plop', { gain: 0.6 }); cue(st + len(5) * (a + 0.13), 'tock', { gain: 0.6 }); }); cue(st + len(5) * 0.82, 'slam', { gain: 0.7 }); }

  // 6 · OTP on the e-filing portal, PAN arrives digitally
  { const st = cs(6), d6 = len(6), mid = st + d6 * 0.5;
    add({ id: 'S06a', at: st, cam: [540, 960], zoom: 0.14, note: 'a laptop-like portal page E-FILING, an OTP box fills digit by digit: OTP', draw(lt, d, t) {
      room(13);
      K.slip('E-FILING PORTAL', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      cut(P_rr(140, 480, 800, 560, 24), '#FFFBF0', { shadow: 0.6 * R2(seg(lt, 0.05, 0.2)), edge: 4 });
      const n = Math.floor(6 * seg(lt, d * 0.2, d * 0.7));
      for (let k = 0; k < 6; k++) { cut(P_rr(200 + k * 115, 700, 95, 130, 14), k < n ? P.gold : '#EFE6D0', { shadow: 0.3, edge: 3 }); if (k < n) K.label(String((k * 7 + 3) % 10), 247 + k * 115, 770, 70, P.ink); }
      hand(lerp(800, 700, Math.abs(Math.sin(t * 6))), 1150, 0.8, -0.3, true);
      K.ribbon('OTP', 540, 1550, R2(seg(lt, d * 0.6, d * 0.85)), 120);
    } });
    add({ id: 'S06b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a PAN card slides into a phone like a download (arrow, glow): PAN IN DIGITAL FORM', draw(lt, d, t) {
      dayPage(14);
      phoneBig(540, 1000, 1.0 * R2(seg(lt, 0.02, 0.18)), 0.02, () => { cut(P_rr(-186, -370, 372, 740, 0), M.screen, { shadow: 0, edge: 0 }); });
      const f = eio(seg(lt, d * 0.15, d * 0.55)); panCard(540, lerp(420, 980, f), lerp(0.8, 0.6, f), 0, lt > d * 0.55 ? 1 : 0);
      bigMark('↓', 880, 600, R2(seg(lt, d * 0.1, d * 0.25)), 0, P.crimson, 180);
      K.ribbon('DIGITAL PAN', 540, 1640, R2(seg(lt, d * 0.6, d * 0.85)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); for (let k = 0; k < 6; k++) cue(st + d6 * 0.5 * (0.2 + k * 0.083), 'tock', { gain: 0.4 }); cue(st + d6 * 0.5 * 0.65, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + d6 * 0.5 * 0.2, 'zip', { gain: 0.6 }); cue(mid + d6 * 0.5 * 0.55, 'sparkle', { gain: 0.6 }); cue(mid + d6 * 0.5 * 0.65, 'slam', { gain: 0.7 }); }

  // 7 · craziest: UPI links several bank accounts in one app
  { const st = cs(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip, three small banks on top, dashed routes all run into one phone with a scan code: MANY BANKS, ONE APP', draw(lt, d, t) {
      nightPage(15);
      K.slip('CRAZIEST PART', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      [200, 540, 880].forEach((x, k) => { bank(x, 560, 0.42 * R2(seg(lt, d * (0.05 + k * 0.08), d * (0.18 + k * 0.08))));
        K.dashedRoute([[x, 680], [(x + 540) / 2, 820], [540, 950]], eio(seg(lt, d * (0.3 + k * 0.08), d * (0.5 + k * 0.08)))); });
      phoneBig(540, 1220, 0.6 * R2(seg(lt, d * 0.25, d * 0.4)), 0, () => { cut(P_rr(-186, -370, 372, 740, 0), M.screen, { shadow: 0, edge: 0 }); qr(0, -40, 0.9); });
      K.ribbon('MANY BANKS, ONE APP', 540, 1650, R2(seg(lt, d * 0.65, d * 0.88)), 72);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.05, 0.13, 0.21].forEach((a) => cue(st + len(7) * a, 'plop', { gain: 0.5 })); [0.3, 0.38, 0.46].forEach((a) => cue(st + len(7) * a, 'zip', { gain: 0.4 })); cue(st + len(7) * 0.7, 'slam', { gain: 0.8 }); }

  // 8 · step 1: get PAN, give it to the brand before the deal
  { const st = cs(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.14, note: '1 PAN FIRST card: the PAN card flies from a creator to a brand shop-front before a handshake/deal slip', draw(lt, d, t) {
      room(18);
      rankCard(1, 'PAN FIRST', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 600);
      person({ x: 220, y: 1350, h: 480, arm: 120, top: P.wine, phone: false });
      cut(P_rr(640, 820, 340, 420, 16), P.sea, { shadow: 0.6 * R2(seg(lt, d * 0.05, d * 0.2)), edge: 4 }); cut(P_poly([[620, 820], [1000, 820], [960, 720], [660, 720]]), P.crimson, { shadow: 0.4, edge: 3 }); K.label('BRAND', 810, 900, 50, '#F7EFDC');
      const f = eio(seg(lt, d * 0.25, d * 0.6)); panCard(lerp(300, 810, f), lerp(900, 1080, f) - Math.sin(f * Math.PI) * 200, 0.45 * R2(seg(lt, d * 0.15, d * 0.25)), f * 0.3);
      K.ribbon('BEFORE THE DEAL', 540, 1600, R2(seg(lt, d * 0.65, d * 0.88)), 86);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(8) * 0.25, 'zip', { gain: 0.6 }); cue(st + len(8) * 0.6, 'pop', { gain: 0.6 }); cue(st + len(8) * 0.7, 'slam', { gain: 0.7 }); }

  // 9 · step 2: a separate bank account for creator income
  { const st = cs(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '2 SEPARATE ACCOUNT card: two wallets, PERSONAL (grey) and CREATOR (crimson); brand money coins drop only into CREATOR', draw(lt, d, t) {
      dayPage(19);
      rankCard(2, 'SEPARATE ACCOUNT', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 760);
      wallet(290, 950, 1.0 * R2(seg(lt, d * 0.05, d * 0.18)), false); K.slip('PERSONAL', 290, 1180, R2(seg(lt, d * 0.1, d * 0.22)), -0.04, 48);
      wallet(790, 950, 1.0 * R2(seg(lt, d * 0.15, d * 0.28)), lt > d * 0.4); K.slip('CREATOR', 790, 1180, R2(seg(lt, d * 0.2, d * 0.32)), 0.04, 48);
      const f = seg(lt, d * 0.35, d * 0.65); if (f > 0 && f < 1) coins(790, lerp(560, 900, eio(f)), 0.9, 4);
      bigMark('✓', 790, 650, R2(seg(lt, d * 0.65, d * 0.75)), 0, P.forest, 130);
      K.ribbon('KEEP IT APART', 540, 1560, R2(seg(lt, d * 0.7, d * 0.9)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(9) * 0.1, 'plop', { gain: 0.5 }); cue(st + len(9) * 0.2, 'plop', { gain: 0.5 }); cue(st + len(9) * 0.6, 'plop', { gain: 0.6 }); cue(st + len(9) * 0.7, 'pop', { gain: 0.5 }); cue(st + len(9) * 0.74, 'slam', { gain: 0.7 }); }

  // 10 · step 3: that account's UPI ID on your invoice
  { const st = cs(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: '3 UPI ID ON INVOICE card: an invoice writes itself, a UPI ID slip "you@bank" and a scan code stick on it', draw(lt, d, t) {
      nightPage(20);
      rankCard(3, 'UPI ID ON INVOICE', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 760);
      invoice(540, 900, 1.0 * R2(seg(lt, d * 0.05, d * 0.2)), -0.02, seg(lt, d * 0.15, d * 0.45));
      K.slip('yourname@bank', 540, 1110, R2(seg(lt, d * 0.45, d * 0.58)), 0.03, 52);
      qr(820, 620, 0.55 * R2(seg(lt, d * 0.55, d * 0.68)));
      K.ribbon('GET PAID FAST', 540, 1560, R2(seg(lt, d * 0.7, d * 0.9)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(10) * 0.15, 'slide', { gain: 0.4, dur: 1 }); cue(st + len(10) * 0.48, 'pop', { gain: 0.6 }); cue(st + len(10) * 0.58, 'plop', { gain: 0.6 }); cue(st + len(10) * 0.72, 'slam', { gain: 0.7 }); }

  // 11 · loop: PAN ready = payment ready
  { const st = cs(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: 'the PAN card on the left, an = sign, a full ₹10,000 note on the right with a gold tick: PAN READY = PAYMENT READY', draw(lt, d, t) {
      nightPage(1);
      panCard(270, 820, 0.55 * R2(seg(lt, 0.02, 0.2)), -0.05, 0.6);
      bigMark('=', 540, 820, R2(seg(lt, d * 0.25, d * 0.38)), 0, P.gold, 200);
      rupee('₹10,000', 810, 820, 0.6 * R2(seg(lt, d * 0.4, d * 0.55)), 0.05);
      bigMark('✓', 810, 1100, R2(seg(lt, d * 0.55, d * 0.65)), 0, P.forest, 140);
      K.ribbon('PAN READY = PAID', 540, 1500, R2(seg(lt, d * 0.6, d * 0.85)), 80);
    } });
    cue(st, 'whoosh'); cue(st + len(11) * 0.1, 'pop', { gain: 0.6 }); cue(st + len(11) * 0.28, 'thud', { gain: 0.6 }); cue(st + len(11) * 0.45, 'pop', { gain: 0.6 }); cue(st + len(11) * 0.65, 'slam', { gain: 0.9 }); }

  // 12 · follow + send to a friend whose first brand deal is coming
  { const st = cs(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, a PAN card flies to a friend, handle slip', draw(lt, d, t) {
      dayPage(20); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 60, dir: -1, top: P.wine, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      const f = eio(seg(lt, d * 0.4, d * 0.8)); if (f > 0 && f < 1) panCard(lerp(200, 640, f), lerp(1250, 1150, f) - Math.sin(f * Math.PI) * 120, 0.3, f);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(12) * 0.5, 'zip', { gain: 0.4 }); cue(st + len(12) * 0.8, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
