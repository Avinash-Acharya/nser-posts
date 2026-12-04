// 5 Dec 7pm: UDYAM REGISTRATION FOR CREATORS: FREE, ONLINE, AND WHY IT HELPS YOU GET PAID (INDIA). Paper style.
// Facts (opened 4 Dec 2026): udyamregistration.gov.in (Ministry of MSME): "Registration Process is totally free. No Costs or Fees
// are to be paid to anyone."; "fully online, paperless and based on self-declaration"; "No documents or proof are required to be
// uploaded"; Aadhaar + PAN validation; certificate with a dynamic QR code, permanent number, "no need for renewal"; only this portal
// (and Govt single-window systems) is authorised, "Beware of Fake Sites"; micro (from 01.04.2025) = investment up to Rs 2.5 crore
// and turnover up to Rs 10 crore. Site Highlights: helps with delayed payments through TReDS and the SAMADHAAN portal.
// Office of the DC (MSME), "Delayed Payments to Micro and Small Enterprises under MSMED Act, 2006": if not paid "within 45 days of
// the acceptance of the goods/service rendered", the buyer pays "compound interest with the monthly rests" at "three times of the
// bank rate notified by RBI" (Section 16).
// The Indore tech creator is a generic invented example. No real person's likeness, no logos, no official emblems.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, laptop, bigMark, rankCard, clock, hand, coins, wallet, magnifier, strike, pin, indiaMap, geo, CITY } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

/** a QR code square (deterministic pattern) */
function qr(x, y, size) { ctx.save(); ctx.translate(x - size / 2, y - size / 2); ctx.fillStyle = '#FFFBF0'; ctx.fillRect(-8, -8, size + 16, size + 16);
  const n = 9, c = size / n; ctx.fillStyle = P.ink;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const corner = (i < 3 && j < 3) || (i > 5 && j < 3) || (i < 3 && j > 5);
    if (corner ? !(i % 6 === 1 && j % 6 === 1) : ((i * 7 + j * 13 + i * j) % 3 === 0)) ctx.fillRect(i * c, j * c, c + 0.5, c + 0.5); }
  ctx.restore(); }
/** a paper certificate with a gold seal and a QR code */
function certificate(x, y, s, rot = 0, title = 'UDYAM') { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-260, -330, 520, 660, 12), '#FFFBF0'); ctx.strokeStyle = P.gold; ctx.lineWidth = 8; ctx.strokeRect(-230, -300, 460, 600);
  K.label(title, 0, -220, 64, P.crimson); for (let k = 0; k < 4; k++) line([[-170, -120 + k * 50], [170 - (k % 2) * 60, -120 + k * 50]], 'rgba(62,44,30,0.35)', 8);
  qr(120, 190, 130); cut(P_circ(-120, 190, 66), P.gold, { shadow: 0.4, edge: 3 }); circle(-120, 190, 40, P.crimson); ctx.restore(); }
/** a paper invoice with a highlighted line */
function invoice(x, y, s, rot = 0, hl = '', hlOn = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-230, -300, 460, 600, 10), '#FFFBF0'); K.label('INVOICE', 0, -230, 56, P.ink);
  for (let k = 0; k < 5; k++) line([[-170, -130 + k * 55], [170 - (k % 3) * 50, -130 + k * 55]], 'rgba(62,44,30,0.3)', 8);
  if (hl && hlOn > 0) { ctx.save(); ctx.globalAlpha = clamp(hlOn); cut(P_rr(-200, 170, 400, 80, 8), P.gold, { shadow: 0.3, edge: 2 }); K.label(hl, 0, 214, 40, P.ink); ctx.restore(); }
  ctx.restore(); }
/** a calendar page counting days */
function dayCal(x, y, s, n, top = 'DAYS') { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-200, -220, 400, 440, 18), '#FFFBF0'); cut(P_rr(-200, -220, 400, 110, 18), P.crimson, { shadow: 0, edge: 2 });
  K.label(top, 0, -160, 58, '#F7EFDC'); K.label(String(n), 0, 60, 170, P.ink); ctx.restore(); }
