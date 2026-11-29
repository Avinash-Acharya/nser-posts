// 30 Nov 11am: PINNED COMMENTS AND REPLIES: TURN COMMENTS INTO THE NEXT REEL. Paper style.
// Facts (opened 29 Nov 2026): Metricool, "Pinned Comments on Instagram: How to Use Them in 2026" (23 Jul 2026): "You can pin
// up to three comments on a single post"; works "on regular posts, carousels, and Reels"; follower's comment: "Swipe left on
// the comment on iPhone, or tap and hold it on Android", "Tap the pin icon"; "Since September 2025, Instagram lets you pin
// your own comments"; "When you pin someone else's comment, they get a notification"; comments do not support tappable links.
// The Next Web (7 Jul 2020): "You can pin up to three comments", pinned person "will receive a notification".
// Social Media Today (10 Dec 2021) + Tubefilter (13 Dec 2021): reply to a comment with a Reel; Instagram: "the comment will
// pop up as a sticker". The "ten people ask the same" story and the 3 steps are nser's generic advice. No real person, no logos.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, postCard, bigMark, rankCard, strike, magnifier, pin, hand } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

/** a tiny faceless avatar dot */
function ava(x, y, s, col = P.forest) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_circ(0, 0, 40), col, { shadow: 0.3, edge: 3 }); circle(0, -8, 14, '#F3E9D2'); ctx.restore(); }
/** a comment row card: avatar + text (+ optional gold pin) */
function comment(text, x, y, sc, col = P.forest, pinned = 0, w = 640, size = 46) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  cut(P_rr(-w / 2, -60, w, 120, 18), pinned > 0 ? '#FFF3D6' : '#FFFBF0', { shadow: 0.5, edge: 4 }); ava(-w / 2 + 70, 0, 0.9, col);
  ctx.font = `700 ${size}px Caladea`; ctx.fillStyle = P.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(text, -w / 2 + 130, 4);
  if (pinned > 0) pin(w / 2 - 50, 30, 0.6 * pinned, P.gold); ctx.restore(); }
/** a reel-reply sticker: a tilted white card with a comment text */
function sticker(text, x, y, sc, rot = -0.06) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc);
  ctx.font = '700 44px Caladea'; const w = ctx.measureText(text).width + 150; cut(P_rr(-w / 2, -56, w, 112, 28), '#FFFBF0', { shadow: 0.8, edge: 6 }); ava(-w / 2 + 55, 0, 0.7, P.wine);
  ctx.fillStyle = P.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(text, -w / 2 + 105, 4); ctx.restore(); }
