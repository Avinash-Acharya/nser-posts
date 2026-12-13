// 14 Dec 7pm: BRAND DEAL EXCLUSIVITY CLAUSES IN INDIA: WHAT "NO COMPETITOR FOR 30 DAYS" COSTS YOU. Paper style.
// Facts (opened 13 Dec 2026): Section 27, Indian Contract Act 1872 (Indian Kanoon): "Every agreement by which any one is
// restrained from exercising a lawful profession, trade or business of any kind, is to that extent void."
// Supreme Court, Superintendence Co. of India v Krishan Murgai (judgment 9 May 1980, 1980 AIR 1717), quoting Niranjan Shankar
// Golikari v Century Spinning (1967): "Negative covenants operative during the period of the contract of employment ... are
// generally not regarded as restraint of trade"; headnote: "a service covenant extended beyond the termination of the service
// is void." iPleaders (14 Nov 2019) on exclusivity during the contract. These are employment cases; a brand deal may be read
// differently, so the reel says "in job cases" and "ask a lawyer". The 30 days, the Delhi fitness creator, the protein brands
// and "ten days later" are our own example. No logos, no real brands, faceless figures. Not legal advice.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, bigMark, rankCard, hand, magnifier, strike, clock, pin, coins, note } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

const PAPER = '#FFFBF0';
/** a contract sheet: text bars; hl 0..1 marks the exclusivity clause in crimson; sig 0..1 draws a signature */
function contract(x, y, s, hl = 0, sig = 0, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-280, -380, 560, 760, 14), PAPER, { shadow: 0.8, edge: 5 });
  K.label('AGREEMENT', 0, -310, 50, P.ink);
  for (let k = 0; k < 7; k++) { const yy = -220 + k * 62; if (k === 3) continue; cut(P_rr(-220, yy, k % 3 === 2 ? 300 : 440, 24, 12), P.stone, { shadow: 0, edge: 0 }); }
  if (hl > 0) { cut(P_rr(-236, -46, 472 * clamp(hl), 60, 10), 'rgba(168,50,45,0.85)', { shadow: 0, edge: 0 }); }
  K.label('NO RIVAL 30 DAYS', 0, -14, 38, hl > 0.5 ? PAPER : P.ink);
  if (sig > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-240, 220, 480 * clamp(sig), 120); ctx.clip(); ctx.strokeStyle = P.royal; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath();
    for (let i = 0; i <= 40; i++) { const u = i / 40, px = -200 + u * 380, py = 290 + Math.sin(u * 14) * 26 - u * 20; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.restore(); }
  line([[-220, 330], [220, 330]], P.stoneDark, 4); ctx.restore(); }
/** a protein tub; col = lid/label colour; tag = short word on the label */
function tub(x, y, s, col, tag = '', rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-140, -200, 280, 340, 30), '#2F2B28', { shadow: 0.8, edge: 5 }); cut(P_rr(-155, -250, 310, 70, 18), col, { shadow: 0.4, edge: 4 });
  cut(P_rr(-110, -120, 220, 170, 14), col, { shadow: 0, edge: 0 }); if (tag) K.label(tag, 0, -34, 44, PAPER); ctx.restore(); }
/** a dumbbell */
function dumbbell(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-150, -18, 300, 36, 18), P.stoneDark, { shadow: 0.4, edge: 3 }); for (const k of [-1, 1]) { cut(P_rr(k * 150 - 40, -80, 80, 160, 20), '#2F2B28', { shadow: 0.6, edge: 4 }); } ctx.restore(); }
/** an open law book with a gold section tab */
function book(x, y, s, txt = 'SEC 27') { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_poly([[-400, -230], [0, -190], [400, -230], [400, 230], [0, 270], [-400, 230]]), P.wine, { shadow: 0.9, edge: 5 });
  cut(P_poly([[-370, -205], [-10, -170], [-10, 240], [-370, 205]]), PAPER, { shadow: 0, edge: 3 }); cut(P_poly([[370, -205], [10, -170], [10, 240], [370, 205]]), PAPER, { shadow: 0, edge: 3 });
  for (let k = 0; k < 6; k++) { line([[-330, -120 + k * 55 + 6], [-60, -100 + k * 55 + 6]], P.stone, 12); line([[60, -100 + k * 55 + 6], [330, -120 + k * 55 + 6]], P.stone, 12); }
  cut(P_rr(-150, -300, 300, 90, 12), P.gold, { shadow: 0.5, edge: 4 }); K.label(txt, 0, -252, 56, P.ink); ctx.restore(); }