/** a simple government-style building (columns + dome), no emblem */
function govBuilding(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.arc(0, -330, 120, Math.PI, TAU); ctx.closePath(); }, P.stone);
  cut(P_poly([[-300, -330], [0, -440], [300, -330]]), P.stoneDark, { shadow: 0.4, edge: 3 });
  cut(P_rr(-300, -330, 600, 330, 4), '#E9DCBC'); for (let k = 0; k < 5; k++) cut(P_rr(-250 + k * 112, -300, 44, 290, 6), P.stone, { shadow: 0.3, edge: 2 });
  cut(P_rr(-340, -20, 680, 40, 4), P.stoneDark, { shadow: 0.5, edge: 3 }); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · brands hold payment for months? one free govt registration can help
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.1, note: 'night: an empty wallet, a clock spinning, calendar pages flying: PAYMENT? / MONTHS', draw(lt, d, t) {
      nightPage(2);
      K.slip('PAYMENT?', 540, 280, R2(seg(lt, 0.02, 0.2)), -0.03, 72);
      wallet(540, 900, 1.3 * R2(seg(lt, 0.05, 0.22)), seg(lt, d * 0.25, d * 0.4));
      clock(540, 1300, 0.9 * R2(seg(lt, d * 0.3, d * 0.45)), t * 8);
      K.ribbon('MONTHS', 540, 1620, R2(seg(lt, d * 0.5, d * 0.8)), 100);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a government building, a certificate pops up with FREE stamp', draw(lt, d, t) {
      dayPage(4);
      govBuilding(540, 1000, 1.1 * R2(seg(lt, 0.02, 0.2)));
      certificate(540, 1380, 0.6 * R2(seg(lt, d * 0.25, d * 0.45)), -0.04);
      bigMark('FREE', 540, 280, R2(seg(lt, d * 0.45, d * 0.65)), -0.04, P.crimson, 200);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.3, 'thud', { gain: 0.6 }); cue(st + d0 * 0.5 * 0.4, 'tock', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.6, 'slam', { gain: 0.6 }); cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.3, 'pop', { gain: 0.7 }); cue(mid + d0 * 0.5 * 0.5, 'slam', { gain: 0.8 }); }

  // 1 · simply put: Udyam = govt sees you as a small business, MSME
  { const st = cs(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip, a creator with a ring of a shop awning over them = small business; UDYAM ribbon, MSME gold mark', draw(lt, d, t) {
      room(5);
      K.slip('SIMPLY PUT', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      const s = R2(seg(lt, d * 0.25, d * 0.4)); if (s > 0) { ctx.save(); ctx.translate(540, 760); ctx.scale(s, s); for (let k = 0; k < 6; k++) cut(P_poly([[-300 + k * 100, 0], [-200 + k * 100, 0], [-200 + k * 100, 120], [-300 + k * 100, 120]]), k % 2 ? P.crimson : '#F7EFDC', { shadow: 0.4, edge: 2 }); ctx.restore(); }
      person({ x: 540, y: 1400, h: 520, arm: 60, top: P.royal, glow: 0.8 });
      K.ribbon('UDYAM', 540, 470, R2(seg(lt, d * 0.1, d * 0.3)), 96);
      bigMark('MSME', 540, 1620, R2(seg(lt, d * 0.65, d * 0.82)), -0.03, P.gold, 170);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(1) * 0.15, 'slam', { gain: 0.5 }); cue(st + len(1) * 0.3, 'plop', { gain: 0.6 }); cue(st + len(1) * 0.7, 'slam', { gain: 0.8 }); }

  // 2 · free, online, paperless, no documents
  { const st = cs(2);
    add({ id: 'S02', at: st, cam: [540, 960], zoom: 0.14, note: 'a laptop with a form; stacks of paper get struck out; ✓ FREE / ✓ ONLINE / ✓ NO DOCS slips', draw(lt, d, t) {
      dayPage(6);
      laptop(540, 760, 1.0 * R2(seg(lt, 0.02, 0.18)), () => { for (let k = 0; k < 4; k++) { cut(P_rr(-240, -360 + k * 80, 480, 50, 8), '#FFFBF0', { shadow: 0.2, edge: 2 }); } });
      [['✓ FREE', 0.15], ['✓ ONLINE', 0.32], ['✓ NO DOCS', 0.55]].forEach(([w, a], k) => K.slip(w, 540, 1000 + k * 190, R2(seg(lt, d * a, d * (a + 0.12))), (k - 1) * 0.04, 64));
      const s = R2(seg(lt, d * 0.5, d * 0.6)); if (s > 0) { for (let k = 0; k < 3; k++) cut(P_rr(800 + k * 10, 1500 - k * 20, 180, 230, 6), '#FFFBF0', { shadow: 0.4, edge: 3 }); }
      strike(790, 1640, 200, seg(lt, d * 0.7, d * 0.8));
    } });
    cue(st, 'whoosh'); [0.15, 0.32, 0.55].forEach((a) => cue(st + len(2) * a, 'pop', { gain: 0.6 })); cue(st + len(2) * 0.72, 'slam', { gain: 0.7 }); }

  // 3 · micro limit: turnover up to ₹10 crore
  { const st = cs(3);
    add({ id: 'S03', at: st, cam: [540, 960], zoom: 0.16, note: 'MICRO slip, a coin stack rising, gold ₹10 CRORE mark, TURNOVER slip', draw(lt, d, t) {
      nightPage(7);
      K.slip('MICRO', 540, 260, R2(seg(lt, 0.02, 0.2)), -0.03, 72);
      coins(540, 1250, 1.4 * R2(seg(lt, d * 0.1, d * 0.3)), 1 + Math.floor(7 * clamp(seg(lt, d * 0.1, d * 0.55))));
      bigMark('₹10 CR', 540, 680, R2(seg(lt, d * 0.45, d * 0.65)), -0.03, P.gold, 200);
      K.ribbon('TURNOVER', 540, 1600, R2(seg(lt, d * 0.3, d * 0.5)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.15, 0.25, 0.35, 0.45].forEach((a) => cue(st + len(3) * a, 'plop', { gain: 0.35 })); cue(st + len(3) * 0.5, 'slam', { gain: 0.8 }); }

  // 4 · you: tech creator in Indore, deal done, brand says next month
  { const st = cs(4), d4 = len(4), mid = st + d4 * 0.45;
    add({ id: 'S04a', at: st, cam: [540, 960], zoom: 0.12, note: 'YOU slip, India map with a pin on Indore, TECH · INDORE', draw(lt, d, t) {
      indiaMap(9); const [x, y] = geo(75.86, 22.72);
      K.slip('YOU', 540, 200, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      pin(x, y, R2(seg(lt, d * 0.3, d * 0.45)));
      K.slip('TECH · INDORE', 540, 1620, R2(seg(lt, d * 0.45, d * 0.65)), 0.03, 60);
    } });
    add({ id: 'S04b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a creator at a laptop, ✓ DEAL DONE slip, a chat bubble from the brand: NEXT MONTH... and a sad empty wallet', draw(lt, d, t) {
      room(10);
      laptop(380, 1150, 0.7 * R2(seg(lt, 0.02, 0.18)), () => { circle(0, -230, 80, P.forest); });
      K.slip('✓ DEAL DONE', 380, 520, R2(seg(lt, d * 0.1, d * 0.25)), -0.03, 58);
      bubble('Next month...', 560, 760, R2(seg(lt, d * 0.4, d * 0.55)), false, 54);
      wallet(800, 1250, 0.6 * R2(seg(lt, d * 0.6, d * 0.72)), 0.6);
      K.ribbon('WAITING', 540, 1620, R2(seg(lt, d * 0.7, d * 0.88)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.4 }); cue(st + d4 * 0.45 * 0.35, 'plop', { gain: 0.6 }); cue(st + d4 * 0.45 * 0.5, 'pop', { gain: 0.5 }); cue(mid, 'whoosh'); cue(mid + d4 * 0.55 * 0.1, 'pop', { gain: 0.5 }); cue(mid + d4 * 0.55 * 0.4, 'pop', { gain: 0.6 }); cue(mid + d4 * 0.55 * 0.7, 'thud', { gain: 0.6 }); }

  // 5 · game changer: MSME law: pay within 45 days of accepting the service
  { const st = cs(5);
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.14, note: 'GAME CHANGER slip, MSME LAW slip, a calendar counting up to 45, PAY BY DAY 45 ribbon', draw(lt, d, t) {
      dayPage(12);
      K.slip('GAME CHANGER', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      K.slip('MSME LAW', 540, 400, R2(seg(lt, d * 0.12, d * 0.28)), 0.03, 60);
      dayCal(540, 900, 1.3 * R2(seg(lt, d * 0.2, d * 0.35)), Math.round(45 * eo(clamp(seg(lt, d * 0.35, d * 0.75)))), 'DAYS');
      K.ribbon('PAY IN 45 DAYS', 540, 1520, R2(seg(lt, d * 0.72, d * 0.9)), 80);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(5) * 0.15, 'pop', { gain: 0.5 }); cue(st + len(5) * 0.35, 'slide', { gain: 0.4, dur: 1.2 }); cue(st + len(5) * 0.75, 'slam', { gain: 0.9 }); }

  // 6 · craziest: late = compound interest at 3x RBI bank rate
  { const st = cs(6);
    add({ id: 'S06', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART, LATE? slip, three coin stacks growing, gold 3× mark, RBI BANK RATE slip, COMPOUND ribbon', draw(lt, d, t) {
      nightPage(14);
      K.slip('CRAZIEST PART', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      K.slip('LATE?', 540, 400, R2(seg(lt, d * 0.1, d * 0.25)), 0.03, 64);
      for (let k = 0; k < 3; k++) coins(300 + k * 240, 1150, 0.9 * R2(seg(lt, d * (0.25 + k * 0.08), d * (0.38 + k * 0.08))), 2 + k * 2);
      bigMark('3×', 540, 760, R2(seg(lt, d * 0.5, d * 0.65)), -0.04, P.gold, 260);
      K.slip('RBI BANK RATE', 540, 1330, R2(seg(lt, d * 0.55, d * 0.7)), -0.02, 58);
      K.ribbon('COMPOUND', 540, 1600, R2(seg(lt, d * 0.7, d * 0.88)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(6) * 0.12, 'pop', { gain: 0.5 }); [0.25, 0.33, 0.41].forEach((a) => cue(st + len(6) * a, 'plop', { gain: 0.45 })); cue(st + len(6) * 0.52, 'slam', { gain: 0.9 }); cue(st + len(6) * 0.75, 'sparkle', { gain: 0.5 }); }

  // 7 · step 1: only the govt portal; don't pay any agent
  { const st = cs(7), d7 = len(7), mid = st + d7 * 0.5;
    add({ id: 'S07a', at: st, cam: [540, 960], zoom: 0.14, note: '1 OFFICIAL SITE ONLY card, a laptop showing the URL bar udyamregistration.gov.in with a crimson ✓', draw(lt, d, t) {
      dayPage(16);
      rankCard(1, 'OFFICIAL SITE', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 640);
      laptop(540, 1050, 1.0 * R2(seg(lt, 0.08, 0.25)), () => { cut(P_rr(-280, -400, 560, 70, 30), '#FFFBF0', { shadow: 0.2, edge: 2 }); K.label('udyamregistration.gov.in', 0, -362, 30, P.ink); govBuilding(0, -60, 0.45); });
      bigMark('✓', 880, 640, R2(seg(lt, d * 0.55, d * 0.7)), 0.08, P.crimson, 200);
    } });
    add({ id: 'S07b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a shady figure in a hat holding out a hand for coins; crimson strike: NO AGENT FEES', draw(lt, d, t) {
      nightPage(17);
      person({ x: 540, y: 1300, h: 560, arm: 90, top: P.sepia, phone: false });
      cut(P_rr(440, 680, 200, 40, 10), P.ink, { shadow: 0.4, edge: 2 }); cut(P_rr(480, 610, 120, 80, 14), P.ink, { shadow: 0.3, edge: 2 });
      coins(780, 1050, 0.6 * R2(seg(lt, d * 0.1, d * 0.25)), 3);
      line([[200, 1500], [880, 500]], P.crimson, 28 * clamp(seg(lt, d * 0.4, d * 0.55) * 2));
      K.ribbon('NO AGENT FEES', 540, 1620, R2(seg(lt, d * 0.55, d * 0.8)), 80);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d7 * 0.5 * 0.3, 'pop', { gain: 0.5 }); cue(st + d7 * 0.5 * 0.6, 'pop', { gain: 0.8 }); cue(mid, 'whoosh'); cue(mid + d7 * 0.5 * 0.15, 'plop', { gain: 0.5 }); cue(mid + d7 * 0.5 * 0.45, 'slam', { gain: 0.9 }); }

  // 8 · step 2: Aadhaar + PAN; QR certificate; no renewal
  { const st = cs(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.14, note: '2 AADHAAR + PAN card, two blank ID cards slide into a certificate with QR code; NO RENEWAL slip', draw(lt, d, t) {
      room(18);
      rankCard(2, 'AADHAAR + PAN', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 680);
      const f = eio(seg(lt, d * 0.25, d * 0.45));
      [[-1, P.sea], [1, P.gold]].forEach(([k, c]) => { const s = R2(seg(lt, d * 0.05, d * 0.18)) * (1 - f * 0.8); if (s <= 0.05) return; ctx.save(); ctx.translate(540 + k * lerp(240, 60, f), lerp(560, 900, f)); ctx.scale(s, s);
        cut(P_rr(-170, -105, 340, 210, 16), c, { shadow: 0.5, edge: 3 }); circle(-90, -10, 45, P.skin); for (let j = 0; j < 3; j++) line([[-20, -40 + j * 40], [130, -40 + j * 40]], 'rgba(62,44,30,0.45)', 10); ctx.restore(); });
      certificate(540, 1050, 0.95 * R2(seg(lt, d * 0.42, d * 0.58)), 0.02);
      K.slip('QR CODE', 860, 1300, R2(seg(lt, d * 0.58, d * 0.7)), 0.05, 52);
      K.ribbon('NO RENEWAL', 540, 1620, R2(seg(lt, d * 0.72, d * 0.9)), 84);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(8) * 0.08, 'plop', { gain: 0.5 }); cue(st + len(8) * 0.25, 'zip', { gain: 0.5 }); cue(st + len(8) * 0.45, 'pop', { gain: 0.8 }); cue(st + len(8) * 0.6, 'pop', { gain: 0.5 }); cue(st + len(8) * 0.75, 'slam', { gain: 0.7 }); }

  // 9 · step 3: Udyam number on invoices; stuck? complain on Samadhaan
  { const st = cs(9), d9 = len(9), mid = st + d9 * 0.45;
    add({ id: 'S09a', at: st, cam: [540, 960], zoom: 0.14, note: '3 INVOICE card, an invoice; a gold line slides in: UDYAM NO.', draw(lt, d, t) {
      dayPage(19);
      rankCard(3, 'ON YOUR INVOICE', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 700);
      invoice(540, 1000, 1.3 * R2(seg(lt, 0.05, 0.22)), -0.02, 'UDYAM NO.', seg(lt, d * 0.4, d * 0.6));
      hand(800, lerp(1600, 1380, eio(seg(lt, d * 0.35, d * 0.55))), 0.9, -0.3, true);
    } });
    add({ id: 'S09b', at: mid, cam: [540, 960], zoom: 0.16, note: 'STUCK? slip over a frozen clock, a phone with a complaint form, the paper flies to a govt building: SAMADHAAN', draw(lt, d, t) {
      nightPage(3);
      K.slip('STUCK?', 540, 260, R2(seg(lt, 0.02, 0.2)), -0.03, 72);
      phoneBig(300, 900, 0.8 * R2(seg(lt, 0.05, 0.2)), -0.04, () => { cut(P_rr(-186, -370, 372, 740, 0), '#FFFBF0', { shadow: 0, edge: 0 }); for (let k = 0; k < 4; k++) cut(P_rr(-140, -250 + k * 110, 280, 60, 8), P.parch, { shadow: 0.2, edge: 2 }); cut(P_rr(-120, 220, 240, 80, 30), P.crimson, { shadow: 0.3, edge: 2 }); });
      govBuilding(800, 1250, 0.7 * R2(seg(lt, d * 0.25, d * 0.4)));
      const f = eio(seg(lt, d * 0.4, d * 0.7)); if (f > 0 && f < 1) K.dashedRoute([[380, 1150], [600, 900], [780, 1000]], f);
      K.ribbon('SAMADHAAN', 540, 1600, R2(seg(lt, d * 0.65, d * 0.85)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d9 * 0.45 * 0.1, 'plop', { gain: 0.5 }); cue(st + d9 * 0.45 * 0.45, 'pop', { gain: 0.7 }); cue(mid, 'whoosh'); cue(mid + d9 * 0.55 * 0.1, 'pop', { gain: 0.5 }); cue(mid + d9 * 0.55 * 0.45, 'zip', { gain: 0.5 }); cue(mid + d9 * 0.55 * 0.7, 'slam', { gain: 0.8 }); }

  // 10 · loop: registration free, your payment your right
  { const st = cs(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: 'split: certificate + FREE | full open wallet with coins + YOUR RIGHT', draw(lt, d, t) {
      dayPage(1);
      line([[540, 450], [540, 1500]], 'rgba(62,44,30,0.35)', 6);
      certificate(270, 900, 0.55 * R2(seg(lt, 0.02, 0.18)), -0.04);
      K.slip('FREE', 270, 1250, R2(seg(lt, d * 0.15, d * 0.3)), -0.04, 64);
      wallet(810, 950, 0.7 * R2(seg(lt, d * 0.4, d * 0.55)), 1); coins(810, 820, 0.5 * R2(seg(lt, d * 0.5, d * 0.62)), 4);
      K.slip('YOUR RIGHT', 810, 1250, R2(seg(lt, d * 0.55, d * 0.7)), 0.04, 56);
      K.ribbon('GET PAID', 540, 320, R2(seg(lt, d * 0.7, d * 0.92)), 96);
    } });
    cue(st, 'whoosh'); cue(st + len(10) * 0.1, 'pop', { gain: 0.6 }); cue(st + len(10) * 0.2, 'slam', { gain: 0.6 }); cue(st + len(10) * 0.45, 'pop', { gain: 0.6 }); cue(st + len(10) * 0.55, 'plop', { gain: 0.5 }); cue(st + len(10) * 0.75, 'slam', { gain: 0.9 }); }

  // 11 · follow + send to the creator whose payment is stuck
  { const st = cs(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, a certificate flies to a friend with a phone, handle slip', draw(lt, d, t) {
      dayPage(20); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 60, dir: -1, top: P.royal, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      const f = eio(seg(lt, d * 0.4, d * 0.8)); if (f > 0 && f < 1) certificate(lerp(200, 620, f), lerp(1250, 1150, f) - Math.sin(f * Math.PI) * 120, 0.25, f * 0.5);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(11) * 0.5, 'zip', { gain: 0.4 }); cue(st + len(11) * 0.8, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
