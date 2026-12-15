// 16 Dec 11am: BRAND DEAL DELIVERABLES IN INDIA: WHAT "1 REEL + 3 STORIES" SHOULD REALLY INCLUDE. Paper style.
// Facts (opened 15 Dec 2026): Indian Contract Act 1872, Section 29 (advocatekhoj bare act): "Agreements, the meaning of which
// is not certain, or capable of being made certain, are void." Illustration (a): A agrees to sell B "a hundred tons of oil";
// "There is nothing whatever to show what kind of oil was intended" -> void for uncertainty.
// ASCI Guidelines for Influencer Advertising in Digital Media (17 Aug 2023): for "Stories and other picture or video posts with
// no accompanying text", "the disclosure label needs to be superimposed over the picture/video".
// The Pune food creator, the 30-second reel and the link complaint are our own example. No logos, no real brands, faceless
// figures. Not legal advice.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, bigMark, rankCard, strike, clock, pin, postCard, cup } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

const PAPER = '#FFFBF0';
/** a deal sheet: one big vague line "1 REEL + 3 STORIES"; rows 0..1 opens the clear rows under it */
function dealSheet(x, y, s, vague = 1, rows = 0, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-300, -400, 600, 800, 14), PAPER, { shadow: 0.8, edge: 5 });
  K.label('DEAL', 0, -330, 52, P.ink);
  if (vague > 0) { cut(P_rr(-260, -250, 520, 90, 12), P.gold, { shadow: 0, edge: 0 }); K.label('1 REEL + 3 STORIES', 0, -204, 40, P.ink); }
  const lab = [['LENGTH', '30 SEC'], ['DATE', 'DAY 5'], ['LINK', 'STORY 2'], ['LIVE', '30 DAYS']];
  lab.forEach(([a, b], k) => { const p = seg(rows, k * 0.2, k * 0.2 + 0.3); if (p <= 0) return; ctx.save(); ctx.globalAlpha = clamp(p * 2);
    const yy = -100 + k * 110; line([[-260, yy + 50], [260, yy + 50]], P.stone, 3); K.label(a, -140, yy, 40, P.ink); K.label(b, 140, yy, 40, P.crimson); ctx.restore(); });
  ctx.restore(); }
/** an oil barrel */
function barrel(x, y, s, rot = 0, tag = 'OIL') { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-120, -170, 240, 340, 26), P.royal, { shadow: 0.8, edge: 5 }); for (const yy of [-90, 70]) cut(P_rr(-128, yy, 256, 22, 10), '#2F4560', { shadow: 0, edge: 0 });
  if (tag) K.label(tag, 0, -6, 52, PAPER); ctx.restore(); }
/** a story frame (tall card); col = picture colour; lab = label stuck on top (e.g. AD) */
function storyFrame(x, y, s, col, lab = '', labS = 0, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-130, -230, 260, 460, 22), '#1F1D1A', { shadow: 0.8, edge: 4 }); rr(-116, -216, 232, 432, 16); ctx.fillStyle = col; ctx.fill();
  for (let k = 0; k < 3; k++) { rr(-100 + k * 70, -204, 60, 8, 4); ctx.fillStyle = 'rgba(255,251,240,0.8)'; ctx.fill(); }
  circle(0, 60, 70, 'rgba(255,251,240,0.35)');
  if (lab && labS > 0) { ctx.save(); ctx.translate(0, -120); ctx.scale(R2(labS), R2(labS)); cut(P_rr(-70, -36, 140, 72, 14), P.crimson, { shadow: 0.5, edge: 3 }); K.label(lab, 0, 4, 44, PAPER); ctx.restore(); }
  ctx.restore(); }
/** a stamp word in a box */
function stamp(word, x, y, sc, col = P.crimson, rot = -0.15, size = 110) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.font = `700 ${size}px Caladea`;
  const w = ctx.measureText(word).width + 70; ctx.lineWidth = 12; ctx.strokeStyle = col; rr(-w / 2, -size * 0.75, w, size * 1.5, 16); ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(word, 0, 6); ctx.restore(); }
