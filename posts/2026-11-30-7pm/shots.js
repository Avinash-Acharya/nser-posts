// 30 Nov 7pm: ADS FOR BRAND DEALS: WHAT "PARTNERSHIP ADS" MEAN FOR CREATORS. Paper style.
// Facts (opened 29 Nov 2026): Meta for Developers, "Partnership Ads API": "Partnership ads allow you to run Facebook and
// Instagram ads from a creator or other partner's handle"; "Using the creator's own handle lets your ads feature the
// creator's voice". Social Media Today, "Meta Expands Creator Partnership Opportunities for Brands" (11 Dec 2025):
// "partnership ads generating 19% lower CPAs, and 13% higher click-through rates, on average, than regular ads" (Meta's
// figures as reported); Meta: creators "can proactively share an ad code with an advertiser for partnership ad permissions",
// also for UGC "even when the brand isn't tagged in the post"; advertisers can review creator content performance (Views,
// Interactions, Likes, Comments, Shares, Saves) in the Partnership Ads Hub. The skincare story, the separate ad fee and the
// written ad duration are nser's generic advice. No real person, no logos (Meta named in voice only).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, postCard, bigMark, rankCard, strike, magnifier, coins, note, wallet, hand, barPair } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

/** an ad card in a feed: your avatar + @YOU header, a picture, an AD tag and a button; hl highlights the handle */
function adCard(x, y, s, rot = 0, hl = 0, handle = '@you') { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-260, -340, 520, 680, 20), '#FFFBF0');
  cut(P_circ(-190, -270, 40), P.crimson, { shadow: 0.3, edge: 3 }); circle(-190, -278, 14, '#F3E9D2');
  if (hl > 0) { ctx.save(); ctx.globalAlpha = clamp(hl); cut(P_rr(-140, -305, 230, 70, 12), P.gold, { shadow: 0, edge: 0 }); ctx.restore(); }
  ctx.font = '700 44px Caladea'; ctx.fillStyle = P.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(handle, -125, -268);
  cut(P_rr(130, -300, 100, 56, 10), P.ink, { shadow: 0, edge: 0 }); ctx.font = '700 34px Caladea'; ctx.fillStyle = P.edge; ctx.textAlign = 'center'; ctx.fillText('AD', 180, -270);
  rr(-230, -210, 460, 380, 10); ctx.fillStyle = P.sea; ctx.fill(); bottle(0, 120, 0.9);
  cut(P_rr(-230, 200, 460, 90, 14), P.crimson, { shadow: 0.3, edge: 3 }); ctx.font = '700 44px Caladea'; ctx.fillStyle = P.edge; ctx.textAlign = 'center'; ctx.fillText('SHOP NOW', 0, 247);
  ctx.restore(); }
/** a skincare bottle */
function bottle(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-70, -230, 140, 230, 30), '#F3E9D2', { shadow: 0.5, edge: 4 }); cut(P_rr(-35, -290, 70, 70, 10), P.gold, { shadow: 0.3, edge: 3 }); cut(P_rr(-50, -160, 100, 80, 8), P.green, { shadow: 0, edge: 2 }); ctx.restore(); }
/** an ad-code ticket */
function codeTicket(x, y, s, rot = 0, txt = 'AD CODE') { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(-260, -110); ctx.lineTo(260, -110); ctx.lineTo(260, -30); ctx.arc(260, 0, 30, -Math.PI / 2, Math.PI / 2, true); ctx.lineTo(260, 110); ctx.lineTo(-260, 110); ctx.lineTo(-260, 30); ctx.arc(-260, 0, 30, Math.PI / 2, -Math.PI / 2, true); ctx.closePath(); }, P.gold, { shadow: 0.7, edge: 5 });
  ctx.save(); ctx.setLineDash([14, 12]); line([[-170, -90], [-170, 90]], 'rgba(62,44,30,0.5)', 5); ctx.restore();
  K.label(txt, 40, -25, 52, P.ink); K.label('#••••••', 40, 45, 40, P.ink); ctx.restore(); }