/** a bell */
function bell(x, y, s, wob = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(wob); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(-110, 80); ctx.quadraticCurveTo(-100, -130, 0, -140); ctx.quadraticCurveTo(100, -130, 110, 80); ctx.closePath(); }, P.gold); circle(0, 110, 26, P.gold); ctx.restore(); }
/** a play triangle (reel) */
function playMark(x, y, s, col = P.crimson) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-110, -110, 220, 220, 40), col, { shadow: 0.6, edge: 5 }); cut(P_poly([[-30, -50], [55, 0], [-30, 50]]), P.edge, { shadow: 0, edge: 0 }); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · comments come in, but are you making your next reel from them?
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.1, note: 'phone: your reel, comments stack up under it: COMMENTS slip', draw(lt, d, t) {
      room(1);
      phoneBig(540, 880, 1.25 * R2(seg(lt, 0.02, 0.2)), -0.03, () => { cut(P_rr(-170, -350, 340, 300, 16), P.sea, { shadow: 0, edge: 2 }); playMark(0, -200, 0.5, P.crimson); });
      ['nice!', 'how??', 'more pls'].forEach((s, k) => comment(s, 540, 1000 + k * 140, R2(seg(lt, d * (0.2 + k * 0.1), d * (0.35 + k * 0.1))), [P.forest, P.wine, P.royal][k], 0, 520, 44));
      K.slip('COMMENTS', 540, 270, R2(seg(lt, d * 0.5, d * 0.7)), -0.03, 70);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a comment card turns into a new reel tile: NEXT REEL? ribbon + gold ?', draw(lt, d, t) {
      dayPage(2);
      const f = eio(seg(lt, d * 0.15, d * 0.55));
      comment('how??', lerp(540, 300, f), lerp(700, 900, f), 1.2 * (1 - 0.4 * f) * R2(seg(lt, 0.02, 0.18)), P.wine, 0, 420, 50);
      K.dashedRoute([[420, 900], [620, 900]], seg(lt, d * 0.4, d * 0.6));
      playMark(800, 900, 1.1 * R2(seg(lt, d * 0.12, d * 0.3)), P.crimson);
      bigMark('?', 540, 480, R2(seg(lt, d * 0.08, d * 0.22)), 0.06 * Math.sin(t * 3), P.gold, 300);
      K.ribbon('NEXT REEL?', 540, 1400, R2(seg(lt, d * 0.65, d * 0.9)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.25, 'pop', { gain: 0.5 }); [0.2, 0.3, 0.4].forEach((a) => cue(st + d0 * 0.5 * a, 'plop', { gain: 0.35 })); cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.2, 'slide', { gain: 0.5, dur: 0.6 }); cue(mid + d0 * 0.5 * 0.55, 'pop', { gain: 0.6 }); cue(mid + d0 * 0.5 * 0.7, 'slam', { gain: 0.8 }); }

  // 1 · simply put: two tools, pin and reply with a reel
  { const st = cs(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip, two cards: gold pin PIN | play tile REEL REPLY', draw(lt, d, t) {
      dayPage(3);
      K.slip('SIMPLY PUT', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      const a = R2(seg(lt, d * 0.15, d * 0.35)), b = R2(seg(lt, d * 0.45, d * 0.65));
      if (a > 0) { ctx.save(); ctx.translate(290, 850); ctx.rotate(-0.04); ctx.scale(a, a); cut(P_rr(-220, -300, 440, 600, 20), '#FFFBF0'); pin(0, 40, 2.2, P.gold); K.label('PIN', 0, 190, 70, P.ink); ctx.restore(); }
      if (b > 0) { ctx.save(); ctx.translate(790, 850); ctx.rotate(0.04); ctx.scale(b, b); cut(P_rr(-220, -300, 440, 600, 20), '#FFFBF0'); playMark(0, -70, 1.1); K.label('REEL', 0, 140, 64, P.ink); K.label('REPLY', 0, 210, 64, P.ink); ctx.restore(); }
      K.ribbon('2 TOOLS', 540, 1400, R2(seg(lt, d * 0.7, d * 0.95)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(1) * 0.2, 'pop', { gain: 0.6 }); cue(st + len(1) * 0.5, 'pop', { gain: 0.6 }); cue(st + len(1) * 0.75, 'slam', { gain: 0.7 }); }

  // 2 · pin up to three comments at the top of any post or reel
  { const st = cs(2), d2 = len(2), mid = st + d2 * 0.45;
    add({ id: 'S02a', at: st, cam: [540, 960], zoom: 0.12, note: 'POST OR REEL: a post card + a play tile side by side', draw(lt, d, t) {
      room(4);
      postCard(320, 850, 1.1 * R2(seg(lt, 0.02, 0.2)), -0.05, 1);
      playMark(780, 820, 1.4 * R2(seg(lt, d * 0.2, d * 0.4)), P.crimson);
      K.slip('POST', 320, 1190, R2(seg(lt, d * 0.25, d * 0.4)), -0.03, 60); K.slip('REEL', 780, 1190, R2(seg(lt, d * 0.45, d * 0.6)), 0.03, 60);
      K.ribbon('ANY ONE', 540, 360, R2(seg(lt, d * 0.6, d * 0.9)), 100);
    } });
    add({ id: 'S02b', at: mid, cam: [540, 960], zoom: 0.16, note: 'three comment cards rise to the top with gold pins, big gold 3 : UP TO 3 ribbon', draw(lt, d, t) {
      dayPage(5);
      bigMark('3', 540, 420, R2(seg(lt, d * 0.05, d * 0.2)), -0.03, P.gold, 380);
      ['great tip', 'how??', 'saved!'].forEach((s, k) => { const f = eo(seg(lt, d * (0.2 + k * 0.1), d * (0.45 + k * 0.1))); comment(s, 540, lerp(1500, 780 + k * 150, f), f > 0 ? 1 : 0, [P.forest, P.wine, P.royal][k], R2(seg(lt, d * (0.4 + k * 0.1), d * (0.55 + k * 0.1))), 640, 46); });
      K.ribbon('UP TO 3', 540, 1460, R2(seg(lt, d * 0.7, d * 0.95)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d2 * 0.45 * 0.3, 'pop', { gain: 0.5 }); cue(st + d2 * 0.45 * 0.7, 'slam', { gain: 0.6 }); cue(mid, 'whoosh'); cue(mid + d2 * 0.55 * 0.1, 'slam', { gain: 0.7 }); [0.42, 0.52, 0.62].forEach((a) => cue(mid + d2 * 0.55 * a, 'plop', { gain: 0.4 })); cue(mid + d2 * 0.55 * 0.75, 'slam', { gain: 0.6 }); }

  // 3 · iPhone swipe left, Android press and hold, tap pin
  { const st = cs(3), d3 = len(3), mid = st + d3 * 0.5;
    add({ id: 'S03a', at: st, cam: [540, 960], zoom: 0.12, note: 'IPHONE slip: a finger swipes a comment left, pin icon appears behind', draw(lt, d, t) {
      room(6);
      K.slip('IPHONE', 540, 300, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      const sw = eio(seg(lt, d * 0.25, d * 0.6));
      pin(800, 1000, 1.2 * R2(seg(lt, d * 0.45, d * 0.6)), P.gold);
      comment('how??', lerp(540, 380, sw), 960, R2(seg(lt, 0.05, 0.22)), P.wine, 0, 640, 50);
      hand(lerp(760, 460, sw), 1130, 1.1 * R2(seg(lt, d * 0.1, d * 0.25)), -0.2, true);
      K.ribbon('SWIPE LEFT', 540, 1500, R2(seg(lt, d * 0.55, d * 0.85)), 96);
    } });
    add({ id: 'S03b', at: mid, cam: [540, 960], zoom: 0.16, note: 'ANDROID slip: a finger presses and holds (ring fills), then TAP PIN', draw(lt, d, t) {
      nightPage(7);
      K.slip('ANDROID', 540, 300, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      comment('how??', 540, 900, R2(seg(lt, 0.05, 0.2)), P.wine, R2(seg(lt, d * 0.6, d * 0.75)), 640, 50);
      const hold = clamp(seg(lt, d * 0.2, d * 0.55)); if (hold > 0) { ctx.beginPath(); ctx.arc(540, 900, 100, -Math.PI / 2, -Math.PI / 2 + TAU * hold); ctx.lineWidth = 16; ctx.strokeStyle = P.gold; ctx.stroke(); }
      hand(560, 1070, 1.1 * R2(seg(lt, d * 0.05, d * 0.2)), 0, true);
      K.ribbon('HOLD + PIN', 540, 1500, R2(seg(lt, d * 0.6, d * 0.9)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d3 * 0.5 * 0.25, 'slide', { gain: 0.5, dur: 0.5 }); cue(st + d3 * 0.5 * 0.5, 'pop', { gain: 0.5 }); cue(mid, 'whoosh'); cue(mid + d3 * 0.5 * 0.2, 'tock', { gain: 0.4 }); cue(mid + d3 * 0.5 * 0.62, 'pop', { gain: 0.6 }); cue(mid + d3 * 0.5 * 0.7, 'slam', { gain: 0.6 }); }

  // 4 · the commenter gets a notification
  { const st = cs(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.14, note: 'a fan holding a glowing phone, gold bell rings above: NOTIFIED ribbon', draw(lt, d, t) {
      dayPage(8);
      person({ x: 360, y: 1560, h: 640, arm: 70, top: P.wine, glow: eo(seg(lt, d * 0.3, d * 0.5)) });
      bell(720, 620, 1.2 * R2(seg(lt, d * 0.1, d * 0.28)), 0.18 * Math.sin(t * 14) * clamp(seg(lt, d * 0.3, d * 0.8)));
      bubble('pinned you!', 560, 950, R2(seg(lt, d * 0.4, d * 0.55)), false, 54);
      K.ribbon('NOTIFIED', 540, 300, R2(seg(lt, d * 0.55, d * 0.85)), 110);
    } });
    cue(st, 'whoosh'); cue(st + len(4) * 0.12, 'pop', { gain: 0.5 }); cue(st + len(4) * 0.32, 'sparkle', { gain: 0.7 }); cue(st + len(4) * 0.45, 'pop', { gain: 0.5 }); cue(st + len(4) * 0.6, 'slam', { gain: 0.7 }); }

  // 5 · you: someone asks "how did you do this?", ten more ask the same
  { const st = cs(5), d5 = len(5), mid = st + d5 * 0.45;
    add({ id: 'S05a', at: st, cam: [540, 960], zoom: 0.12, note: 'YOU on the sofa with phone; a bubble HOW?? pops from the phone', draw(lt, d, t) {
      room(9);
      cut(P_rr(80, 1180, 920, 260, 40), P.royal, { shadow: 0.8, edge: 5 });
      person({ x: 540, y: 1560, h: 640, arm: 80, top: M.tee, glow: 0.7 });
      bubble('how did you do this?', 140, 640, R2(seg(lt, d * 0.25, d * 0.45)), false, 56);
      K.slip('YOU', 540, 300, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
    } });
    add({ id: 'S05b', at: mid, cam: [540, 960], zoom: 0.16, note: 'the same HOW?? comment copies pile up, a counter rolls to 10: SAME QUESTION ribbon', draw(lt, d, t) {
      nightPage(10);
      for (let k = 0; k < 7; k++) comment('how??', 540 + (k % 2 ? 60 : -60) + rnd(k) * 40 - 20, 560 + k * 110, R2(seg(lt, d * (0.05 + k * 0.06), d * (0.15 + k * 0.06))), [P.forest, P.wine, P.royal, M.hoodie][k % 4], 0, 520, 44);
      const n = Math.round(10 * eo(seg(lt, d * 0.1, d * 0.55))); bigMark('×' + n, 800, 400, R2(seg(lt, d * 0.1, d * 0.25)), 0.05, P.gold, 200);
      K.ribbon('SAME QUESTION', 540, 1540, R2(seg(lt, d * 0.6, d * 0.9)), 86);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.4 }); cue(st + d5 * 0.45 * 0.35, 'bubbles', { gain: 0.4, dur: 0.3 }); cue(mid, 'whoosh'); for (let k = 0; k < 7; k++) cue(mid + d5 * 0.55 * (0.08 + k * 0.06), 'plop', { gain: 0.3 }); cue(mid + d5 * 0.55 * 0.65, 'slam', { gain: 0.7 }); }

  // 6 · game changer: tap reply on that comment, answer with a reel
  { const st = cs(6), d6 = len(6), mid = st + d6 * 0.45;
    add({ id: 'S06a', at: st, cam: [540, 960], zoom: 0.12, note: 'GAME CHANGER slip, finger taps REPLY under the comment', draw(lt, d, t) {
      room(11);
      K.slip('GAME CHANGER', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      comment('how did you do this?', 540, 800, R2(seg(lt, 0.05, 0.2)), P.wine, 0, 820, 46);
      const tap = R2(seg(lt, d * 0.45, d * 0.6)); K.slip('REPLY', 330, 960, R2(seg(lt, d * 0.2, d * 0.35)) * (1 + 0.1 * tap), 0, 56);
      hand(360, 1150, 1.1 * R2(seg(lt, d * 0.25, d * 0.4)), 0, true);
    } });
    add({ id: 'S06b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a camera/reel button glows, you film on a phone: ANSWER WITH A REEL ribbon', draw(lt, d, t) {
      dayPage(12);
      playMark(540, 560, 1.3 * R2(seg(lt, 0.02, 0.2)) * (1 + 0.04 * Math.sin(t * 6)), P.crimson);
      person({ x: 320, y: 1580, h: 600, arm: 100, top: M.tee, glow: 0.8 });
      phoneBig(780, 1150, 0.6 * R2(seg(lt, d * 0.2, d * 0.4)), 0.05, () => { cut(P_rr(-186, -370, 372, 740, 0), P.sea, { shadow: 0, edge: 0 }); circle(0, 280, 50, P.crimson); });
      K.ribbon('ANSWER WITH A REEL', 540, 300, R2(seg(lt, d * 0.5, d * 0.85)), 76);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d6 * 0.45 * 0.5, 'tock', { gain: 0.5 }); cue(mid, 'whoosh'); cue(mid + 0.2, 'pop', { gain: 0.6 }); cue(mid + d6 * 0.55 * 0.3, 'pop', { gain: 0.4 }); cue(mid + d6 * 0.55 * 0.6, 'slam', { gain: 0.7 }); }

  // 7 · craziest: that comment pops up as a sticker in your reel
  { const st = cs(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip, big phone: your reply reel with the HOW?? comment sticker popping on it', draw(lt, d, t) {
      nightPage(13);
      K.slip('CRAZIEST PART', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      phoneBig(540, 960, 1.25 * R2(seg(lt, 0.05, 0.22)), 0.02, () => { cut(P_rr(-186, -370, 372, 740, 0), P.sea, { shadow: 0, edge: 0 }); person({ x: 0, y: 370, h: 520, arm: 30, top: M.tee, glow: 0, phone: false }); });
      sticker('how did you do this?', 540, 760, 1.05 * R2(seg(lt, d * 0.35, d * 0.5)), -0.06 + 0.02 * Math.sin(t * 3));
      K.ribbon('IT BECOMES A STICKER', 540, 1620, R2(seg(lt, d * 0.6, d * 0.9)), 70);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(7) * 0.38, 'pop', { gain: 0.8 }); cue(st + len(7) * 0.45, 'sparkle', { gain: 0.6 }); cue(st + len(7) * 0.65, 'slam', { gain: 0.7 }); }

  // 8 · you can pin your own comment too; links in comments aren't clickable
  { const st = cs(8), d8 = len(8), mid = st + d8 * 0.5;
    add({ id: 'S08a', at: st, cam: [540, 960], zoom: 0.12, note: 'your own comment card (crimson avatar = you) gets a gold pin: YOUR OWN TOO', draw(lt, d, t) {
      dayPage(14);
      comment('part 2 is up!', 540, 820, 1.15 * R2(seg(lt, 0.02, 0.2)), P.crimson, R2(seg(lt, d * 0.35, d * 0.5)), 700, 50);
      K.slip('YOU', 200, 650, R2(seg(lt, d * 0.15, d * 0.3)), -0.05, 56);
      K.ribbon('YOUR OWN TOO', 540, 1250, R2(seg(lt, d * 0.55, d * 0.85)), 96);
    } });
    add({ id: 'S08b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a link in a comment card, finger taps, nothing happens: crimson cross, NO CLICK ribbon', draw(lt, d, t) {
      room(15);
      comment('link.in/shop', 540, 800, 1.1 * R2(seg(lt, 0.02, 0.18)), P.crimson, 0, 700, 50);
      hand(560, 980, 1.0 * R2(seg(lt, d * 0.1, d * 0.25)), 0, true);
      bigMark('✕', 860, 560, R2(seg(lt, d * 0.4, d * 0.55)), 0.05, P.crimson, 240);
      K.ribbon('LINKS DON’T CLICK', 540, 1500, R2(seg(lt, d * 0.55, d * 0.85)), 80);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d8 * 0.5 * 0.4, 'pop', { gain: 0.6 }); cue(st + d8 * 0.5 * 0.65, 'slam', { gain: 0.6 }); cue(mid, 'whoosh'); cue(mid + d8 * 0.5 * 0.25, 'tock', { gain: 0.5 }); cue(mid + d8 * 0.5 * 0.45, 'thud', { gain: 0.7 }); cue(mid + d8 * 0.5 * 0.65, 'slam', { gain: 0.6 }); }

  // 9 · step 1: pin the best question
  { const st = cs(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '1 PIN IT card: magnifier scans comments, best question gets the gold pin', draw(lt, d, t) {
      dayPage(16);
      rankCard(1, 'PIN IT', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.02, 480);
      ['nice', 'how??', 'lol'].forEach((s, k) => comment(s, 540, 700 + k * 170, R2(seg(lt, d * (0.05 + k * 0.06), d * (0.2 + k * 0.06))), [P.forest, P.wine, P.royal][k], k === 1 ? R2(seg(lt, d * 0.55, d * 0.7)) : 0, 560, 48));
      magnifier(lerp(880, 620, eo(seg(lt, d * 0.2, d * 0.5))), lerp(700, 870, eo(seg(lt, d * 0.2, d * 0.5))), 1.0 * R2(seg(lt, d * 0.15, d * 0.3)));
      K.ribbon('BEST QUESTION', 540, 1450, R2(seg(lt, d * 0.65, d * 0.95)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(9) * 0.25, 'slide', { gain: 0.4, dur: 0.6 }); cue(st + len(9) * 0.58, 'pop', { gain: 0.7 }); cue(st + len(9) * 0.7, 'slam', { gain: 0.6 }); }

  // 10 · step 2: answer it with a reel, read the new reel's comments again
  { const st = cs(10), d10 = len(10), mid = st + d10 * 0.5;
    add({ id: 'S10a', at: st, cam: [540, 960], zoom: 0.12, note: '2 REEL IT card: pinned comment slides into a play tile', draw(lt, d, t) {
      nightPage(17);
      rankCard(2, 'REEL IT', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.02, 500);
      const f = eio(seg(lt, d * 0.25, d * 0.65));
      playMark(760, 950, 1.4 * R2(seg(lt, d * 0.05, d * 0.2)), P.crimson);
      comment('how??', lerp(360, 720, f), lerp(800, 950, f), (1 - 0.6 * f) * R2(seg(lt, d * 0.05, d * 0.2)), P.wine, 1, 420, 50);
      K.ribbon('ANSWER', 540, 1450, R2(seg(lt, d * 0.65, d * 0.95)), 110);
    } });
    add({ id: 'S10b', at: mid, cam: [540, 960], zoom: 0.16, note: '3 READ AGAIN card: fresh comments pop under the new reel, circular arrow', draw(lt, d, t) {
      dayPage(18);
      rankCard(3, 'READ AGAIN', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.02, 620);
      playMark(540, 620, 1.0 * R2(seg(lt, 0.05, 0.2)), P.crimson);
      ['thank you!', 'now do X?'].forEach((s, k) => comment(s, 540, 900 + k * 160, R2(seg(lt, d * (0.25 + k * 0.12), d * (0.4 + k * 0.12))), [P.forest, P.royal][k], 0, 600, 48));
      const a = eo(seg(lt, d * 0.5, d * 0.9)); if (a > 0) { ctx.beginPath(); ctx.arc(540, 1000, 380, -0.3, -0.3 + TAU * 0.85 * a); ctx.lineWidth = 14; ctx.strokeStyle = P.gold; ctx.setLineDash([30, 20]); ctx.stroke(); ctx.setLineDash([]); }
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d10 * 0.5 * 0.25, 'slide', { gain: 0.5, dur: 0.8 }); cue(st + d10 * 0.5 * 0.7, 'slam', { gain: 0.6 }); cue(mid, 'whoosh'); cue(mid + 0.2, 'slam', { gain: 0.5 }); [0.3, 0.42].forEach((a) => cue(mid + d10 * 0.5 * a, 'plop', { gain: 0.4 })); cue(mid + d10 * 0.5 * 0.6, 'slide', { gain: 0.4, dur: 0.8 }); }

  // 11 · loop: your next reel is hiding in your comments (back to beat-0 phone)
  { const st = cs(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: 'beat-0 phone: magnifier over the comments reveals a play tile hidden in them: NEXT REEL HERE', draw(lt, d, t) {
      room(1);
      phoneBig(540, 880, 1.25 * R2(seg(lt, 0.02, 0.18)), -0.03, () => { cut(P_rr(-170, -350, 340, 300, 16), P.sea, { shadow: 0, edge: 2 }); playMark(0, -200, 0.5, P.crimson); });
      ['nice!', 'how??', 'more pls'].forEach((s, k) => comment(s, 540, 1000 + k * 140, 1, [P.forest, P.wine, P.royal][k], 0, 520, 44));
      playMark(540, 1140, 0.55 * R2(seg(lt, d * 0.35, d * 0.5)), P.gold);
      magnifier(lerp(860, 560, eo(seg(lt, d * 0.1, d * 0.4))), 1130, 1.2 * R2(seg(lt, d * 0.05, d * 0.2)));
      K.ribbon('IT’S IN THE COMMENTS', 540, 300, R2(seg(lt, d * 0.45, d * 0.8)), 70);
    } });
    cue(st, 'whoosh'); cue(st + len(11) * 0.15, 'slide', { gain: 0.4, dur: 0.5 }); cue(st + len(11) * 0.4, 'sparkle', { gain: 0.6 }); cue(st + len(11) * 0.55, 'slam', { gain: 0.8 }); }

  // 12 · follow + send to the friend whose comments are full of questions
  { const st = cs(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, friend with ?? bubbles, handle slip', draw(lt, d, t) {
      dayPage(20); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      ['??', '?', '???'].forEach((q, k) => bubble(q, 180 + k * 150, 1080 + (k % 2) * 90, R2(seg(lt, d * (0.3 + k * 0.08), d * (0.42 + k * 0.08))), false, 60));
      person({ x: 800, y: 1600, h: 560, arm: 40, dir: -1, top: P.royal, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(12) * 0.4, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