/** an open law book with a gold section tab */
function book(x, y, s, txt = 'SEC 29') { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_poly([[-400, -230], [0, -190], [400, -230], [400, 230], [0, 270], [-400, 230]]), P.wine, { shadow: 0.9, edge: 5 });
  cut(P_poly([[-370, -205], [-10, -170], [-10, 240], [-370, 205]]), PAPER, { shadow: 0, edge: 3 }); cut(P_poly([[370, -205], [10, -170], [10, 240], [370, 205]]), PAPER, { shadow: 0, edge: 3 });
  for (let k = 0; k < 6; k++) { line([[-330, -120 + k * 55 + 6], [-60, -100 + k * 55 + 6]], P.stone, 12); line([[60, -100 + k * 55 + 6], [330, -120 + k * 55 + 6]], P.stone, 12); }
  cut(P_rr(-150, -300, 300, 90, 12), P.gold, { shadow: 0.5, edge: 4 }); K.label(txt, 0, -252, 56, P.ink); ctx.restore(); }
/** a paper plane (send) */
function plane(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_poly([[-120, 10], [130, -70], [-30, 60]]), PAPER, { shadow: 0.6, edge: 4 }); cut(P_poly([[-30, 60], [130, -70], [-10, 110]]), P.stone, { shadow: 0.3, edge: 3 }); ctx.restore(); }
/** a chain link icon */
function chain(x, y, s, rot = -0.6) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineWidth = 22; ctx.strokeStyle = P.royal;
  for (const k of [-1, 1]) { rr(k * 55 - 70, -40, 140, 80, 40); ctx.stroke(); } ctx.restore(); }