/** a court building: steps, pillars, pediment */
function court(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-380, 0, 760, 50, 6), P.stoneDark, { shadow: 0.6, edge: 4 }); cut(P_rr(-340, -40, 680, 46, 6), P.stone, { shadow: 0.4, edge: 4 });
  for (let k = 0; k < 5; k++) cut(P_rr(-290 + k * 135, -360, 60, 320, 8), PAPER, { shadow: 0.4, edge: 3 });
  cut(P_rr(-340, -400, 680, 50, 6), P.stone, { shadow: 0.5, edge: 4 }); cut(P_poly([[-370, -400], [0, -560], [370, -400]]), P.stoneDark, { shadow: 0.7, edge: 5 }); ctx.restore(); }
/** a gavel; hit 0..1 swings it down */
function gavel(x, y, s, hit = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.9 + 0.9 * eob(clamp(hit)));
  cut(P_rr(-12, -20, 24, 260, 12), '#8C5E3C', { shadow: 0.5, edge: 3 }); cut(P_rr(-90, -70, 180, 80, 20), '#6E4A2E', { shadow: 0.7, edge: 4 }); ctx.restore(); }
/** a padlock */
function lock(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 22; ctx.strokeStyle = P.ink; ctx.beginPath(); ctx.arc(0, -40, 50, Math.PI, 0); ctx.stroke();
  cut(P_rr(-80, -40, 160, 130, 18), P.gold, { shadow: 0.6, edge: 4 }); circle(0, 15, 16, P.ink); ctx.restore(); }
/** a stamp word (VOID / OK) rotated in a box */
function stamp(word, x, y, sc, col = P.crimson, rot = -0.15, size = 110) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.font = `700 ${size}px Caladea`;
  const w = ctx.measureText(word).width + 70; ctx.lineWidth = 12; ctx.strokeStyle = col; rr(-w / 2, -size * 0.75, w, size * 1.5, 16); ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(word, 0, 6); ctx.restore(); }
/** a deal timeline: contract bar (gold) from x0 to x1, then an "after" bar to x2 (crimson); p draws it */
function dealBar(y, p, after = 0) { const x0 = 100, x1 = 640, x2 = 980;
  cut(P_rr(x0, y - 40, (x1 - x0) * eo(clamp(p)), 80, 14), P.gold, { shadow: 0.5, edge: 4 });
  if (after > 0) cut(P_rr(x1 + 10, y - 40, (x2 - x1 - 10) * eo(clamp(after)), 80, 14), P.crimson, { shadow: 0.5, edge: 4 });
  if (p > 0.9) { line([[x1 + 5, y - 90], [x1 + 5, y + 90]], P.ink, 8); } }