/** a paper contract with lines and a signature */
function contract(x, y, s, sign = 0, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-240, -320, 480, 640, 10), '#FFFBF0'); K.label('AGREEMENT', 0, -250, 44, P.ink);
  for (let k = 0; k < 5; k++) line([[-180, -160 + k * 70], [k === 4 ? 60 : 180, -160 + k * 70]], 'rgba(62,44,30,0.3)', 12);
  if (sign > 0) { ctx.beginPath(); for (let i = 0; i <= 30 * clamp(sign); i++) { const u = i / 30; ctx.lineTo(-160 + u * 260, 230 + Math.sin(u * 14) * 18); } ctx.lineWidth = 8; ctx.strokeStyle = P.royal; ctx.stroke(); }
  ctx.restore(); }
/** a paper calendar page with a number */
function calPage(x, y, s, txt, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-200, -220, 400, 440, 18), '#FFFBF0'); cut(P_rr(-200, -220, 400, 110, 18), P.crimson, { shadow: 0, edge: 3 }); circle(-110, -220, 16, P.ink); circle(110, -220, 16, P.ink);
  K.label(txt, 0, 70, 170, P.ink); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · a brand wants your reel as an ad, but with your name on it?
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.1, note: 'your reel tile with a bottle; a BRAND hand stamps AD on it', draw(lt, d, t) {
      room(1);
      phoneBig(540, 880, 1.2 * R2(seg(lt, 0.02, 0.2)), -0.03, () => { cut(P_rr(-186, -370, 372, 740, 0), P.sea, { shadow: 0, edge: 0 }); bottle(0, 180, 1.1); });
      K.slip('BRAND', 860, 420, R2(seg(lt, d * 0.2, d * 0.35)), 0.05, 60);
      const st2 = R2(seg(lt, d * 0.45, d * 0.6)); if (st2 > 0) { ctx.save(); ctx.translate(540, 560); ctx.rotate(-0.15); ctx.scale(st2 * 1.1, st2 * 1.1); cut(P_rr(-130, -70, 260, 140, 16), P.crimson, { shadow: 0.6, edge: 5 }); K.label('AD', 0, 6, 90, P.edge); ctx.restore(); }
      K.ribbon('YOUR REEL = AD?', 540, 1500, R2(seg(lt, d * 0.65, d * 0.95)), 84);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.16, note: 'the ad card shows @YOU in the header, gold highlight sweeps it, gold ?', draw(lt, d, t) {
      dayPage(2);
      adCard(540, 980, 1.25 * R2(seg(lt, 0.02, 0.18)), 0.03, eo(seg(lt, d * 0.25, d * 0.5)));
      bigMark('?', 900, 380, R2(seg(lt, d * 0.5, d * 0.65)), 0.06 * Math.sin(t * 3), P.gold, 260);
      K.slip('YOUR NAME', 330, 380, R2(seg(lt, d * 0.35, d * 0.55)), -0.04, 64);
    } });
    cue(st, 'whoosh'); cue(st + 0.25, 'pop', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.25, 'pop', { gain: 0.4 }); cue(st + d0 * 0.5 * 0.5, 'slam', { gain: 0.8 }); cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.3, 'zip', { gain: 0.5 }); cue(mid + d0 * 0.5 * 0.55, 'pop', { gain: 0.6 }); }

  // 1 · simply put: a partnership ad
  { const st = cs(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip, a creator and a brand box shake hands over an ad card: PARTNERSHIP AD ribbon', draw(lt, d, t) {
      dayPage(3);
      K.slip('SIMPLY PUT', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      person({ x: 230, y: 1500, h: 600, arm: 90, top: M.tee, glow: 0.5, phone: false });
      cut(P_rr(700, 1060, 300, 440, 12), P.royal, { shadow: 0.7, edge: 5 }); bottle(850, 1470, 0.8 * R2(seg(lt, d * 0.1, d * 0.25))); K.label('BRAND', 850, 1120, 44, P.edge);
      adCard(540, 720, 0.6 * R2(seg(lt, d * 0.3, d * 0.5)), 0);
      K.ribbon('PARTNERSHIP AD', 540, 1640, R2(seg(lt, d * 0.55, d * 0.9)), 88);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(1) * 0.35, 'pop', { gain: 0.6 }); cue(st + len(1) * 0.65, 'slam', { gain: 0.8 }); }

  // 2 · the brand pays, the ad runs from your handle, in your voice
  { const st = cs(2), d2 = len(2), mid = st + d2 * 0.45;
    add({ id: 'S02a', at: st, cam: [540, 960], zoom: 0.12, note: 'BRAND PAYS: rupee notes fly from a brand box into an ad machine', draw(lt, d, t) {
      room(4);
      cut(P_rr(80, 900, 300, 440, 12), P.royal, { shadow: 0.7, edge: 5 }); K.label('BRAND', 230, 960, 44, P.edge); bottle(230, 1300, 0.9);
      for (let k = 0; k < 3; k++) { const f = seg(lt, d * (0.15 + k * 0.15), d * (0.45 + k * 0.15)); if (f > 0 && f < 1) note(lerp(330, 760, eo(f)), lerp(900, 700, Math.sin(f * Math.PI) * 0.4 + eo(f) * 0.6) - 120 * Math.sin(f * Math.PI), 0.6, f); }
      adCard(780, 900, 0.7 * R2(seg(lt, 0.05, 0.2)), 0.04);
      K.ribbon('BRAND PAYS', 540, 360, R2(seg(lt, d * 0.5, d * 0.8)), 110);
    } });
    add({ id: 'S02b', at: mid, cam: [540, 960], zoom: 0.16, note: 'big phone: the ad header shows @YOU highlighted, speech bubble from you: YOUR HANDLE ribbon', draw(lt, d, t) {
      nightPage(5);
      adCard(540, 860, 1.3 * R2(seg(lt, 0.02, 0.18)), -0.02, eo(seg(lt, d * 0.15, d * 0.4)));
      bubble('my honest review', 170, 1420, R2(seg(lt, d * 0.4, d * 0.55)), false, 56);
      K.ribbon('YOUR HANDLE', 540, 260, R2(seg(lt, d * 0.55, d * 0.85)), 100);
    } });
    cue(st, 'whoosh'); [0.2, 0.35, 0.5].forEach((a) => cue(st + d2 * 0.45 * a, 'plop', { gain: 0.4 })); cue(st + d2 * 0.45 * 0.7, 'slam', { gain: 0.6 }); cue(mid, 'whoosh'); cue(mid + d2 * 0.55 * 0.2, 'zip', { gain: 0.5 }); cue(mid + d2 * 0.55 * 0.45, 'bubbles', { gain: 0.35, dur: 0.3 }); cue(mid + d2 * 0.55 * 0.65, 'slam', { gain: 0.7 }); }

  // 3 · Meta: 13% more clicks than regular ads, on average
  { const st = cs(3);
    add({ id: 'S03', at: st, cam: [540, 960], zoom: 0.14, note: 'two bars REGULAR vs PARTNERSHIP, gold +13% rolls up, a cursor hand clicks: CLICKS ribbon', draw(lt, d, t) {
      dayPage(6);
      K.slip('META SAYS', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      barPair({ v: 100, label: 'REGULAR', txt: '', hot: false }, { v: 113, label: 'PARTNER', txt: '', hot: true }, 360, 1300, seg(lt, d * 0.1, d * 0.5), 640);
      const v = Math.round(13 * eo(seg(lt, d * 0.3, d * 0.65))); bigMark('+' + v + '%', 720, 480, R2(seg(lt, d * 0.3, d * 0.45)), -0.03, P.gold, 170);
      K.ribbon('MORE CLICKS', 540, 1560, R2(seg(lt, d * 0.6, d * 0.9)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(3) * 0.12, 'slide', { gain: 0.5, dur: 1.0 }); cue(st + len(3) * 0.62, 'sparkle', { gain: 0.6 }); cue(st + len(3) * 0.7, 'slam', { gain: 0.7 }); }

  // 4 · cost per customer 19% lower
  { const st = cs(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.14, note: 'a coin stack shrinks next to a customer figure, crimson -19% : COST PER CUSTOMER', draw(lt, d, t) {
      nightPage(7);
      const sh = eo(seg(lt, d * 0.2, d * 0.6));
      coins(330, 1250, 1.3 * R2(seg(lt, 0.02, 0.18)), Math.round(lerp(9, 7, sh)));
      person({ x: 760, y: 1450, h: 560, arm: 40, top: P.forest, glow: 0.4, dir: -1 });
      const v = Math.round(19 * sh); bigMark('−' + v + '%', 540, 480, R2(seg(lt, d * 0.15, d * 0.3)), 0.03, P.crimson, 200);
      K.ribbon('COST PER CUSTOMER', 540, 1580, R2(seg(lt, d * 0.5, d * 0.85)), 76);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.3, 0.42].forEach((a) => cue(st + len(4) * a, 'plop', { gain: 0.4 })); cue(st + len(4) * 0.6, 'slam', { gain: 0.8 }); }

  // 5 · you: your skincare reel does well, brand DMs "can we make this an ad?"
  { const st = cs(5), d5 = len(5), mid = st + d5 * 0.45;
    add({ id: 'S05a', at: st, cam: [540, 960], zoom: 0.12, note: 'YOU with a skincare bottle, a reel tile with hearts rising: IT WORKED', draw(lt, d, t) {
      room(8);
      K.slip('YOU', 540, 260, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      person({ x: 300, y: 1560, h: 620, arm: 80, top: M.tee, glow: 0, phone: false }); bottle(390, 1070, 0.7 * R2(seg(lt, d * 0.05, d * 0.2)));
      postCard(760, 820, 1.0 * R2(seg(lt, d * 0.15, d * 0.3)), 0.05, eo(seg(lt, d * 0.4, d * 0.6)));
      for (let k = 0; k < 4; k++) { const u = (t * 0.7 + k / 4) % 1; if (lt > d * 0.4) { ctx.save(); ctx.globalAlpha = 1 - u; ctx.translate(700 + k * 40, 560 - u * 300); ctx.scale(1.4, 1.4); ctx.beginPath(); ctx.moveTo(0, 18); ctx.bezierCurveTo(-40, -10, -20, -40, 0, -18); ctx.bezierCurveTo(20, -40, 40, -10, 0, 18); ctx.fillStyle = P.crimson; ctx.fill(); ctx.restore(); } }
    } });
    add({ id: 'S05b', at: mid, cam: [540, 960], zoom: 0.16, note: 'phone DM from BRAND: "can we make this an ad?" bubbles', draw(lt, d, t) {
      dayPage(9);
      phoneBig(540, 900, 1.3 * R2(seg(lt, 0.02, 0.18)), 0.02, () => { cut(P_rr(-186, -370, 372, 120, 0), P.royal, { shadow: 0, edge: 0 }); K.label('BRAND', 0, -300, 44, P.edge); });
      bubble('loved your reel!', 300, 760, R2(seg(lt, d * 0.15, d * 0.3)), false, 46);
      bubble('make it an ad?', 300, 900, R2(seg(lt, d * 0.35, d * 0.5)), false, 46);
      K.ribbon('BRAND DM', 540, 1560, R2(seg(lt, d * 0.55, d * 0.85)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.4 }); cue(st + d5 * 0.45 * 0.3, 'pop', { gain: 0.5 }); cue(st + d5 * 0.45 * 0.5, 'sparkle', { gain: 0.5 }); cue(mid, 'whoosh'); [0.2, 0.4].forEach((a) => cue(mid + d5 * 0.55 * a, 'bubbles', { gain: 0.4, dur: 0.3 })); cue(mid + d5 * 0.55 * 0.65, 'slam', { gain: 0.7 }); }

  // 6 · game changer: you send the brand an ad code; that gives permission
  { const st = cs(6), d6 = len(6), mid = st + d6 * 0.45;
    add({ id: 'S06a', at: st, cam: [540, 960], zoom: 0.12, note: 'GAME CHANGER slip, a gold AD CODE ticket prints out of your phone', draw(lt, d, t) {
      room(10);
      K.slip('GAME CHANGER', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      phoneBig(540, 1150, 0.9 * R2(seg(lt, 0.05, 0.2)), 0, () => { cut(P_rr(-186, -370, 372, 740, 0), P.sea, { shadow: 0, edge: 0 }); });
      codeTicket(540, lerp(1150, 620, eo(seg(lt, d * 0.25, d * 0.6))), 1.1 * R2(seg(lt, d * 0.25, d * 0.4)), -0.04);
    } });
    add({ id: 'S06b', at: mid, cam: [540, 960], zoom: 0.16, note: 'the ticket flies along a dashed route from YOU to BRAND: a gold key/tick: PERMISSION', draw(lt, d, t) {
      dayPage(11);
      person({ x: 200, y: 1500, h: 560, arm: 70, top: M.tee, glow: 0.6 });
      cut(P_rr(720, 1060, 300, 440, 12), P.royal, { shadow: 0.7, edge: 5 }); K.label('BRAND', 870, 1120, 44, P.edge); bottle(870, 1440, 0.9);
      const f = eio(seg(lt, d * 0.1, d * 0.55)); K.dashedRoute([[260, 900], [540, 650], [860, 900]], seg(lt, d * 0.05, d * 0.5));
      codeTicket(lerp(260, 860, f), lerp(900, 900, f) - 250 * Math.sin(f * Math.PI), 0.55, -0.1 + 0.2 * f);
      bigMark('✓', 870, 760, R2(seg(lt, d * 0.55, d * 0.7)), 0, P.green, 220);
      K.ribbon('PERMISSION', 540, 320, R2(seg(lt, d * 0.6, d * 0.9)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d6 * 0.45 * 0.3, 'zip', { gain: 0.6 }); cue(mid, 'whoosh'); cue(mid + d6 * 0.55 * 0.1, 'slide', { gain: 0.5, dur: 0.8 }); cue(mid + d6 * 0.55 * 0.6, 'sparkle', { gain: 0.6 }); cue(mid + d6 * 0.55 * 0.7, 'slam', { gain: 0.7 }); }

  // 7 · craziest: even if the brand isn't tagged, you can still share an ad code
  { const st = cs(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip, a post card with a crossed-out @brand tag, ad code still pops out: NO TAG NEEDED', draw(lt, d, t) {
      nightPage(12);
      K.slip('CRAZIEST PART', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      postCard(540, 820, 1.4 * R2(seg(lt, 0.05, 0.2)), -0.03, 1);
      K.slip('@brand', 700, 560, R2(seg(lt, d * 0.15, d * 0.3)), 0.05, 54);
      const sp = eo(seg(lt, d * 0.3, d * 0.45)); if (sp > 0) line([[560, 600], [lerp(560, 860, sp), lerp(600, 520, sp)]], P.crimson, 18);
      codeTicket(540, 1260, 0.9 * R2(seg(lt, d * 0.5, d * 0.65)), 0.04);
      K.ribbon('NO TAG NEEDED', 540, 1600, R2(seg(lt, d * 0.65, d * 0.95)), 92);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(7) * 0.2, 'pop', { gain: 0.4 }); cue(st + len(7) * 0.35, 'zip', { gain: 0.6 }); cue(st + len(7) * 0.55, 'pop', { gain: 0.7 }); cue(st + len(7) * 0.75, 'slam', { gain: 0.7 }); }

  // 8 · brands see your views, shares and saves in their dashboard
  { const st = cs(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.14, note: 'a laptop-style dashboard card with three stat slips VIEWS / SHARES / SAVES, magnifier: THEY SEE IT', draw(lt, d, t) {
      room(13);
      K.slip('BRAND DASHBOARD', 540, 260, R2(seg(lt, 0.02, 0.2)), -0.03, 60);
      cut(P_rr(140, 450, 800, 820, 24), '#FFFBF0');
      ['VIEWS', 'SHARES', 'SAVES'].forEach((s, k) => { const f = R2(seg(lt, d * (0.15 + k * 0.12), d * (0.3 + k * 0.12))); if (f <= 0) return; K.label(s, 330, 600 + k * 240, 54, P.ink); const w = 300 * eo(seg(lt, d * (0.2 + k * 0.12), d * (0.5 + k * 0.12))) * [1, 0.7, 0.85][k]; if (w > 2) cut(P_rr(520, 570 + k * 240, w, 64, 10), k === 1 ? P.crimson : P.gold, { shadow: 0.3, edge: 3 }); });
      magnifier(lerp(900, 720, eo(seg(lt, d * 0.5, d * 0.8))), 1100, 1.0 * R2(seg(lt, d * 0.45, d * 0.6)));
      K.ribbon('THEY CAN SEE IT', 540, 1520, R2(seg(lt, d * 0.65, d * 0.95)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.18, 0.3, 0.42].forEach((a) => cue(st + len(8) * a, 'slide', { gain: 0.35, dur: 0.4 })); cue(st + len(8) * 0.7, 'slam', { gain: 0.7 }); }

  // 9 · step 1: separate fee for the ad, apart from the post fee
  { const st = cs(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '1 AD FEE card: two price tags POST ₹ and AD ₹ side by side, the AD one in crimson', draw(lt, d, t) {
      dayPage(14);
      rankCard(1, 'SEPARATE FEE', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.02, 680);
      [['POST', P.stone], ['AD', P.crimson]].forEach(([s, c], k) => { const f = R2(seg(lt, d * (0.2 + k * 0.2), d * (0.35 + k * 0.2))); if (f <= 0) return; ctx.save(); ctx.translate(310 + k * 460, 850); ctx.rotate((k ? 1 : -1) * 0.06); ctx.scale(f, f);
        cut(P_poly([[-170, -230], [130, -230], [190, 0], [130, 230], [-170, 230]]), c); circle(110, 0, 22, P.edge); K.label(s, -20, -80, 70, P.edge); K.label('₹', -20, 70, 150, P.edge); ctx.restore(); });
      bigMark('+', 540, 850, R2(seg(lt, d * 0.35, d * 0.45)), 0, P.ink, 160);
      K.ribbon('ASK FOR BOTH', 540, 1450, R2(seg(lt, d * 0.65, d * 0.95)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(9) * 0.25, 'pop', { gain: 0.6 }); cue(st + len(9) * 0.45, 'pop', { gain: 0.7 }); cue(st + len(9) * 0.7, 'slam', { gain: 0.6 }); }

  // 10 · step 2: agree in writing how many days the ad runs
  { const st = cs(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: '2 IN WRITING card: a contract gets signed, a calendar page flips to 30 DAYS', draw(lt, d, t) {
      nightPage(15);
      rankCard(2, 'IN WRITING', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.02, 600);
      contract(330, 880, 1.0 * R2(seg(lt, 0.05, 0.22)), eo(seg(lt, d * 0.2, d * 0.5)), -0.04);
      const n = [7, 14, 30][Math.min(2, Math.floor(3 * clamp(seg(lt, d * 0.45, d * 0.8))))]; calPage(790, 900, 0.85 * R2(seg(lt, d * 0.35, d * 0.5)), String(n), 0.05);
      K.ribbon('HOW MANY DAYS?', 540, 1460, R2(seg(lt, d * 0.65, d * 0.95)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(10) * 0.22, 'slide', { gain: 0.4, dur: 0.6 }); [0.5, 0.6, 0.72].forEach((a) => cue(st + len(10) * a, 'tock', { gain: 0.5 })); cue(st + len(10) * 0.78, 'slam', { gain: 0.6 }); }

  // 11 · loop: your reel, the brand's ad, your name (back to the beat-0 ad card)
  { const st = cs(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: 'beat-0 ad card again: three slips land in turn YOUR REEL / BRAND AD / YOUR NAME, handle glows gold', draw(lt, d, t) {
      dayPage(2);
      adCard(540, 1000, 1.2 * R2(seg(lt, 0.02, 0.18)), 0.03, eo(seg(lt, d * 0.6, d * 0.8)));
      [['YOUR REEL', 250, 300], ['BRAND’S AD', 790, 300], ['YOUR NAME', 540, 1620]].forEach(([s, x, y], k) => K.slip(s, x, y, R2(seg(lt, d * (0.1 + k * 0.22), d * (0.25 + k * 0.22))), (k - 1) * 0.04, 62));
    } });
    cue(st, 'whoosh'); [0.12, 0.34, 0.56].forEach((a) => cue(st + len(11) * a, 'pop', { gain: 0.6 })); cue(st + len(11) * 0.7, 'slam', { gain: 0.8 }); }

  // 12 · follow + send to the friend brands keep DMing
  { const st = cs(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, friend with DM bubbles stacking, handle slip', draw(lt, d, t) {
      dayPage(20); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      ['collab?', 'rates?', 'ad?'].forEach((q, k) => bubble(q, 120, 1040 + k * 130, R2(seg(lt, d * (0.3 + k * 0.08), d * (0.42 + k * 0.08))), false, 50));
      person({ x: 800, y: 1600, h: 560, arm: 40, dir: -1, top: P.royal, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(12) * 0.4, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