/** a plate of food (thali) */
function plate(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_circ(0, 0, 150), P.stone, { shadow: 0.7, edge: 4 }); cut(P_circ(0, 0, 120), PAPER, { shadow: 0, edge: 0 });
  circle(-50, -30, 40, P.gold); circle(45, -35, 34, P.crimson); circle(10, 50, 44, P.green); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · brand wrote "1 reel + 3 stories", but how long, when, how many days?
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.12, note: 'BRAND DEAL slip; the deal sheet drops in with one gold line 1 REEL + 3 STORIES', draw(lt, d, t) {
      room(3);
      K.slip('BRAND DEAL', 540, 200, R2(seg(lt, 0.02, 0.18)), -0.03, 66);
      dealSheet(540, 920, 1.0 * R2(seg(lt, d * 0.08, d * 0.25)), 1, 0, -0.02);
      K.ribbon('THAT\'S ALL?', 540, 1560, R2(seg(lt, d * 0.6, d * 0.85)), 110);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.18, note: 'three crimson question marks pop one by one with HOW LONG? / WHEN? / HOW MANY DAYS? slips', draw(lt, d, t) {
      nightPage(4);
      [['HOW LONG?', 300, 420], ['WHEN?', 760, 760], ['HOW MANY DAYS?', 470, 1150]].forEach(([w, x, y], k) => {
        const p = R2(seg(lt, d * (0.05 + k * 0.22), d * (0.18 + k * 0.22))); bigMark('?', x, y - 40, p, (k - 1) * 0.12, k === 1 ? P.gold : P.crimson, 200);
        K.slip(w, x, y + 130, p, (k - 1) * 0.04, 54); });
      K.ribbon('NOT WRITTEN', 540, 1580, R2(seg(lt, d * 0.75, d * 0.95)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.15, 'slide', { gain: 0.5, dur: 0.4 }); cue(st + d0 * 0.5 * 0.7, 'slam', { gain: 0.8 });
    cue(mid, 'whoosh'); [0.1, 0.32, 0.54].forEach((a) => cue(mid + d0 * 0.5 * a, 'pop', { gain: 0.6 })); cue(mid + d0 * 0.5 * 0.85, 'slam', { gain: 0.7 }); }

  // 1 · simply put: deliverables = the list you promise to give
  { const st = cs(1), d1 = len(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip; a reel card and three story frames line up like a checklist, ticks appear: YOUR PROMISE LIST', draw(lt, d, t) {
      dayPage(5);
      K.slip('SIMPLY PUT', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      postCard(250, 820, 0.9 * R2(seg(lt, d * 0.08, d * 0.2)), -0.05);
      K.slip('1 REEL', 250, 1120, R2(seg(lt, d * 0.12, d * 0.24)), -0.03, 50);
      [[560, P.sea], [720, P.forest], [880, P.wine]].forEach(([x, c], k) => storyFrame(x, 820, 0.55 * R2(seg(lt, d * (0.2 + k * 0.07), d * (0.3 + k * 0.07))), c, '', 0, (k - 1) * 0.05));
      K.slip('3 STORIES', 720, 1120, R2(seg(lt, d * 0.4, d * 0.5)), 0.03, 50);
      K.ribbon('DELIVERABLES', 540, 1500, R2(seg(lt, d * 0.6, d * 0.85)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d1 * 0.14, 'pop', { gain: 0.6 }); [0.25, 0.32, 0.39].forEach((a) => cue(st + d1 * a, 'pop', { gain: 0.45 })); cue(st + d1 * 0.75, 'slam', { gain: 0.8 }); }

  // 2 · Section 29: an agreement whose meaning isn't certain is void
  { const st = cs(2), d2 = len(2), mid = st + d2 * 0.5;
    add({ id: 'S02a', at: st, cam: [540, 960], zoom: 0.14, note: 'CONTRACT ACT slip; open law book with gold SEC 29 tab; 1872 ribbon', draw(lt, d, t) {
      room(6);
      K.slip('CONTRACT ACT', 540, 260, R2(seg(lt, 0.02, 0.18)), -0.03, 64);
      book(540, 900, 1.05 * R2(seg(lt, d * 0.1, d * 0.3)));
      K.ribbon('1872', 540, 1520, R2(seg(lt, d * 0.5, d * 0.8)), 130);
    } });
    add({ id: 'S02b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a deal sheet with its text blurred into a fog; a big ? and a crimson VOID stamp: NOT CLEAR = VOID', draw(lt, d, t) {
      dayPage(7);
      K.slip('NOT CLEAR?', 540, 260, R2(seg(lt, 0.02, 0.18)), -0.03, 66);
      const s = R2(seg(lt, d * 0.05, d * 0.2)); if (s > 0) { ctx.save(); ctx.translate(540, 900); ctx.rotate(0.03); ctx.scale(s, s); cut(P_rr(-260, -330, 520, 660, 14), PAPER, { shadow: 0.8, edge: 5 });
        for (let k = 0; k < 8; k++) { ctx.save(); ctx.filter = 'blur(6px)'; line([[-200 + (k % 2) * 30, -250 + k * 68], [170 - (k % 3) * 40, -250 + k * 68]], P.stone, 22); ctx.restore(); }
        ctx.restore(); }
      bigMark('?', 830, 560, R2(seg(lt, d * 0.25, d * 0.38)), 0.1, P.gold, 220);
      stamp('VOID', 540, 950, R2(seg(lt, d * 0.5, d * 0.62)), P.crimson, -0.15, 160);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d2 * 0.5 * 0.2, 'slide', { gain: 0.6, dur: 0.5 }); cue(st + d2 * 0.5 * 0.65, 'slam', { gain: 0.8 });
    cue(mid, 'whoosh'); cue(mid + d2 * 0.5 * 0.12, 'slide', { gain: 0.5 }); cue(mid + d2 * 0.5 * 0.3, 'pop', { gain: 0.6 }); cue(mid + d2 * 0.5 * 0.55, 'thud', { gain: 1 }); }

  // 3 · the section's own example: 100 tons of oil, but which oil?
  { const st = cs(3), d3 = len(3);
    add({ id: 'S03', at: st, cam: [540, 960], zoom: 0.14, note: 'gold 100 TONS mark; a row of barrels rolls in; a magnifier on the blank label: WHICH OIL?', draw(lt, d, t) {
      nightPage(8); ground(1350);
      bigMark('100 TONS', 540, 330, R2(seg(lt, 0.02, 0.18)), -0.04, P.gold, 150);
      [200, 430, 660, 890].forEach((x, k) => { const p = eo(seg(lt, d * (0.12 + k * 0.06), d * (0.3 + k * 0.06))); if (p > 0) barrel(lerp(x + 600, x, p), 1170, 0.75, (1 - p) * 2 + (k - 1.5) * 0.03, '?'); });
      K.slip('THE LAW\'S EXAMPLE', 540, 640, R2(seg(lt, d * 0.35, d * 0.47)), 0.03, 56);
      K.ribbon('WHICH OIL?', 540, 1600, R2(seg(lt, d * 0.6, d * 0.85)), 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'thud', { gain: 0.7 }); [0.15, 0.21, 0.27, 0.33].forEach((a) => cue(st + d3 * a, 'tock', { gain: 0.5 })); cue(st + d3 * 0.42, 'pop', { gain: 0.6 }); cue(st + d3 * 0.78, 'slam', { gain: 0.8 }); }

  // 4 · you: food creator in Pune, took a 1 reel + 3 stories deal
  { const st = cs(4), d4 = len(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.14, note: 'YOU + PUNE slips; a creator figure films a thali on a phone; the deal sheet pops in small: 1 REEL + 3 STORIES', draw(lt, d, t) {
      dayPage(10); ground(1450);
      K.slip('YOU', 280, 220, R2(seg(lt, 0.02, 0.18)), -0.03, 70); K.slip('PUNE', 760, 240, R2(seg(lt, d * 0.1, d * 0.22)), 0.04, 64);
      person({ x: 260, y: 1450, h: 620, arm: 110, top: P.crimson });
      plate(720, 1160, 0.9 * R2(seg(lt, d * 0.15, d * 0.3)));
      phoneBig(470, 820, 0.32 * R2(seg(lt, d * 0.2, d * 0.32)), 0.15, () => { cut(P_rr(-186, -370, 372, 740, 0), P.sea, { shadow: 0, edge: 0 }); });
      K.slip('FOOD CREATOR', 720, 520, R2(seg(lt, d * 0.3, d * 0.42)), 0.03, 56);
      K.ribbon('1 REEL + 3 STORIES', 540, 1620, R2(seg(lt, d * 0.6, d * 0.85)), 88);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d4 * 0.2, 'plop', { gain: 0.6 }); cue(st + d4 * 0.28, 'pop', { gain: 0.5 }); cue(st + d4 * 0.38, 'pop', { gain: 0.5 }); cue(st + d4 * 0.75, 'slam', { gain: 0.8 }); }

  // 5 · after posting, brand says: stories needed a link, reel should've been 30 sec
  { const st = cs(5), d5 = len(5), mid = st + d5 * 0.5;
    add({ id: 'S05a', at: st, cam: [540, 960], zoom: 0.14, note: 'phone chat: POSTED! (me), then brand bubbles WHERE IS LINK? with a chain icon', draw(lt, d, t) {
      room(11);
      phoneBig(540, 880, 1.05 * R2(seg(lt, 0.02, 0.15)), -0.03, () => { cut(P_rr(-186, -370, 372, 740, 0), PAPER, { shadow: 0, edge: 0 }); });
      bubble('POSTED!', 700, 640, R2(seg(lt, d * 0.1, d * 0.22)), true, 56);
      bubble('WHERE IS LINK?', 360, 830, R2(seg(lt, d * 0.35, d * 0.47)), false, 50);
      chain(540, 1060, 0.9 * R2(seg(lt, d * 0.5, d * 0.62)));
      K.ribbon('AFTER POSTING', 540, 1600, R2(seg(lt, d * 0.65, d * 0.88)), 100);
    } });
    add({ id: 'S05b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a reel card with a clock: 30 SEC crossed vs what you made; creator figure with a big ! above', draw(lt, d, t) {
      nightPage(12); ground(1450);
      postCard(640, 820, 0.95 * R2(seg(lt, 0.02, 0.15)), 0.05);
      clock(880, 560, 0.7 * R2(seg(lt, d * 0.1, d * 0.22)), t);
      person({ x: 230, y: 1450, h: 520, arm: 30, top: P.crimson });
      bubble('SHOULD BE 30 SEC', 360, 1190, R2(seg(lt, d * 0.25, d * 0.37)), false, 50);
      bigMark('!', 230, 700, R2(seg(lt, d * 0.45, d * 0.55)), 0.08, P.crimson, 220);
      K.ribbon('NEW DEMANDS', 540, 1620, R2(seg(lt, d * 0.6, d * 0.85)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'slide', { gain: 0.5 }); cue(st + d5 * 0.5 * 0.15, 'pop', { gain: 0.6 }); cue(st + d5 * 0.5 * 0.4, 'pop', { gain: 0.7 }); cue(st + d5 * 0.5 * 0.55, 'tock', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + d5 * 0.5 * 0.15, 'tock', { gain: 0.6 }); cue(mid + d5 * 0.5 * 0.3, 'pop', { gain: 0.6 }); cue(mid + d5 * 0.5 * 0.5, 'thud', { gain: 0.9 }); cue(mid + d5 * 0.5 * 0.75, 'slam', { gain: 0.7 }); }

  // 6 · game changer: give every deliverable its own line: what, how long, when
  { const st = cs(6), d6 = len(6);
    add({ id: 'S06', at: st, cam: [540, 960], zoom: 0.14, note: 'GAME CHANGER slip; the deal sheet unfolds rows LENGTH 30 SEC / DATE DAY 5 / LINK STORY 2 / LIVE 30 DAYS', draw(lt, d, t) {
      dayPage(13);
      K.slip('GAME CHANGER', 540, 200, R2(seg(lt, 0.02, 0.2)), -0.03, 66);
      dealSheet(540, 920, 1.05 * R2(seg(lt, d * 0.05, d * 0.18)), 1, seg(lt, d * 0.2, d * 0.75));
      K.ribbon('ONE LINE EACH', 540, 1580, R2(seg(lt, d * 0.7, d * 0.92)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d6 * 0.1, 'slide', { gain: 0.5, dur: 0.4 }); [0.22, 0.33, 0.44, 0.55].forEach((a) => cue(st + d6 * a, 'tock', { gain: 0.6 })); cue(st + d6 * 0.82, 'slam', { gain: 0.8 }); }

  // 7 · craziest: ASCI: story with no caption needs the ad label on top of the video
  { const st = cs(7), d7 = len(7), mid = st + d7 * 0.5;
    add({ id: 'S07a', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip; ASCI RULES slip; a story frame with NO CAPTION slip under it', draw(lt, d, t) {
      nightPage(15);
      K.slip('CRAZIEST PART', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      K.slip('ASCI RULES', 540, 380, R2(seg(lt, d * 0.15, d * 0.3)), 0.03, 60);
      storyFrame(540, 930, 1.1 * R2(seg(lt, d * 0.25, d * 0.4)), P.forest);
      K.ribbon('NO CAPTION', 540, 1560, R2(seg(lt, d * 0.55, d * 0.8)), 110);
    } });
    add({ id: 'S07b', at: mid, cam: [540, 960], zoom: 0.18, note: 'the same story frame: a crimson AD label stamps onto the video itself: ON THE VIDEO', draw(lt, d, t) {
      room(16);
      storyFrame(540, 900, 1.25 * R2(seg(lt, 0.02, 0.12)), P.forest, 'AD', seg(lt, d * 0.2, d * 0.35));
      K.ribbon('LABEL ON VIDEO', 540, 1600, R2(seg(lt, d * 0.45, d * 0.75)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d7 * 0.5 * 0.25, 'pop', { gain: 0.6 }); cue(st + d7 * 0.5 * 0.4, 'slide', { gain: 0.5 }); cue(st + d7 * 0.5 * 0.7, 'slam', { gain: 0.7 });
    cue(mid, 'whoosh'); cue(mid + d7 * 0.5 * 0.3, 'thud', { gain: 1 }); cue(mid + d7 * 0.5 * 0.65, 'slam', { gain: 0.7 }); }

  // 8 · step 1: length and posting date of every reel and story in writing
  { const st = cs(8), d8 = len(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.14, note: '1 LENGTH + DATE card; a clock and a calendar pin; slips 30 SEC and DAY 5', draw(lt, d, t) {
      room(18);
      rankCard(1, 'LENGTH + DATE', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 620);
      clock(300, 850, 1.0 * R2(seg(lt, d * 0.12, d * 0.26)), t);
      K.slip('30 SEC', 300, 1150, R2(seg(lt, d * 0.25, d * 0.37)), -0.03, 64);
      const cs2 = R2(seg(lt, d * 0.35, d * 0.48)); if (cs2 > 0) { ctx.save(); ctx.translate(780, 850); ctx.scale(cs2, cs2); cut(P_rr(-170, -170, 340, 340, 18), PAPER, { shadow: 0.7, edge: 4 }); cut(P_rr(-170, -170, 340, 80, 18), P.crimson, { shadow: 0, edge: 0 }); K.label('5', 0, 50, 150, P.ink); ctx.restore(); }
      K.slip('DAY 5', 780, 1150, R2(seg(lt, d * 0.5, d * 0.62)), 0.03, 64);
      K.ribbon('IN WRITING', 540, 1520, R2(seg(lt, d * 0.65, d * 0.88)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d8 * 0.2, 'tock', { gain: 0.6 }); cue(st + d8 * 0.32, 'pop', { gain: 0.5 }); cue(st + d8 * 0.42, 'pop', { gain: 0.6 }); cue(st + d8 * 0.56, 'pop', { gain: 0.5 }); cue(st + d8 * 0.8, 'slam', { gain: 0.7 }); }

  // 9 · step 2: which post gets the link, the tag, the ad label
  { const st = cs(9), d9 = len(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '2 LINK TAG AD card; three story frames, each gets its item: chain / @ tag / AD label', draw(lt, d, t) {
      dayPage(19);
      rankCard(2, 'LINK · TAG · AD', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 640);
      [[230, P.sea], [540, P.forest], [850, P.wine]].forEach(([x, c], k) => storyFrame(x, 880, 0.85 * R2(seg(lt, d * (0.08 + k * 0.05), d * (0.2 + k * 0.05))), c, k === 2 ? 'AD' : '', seg(lt, d * 0.6, d * 0.7)));
      chain(230, 900, 0.55 * R2(seg(lt, d * 0.35, d * 0.45)));
      const ts = R2(seg(lt, d * 0.48, d * 0.58)); if (ts > 0) { ctx.save(); ctx.translate(540, 900); ctx.scale(ts, ts); cut(P_rr(-100, -40, 200, 80, 20), PAPER, { shadow: 0.5, edge: 3 }); K.label('@BRAND', 0, 4, 38, P.ink); ctx.restore(); }
      K.ribbon('WHAT GOES WHERE', 540, 1520, R2(seg(lt, d * 0.72, d * 0.92)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); [0.12, 0.17, 0.22].forEach((a) => cue(st + d9 * a, 'pop', { gain: 0.45 })); cue(st + d9 * 0.4, 'zip', { gain: 0.5 }); cue(st + d9 * 0.53, 'pop', { gain: 0.6 }); cue(st + d9 * 0.65, 'thud', { gain: 0.7 }); cue(st + d9 * 0.85, 'slam', { gain: 0.7 }); }

  // 10 · step 3: how many days it stays live; if in doubt, ask a lawyer
  { const st = cs(10), d10 = len(10), mid = st + d10 * 0.5;
    add({ id: 'S10a', at: st, cam: [540, 960], zoom: 0.14, note: '3 DAYS LIVE card; a gold bar grows across a timeline to a pin: 30 DAYS LIVE', draw(lt, d, t) {
      room(20);
      rankCard(3, 'DAYS LIVE', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 520);
      postCard(220, 900, 0.7 * R2(seg(lt, d * 0.08, d * 0.2)), -0.05);
      const g = eio(seg(lt, d * 0.25, d * 0.6)); if (g > 0) cut(P_rr(360, 860, 560 * g, 80, 14), P.gold, { shadow: 0.5, edge: 4 });
      pin(920, 850, R2(seg(lt, d * 0.6, d * 0.7)));
      K.ribbon('30 DAYS LIVE', 540, 1500, R2(seg(lt, d * 0.65, d * 0.9)), 110);
    } });
    add({ id: 'S10b', at: mid, cam: [540, 960], zoom: 0.18, note: 'IN DOUBT? slip; the creator walks to a second figure holding an open law book: ASK A LAWYER', draw(lt, d, t) {
      dayPage(20); ground(1450);
      K.slip('IN DOUBT?', 540, 260, R2(seg(lt, 0.02, 0.18)), -0.03, 70);
      person({ x: lerp(160, 330, eio(seg(lt, 0.05, 0.4))), y: 1450, h: 600, arm: 20, top: P.crimson, walk: lt < d * 0.4 ? t * 8 : 0 });
      person({ x: 790, y: 1450, h: 620, arm: 70, dir: -1, top: P.ink });
      book(560, 700, 0.38 * R2(seg(lt, d * 0.3, d * 0.45)), 'LAW');
      K.ribbon('ASK A LAWYER', 540, 1620, R2(seg(lt, d * 0.45, d * 0.75)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d10 * 0.5 * 0.15, 'pop', { gain: 0.5 }); cue(st + d10 * 0.5 * 0.3, 'slide', { gain: 0.5, dur: 0.6 }); cue(st + d10 * 0.5 * 0.65, 'tock', { gain: 0.8 });
    cue(mid, 'whoosh'); cue(mid + d10 * 0.5 * 0.1, 'pop', { gain: 0.6 }); cue(mid + d10 * 0.5 * 0.38, 'pop', { gain: 0.6 }); cue(mid + d10 * 0.5 * 0.6, 'slam', { gain: 0.8 }); }

  // 11 · loop: 1 reel + 3 stories, all in writing = zero fights
  { const st = cs(11), d11 = len(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.16, note: 'back to the hook sheet, now fully filled; a green OK stamp; gold 0 FIGHTS ribbon', draw(lt, d, t) {
      room(3);
      dealSheet(540, 860, 0.95 * R2(seg(lt, 0.02, 0.15)), 1, 1, 0.02);
      stamp('CLEAR', 760, 1220, R2(seg(lt, d * 0.35, d * 0.47)), P.green, -0.12, 100);
      K.ribbon('0 FIGHTS', 540, 1580, R2(seg(lt, d * 0.55, d * 0.8)), 130);
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'slide', { gain: 0.6 }); cue(st + d11 * 0.42, 'thud', { gain: 1 }); cue(st + d11 * 0.7, 'slam', { gain: 0.9 }); }

  // 12 · follow + send to the friend who finalises every deal on WhatsApp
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