/** a paper plane (send) */
function plane(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_poly([[-120, 10], [130, -70], [-30, 60]]), PAPER, { shadow: 0.6, edge: 4 }); cut(P_poly([[-30, 60], [130, -70], [-10, 110]]), P.stone, { shadow: 0.3, edge: 3 }); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · the deal said no competitor for 30 days, and you signed without reading?
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.12, note: 'BRAND DEAL slip; a contract drops in, the exclusivity clause gets a crimson highlight; gold 30 DAYS', draw(lt, d, t) {
      room(2);
      K.slip('BRAND DEAL', 540, 200, R2(seg(lt, 0.02, 0.18)), -0.03, 66);
      contract(540, 900, 1.05 * R2(seg(lt, d * 0.05, d * 0.2)), seg(lt, d * 0.35, d * 0.6));
      bigMark('30', 880, 480, R2(seg(lt, d * 0.6, d * 0.72)), 0.08, P.gold, 200);
      K.ribbon('NO COMPETITOR', 540, 1560, R2(seg(lt, d * 0.65, d * 0.88)), 100);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a figure signs fast with eyes off the page, the signature scribbles: WITHOUT READING?', draw(lt, d, t) {
      nightPage(3);
      contract(640, 820, 0.85 * R2(seg(lt, 0.02, 0.15)), 1, seg(lt, d * 0.2, d * 0.6), 0.05);
      person({ x: 200, y: 1450, h: 520, arm: 70, top: P.green, dir: 1 });
      bigMark('?', 900, 1250, R2(seg(lt, d * 0.55, d * 0.68)), 0.1, P.crimson, 240);
      K.ribbon('SIGNED UNREAD?', 540, 1620, R2(seg(lt, d * 0.6, d * 0.85)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.12, 'slide', { gain: 0.5, dur: 0.4 }); cue(st + d0 * 0.5 * 0.4, 'zip', { gain: 0.6 }); cue(st + d0 * 0.5 * 0.65, 'thud', { gain: 0.8 });
    cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.25, 'slide', { gain: 0.6 }); cue(mid + d0 * 0.5 * 0.6, 'plop', { gain: 0.6 }); cue(mid + d0 * 0.5 * 0.75, 'slam', { gain: 0.8 }); }

  // 1 · simply put: exclusivity = say no to that brand's rivals for that many days
  { const st = cs(1), d1 = len(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip; one gold tub stays, two rival tubs get crimson crosses: NO RIVALS', draw(lt, d, t) {
      room(5);
      K.slip('SIMPLY PUT', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      tub(540, 820, 1.1 * R2(seg(lt, d * 0.08, d * 0.22)), P.gold, 'YOUR DEAL');
      [[230, 1220, P.royal], [850, 1220, P.sea]].forEach(([x, y, c], k) => { tub(x, y, 0.75 * R2(seg(lt, d * (0.25 + k * 0.08), d * (0.38 + k * 0.08))), c, 'RIVAL', (k ? 0.06 : -0.06));
        const p = seg(lt, d * (0.5 + k * 0.08), d * (0.6 + k * 0.08)); if (p > 0) { line([[x - 130, y - 220], [x - 130 + 260 * p, y - 220 + 340 * p]], P.crimson, 22); } if (p >= 1) line([[x + 130, y - 220], [x - 130, y + 120]], P.crimson, 22); });
      K.ribbon('NO RIVALS', 540, 1620, R2(seg(lt, d * 0.7, d * 0.9)), 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d1 * 0.15, 'pop', { gain: 0.6 }); cue(st + d1 * 0.32, 'pop', { gain: 0.5 }); cue(st + d1 * 0.4, 'pop', { gain: 0.5 }); cue(st + d1 * 0.55, 'zip', { gain: 0.6 }); cue(st + d1 * 0.63, 'zip', { gain: 0.6 }); cue(st + d1 * 0.82, 'slam', { gain: 0.8 }); }

  // 2 · Section 27 Contract Act: agreement stopping anyone's lawful work is void to that extent
  { const st = cs(2), d2 = len(2), mid = st + d2 * 0.5;
    add({ id: 'S02a', at: st, cam: [540, 960], zoom: 0.14, note: 'an open law book with a gold SEC 27 tab; CONTRACT ACT 1872 slip', draw(lt, d, t) {
      dayPage(6);
      K.slip('CONTRACT ACT', 540, 260, R2(seg(lt, 0.02, 0.18)), -0.03, 64);
      book(540, 900, 1.05 * R2(seg(lt, d * 0.1, d * 0.3)));
      K.ribbon('1872', 540, 1520, R2(seg(lt, d * 0.5, d * 0.8)), 130);
    } });
    add({ id: 'S02b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a padlock chained on a worker figure; the chain gets a VOID stamp', draw(lt, d, t) {
      room(7);
      person({ x: 540, y: 1400, h: 600, arm: 40, top: P.royal });
      const ls = R2(seg(lt, 0.05, 0.2)); if (ls > 0) { ctx.save(); ctx.globalAlpha = ls; line([[260, 1000], [820, 1100]], P.ink, 14); ctx.restore(); } lock(540, 1060, 0.9 * ls);
      K.slip('STOPS YOUR WORK', 540, 400, R2(seg(lt, d * 0.1, d * 0.25)), -0.03, 60);
      stamp('VOID', 540, 700, R2(seg(lt, d * 0.5, d * 0.62)), P.crimson, -0.15, 150);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d2 * 0.5 * 0.2, 'slide', { gain: 0.6, dur: 0.5 }); cue(st + d2 * 0.5 * 0.65, 'slam', { gain: 0.8 });
    cue(mid, 'whoosh'); cue(mid + d2 * 0.5 * 0.12, 'tock', { gain: 0.6 }); cue(mid + d2 * 0.5 * 0.55, 'thud', { gain: 1 }); }

  // 3 · but in job cases the Supreme Court said limits during the contract are generally fine
  { const st = cs(3), d3 = len(3), mid = st + d3 * 0.5;
    add({ id: 'S03a', at: st, cam: [540, 960], zoom: 0.14, note: 'BUT slip; a court building, a gavel bangs; JOB CASES slip', draw(lt, d, t) {
      nightPage(8);
      K.slip('BUT', 540, 220, R2(seg(lt, 0.02, 0.15)), -0.04, 80);
      court(540, 1150, 1.1 * R2(seg(lt, d * 0.05, d * 0.22)));
      gavel(860, 1320, 0.8 * R2(seg(lt, d * 0.3, d * 0.4)), seg(lt, d * 0.5, d * 0.6));
      K.ribbon('SUPREME COURT', 540, 1600, R2(seg(lt, d * 0.6, d * 0.85)), 96);
    } });
    add({ id: 'S03b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a gold contract-period bar draws; over it DURING; a green OK stamp: JOB CASES', draw(lt, d, t) {
      room(9);
      K.slip('JOB CASES', 540, 300, R2(seg(lt, 0.02, 0.18)), -0.03, 64);
      dealBar(900, seg(lt, d * 0.1, d * 0.45));
      K.slip('DURING', 370, 760, R2(seg(lt, d * 0.3, d * 0.42)), -0.04, 60);
      stamp('USUALLY OK', 540, 1220, R2(seg(lt, d * 0.55, d * 0.68)), P.green, -0.08, 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.6 }); cue(st + d3 * 0.5 * 0.15, 'slide', { gain: 0.4, dur: 0.4 }); cue(st + d3 * 0.5 * 0.55, 'thud', { gain: 1 }); cue(st + d3 * 0.5 * 0.75, 'slam', { gain: 0.7 });
    cue(mid, 'whoosh'); cue(mid + d3 * 0.5 * 0.15, 'slide', { gain: 0.5, dur: 0.6 }); cue(mid + d3 * 0.5 * 0.6, 'thud', { gain: 0.9 }); }

  // 4 · you: fitness creator in Delhi, one-reel deal with a protein brand
  { const st = cs(4), d4 = len(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.14, note: 'YOU + DELHI slips; a creator lifts a dumbbell, a gold protein tub pops in: 1 REEL DEAL', draw(lt, d, t) {
      dayPage(10); ground(1450);
      K.slip('YOU', 280, 220, R2(seg(lt, 0.02, 0.18)), -0.03, 70); K.slip('DELHI', 760, 240, R2(seg(lt, d * 0.1, d * 0.22)), 0.04, 64);
      person({ x: 300, y: 1450, h: 640, arm: 120 + 20 * Math.sin(t * 6), top: P.crimson });
      dumbbell(330, 760 - 20 * Math.sin(t * 6), 0.6 * R2(seg(lt, d * 0.15, d * 0.28)), 0.1);
      tub(760, 1150, 0.95 * R2(seg(lt, d * 0.4, d * 0.55)), P.gold, 'PROTEIN');
      K.ribbon('1 REEL DEAL', 540, 1620, R2(seg(lt, d * 0.65, d * 0.88)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d4 * 0.2, 'thud', { gain: 0.5 }); cue(st + d4 * 0.48, 'pop', { gain: 0.7 }); cue(st + d4 * 0.8, 'slam', { gain: 0.8 }); }

  // 5 · ten days later another protein brand brings a bigger deal, you can't say yes
  { const st = cs(5), d5 = len(5), mid = st + d5 * 0.5;
    add({ id: 'S05a', at: st, cam: [540, 960], zoom: 0.14, note: 'DAY 10 big gold mark; a second tub arrives with a tall coin stack: BIGGER DEAL', draw(lt, d, t) {
      room(11);
      bigMark('DAY 10', 540, 340, R2(seg(lt, 0.02, 0.18)), -0.04, P.gold, 180);
      tub(330, 1050, 0.95 * R2(seg(lt, d * 0.2, d * 0.35)), P.royal, 'RIVAL');
      coins(760, 1250, 1.2 * R2(seg(lt, d * 0.35, d * 0.5)), Math.round(lerp(3, 10, seg(lt, d * 0.4, d * 0.8))));
      K.ribbon('BIGGER DEAL', 540, 1600, R2(seg(lt, d * 0.65, d * 0.88)), 110);
    } });
    add({ id: 'S05b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a phone with a YES bubble struck through; a gold padlock clamps on: LOCKED', draw(lt, d, t) {
      nightPage(12);
      phoneBig(540, 820, 1.0 * R2(seg(lt, 0.02, 0.15)), -0.04, () => { cut(P_rr(-186, -370, 372, 740, 0), PAPER, { shadow: 0, edge: 0 }); });
      bubble('BIG OFFER', 370, 620, R2(seg(lt, d * 0.1, d * 0.22)), false, 50);
      bubble('YES!', 710, 860, R2(seg(lt, d * 0.25, d * 0.35)), true, 64); strike(560, 860, 170, seg(lt, d * 0.45, d * 0.55));
      lock(540, 1150, 1.2 * R2(seg(lt, d * 0.5, d * 0.62)));
      K.ribbon("CAN'T SAY YES", 540, 1600, R2(seg(lt, d * 0.6, d * 0.85)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'thud', { gain: 0.6 }); cue(st + d5 * 0.5 * 0.3, 'pop', { gain: 0.6 }); cue(st + d5 * 0.5 * 0.5, 'plop', { gain: 0.6 }); cue(st + d5 * 0.5 * 0.8, 'slam', { gain: 0.7 });
    cue(mid, 'whoosh'); cue(mid + d5 * 0.5 * 0.15, 'pop', { gain: 0.5 }); cue(mid + d5 * 0.5 * 0.3, 'pop', { gain: 0.6 }); cue(mid + d5 * 0.5 * 0.5, 'zip', { gain: 0.6 }); cue(mid + d5 * 0.5 * 0.58, 'tock', { gain: 1 }); }

  // 6 · game changer: exclusivity isn't free, ask a separate fee
  { const st = cs(6), d6 = len(6);
    add({ id: 'S06', at: st, cam: [540, 960], zoom: 0.14, note: 'GAME CHANGER slip; the padlock gets a price tag, notes and coins drop in: EXCLUSIVITY FEE', draw(lt, d, t) {
      dayPage(12);
      K.slip('GAME CHANGER', 540, 200, R2(seg(lt, 0.02, 0.2)), -0.03, 66);
      lock(380, 760, 1.4 * R2(seg(lt, d * 0.05, d * 0.18)));
      const ts = R2(seg(lt, d * 0.2, d * 0.32)); if (ts > 0) { ctx.save(); ctx.translate(700, 760); ctx.rotate(0.12); ctx.scale(ts, ts); line([[-200, -40], [-60, 0]], P.ink, 6);
        cut(P_poly([[-60, -70], [200, -70], [200, 70], [-60, 70], [-110, 0]]), P.gold, { shadow: 0.6, edge: 4 }); circle(-60, 0, 14, P.ink); K.label('₹ FEE', 80, 4, 64, P.ink); ctx.restore(); }
      note(330, lerp(1000, 1220, eob(seg(lt, d * 0.4, d * 0.55))), 0.9 * R2(seg(lt, d * 0.38, d * 0.45)), -0.1);
      coins(760, 1320, 1.0 * R2(seg(lt, d * 0.5, d * 0.62)), 6);
      K.ribbon('NOT FREE', 540, 1600, R2(seg(lt, d * 0.65, d * 0.88)), 130);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d6 * 0.12, 'tock', { gain: 0.6 }); cue(st + d6 * 0.28, 'pop', { gain: 0.7 }); cue(st + d6 * 0.5, 'plop', { gain: 0.6 }); cue(st + d6 * 0.58, 'plop', { gain: 0.7 }); cue(st + d6 * 0.82, 'slam', { gain: 0.8 }); }

  // 7 · craziest: in a job case the court said a limit running past the contract's end is void
  { const st = cs(7), d7 = len(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip; gold contract bar ends at a line marked END, a crimson bar runs past it and gets a VOID stamp', draw(lt, d, t) {
      nightPage(15);
      K.slip('CRAZIEST PART', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      dealBar(900, seg(lt, d * 0.05, d * 0.3), seg(lt, d * 0.35, d * 0.55));
      K.slip('CONTRACT', 370, 760, R2(seg(lt, d * 0.15, d * 0.27)), -0.04, 54); K.slip('END', 645, 1060, R2(seg(lt, d * 0.28, d * 0.38)), 0.04, 54); K.slip('AFTER', 815, 760, R2(seg(lt, d * 0.4, d * 0.5)), 0.04, 54);
      stamp('VOID', 620, 1280, R2(seg(lt, d * 0.6, d * 0.7)), P.crimson, -0.15, 120);
      K.ribbon('JOB CASE', 540, 1620, R2(seg(lt, d * 0.7, d * 0.9)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d7 * 0.1, 'slide', { gain: 0.5, dur: 0.6 }); cue(st + d7 * 0.4, 'slide', { gain: 0.5, dur: 0.6 }); cue(st + d7 * 0.65, 'thud', { gain: 1 }); cue(st + d7 * 0.85, 'slam', { gain: 0.7 }); }

  // 8 · step 1: read what the limit covers: whole category or 2-3 brands
  { const st = cs(8), d8 = len(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.14, note: '1 SCOPE card; a magnifier passes over a row of tubs: ALL crossed vs just 2-3 marked', draw(lt, d, t) {
      room(18);
      rankCard(1, 'SCOPE', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 440);
      const cols = [P.royal, P.sea, P.wine, P.green, P.forest];
      cols.forEach((c, k) => tub(140 + k * 200, 820, 0.55 * R2(seg(lt, d * (0.05 + k * 0.04), d * (0.15 + k * 0.04))), c));
      magnifier(lerp(160, 880, eio(seg(lt, d * 0.25, d * 0.6))), 760, 0.6 * R2(seg(lt, d * 0.2, d * 0.3)));
      K.slip('WHOLE CATEGORY?', 540, 1180, R2(seg(lt, d * 0.45, d * 0.57)), -0.03, 60);
      K.slip('OR 2-3 BRANDS?', 540, 1380, R2(seg(lt, d * 0.6, d * 0.72)), 0.03, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); [0.1, 0.14, 0.18, 0.22, 0.26].forEach((a) => cue(st + d8 * a, 'pop', { gain: 0.35 })); cue(st + d8 * 0.3, 'slide', { gain: 0.5, dur: 0.8 }); cue(st + d8 * 0.5, 'pop', { gain: 0.6 }); cue(st + d8 * 0.66, 'pop', { gain: 0.6 }); }

  // 9 · step 2: keep the days few, get the end date written
  { const st = cs(9), d9 = len(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '2 SHORT card; a long crimson bar shrinks to a short gold one, an END DATE pin lands at its end', draw(lt, d, t) {
      dayPage(19);
      rankCard(2, 'SHORT', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 440);
      const f = eio(seg(lt, d * 0.25, d * 0.5)), w = lerp(860, 420, f), bs = R2(seg(lt, d * 0.05, d * 0.18));
      if (bs > 0) cut(P_rr(110, 860, w * bs, 90, 16), f < 0.5 ? P.crimson : P.gold, { shadow: 0.5, edge: 4 });
      pin(110 + 420, 850, R2(seg(lt, d * 0.5, d * 0.62)));
      K.slip('END DATE', 530, 1110, R2(seg(lt, d * 0.55, d * 0.67)), 0.03, 60);
      K.ribbon('IN WRITING', 540, 1560, R2(seg(lt, d * 0.65, d * 0.88)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d9 * 0.12, 'slide', { gain: 0.5, dur: 0.4 }); cue(st + d9 * 0.35, 'zip', { gain: 0.6 }); cue(st + d9 * 0.58, 'tock', { gain: 0.8 }); cue(st + d9 * 0.82, 'slam', { gain: 0.7 }); }

  // 10 · step 3: exclusivity fee on its own line; if in doubt ask a lawyer
  { const st = cs(10), d10 = len(10), mid = st + d10 * 0.5;
    add({ id: 'S10a', at: st, cam: [540, 960], zoom: 0.14, note: '3 OWN LINE card; an invoice sheet with lines REEL and EXCLUSIVITY, the second one highlighted gold', draw(lt, d, t) {
      room(19);
      rankCard(3, 'OWN LINE', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 500);
      const s = R2(seg(lt, d * 0.08, d * 0.22)); if (s > 0) { ctx.save(); ctx.translate(540, 920); ctx.scale(s, s); cut(P_rr(-340, -380, 680, 760, 14), PAPER, { shadow: 0.8, edge: 5 });
        K.label('INVOICE', 0, -300, 54, P.ink);
        const g = seg(lt, d * 0.45, d * 0.6); if (g > 0) cut(P_rr(-300, -30, 600 * g, 90, 12), P.gold, { shadow: 0, edge: 0 });
        K.label('REEL', -150, -140, 50, P.ink); K.label('₹ ...', 200, -140, 50, P.ink);
        if (lt > d * 0.3) { K.label('EXCLUSIVITY', -90, 16, 50, P.ink); K.label('₹ ...', 200, 16, 50, P.ink); }
        line([[-300, 140], [300, 140]], P.stoneDark, 4); ctx.restore(); }
    } });
    add({ id: 'S10b', at: mid, cam: [540, 960], zoom: 0.18, note: 'IN DOUBT? slip; the creator figure walks to a desk where a second figure holds an open law book: ASK A LAWYER', draw(lt, d, t) {
      dayPage(20); ground(1450);
      K.slip('IN DOUBT?', 540, 260, R2(seg(lt, 0.02, 0.18)), -0.03, 70);
      person({ x: lerp(160, 330, eio(seg(lt, 0.05, 0.4))), y: 1450, h: 600, arm: 20, top: P.crimson, walk: lt < d * 0.4 ? t * 8 : 0 });
      person({ x: 790, y: 1450, h: 620, arm: 70, dir: -1, top: P.ink });
      book(560, 700, 0.38 * R2(seg(lt, d * 0.3, d * 0.45)), 'LAW');
      K.ribbon('ASK A LAWYER', 540, 1620, R2(seg(lt, d * 0.45, d * 0.75)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d10 * 0.5 * 0.15, 'slide', { gain: 0.5, dur: 0.4 }); cue(st + d10 * 0.5 * 0.52, 'zip', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + d10 * 0.5 * 0.1, 'pop', { gain: 0.6 }); cue(mid + d10 * 0.5 * 0.38, 'pop', { gain: 0.6 }); cue(mid + d10 * 0.5 * 0.6, 'slam', { gain: 0.8 }); }

  // 11 · loop: thirty days of silence means thirty days of fee
  { const st = cs(11), d11 = len(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.16, note: 'back to the hook clause: left a padlock under 30 DAYS SILENT, right a coin stack under 30 DAYS FEE', draw(lt, d, t) {
      room(2);
      bigMark('30', 540, 380, R2(seg(lt, 0.02, 0.15)), -0.04, P.gold, 240);
      lock(290, 900, 1.2 * R2(seg(lt, d * 0.1, d * 0.25))); K.slip('SILENT', 290, 1150, R2(seg(lt, d * 0.15, d * 0.28)), -0.04, 60);
      coins(790, 1000, 1.0 * R2(seg(lt, d * 0.45, d * 0.58)), 7); K.slip('FEE', 790, 1150, R2(seg(lt, d * 0.5, d * 0.62)), 0.04, 60);
      K.ribbon('30 DAYS = FEE', 540, 1560, R2(seg(lt, d * 0.6, d * 0.85)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'thud', { gain: 0.7 }); cue(st + d11 * 0.18, 'tock', { gain: 0.7 }); cue(st + d11 * 0.5, 'plop', { gain: 0.7 }); cue(st + d11 * 0.75, 'slam', { gain: 0.9 }); }

  // 12 · follow + send to the friend who signs every contract without reading
  { const st = cs(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, a paper plane flies to a friend, handle slip', draw(lt, d, t) {
      dayPage(21); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 60, dir: -1, top: P.green, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      const f = eio(seg(lt, d * 0.4, d * 0.8)); if (f > 0 && f < 1) plane(lerp(240, 620, f), lerp(1250, 1150, f) - Math.sin(f * Math.PI) * 120, 0.6, -0.2);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(12) * 0.5, 'zip', { gain: 0.4 }); cue(st + len(12) * 0.8, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
