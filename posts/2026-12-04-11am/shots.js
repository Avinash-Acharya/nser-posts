// 4 Dec 11am: YOUTUBE SHORTS MONETISATION IN INDIA (YPP THRESHOLDS). Paper style.
// Facts (opened 3 Dec 2026), YouTube Help:
// "The YouTube Partner Programme overview and eligibility" (answer/72851, en-IN): "Get 1,000 subscribers with 4,000 qualified
//   watch hours in the past 12 months or ... 10 million qualified Shorts views in the past 90 days"; watch hours from public
//   long-form videos; 2-step verification on; an AdSense for YouTube account; no active Community Guidelines strikes;
//   "Every channel that meets the threshold will go through a standard review process", "typically in about one month".
// "Overview of the expanded YouTube Partner Programme" (answer/13429240, en-IN; India listed): 500 subscribers, 3 valid public
//   uploads in 90 days, and 3,000 watch hours in 12 months or 3 million Shorts views in 90 days; unlocks fan funding
//   (memberships, Super Thanks...) and Shopping; ad revenue sharing comes at the 1,000-subscriber level.
// "YouTube Shorts monetization policies" (answer/12504220): "Monetizing creators will keep 45% of their allocated revenue".
// The Jaipur cooking creator is a generic invented example. No real person's likeness, no YouTube logo (generic play button).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, postCard, bigMark, rankCard, clock, note, coins, skyline, laptop, pot, wallet, magnifier } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

/** a generic paper "short video" card: tall cream card with a play triangle (no brand logo) */
function shortCard(x, y, s, rot = 0, col = P.sea) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-120, -210, 240, 420, 18), '#FFFBF0'); cut(P_rr(-100, -190, 200, 330, 10), col, { shadow: 0, edge: 2 });
  cut(P_poly([[-30, -70], [-30, 30], [50, -20]]), '#FFFBF0', { shadow: 0.3, edge: 2 });
  for (let k = 0; k < 2; k++) line([[-90, 165 + k * 22], [k ? 20 : 80, 165 + k * 22]], 'rgba(62,44,30,0.3)', 10); ctx.restore(); }
/** a paper door; open 0..1 swings the leaf; big = tall door */
function door(x, y, s, open = 0, col = P.wine) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-170, -440, 340, 440, 10), P.sepia); rr(-140, -410, 280, 410, 6); ctx.fillStyle = '#FFE9B0'; ctx.fill();
  const w = 280 * Math.cos(open * 1.3); if (w > 4) { cut(P_rr(-140, -410, w, 410, 6), col, { shadow: 0.5, edge: 3 }); circle(-140 + w - 30, -200, 12, P.gold); }
  ctx.restore(); }
/** a subscriber badge: person icon + number */
function subBadge(txt, x, y, s, col = P.crimson) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.font = '700 78px Caladea'; const w = ctx.measureText(txt).width + 170;
  cut(P_rr(-w / 2, -70, w, 140, 70), col, { shadow: 0.6, edge: 4 }); cut(P_circ(-w / 2 + 70, -18, 26), '#F7EFDC', { shadow: 0, edge: 0 }); cut(P_rr(-w / 2 + 34, 12, 72, 40, 20), '#F7EFDC', { shadow: 0, edge: 0 });
  ctx.fillStyle = '#F7EFDC'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 50, 6); ctx.restore(); }
/** a paper eye (views) */
function eye(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(-130, 0); ctx.quadraticCurveTo(0, -110, 130, 0); ctx.quadraticCurveTo(0, 110, -130, 0); ctx.closePath(); }, '#FFFBF0');
  circle(0, 0, 48, P.royal); circle(0, 0, 22, P.ink); circle(14, -14, 9, '#FFFBF0'); ctx.restore(); }
