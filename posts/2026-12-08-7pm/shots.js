// 8 Dec 7pm: BRAND DEAL BRIEFS: WHAT TO ASK BEFORE YOU SAY YES. Paper style.
// Facts (opened 7 Dec 2026): ASCI, "ASCI's Guide for Social Media Influencers" (PDF, 2024): "Conducting due diligence at the
// time of contract discussion would save you a lot of time and effort"; "Have a clear conversation and contract with the
// advertiser". ASCI, "Guidelines for Influencer Advertising in Digital Media" (addendum 17 Aug 2023): influencers should
// "review and satisfy themselves that the advertiser is in a position to substantiate the claims"; for videos of 15 seconds
// or less the disclosure label must stay at least 3 seconds. ASCI Social, "Influencer Advertising Do's & Don'ts": if a claim
// is "misleading or unsubstantiated, you could be held accountable unless you have done your due diligence."
// The deliverables / date / revisions / usage questions are our own advice. Faceless generic paper figures; no logos.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, postCard, bigMark, rankCard, clock, hand, laptop, strike, magnifier } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

/** a brief: a cream page with a BRIEF heading and `n` lines (p = how many are written) */
function brief(x, y, s, rot = 0, p = 1, title = 'BRIEF') { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-230, -300, 460, 600, 16), '#FFFBF0', { shadow: 0.6, edge: 5 });
  cut(P_rr(-230, -300, 460, 90, 16), P.crimson, { shadow: 0, edge: 0 }); K.label(title, 0, -246, 54, '#FFFBF0');
  const n = Math.floor(6 * clamp(p)); for (let k = 0; k < n; k++) cut(P_rr(-180, -160 + k * 70, k % 2 ? 260 : 340, 22, 11), P.stone, { shadow: 0, edge: 0 });
  ctx.restore(); }
/** a tick box (ticked when on) */
function box(x, y, s, on) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-40, -40, 80, 80, 12), '#FFFBF0', { shadow: 0.4, edge: 4 }); if (on > 0) line([[-24, 2], [-6, 22 * on], [28 * on, -26 * on]], P.forest, 12); ctx.restore(); }
/** a calendar page with a gold date */
function calPage(x, y, s, text, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-150, -170, 300, 340, 18), '#FFFBF0', { shadow: 0.6, edge: 5 }); cut(P_rr(-150, -170, 300, 80, 18), P.crimson, { shadow: 0, edge: 0 });
  circle(-80, -170, 14, P.ink); circle(80, -170, 14, P.ink); K.label(text, 0, 40, 96, P.gold); ctx.restore(); }