/** a paper shield with a tick (verification / no strikes) */
function shield(x, y, s, col = P.forest) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(0, -170); ctx.lineTo(140, -120); ctx.quadraticCurveTo(140, 80, 0, 170); ctx.quadraticCurveTo(-140, 80, -140, -120); ctx.closePath(); }, col);
  line([[-55, 0], [-10, 50], [65, -50]], '#F7EFDC', 22); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · how many views to earn from Shorts? ten million! but wait
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.1, note: 'a phone with a short video card, coins hover with a "?": VIEWS = ₹?', draw(lt, d, t) {
      dayPage(2);
      phoneBig(540, 1050, 1.15 * R2(seg(lt, 0.02, 0.2)), -0.03, () => { cut(P_rr(-186, -370, 372, 740, 0), '#FFFBF0', { shadow: 0, edge: 0 }); shortCard(0, -20, 1.3, 0); });
      eye(220, 560, 0.8 * R2(seg(lt, d * 0.25, d * 0.4)));
      coins(860, 640, 0.7 * R2(seg(lt, d * 0.4, d * 0.55)), 3);
      bigMark('?', 860, 430, R2(seg(lt, d * 0.55, d * 0.7)), 0.06 * Math.sin(t * 3), P.crimson, 200);
      K.slip('SHORTS ₹', 540, 240, R2(seg(lt, 0.05, 0.25)), -0.03, 70);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.16, note: 'huge gold 1 CRORE VIEWS, then a crimson WAIT slip', draw(lt, d, t) {
      nightPage(4);
      bigMark('1 CRORE', 540, 820, R2(seg(lt, d * 0.05, d * 0.25)), -0.03, P.gold, 230);
      eye(540, 1150, 0.9 * R2(seg(lt, d * 0.2, d * 0.35)));
      K.slip('VIEWS', 540, 1330, R2(seg(lt, d * 0.25, d * 0.4)), 0.03, 64);
      K.ribbon('BUT WAIT', 540, 330, R2(seg(lt, d * 0.55, d * 0.8)), 96);
    } });
    cue(st, 'whoosh'); cue(st + d0 * 0.5 * 0.3, 'pop', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.6, 'slam', { gain: 0.6 }); cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.1, 'slam', { gain: 0.8 }); cue(mid + d0 * 0.5 * 0.6, 'thud', { gain: 0.6 }); }

  // 1 · simply put: the door to earning on YouTube = YPP
  { const st = cs(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip, a door with ₹ light behind it opens: YPP ribbon, PARTNER PROGRAM slip', draw(lt, d, t) {
      room(5);
      K.slip('SIMPLY PUT', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      door(540, 1450, 1.4 * R2(seg(lt, 0.08, 0.25)), eio(seg(lt, d * 0.35, d * 0.6)));
      coins(540, 1380, 0.7 * R2(seg(lt, d * 0.5, d * 0.62)), 4);
      K.ribbon('YPP', 540, 450, R2(seg(lt, d * 0.3, d * 0.5)), 110);
      K.slip('PARTNER PROGRAM', 540, 1650, R2(seg(lt, d * 0.6, d * 0.78)), 0.03, 58);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(1) * 0.3, 'slam', { gain: 0.6 }); cue(st + len(1) * 0.45, 'slide', { gain: 0.4, dur: 0.5 }); cue(st + len(1) * 0.65, 'pop', { gain: 0.5 }); }

  // 2 · full entry: 1,000 subscribers + 10M Shorts views in 90 days
  { const st = cs(2);
    add({ id: 'S02', at: st, cam: [540, 960], zoom: 0.14, note: 'FULL ENTRY ribbon, crimson 1,000 subscriber badge, + a stack of short cards, gold 10M VIEWS, 90 DAYS slip', draw(lt, d, t) {
      dayPage(6);
      K.ribbon('FULL ENTRY', 540, 260, R2(seg(lt, 0.02, 0.2)), 90);
      subBadge('1,000', 540, 560, R2(seg(lt, d * 0.12, d * 0.28)));
      bigMark('+', 540, 760, R2(seg(lt, d * 0.35, d * 0.45)), 0, P.ink, 150);
      for (let k = 0; k < 3; k++) shortCard(300 + k * 240, 1150, 0.85 * R2(seg(lt, d * (0.42 + k * 0.05), d * (0.52 + k * 0.05))), (k - 1) * 0.08);
      bigMark('10M VIEWS', 540, 1480, R2(seg(lt, d * 0.55, d * 0.7)), -0.02, P.gold, 130);
      K.slip('90 DAYS', 540, 1680, R2(seg(lt, d * 0.72, d * 0.88)), 0.03, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(2) * 0.2, 'pop', { gain: 0.6 }); [0.42, 0.47, 0.52].forEach((a) => cue(st + len(2) * a, 'plop', { gain: 0.4 })); cue(st + len(2) * 0.6, 'slam', { gain: 0.7 }); cue(st + len(2) * 0.78, 'pop', { gain: 0.5 }); }

  // 3 · or 4,000 watch hours in 12 months, on long videos
  { const st = cs(3);
    add({ id: 'S03', at: st, cam: [540, 960], zoom: 0.16, note: 'OR slip, a laptop playing a long video, a spinning clock, gold 4,000 HOURS, 12 MONTHS slip', draw(lt, d, t) {
      room(7);
      K.slip('OR', 540, 230, R2(seg(lt, 0.02, 0.18)), -0.03, 80);
      laptop(540, 1250, 1.1 * R2(seg(lt, 0.08, 0.25)), () => { cut(P_rr(-306, -418, 612, 376, 0), P.sea, { shadow: 0, edge: 0 }); cut(P_poly([[-40, -290], [-40, -170], [60, -230]]), '#FFFBF0', { shadow: 0.3, edge: 2 });
        const p = (lt / d); cut(P_rr(-280, -80, 560, 14, 7), 'rgba(255,255,255,0.5)', { shadow: 0, edge: 0 }); cut(P_rr(-280, -80, 560 * p, 14, 7), P.crimson, { shadow: 0, edge: 0 }); });
      clock(830, 560, 0.9 * R2(seg(lt, d * 0.3, d * 0.45)), t * 3);
      bigMark('4,000 HRS', 420, 560, R2(seg(lt, d * 0.4, d * 0.55)), -0.03, P.gold, 120);
      K.slip('12 MONTHS · LONG VIDEOS', 540, 1520, R2(seg(lt, d * 0.62, d * 0.8)), 0.03, 50);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(3) * 0.15, 'slide', { gain: 0.4, dur: 0.3 }); cue(st + len(3) * 0.35, 'tock', { gain: 0.5 }); cue(st + len(3) * 0.45, 'slam', { gain: 0.7 }); cue(st + len(3) * 0.7, 'pop', { gain: 0.5 }); }

  // 4 · you: cooking Shorts from Jaipur, 500 subscribers, the goal feels far
  { const st = cs(4), d4 = len(4), mid = st + d4 * 0.5;
    add({ id: 'S04a', at: st, cam: [540, 960], zoom: 0.12, note: 'YOU slip, a creator filming a steaming pot with a phone: COOKING · JAIPUR', draw(lt, d, t) {
      room(9);
      person({ x: 300, y: 1640, h: 620, arm: 70, top: M.hoodie2, glow: 0.8 });
      pot(760, 1450, 1.1 * R2(seg(lt, 0.08, 0.25)), t);
      shortCard(760, 900, 0.8 * R2(seg(lt, d * 0.45, d * 0.6)), 0.06, P.forest);
      K.slip('YOU', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      K.slip('COOKING · JAIPUR', 540, 400, R2(seg(lt, d * 0.25, d * 0.45)), 0.03, 58);
    } });
    add({ id: 'S04b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a 500 badge at the start of a long dashed road, a tiny far door labelled 1,000: SO FAR', draw(lt, d, t) {
      dayPage(10); ground(1500, M.floor);
      subBadge('500', 260, 1300, R2(seg(lt, 0.02, 0.2)), P.royal);
      K.dashedRoute([[260, 1200], [450, 1000], [700, 900], [860, 720]], eio(seg(lt, d * 0.2, d * 0.6)));
      door(860, 700, 0.45 * R2(seg(lt, d * 0.5, d * 0.65)), 0);
      K.slip('1,000', 860, 420, R2(seg(lt, d * 0.55, d * 0.7)), 0.03, 56);
      K.ribbon('SO FAR', 540, 1700, R2(seg(lt, d * 0.7, d * 0.9)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.4 }); cue(st + d4 * 0.5 * 0.3, 'pop', { gain: 0.5 }); cue(mid, 'whoosh'); cue(mid + 0.15, 'slam', { gain: 0.6 }); cue(mid + d4 * 0.5 * 0.3, 'slide', { gain: 0.4, dur: 0.6 }); cue(mid + d4 * 0.5 * 0.75, 'thud', { gain: 0.6 }); }

  // 5 · game changer: India has a smaller door: 500 subs, 3 uploads in 90 days, 3M Shorts views
  { const st = cs(5), d5 = len(5), mid = st + d5 * 0.45;
    add({ id: 'S05a', at: st, cam: [540, 960], zoom: 0.12, note: 'GAME CHANGER slip, India map with a pin, a small door pops up next to the big one', draw(lt, d, t) {
      dayPage(13);
      K.slip('GAME CHANGER', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      door(330, 1500, 1.1 * R2(seg(lt, 0.05, 0.2)), 0);
      door(780, 1500, 0.7 * R2(seg(lt, d * 0.4, d * 0.6)), eio(seg(lt, d * 0.65, d * 0.9)), P.forest);
      K.slip('INDIA ✓', 540, 420, R2(seg(lt, d * 0.2, d * 0.38)), 0.03, 64);
      K.ribbon('SMALL DOOR', 780, 1680, R2(seg(lt, d * 0.55, d * 0.75)), 64);
    } });
    add({ id: 'S05b', at: mid, cam: [540, 960], zoom: 0.16, note: 'three cards: 500 SUBS badge, 3 UPLOADS (three short cards), 3M VIEWS gold', draw(lt, d, t) {
      room(14);
      subBadge('500', 540, 360, R2(seg(lt, 0.02, 0.2)), P.royal);
      for (let k = 0; k < 3; k++) shortCard(300 + k * 240, 850, 0.75 * R2(seg(lt, d * (0.22 + k * 0.06), d * (0.32 + k * 0.06))), (k - 1) * 0.07, P.forest);
      K.slip('3 UPLOADS · 90 DAYS', 540, 1160, R2(seg(lt, d * 0.4, d * 0.55)), 0.03, 54);
      bigMark('3M VIEWS', 540, 1450, R2(seg(lt, d * 0.62, d * 0.78)), -0.02, P.gold, 150);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d5 * 0.45 * 0.3, 'pop', { gain: 0.5 }); cue(st + d5 * 0.45 * 0.5, 'slam', { gain: 0.6 }); cue(mid, 'whoosh'); cue(mid + 0.15, 'pop', { gain: 0.6 }); [0.25, 0.31, 0.37].forEach((a) => cue(mid + d5 * 0.55 * a, 'plop', { gain: 0.4 })); cue(mid + d5 * 0.55 * 0.65, 'slam', { gain: 0.8 }); }

  // 6 · no ad money here, but Super Thanks, memberships, Shopping switch on
  { const st = cs(6);
    add({ id: 'S06', at: st, cam: [540, 960], zoom: 0.14, note: 'an AD ₹ slip struck through, then three ticked slips: SUPER THANKS / MEMBERSHIPS / SHOPPING with gift, note, bag', draw(lt, d, t) {
      nightPage(15);
      K.slip('AD ₹', 540, 300, R2(seg(lt, 0.02, 0.18)), -0.03, 80);
      line([[400, 330], [680, 270]], P.crimson, 14 * clamp(seg(lt, d * 0.15, d * 0.25) * 2));
      [['✓ SUPER THANKS', 0.35], ['✓ MEMBERSHIPS', 0.5], ['✓ SHOPPING', 0.65]].forEach(([w, a], k) => K.slip(w, 640, 700 + k * 300, R2(seg(lt, d * a, d * (a + 0.12))), (k - 1) * 0.04, 60));
      note(250, 720, 0.6 * R2(seg(lt, d * 0.38, d * 0.48)), -0.2);
      coins(250, 1040, 0.55 * R2(seg(lt, d * 0.53, d * 0.63)), 3);
      wallet(250, 1320, 0.55 * R2(seg(lt, d * 0.68, d * 0.78)), true);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(6) * 0.2, 'slam', { gain: 0.6 }); [0.35, 0.5, 0.65].forEach((a) => cue(st + len(6) * a, 'pop', { gain: 0.6 })); }

  // 7 · craziest: after full entry, your share of Shorts ad revenue = 45%
  { const st = cs(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip, a coin pie: crimson slice YOU 45%, YouTube grey rest', draw(lt, d, t) {
      nightPage(16);
      K.slip('CRAZIEST PART', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      K.slip('SHORTS AD ₹', 540, 400, R2(seg(lt, d * 0.12, d * 0.28)), 0.03, 58);
      const g = eo(seg(lt, d * 0.25, d * 0.6)), s = R2(seg(lt, d * 0.2, d * 0.32));
      if (s > 0) { ctx.save(); ctx.translate(540, 1000); ctx.scale(s, s); cut(P_circ(0, 0, 300), P.stone);
        if (g > 0) cut(() => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 300, -Math.PI / 2, -Math.PI / 2 + TAU * 0.45 * g); ctx.closePath(); }, P.crimson, { shadow: 0.4, edge: 4 });
        K.label('YOU', 140, -30, 60, '#F7EFDC'); ctx.restore(); }
      bigMark('45%', 540, 1530, R2(seg(lt, d * 0.6, d * 0.78)), -0.02, P.gold, 220);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(7) * 0.15, 'pop', { gain: 0.5 }); cue(st + len(7) * 0.3, 'slide', { gain: 0.4, dur: 0.6 }); cue(st + len(7) * 0.65, 'slam', { gain: 0.8 }); cue(st + len(7) * 0.75, 'sparkle', { gain: 0.5 }); }

  // 8 · numbers aren't enough: YouTube reviews the channel, about a month
  { const st = cs(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.16, note: 'a magnifier sweeps over the channel (short cards), REVIEW ribbon, ~1 MONTH calendar slip', draw(lt, d, t) {
      room(17);
      for (let k = 0; k < 3; k++) shortCard(300 + k * 240, 1000, 0.8 * R2(seg(lt, 0.02 + k * 0.05, 0.2 + k * 0.05)), (k - 1) * 0.05);
      const f = seg(lt, d * 0.2, d * 0.9); magnifier(lerp(260, 820, eio(f)), 980 + Math.sin(f * 6) * 40, 0.9 * R2(seg(lt, d * 0.15, d * 0.3)));
      K.ribbon('REVIEW', 540, 330, R2(seg(lt, d * 0.25, d * 0.45)), 100);
      K.slip('~1 MONTH', 540, 1550, R2(seg(lt, d * 0.65, d * 0.82)), 0.03, 70);
    } });
    cue(st, 'whoosh'); [0.05, 0.1, 0.15].forEach((a) => cue(st + a + 0.1, 'plop', { gain: 0.4 })); cue(st + len(8) * 0.25, 'slide', { gain: 0.4, dur: 0.8 }); cue(st + len(8) * 0.35, 'slam', { gain: 0.6 }); cue(st + len(8) * 0.7, 'pop', { gain: 0.6 }); }

  // 9 · step 1: turn on 2-step verification on your Google account
  { const st = cs(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '1 TWO-STEP card, a phone showing a code, a green shield with a tick', draw(lt, d, t) {
      dayPage(18);
      rankCard(1, '2-STEP ON', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.02, 560);
      phoneBig(330, 1100, 0.95 * R2(seg(lt, d * 0.15, d * 0.3)), -0.04, () => { cut(P_rr(-186, -370, 372, 740, 0), '#FFFBF0', { shadow: 0, edge: 0 }); K.label('CODE', 0, -120, 56); K.label('4 8 2 9', 0, 20, 70, P.crimson); });
      shield(760, 1050, 1.0 * R2(seg(lt, d * 0.45, d * 0.6)));
      K.slip('GOOGLE ACCOUNT', 540, 1650, R2(seg(lt, d * 0.6, d * 0.78)), 0.03, 56);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(9) * 0.2, 'pop', { gain: 0.5 }); cue(st + len(9) * 0.5, 'sparkle', { gain: 0.5 }); cue(st + len(9) * 0.65, 'pop', { gain: 0.5 }); }

  // 10 · step 2: AdSense ready, no Community Guidelines strikes
  { const st = cs(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: '2 ADSENSE card, a wallet linking by dashed line to a short card, then a 0 STRIKES slip with shield', draw(lt, d, t) {
      nightPage(19);
      rankCard(2, 'ADSENSE READY', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.02, 680);
      wallet(260, 800, 0.8 * R2(seg(lt, d * 0.1, d * 0.25)), true);
      K.dashedRoute([[360, 800], [700, 800]], eio(seg(lt, d * 0.2, d * 0.4)));
      shortCard(800, 800, 0.7 * R2(seg(lt, d * 0.3, d * 0.42)), 0.05);
      shield(230, 1350, 0.8 * R2(seg(lt, d * 0.55, d * 0.7)), P.royal);
      bigMark('0 STRIKES', 660, 1350, R2(seg(lt, d * 0.62, d * 0.78)), -0.03, P.crimson, 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(10) * 0.15, 'pop', { gain: 0.5 }); cue(st + len(10) * 0.25, 'zip', { gain: 0.4 }); cue(st + len(10) * 0.6, 'pop', { gain: 0.5 }); cue(st + len(10) * 0.68, 'slam', { gain: 0.7 }); }

  // 11 · loop: 500 opens the first door, 1,000 opens the whole house (back to the doors)
  { const st = cs(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: 'small door 500 opens, then the big door 1,000 swings wide with coins: FULL HOUSE', draw(lt, d, t) {
      dayPage(1); ground(1600, M.wall2);
      door(280, 1600, 0.8 * R2(seg(lt, 0.02, 0.15)), eio(seg(lt, d * 0.1, d * 0.35)), P.forest);
      subBadge('500', 280, 1720, R2(seg(lt, d * 0.1, d * 0.25)), P.royal);
      door(740, 1600, 1.25 * R2(seg(lt, d * 0.3, d * 0.45)), eio(seg(lt, d * 0.5, d * 0.75)));
      coins(740, 1520, 0.8 * R2(seg(lt, d * 0.7, d * 0.82)), 5);
      subBadge('1,000', 740, 400, R2(seg(lt, d * 0.45, d * 0.6)));
      K.ribbon('FULL HOUSE', 540, 230, R2(seg(lt, d * 0.75, d * 0.95)), 90);
    } });
    cue(st, 'whoosh'); cue(st + len(11) * 0.15, 'slide', { gain: 0.4, dur: 0.4 }); cue(st + len(11) * 0.4, 'pop', { gain: 0.6 }); cue(st + len(11) * 0.55, 'slide', { gain: 0.5, dur: 0.5 }); cue(st + len(11) * 0.78, 'slam', { gain: 0.8 }); }

  // 12 · follow + send to the friend who posts Shorts every day
  { const st = cs(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, a friend with a phone, short card flies to them, handle slip', draw(lt, d, t) {
      dayPage(20); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 40, dir: -1, top: P.forest, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      const f = eio(seg(lt, d * 0.4, d * 0.8)); if (f > 0 && f < 1) shortCard(lerp(200, 620, f), lerp(1250, 1100, f) - Math.sin(f * Math.PI) * 120, 0.45, -0.1);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(12) * 0.5, 'zip', { gain: 0.4 }); cue(st + len(12) * 0.8, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