/** a circular "again" arrow */
function againArrow(x, y, s, t = 0, col = P.crimson) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(t); ctx.scale(s, s);
  ctx.lineWidth = 30; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 110, 0.3, TAU - 0.5); ctx.stroke();
  cut(P_poly([[100, -80], [170, -30], [80, 10]]), col, { shadow: 0.3, edge: 3 }); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · a brand DM'd you and you said yes right away? wait
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.55;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.12, note: 'a phone DM from BRAND, a fast YES! bubble shoots back', draw(lt, d, t) {
      room(2);
      person({ x: 240, y: 1500, h: 560, arm: 70, top: P.royal, glow: 0.6 });
      phoneBig(650, 860, 1.0 * R2(seg(lt, 0.02, 0.2)), 0.04, () => { cut(P_rr(-186, -370, 372, 740, 0), '#F7EFDC', { shadow: 0, edge: 0 }); K.label('BRAND', 0, -300, 44, P.ink); });
      bubble('COLLAB?', 600, 700, R2(seg(lt, d * 0.15, d * 0.3)), false, 56);
      bubble('YES!', 700, 960, R2(seg(lt, d * 0.4, d * 0.5)), true, 72);
      K.ribbon('INSTANT YES?', 540, 1660, R2(seg(lt, d * 0.55, d * 0.85)), 96);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a giant crimson hand-stop and WAIT ribbon over the YES bubble', draw(lt, d, t) {
      nightPage(3);
      bubble('YES!', 540, 620, 1, true, 80); strike(540, 620, 300, seg(lt, d * 0.3, d * 0.5));
      hand(540, 1080, 1.6 * R2(seg(lt, 0.02, 0.2)), 0, false);
      K.ribbon('WAIT', 540, 1600, R2(seg(lt, d * 0.25, d * 0.55)), 140);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d0 * 0.55 * 0.2, 'pop', { gain: 0.6 }); cue(st + d0 * 0.55 * 0.45, 'zip', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + 0.1, 'slam', { gain: 0.9 }); cue(mid + d0 * 0.45 * 0.4, 'thud', { gain: 0.6 }); }

  // 1 · simply put: the brief = the page that says what the brand wants
  { const st = cs(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip, a BRIEF page writes itself line by line, arrow points from a brand building to the creator: WHAT THEY WANT', draw(lt, d, t) {
      room(5);
      K.slip('SIMPLY PUT', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      brief(540, 820, 1.0 * R2(seg(lt, d * 0.08, d * 0.25)), -0.02, seg(lt, d * 0.25, d * 0.7));
      person({ x: 880, y: 1400, h: 360 * R2(seg(lt, d * 0.4, d * 0.55)) || 0.01, arm: 120, top: P.gold, phone: false });
      K.ribbon('WHAT THEY WANT', 540, 1640, R2(seg(lt, d * 0.65, d * 0.88)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(1) * 0.2, 'slide', { gain: 0.4, dur: 0.8 }); [0.3, 0.37, 0.44, 0.51, 0.58, 0.65].forEach((a) => cue(st + len(1) * a, 'tock', { gain: 0.3 })); cue(st + len(1) * 0.72, 'slam', { gain: 0.7 }); }

  // 2 · ASCI's guide: check at deal time, saves a lot of time later
  { const st = cs(2), d2 = len(2), mid = st + d2 * 0.5;
    add({ id: 'S02a', at: st, cam: [540, 960], zoom: 0.12, note: 'an ASCI GUIDE booklet (plain paper, no logo) opens, a magnifier over the brief: CHECK FIRST', draw(lt, d, t) {
      dayPage(6);
      const g = R2(seg(lt, 0.02, 0.2)); if (g > 0) { ctx.save(); ctx.translate(540, 560); ctx.rotate(-0.03); ctx.scale(g, g); cut(P_rr(-260, -170, 520, 340, 16), P.royal, { shadow: 0.6, edge: 5 }); K.label('ASCI GUIDE', 0, 10, 68, '#F7EFDC'); ctx.restore(); }
      brief(420, 1110, 0.7 * R2(seg(lt, d * 0.25, d * 0.4)), -0.04, 1);
      magnifier(lerp(820, 560, eio(seg(lt, d * 0.4, d * 0.75))), 1080, 0.9 * R2(seg(lt, d * 0.35, d * 0.5)));
      K.ribbon('CHECK AT DEAL TIME', 540, 1640, R2(seg(lt, d * 0.6, d * 0.85)), 76);
    } });
    add({ id: 'S02b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a clock: a small slice now vs a big crimson slice later struck out: SAVES TIME', draw(lt, d, t) {
      nightPage(7);
      clock(300, 800, 1.0 * R2(seg(lt, 0.02, 0.2)), t * 0.4);
      K.slip('NOW: 10 MIN', 300, 1080, R2(seg(lt, d * 0.15, d * 0.3)), -0.04, 50);
      clock(790, 800, 1.0 * R2(seg(lt, d * 0.2, d * 0.35)), t * 3);
      K.slip('LATER: DAYS', 790, 1080, R2(seg(lt, d * 0.3, d * 0.45)), 0.04, 50); strike(790, 1080, 330, seg(lt, d * 0.5, d * 0.65));
      K.ribbon('SAVES TIME', 540, 1500, R2(seg(lt, d * 0.6, d * 0.85)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'thud', { gain: 0.8 }); cue(st + d2 * 0.5 * 0.3, 'pop', { gain: 0.5 }); cue(st + d2 * 0.5 * 0.45, 'slide', { gain: 0.4, dur: 0.8 }); cue(st + d2 * 0.5 * 0.65, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + 0.2, 'tock', { gain: 0.6 }); cue(mid + d2 * 0.5 * 0.4, 'tock', { gain: 0.6 }); cue(mid + d2 * 0.5 * 0.55, 'zip', { gain: 0.5 }); cue(mid + d2 * 0.5 * 0.68, 'slam', { gain: 0.7 }); }

  // 3 · you made the reel; the brand: we wanted 3 reels, by tomorrow
  { const st = cs(3), d3 = len(3), mid = st + d3 * 0.45;
    add({ id: 'S03a', at: st, cam: [540, 960], zoom: 0.12, note: 'YOU slip, a creator proudly holds up 1 reel card with a tick: 1 REEL DONE', draw(lt, d, t) {
      room(8);
      K.slip('YOU', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      person({ x: 320, y: 1450, h: 600, arm: 140, top: P.forest, phone: false });
      postCard(700, 780, 0.75 * R2(seg(lt, d * 0.1, d * 0.3)), 0.05);
      bigMark('✓', 860, 1050, R2(seg(lt, d * 0.35, d * 0.5)), 0, P.forest, 150);
      K.ribbon('1 REEL DONE', 540, 1650, R2(seg(lt, d * 0.5, d * 0.8)), 100);
    } });
    add({ id: 'S03b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a brand chat bubble: WE WANTED 3!, gold 3 stamps, a calendar flips to TOMORROW', draw(lt, d, t) {
      nightPage(9);
      bubble('WE WANTED 3!', 540, 420, R2(seg(lt, 0.02, 0.18)), false, 62);
      for (let k = 0; k < 3; k++) postCard(220 + k * 150, 860 + Math.abs(k - 1) * 20, 0.4 * R2(seg(lt, d * (0.12 + k * 0.06), d * (0.24 + k * 0.06))), (k - 1) * 0.12);
      bigMark('3', 360, 1180, R2(seg(lt, d * 0.3, d * 0.42)), 0, P.gold, 200);
      calPage(800, 920, 0.9 * R2(seg(lt, d * 0.45, d * 0.6)), 'TMRW', 0.05);
      K.ribbon('BY TOMORROW', 540, 1620, R2(seg(lt, d * 0.6, d * 0.85)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.4 }); cue(st + d3 * 0.45 * 0.2, 'plop', { gain: 0.5 }); cue(st + d3 * 0.45 * 0.42, 'pop', { gain: 0.6 }); cue(st + d3 * 0.45 * 0.6, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + 0.15, 'pop', { gain: 0.6 }); [0.12, 0.18, 0.24].forEach((a) => cue(mid + d3 * 0.55 * a, 'plop', { gain: 0.4 })); cue(mid + d3 * 0.55 * 0.35, 'thud', { gain: 0.8 }); cue(mid + d3 * 0.55 * 0.5, 'slide', { gain: 0.4, dur: 0.5 }); cue(mid + d3 * 0.55 * 0.65, 'slam', { gain: 0.7 }); }

  // 4 · change it once more, then once more
  { const st = cs(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.16, note: 'a spinning crimson AGAIN arrow, CHANGE IT bubbles pile up, revision count V1 V2 V3 ticks up', draw(lt, d, t) {
      dayPage(10);
      againArrow(540, 800, 1.3 * R2(seg(lt, 0.02, 0.2)), t * 2.5);
      ['CHANGE IT', 'ONE MORE', 'AGAIN...'].forEach((w, k) => bubble(w, [320, 640, 330][k], [440, 580, 1180][k], R2(seg(lt, d * (0.1 + k * 0.22), d * (0.2 + k * 0.22))), false, 50));
      const v = 1 + Math.floor(3 * seg(lt, d * 0.1, d * 0.85)); bigMark('V' + Math.min(v, 3), 790, 1150, R2(seg(lt, d * 0.08, d * 0.2)), 0.04, P.gold, 170);
      K.ribbon('ENDLESS EDITS', 540, 1620, R2(seg(lt, d * 0.6, d * 0.85)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slide', { gain: 0.4, dur: 1 }); [0.12, 0.34, 0.56].forEach((a) => cue(st + len(4) * a, 'pop', { gain: 0.6 })); cue(st + len(4) * 0.7, 'slam', { gain: 0.7 }); }

  // 5 · game changer: ask five questions before you say yes
  { const st = cs(5);
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.14, note: 'GAME CHANGER slip, giant gold 5 and five "?" slips pop around it: 5 QUESTIONS', draw(lt, d, t) {
      nightPage(12);
      K.slip('GAME CHANGER', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      bigMark('5', 540, 860, R2(seg(lt, d * 0.15, d * 0.3)), -0.03, P.gold, 420);
      [[220, 600], [860, 600], [180, 1080], [900, 1080], [540, 1300]].forEach(([x, y], k) => K.slip('?', x, y, R2(seg(lt, d * (0.35 + k * 0.06), d * (0.45 + k * 0.06))), (k % 2 ? 0.08 : -0.08), 90));
      K.ribbon('5 QUESTIONS', 540, 1620, R2(seg(lt, d * 0.65, d * 0.88)), 104);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(5) * 0.2, 'thud', { gain: 0.9 }); [0.38, 0.44, 0.5, 0.56, 0.62].forEach((a) => cue(st + len(5) * a, 'plop', { gain: 0.4 })); cue(st + len(5) * 0.72, 'slam', { gain: 0.8 }); }

  // 6 · 1 how many reels/stories, 2 by what date, 3 how many revisions
  { const st = cs(6), d6 = len(6), mid = st + d6 * 0.33, end = st + d6 * 0.66;
    add({ id: 'S06a', at: st, cam: [540, 960], zoom: 0.14, note: '1 HOW MANY? card, reel cards + story cards counted out: 2 REELS + 3 STORIES', draw(lt, d, t) {
      room(13);
      rankCard(1, 'HOW MANY?', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 600);
      for (let k = 0; k < 2; k++) postCard(280 + k * 170, 780, 0.45 * R2(seg(lt, d * (0.15 + k * 0.1), d * (0.3 + k * 0.1))), (k - 0.5) * 0.1);
      for (let k = 0; k < 3; k++) { const s = R2(seg(lt, d * (0.35 + k * 0.08), d * (0.48 + k * 0.08))); if (s > 0) { ctx.save(); ctx.translate(680 + k * 110, 800); ctx.rotate((k - 1) * 0.08); ctx.scale(s, s); cut(P_rr(-50, -100, 100, 200, 16), [P.sea, P.wine, P.forest][k], { shadow: 0.5, edge: 4 }); ctx.restore(); } }
      K.slip('REELS', 365, 1050, R2(seg(lt, d * 0.3, d * 0.42)), -0.04, 52); K.slip('STORIES', 790, 1050, R2(seg(lt, d * 0.55, d * 0.68)), 0.04, 52);
      K.ribbon('IN WRITING', 540, 1560, R2(seg(lt, d * 0.7, d * 0.9)), 104);
    } });
    add({ id: 'S06b', at: mid, cam: [540, 960], zoom: 0.16, note: '2 WHAT DATE? card, a calendar page drops with a gold date circled', draw(lt, d, t) {
      dayPage(14);
      rankCard(2, 'WHAT DATE?', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 600);
      calPage(540, lerp(500, 880, eob(seg(lt, d * 0.1, d * 0.4))), 1.3 * R2(seg(lt, d * 0.1, d * 0.25)), '15', -0.03);
      K.ribbon('DEADLINE', 540, 1560, R2(seg(lt, d * 0.55, d * 0.85)), 110);
    } });
    add({ id: 'S06c', at: end, cam: [540, 960], zoom: 0.16, note: '3 REVISIONS? card, the AGAIN arrow is boxed by a gold 2 and a lock: MAX 2', draw(lt, d, t) {
      room(15);
      rankCard(3, 'REVISIONS?', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 620);
      againArrow(360, 860, 0.9 * R2(seg(lt, d * 0.05, d * 0.2)), t * 1.5, P.stoneDark);
      bigMark('2', 760, 860, R2(seg(lt, d * 0.3, d * 0.45)), 0.04, P.gold, 300);
      K.ribbon('MAX ROUNDS', 540, 1560, R2(seg(lt, d * 0.55, d * 0.85)), 104);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); [0.15, 0.25, 0.35, 0.43, 0.51].forEach((a) => cue(st + d6 * 0.33 * a, 'plop', { gain: 0.4 }));
    cue(mid, 'whoosh'); cue(mid + 0.2, 'slam', { gain: 0.5 }); cue(mid + d6 * 0.33 * 0.4, 'thud', { gain: 0.8 });
    cue(end, 'whoosh'); cue(end + 0.2, 'slam', { gain: 0.5 }); cue(end + d6 * 0.34 * 0.38, 'pop', { gain: 0.7 }); cue(end + d6 * 0.34 * 0.7, 'slam', { gain: 0.7 }); }

  // 7 · 4 where and how long the brand uses your content
  { const st = cs(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.14, note: '4 USAGE? card, your reel card flies to a laptop (ADS) and a billboard-ish panel, a timeline shows 3 MONTHS? : HOW LONG?', draw(lt, d, t) {
      dayPage(16);
      rankCard(4, 'USAGE?', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 520);
      postCard(540, 620, 0.5 * R2(seg(lt, d * 0.05, d * 0.18)), 0);
      laptop(330, 1020, 0.55 * R2(seg(lt, d * 0.2, d * 0.35)), () => { postCard(0, -20, 0.3, 0); });
      K.slip('ADS', 330, 1230, R2(seg(lt, d * 0.3, d * 0.42)), -0.04, 52);
      const b = R2(seg(lt, d * 0.35, d * 0.5)); if (b > 0) { ctx.save(); ctx.translate(800, 980); ctx.scale(b, b); cut(P_rr(-160, -130, 320, 220, 10), '#FFFBF0', { shadow: 0.6, edge: 5 }); postCard(0, -20, 0.3, 0); cut(P_rr(-12, 90, 24, 160, 6), P.stoneDark, { shadow: 0.4, edge: 3 }); ctx.restore(); }
      K.slip('WHERE?', 800, 1290, R2(seg(lt, d * 0.45, d * 0.55)), 0.04, 52);
      K.ribbon('HOW LONG?', 540, 1600, R2(seg(lt, d * 0.62, d * 0.85)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(7) * 0.1, 'pop', { gain: 0.5 }); cue(st + len(7) * 0.25, 'zip', { gain: 0.4 }); cue(st + len(7) * 0.42, 'zip', { gain: 0.4 }); cue(st + len(7) * 0.7, 'slam', { gain: 0.8 }); }

  // 8 · craziest: if the brand's claim is false, you could be held accountable too
  { const st = cs(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip, a product box with a "100% RESULTS" claim tag that cracks to a crimson ✗, a pointing hand turns to the creator: YOU TOO', draw(lt, d, t) {
      nightPage(17);
      K.slip('CRAZIEST PART', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      const g = R2(seg(lt, d * 0.05, d * 0.2)); if (g > 0) { ctx.save(); ctx.translate(320, 820); ctx.scale(g, g); cut(P_rr(-130, -180, 260, 360, 20), P.sea, { shadow: 0.6, edge: 5 }); cut(P_rr(-90, -40, 180, 80, 10), '#FFFBF0', { shadow: 0.2, edge: 2 }); ctx.restore(); }
      K.slip('100% RESULTS', 340, 520, R2(seg(lt, d * 0.15, d * 0.28)), -0.06, 54);
      bigMark('✗', 340, 820, R2(seg(lt, d * 0.35, d * 0.48)), 0, P.crimson, 260);
      person({ x: 790, y: 1350, h: 520 * R2(seg(lt, d * 0.4, d * 0.55)) || 0.01, arm: 40, top: P.forest, phone: false });
      hand(lerp(560, 640, eio(seg(lt, d * 0.55, d * 0.7))), 1100, 0.8 * R2(seg(lt, d * 0.5, d * 0.62)), 1.3, true);
      K.ribbon('YOU TOO', 540, 1620, R2(seg(lt, d * 0.65, d * 0.88)), 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(8) * 0.2, 'pop', { gain: 0.5 }); cue(st + len(8) * 0.4, 'thud', { gain: 0.9 }); cue(st + len(8) * 0.58, 'zip', { gain: 0.5 }); cue(st + len(8) * 0.72, 'slam', { gain: 0.9 }); }

  // 9 · 5 ask for proof of every big claim, in writing
  { const st = cs(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '5 PROOF? card, magnifier over the claim tag, a PROOF page with a gold seal slides in: IN WRITING', draw(lt, d, t) {
      room(19);
      rankCard(5, 'PROOF?', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 520);
      K.slip('100% RESULTS', 300, 520, R2(seg(lt, d * 0.05, d * 0.18)), -0.06, 50);
      magnifier(330, 720, 0.8 * R2(seg(lt, d * 0.12, d * 0.28)));
      brief(lerp(1100, 690, eio(seg(lt, d * 0.3, d * 0.55))), 1020, 0.8, 0.04, 1, 'PROOF');
      const sl = R2(seg(lt, d * 0.55, d * 0.68)); if (sl > 0) K.seal(820, 1180, 0.6 * sl, '✓');
      K.ribbon('IN WRITING', 540, 1620, R2(seg(lt, d * 0.65, d * 0.88)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(9) * 0.15, 'pop', { gain: 0.5 }); cue(st + len(9) * 0.35, 'slide', { gain: 0.5, dur: 0.7 }); cue(st + len(9) * 0.6, 'thud', { gain: 0.8 }); cue(st + len(9) * 0.75, 'slam', { gain: 0.7 }); }

  // 10 · lock in the ad label: reel up to 15 s → label at least 3 s
  { const st = cs(10), d10 = len(10), mid = st + d10 * 0.45;
    add({ id: 'S10a', at: st, cam: [540, 960], zoom: 0.14, note: 'a phone with a reel, a crimson #AD label is stamped onto the video itself: AD LABEL', draw(lt, d, t) {
      dayPage(20);
      phoneBig(540, 880, 1.0 * R2(seg(lt, 0.02, 0.18)), -0.02, () => { cut(P_rr(-186, -370, 372, 740, 0), P.sea, { shadow: 0, edge: 0 }); postCard(0, 20, 0.5, 0); });
      const a = R2(seg(lt, d * 0.25, d * 0.4)); if (a > 0) { ctx.save(); ctx.translate(560, 600); ctx.rotate(-0.08); ctx.scale(a, a); cut(P_rr(-110, -50, 220, 100, 16), P.crimson, { shadow: 0.5, edge: 4 }); K.label('#AD', 0, 6, 64, '#F7EFDC'); ctx.restore(); }
      K.ribbon('AD LABEL', 540, 1620, R2(seg(lt, d * 0.55, d * 0.85)), 120);
    } });
    add({ id: 'S10b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a timeline bar 0-15 s with the AD label sitting over the first 3 s: 15s REEL → 3s+ LABEL', draw(lt, d, t) {
      nightPage(21);
      bigMark('15s', 300, 600, R2(seg(lt, 0.02, 0.18)), -0.04, P.gold, 200);
      K.slip('REEL', 300, 780, R2(seg(lt, d * 0.08, d * 0.2)), -0.04, 52);
      bigMark('3s+', 780, 600, R2(seg(lt, d * 0.3, d * 0.45)), 0.04, P.gold, 200);
      K.slip('LABEL', 780, 780, R2(seg(lt, d * 0.38, d * 0.5)), 0.04, 52);
      cut(P_rr(120, 1000, 840, 80, 40), '#FFFBF0', { shadow: 0.4, edge: 3 }); const w = 840 * eio(seg(lt, d * 0.2, d * 0.8)); if (w > 10) cut(P_rr(120, 1000, w, 80, 40), P.sea, { shadow: 0, edge: 0 });
      const l = R2(seg(lt, d * 0.4, d * 0.55)); if (l > 0) { cut(P_rr(120, 990, 168 * l, 100, 30), P.crimson, { shadow: 0.4, edge: 3 }); if (l > 0.8) K.label('AD', 204, 1046, 48, '#F7EFDC'); }
      K.ribbon('AT LEAST 3 SEC', 540, 1500, R2(seg(lt, d * 0.6, d * 0.85)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d10 * 0.45 * 0.32, 'thud', { gain: 0.9 }); cue(st + d10 * 0.45 * 0.65, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + 0.1, 'thud', { gain: 0.7 }); cue(mid + d10 * 0.55 * 0.2, 'slide', { gain: 0.4, dur: 1 }); cue(mid + d10 * 0.55 * 0.4, 'thud', { gain: 0.7 }); cue(mid + d10 * 0.55 * 0.7, 'slam', { gain: 0.8 }); }

  // 11 · loop: questions first, then yes
  { const st = cs(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: 'the BRIEF page with 5 ticked boxes, then the YES! bubble comes back in green: QUESTIONS, THEN YES', draw(lt, d, t) {
      room(1);
      brief(360, 860, 0.9 * R2(seg(lt, 0.02, 0.18)), -0.03, 0);
      for (let k = 0; k < 5; k++) box(300, 760 + k * 90, 0.8, seg(lt, d * (0.1 + k * 0.07), d * (0.16 + k * 0.07)));
      bubble('YES!', 800, 900, R2(seg(lt, d * 0.5, d * 0.62)), true, 80);
      K.ribbon('QUESTIONS, THEN YES', 540, 1600, R2(seg(lt, d * 0.6, d * 0.85)), 72);
    } });
    cue(st, 'whoosh'); [0.12, 0.19, 0.26, 0.33, 0.4].forEach((a) => cue(st + len(11) * a, 'tock', { gain: 0.5 })); cue(st + len(11) * 0.52, 'pop', { gain: 0.7 }); cue(st + len(11) * 0.7, 'slam', { gain: 0.9 }); }

  // 12 · follow + send to a friend who just got a brand DM
  { const st = cs(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, a BRIEF page flies to a friend, handle slip', draw(lt, d, t) {
      dayPage(20); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 60, dir: -1, top: P.wine, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      const f = eio(seg(lt, d * 0.4, d * 0.8)); if (f > 0 && f < 1) brief(lerp(220, 620, f), lerp(1250, 1150, f) - Math.sin(f * Math.PI) * 120, 0.3, f * 0.4, 1);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(12) * 0.5, 'zip', { gain: 0.4 }); cue(st + len(12) * 0.8, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
