// 3 Dec 11am: INSTAGRAM NOTES: THE TINY STATUS THAT GETS DMs GOING. Paper style.
// Facts (opened 2 Dec 2026): Buffer, "Instagram Notes is Growing at a 'Wild' Pace" (25 Jun 2024): "Notes can be up to 60
// characters long"; "Instagram Notes last 24 hours"; share with "followers that you follow back or your close friends
// list"; "Tap 'Note…' above your profile picture at the top of your Instagram inbox"; Mosseri: "Notes usage has grown at
// a wild pace, particularly with young people"; tips: "New reel", "Reply here & I'll DM you a link".
// TechCrunch (23 Jun 2022): 60 characters, visible "for 24 hours", "reply to Notes via messages".
// The Pune food creator is a generic invented example; the question/recipe ideas are nser's advice. No likeness, no logos.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, postCard, bigMark, rankCard, clock, pot } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

/** a small faceless avatar (follower / friend) */
function face(x, y, s, col) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_circ(0, -30, 34), P.skin, { shadow: 0.4, edge: 3 }); cut(P_rr(-46, 10, 92, 60, 28), col, { shadow: 0.4, edge: 3 }); ctx.restore(); }
/** an inbox avatar circle with a little Note bubble on top (the Notes row) */
function noteHead(x, y, s, col, text, ns, hot = false) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_circ(0, 0, 80), hot ? P.gold : P.stone, { shadow: 0.5, edge: 4 }); cut(P_circ(0, 0, 66), '#FFFBF0', { shadow: 0, edge: 0 });
  cut(P_circ(0, -14, 26), P.skin, { shadow: 0.2, edge: 2 }); cut(P_rr(-34, 16, 68, 40, 20), col, { shadow: 0.2, edge: 2 });
  if (text && ns > 0) { ctx.save(); ctx.translate(0, -130); ctx.scale(ns, ns); ctx.font = '700 34px Caladea'; const w = Math.max(120, ctx.measureText(text).width + 44);
    cut(P_rr(-w / 2, -36, w, 72, 30), hot ? '#FFF1D6' : '#FFFBF0', { shadow: 0.5, edge: 3 }); circle(-10, 48, 12, hot ? '#FFF1D6' : '#FFFBF0'); circle(-22, 66, 7, hot ? '#FFF1D6' : '#FFFBF0');
    ctx.fillStyle = hot ? P.crimson : P.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 3); ctx.restore(); }
  ctx.restore(); }
/** a paper airplane (DM icon) */
function plane(x, y, s, rot = 0, col = '#FFFBF0') { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_poly([[-120, -10], [130, -70], [-20, 70]]), col, { shadow: 0.7, edge: 4 }); cut(P_poly([[-20, 70], [130, -70], [10, 20]]), P.stone, { shadow: 0.2, edge: 3 }); ctx.restore(); }
/** an empty inbox list (grey rows) inside a phone */
function inboxRows(n, y0, alpha = 1) { ctx.save(); ctx.globalAlpha = alpha; for (let k = 0; k < n; k++) { const y = y0 + k * 110; circle(-120, y, 36, P.stone); line([[-60, y - 14], [120, y - 14]], 'rgba(62,44,30,0.35)', 14); line([[-60, y + 18], [60, y + 18]], 'rgba(62,44,30,0.2)', 10); } ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · nobody talks in DMs? look at the top of the inbox
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.1, note: 'a phone inbox, empty grey rows, a crimson 0 bubble: NO DMs?', draw(lt, d, t) {
      nightPage(2);
      phoneBig(540, 1000, 1.2 * R2(seg(lt, 0.02, 0.2)), -0.03, () => { cut(P_rr(-186, -370, 372, 90, 0), P.sea, { shadow: 0, edge: 0 }); K.label('INBOX', 0, -322, 44); inboxRows(5, -180, 0.6); });
      bigMark('0', 860, 600, R2(seg(lt, d * 0.25, d * 0.45)), 0.08, P.crimson, 240);
      K.ribbon('NO DMs?', 540, 300, R2(seg(lt, d * 0.4, d * 0.75)), 96);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 760], zoom: 0.18, note: 'camera pushes to the top row of the inbox: a hand points, a magnified avatar row with a tiny note bubble: LOOK UP', draw(lt, d, t) {
      room(3);
      phoneBig(540, 1050, 1.35, 0, () => { cut(P_rr(-186, -370, 372, 260, 0), '#FFF1D6', { shadow: 0, edge: 0 }); inboxRows(3, 40, 0.5);
        for (let k = 0; k < 3; k++) noteHead(-120 + k * 120, -200, 0.55 * R2(seg(lt, d * (0.1 + k * 0.08), d * (0.22 + k * 0.08))), [P.royal, P.green, P.wine][k], k === 1 ? 'hi!' : '', R2(seg(lt, d * 0.45, d * 0.6)), k === 1); });
      bigMark('↑', 900, 760, R2(seg(lt, d * 0.3, d * 0.45)), 0.0, P.crimson, 260);
      K.slip('LOOK UP', 540, 250, R2(seg(lt, d * 0.5, d * 0.75)), -0.03, 76);
    } });
    cue(st, 'whoosh'); cue(st + d0 * 0.5 * 0.3, 'pop', { gain: 0.6 }); cue(st + d0 * 0.5 * 0.5, 'slam', { gain: 0.7 }); cue(mid, 'whoosh'); [0.1, 0.18, 0.26].forEach((a) => cue(mid + d0 * 0.5 * a, 'plop', { gain: 0.4 })); cue(mid + d0 * 0.5 * 0.5, 'sparkle', { gain: 0.5 }); }

  // 1 · simply put: a Note = a tiny status on your photo, top of the inbox, 60 characters
  { const st = cs(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip, one big avatar with a note bubble that types itself, gold 60 CHARACTERS', draw(lt, d, t) {
      dayPage(4);
      K.slip('SIMPLY PUT', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      const msg = 'new reel is up!'; const n = Math.floor(msg.length * seg(lt, d * 0.25, d * 0.6));
      noteHead(540, 1000, 1.9 * R2(seg(lt, d * 0.05, d * 0.2)), P.royal, msg.slice(0, Math.max(1, n)), R2(seg(lt, d * 0.2, d * 0.3)), true);
      K.slip('NOTE', 540, 1290, R2(seg(lt, d * 0.3, d * 0.45)), 0.03, 60);
      bigMark('60', 540, 1500, R2(seg(lt, d * 0.62, d * 0.75)), -0.03, P.gold, 200);
      K.label('CHARACTERS', 540, 1650, 54 * R2(seg(lt, d * 0.7, d * 0.85)) || 1, P.ink);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(1) * 0.25, 'tock', { gain: 0.4 }); cue(st + len(1) * 0.65, 'slam', { gain: 0.7 }); }

  // 2 · it disappears in 24 hours
  { const st = cs(2);
    add({ id: 'S02', at: st, cam: [540, 960], zoom: 0.16, note: 'a clock spins, a gold 24 HRS ribbon, the note bubble fades away (dashed outline left)', draw(lt, d, t) {
      room(5);
      clock(540, 760, 1.6 * R2(seg(lt, 0.02, 0.2)), t * 4);
      const fade = 1 - seg(lt, d * 0.55, d * 0.85);
      ctx.save(); ctx.globalAlpha = Math.max(0.15, fade); noteHead(540, 1250, 1.3 * R2(seg(lt, d * 0.1, d * 0.25)), P.royal, 'new reel is up!', 1, true); ctx.restore();
      K.ribbon('24 HRS', 540, 300, R2(seg(lt, d * 0.2, d * 0.45)), 100);
      K.slip('GONE', 540, 1650, R2(seg(lt, d * 0.7, d * 0.85)), 0.03, 64);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(2) * 0.3, 'slam', { gain: 0.7 }); cue(st + len(2) * 0.6, 'slide', { gain: 0.4, dur: 0.6 }); }

  // 3 · seen by followers you follow back, or close friends
  { const st = cs(3), d3 = len(3), mid = st + d3 * 0.55;
    add({ id: 'S03a', at: st, cam: [540, 960], zoom: 0.14, note: 'two faces with double arrows between them: FOLLOW BACK', draw(lt, d, t) {
      dayPage(6);
      face(300, 1000, 2.2 * R2(seg(lt, 0.02, 0.18)), P.royal); face(780, 1000, 2.2 * R2(seg(lt, d * 0.1, d * 0.25)), P.green);
      const f = eo(seg(lt, d * 0.25, d * 0.55)); if (f > 0) { line([[420, 880], [420 + 240 * f, 880]], P.crimson, 14); line([[660, 1000], [660 - 240 * f, 1000]], P.gold, 14); }
      K.ribbon('FOLLOW BACK', 540, 320, R2(seg(lt, d * 0.4, d * 0.75)), 92);
    } });
    add({ id: 'S03b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a green ring of close-friend avatars with a star: CLOSE FRIENDS', draw(lt, d, t) {
      nightPage(7);
      ctx.beginPath(); ctx.arc(540, 1000, 330, 0, TAU); ctx.lineWidth = 14; ctx.strokeStyle = P.green; ctx.stroke();
      for (let k = 0; k < 6; k++) { const a = k / 6 * TAU - Math.PI / 2; face(540 + Math.cos(a) * 330, 1000 + Math.sin(a) * 330 + 30, 0.85 * R2(seg(lt, d * (0.05 + k * 0.06), d * (0.15 + k * 0.06))), P.green); }
      bigMark('★', 540, 1000, R2(seg(lt, d * 0.3, d * 0.45)), 0.05 * Math.sin(t * 3), P.gold, 300);
      K.ribbon('CLOSE FRIENDS', 540, 330, R2(seg(lt, d * 0.4, d * 0.75)), 86);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d3 * 0.55 * 0.3, 'zip', { gain: 0.5 }); cue(mid, 'whoosh'); [0.05, 0.11, 0.17, 0.23].forEach((a) => cue(mid + d3 * 0.45 * a, 'plop', { gain: 0.35 })); cue(mid + d3 * 0.45 * 0.4, 'sparkle', { gain: 0.5 }); }

  // 4 · a reply lands in your DMs as a message
  { const st = cs(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.14, note: 'phone DM chat: the note quoted on top, a reply bubble slides in, a gold plane: REPLY = DM', draw(lt, d, t) {
      room(8);
      phoneBig(540, 1000, 1.25 * R2(seg(lt, 0.02, 0.18)), 0.02, () => { cut(P_rr(-186, -370, 372, 90, 0), P.sea, { shadow: 0, edge: 0 }); K.label('DM', 0, -322, 44);
        const s1 = R2(seg(lt, d * 0.15, d * 0.3)); if (s1 > 0) { ctx.save(); ctx.translate(0, -180); ctx.scale(s1, s1); cut(P_rr(-150, -50, 300, 100, 20), '#FFF1D6'); K.label('new reel is up!', 0, 2, 32, P.crimson); ctx.restore(); }
        const f = eo(seg(lt, d * 0.35, d * 0.55)); if (f > 0) { ctx.save(); ctx.translate(lerp(-400, -20, f), 20); cut(P_rr(-150, -50, 260, 100, 24), '#FFFBF0'); K.label('loved it!', -20, 2, 36); ctx.restore(); } });
      plane(880, 560, R2(seg(lt, d * 0.3, d * 0.45)), -0.3, P.gold);
      K.ribbon('REPLY = DM', 540, 300, R2(seg(lt, d * 0.6, d * 0.85)), 92);
    } });
    cue(st, 'whoosh'); cue(st + len(4) * 0.2, 'pop', { gain: 0.5 }); cue(st + len(4) * 0.38, 'zip', { gain: 0.6 }); cue(st + len(4) * 0.5, 'bubbles', { gain: 0.4, dur: 0.3 }); cue(st + len(4) * 0.65, 'slam', { gain: 0.7 }); }

  // 5 · you: food creator in Pune, new reel, closest fans never saw it
  { const st = cs(5), d5 = len(5), mid = st + d5 * 0.45;
    add({ id: 'S05a', at: st, cam: [540, 960], zoom: 0.12, note: 'YOU slip, a creator filming a steaming pot in a kitchen: FOOD · PUNE', draw(lt, d, t) {
      room(9);
      pot(700, 1400, 1.0 * R2(seg(lt, 0.05, 0.22)), t);
      person({ x: 280, y: 1640, h: 620, arm: 70, top: M.tee, glow: 0.8 });
      K.slip('YOU', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      K.slip('FOOD · PUNE', 540, 400, R2(seg(lt, d * 0.3, d * 0.5)), 0.03, 60);
    } });
    add({ id: 'S05b', at: mid, cam: [540, 960], zoom: 0.16, note: 'the new reel card glows, but three gold fan avatars face away, asleep: FANS MISSED IT', draw(lt, d, t) {
      nightPage(10);
      postCard(540, 760, 1.2 * R2(seg(lt, 0.02, 0.18)), -0.03, 1);
      K.slip('NEW REEL', 540, 440, R2(seg(lt, d * 0.1, d * 0.25)), 0.03, 56);
      for (let k = 0; k < 3; k++) { face(260 + k * 280, 1360, 1.2 * R2(seg(lt, d * (0.25 + k * 0.08), d * (0.35 + k * 0.08))), P.gold); K.label('z', 320 + k * 280, 1200 - 20 * Math.sin(t * 3 + k), 60 * R2(seg(lt, d * (0.4 + k * 0.08), d * (0.5 + k * 0.08))) || 1, '#F7EFDC'); }
      K.ribbon('FANS MISSED IT', 540, 1640, R2(seg(lt, d * 0.65, d * 0.92)), 80);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'sizzle', { gain: 0.4, dur: 0.8 }); cue(st + d5 * 0.45 * 0.4, 'pop', { gain: 0.5 }); cue(mid, 'whoosh'); [0.25, 0.33, 0.41].forEach((a) => cue(mid + d5 * 0.55 * a, 'plop', { gain: 0.4 })); cue(mid + d5 * 0.55 * 0.7, 'slam', { gain: 0.8 }); }

  // 6 · game changer: write "new reel is up" in a Note, close people see it on opening the inbox
  { const st = cs(6), d6 = len(6), mid = st + d6 * 0.45;
    add({ id: 'S06a', at: st, cam: [540, 960], zoom: 0.12, note: 'GAME CHANGER slip, the creator types a note on a phone: NEW REEL IS UP', draw(lt, d, t) {
      dayPage(11);
      K.slip('GAME CHANGER', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      phoneBig(540, 1020, 1.15 * R2(seg(lt, 0.02, d * 0.15)), -0.02, () => { cut(P_rr(-186, -370, 372, 740, 0), '#FFF1D6', { shadow: 0, edge: 0 }); K.label('YOUR NOTE', 0, -300, 40);
        const msg = 'new reel is up!'; const n = Math.floor(msg.length * seg(lt, d * 0.25, d * 0.75)); noteHead(0, 60, 1.1, P.royal, msg.slice(0, Math.max(1, n)), R2(seg(lt, d * 0.2, d * 0.3)), true); });
    } });
    add({ id: 'S06b', at: mid, cam: [540, 960], zoom: 0.16, note: 'three fans open their phones, each sees the gold note at the top, gold glow: SEEN FIRST', draw(lt, d, t) {
      room(12);
      for (let k = 0; k < 3; k++) { const x = 220 + k * 320, s = R2(seg(lt, d * (0.05 + k * 0.1), d * (0.18 + k * 0.1)));
        phoneBig(x, 1000, 0.62 * s, (k - 1) * 0.05, () => { cut(P_rr(-186, -370, 372, 740, 0), '#FFFBF0', { shadow: 0, edge: 0 }); inboxRows(3, 40, 0.5); noteHead(0, -160, 0.9, P.royal, 'new reel!', R2(seg(lt, d * (0.25 + k * 0.1), d * (0.35 + k * 0.1))), true); }); }
      K.ribbon('SEEN FIRST', 540, 330, R2(seg(lt, d * 0.55, d * 0.85)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d6 * 0.45 * 0.25, 'tock', { gain: 0.4 }); cue(mid, 'whoosh'); [0.25, 0.35, 0.45].forEach((a) => cue(mid + d6 * 0.55 * a, 'pop', { gain: 0.5 })); cue(mid + d6 * 0.55 * 0.6, 'slam', { gain: 0.8 }); }

  // 7 · craziest: Instagram's head said Notes usage grew at a wild pace, especially young people
  { const st = cs(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART + INSTAGRAM HEAD slips, a rising paper arrow with many note bubbles popping, young figure: WILD PACE', draw(lt, d, t) {
      nightPage(13);
      K.slip('CRAZIEST PART', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      K.slip('INSTAGRAM HEAD', 540, 380, R2(seg(lt, d * 0.1, d * 0.25)), 0.03, 52);
      const f = eio(seg(lt, d * 0.25, d * 0.7)); if (f > 0) { line([[150, 1400], [lerp(150, 900, f), lerp(1400, 650, f * f)]], P.gold, 22); }
      for (let k = 0; k < 5; k++) { const s = R2(seg(lt, d * (0.3 + k * 0.07), d * (0.4 + k * 0.07))); const x = 260 + k * 150, y = 1300 - (k * k) * 34; noteHead(x, y + 60, 0.5 * s, [P.royal, P.green, P.wine, P.royal, P.green][k], '♪', s); }
      K.ribbon('WILD PACE', 540, 1620, R2(seg(lt, d * 0.65, d * 0.9)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(7) * 0.3, 'slide', { gain: 0.4, dur: 0.8 }); [0.35, 0.42, 0.49, 0.56, 0.63].forEach((a) => cue(st + len(7) * a, 'plop', { gain: 0.35 })); cue(st + len(7) * 0.68, 'slam', { gain: 0.8 }); }

  // 8 · step 1: ask a question in your Note (best misal in Pune?)
  { const st = cs(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.14, note: '1 ASK A QUESTION card, big avatar with note "best misal?", a bowl, a crimson ?', draw(lt, d, t) {
      dayPage(14);
      rankCard(1, 'ASK A QUESTION', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.02, 720);
      noteHead(540, 1050, 1.8 * R2(seg(lt, d * 0.1, d * 0.25)), P.royal, 'best misal?', R2(seg(lt, d * 0.35, d * 0.5)), true);
      const s = R2(seg(lt, d * 0.5, d * 0.65)); if (s > 0) { ctx.save(); ctx.translate(540, 1500); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 200, 50, 0, 0, Math.PI); ctx.lineTo(-200, -10); ctx.lineTo(200, -10); ctx.closePath(); }, '#B8562E'); cut(() => { ctx.beginPath(); ctx.ellipse(0, -10, 200, 36, 0, 0, TAU); }, '#D9833F', { shadow: 0.2, edge: 3 }); ctx.restore(); }
      bigMark('?', 880, 1300, R2(seg(lt, d * 0.6, d * 0.75)), 0.08 * Math.sin(t * 3), P.crimson, 240);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(8) * 0.4, 'pop', { gain: 0.6 }); cue(st + len(8) * 0.55, 'plop', { gain: 0.5 }); cue(st + len(8) * 0.65, 'sparkle', { gain: 0.5 }); }

  // 9 · step 2: "reply and I'll DM you the recipe": every reply = a new conversation
  { const st = cs(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '2 OFFER A DM card, note "reply = recipe", gold planes fly in from fan avatars into a stack of chats: NEW CHATS', draw(lt, d, t) {
      nightPage(15);
      rankCard(2, 'OFFER A DM', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.02, 640);
      noteHead(540, 720, 1.4 * R2(seg(lt, d * 0.05, d * 0.2)), P.royal, 'reply = recipe', R2(seg(lt, d * 0.15, d * 0.3)), true);
      for (let k = 0; k < 3; k++) { const f = eio(seg(lt, d * (0.35 + k * 0.08), d * (0.55 + k * 0.08))); face(180 + k * 360, 1500, 0.9 * R2(seg(lt, d * (0.3 + k * 0.05), d * (0.4 + k * 0.05))), P.gold);
        if (f > 0 && f < 1) plane(lerp(180 + k * 360, 540, f), lerp(1400, 1050, f), 0.5, -0.3, P.gold);
        if (f >= 1) bubble(['hi!', 'yes pls', 'me!'][k], 300 + (k % 2) * 60, 1000 + k * 110, 1, false, 50); }
      K.ribbon('NEW CHATS', 540, 1720, R2(seg(lt, d * 0.75, d * 0.95)), 80);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); [0.4, 0.48, 0.56].forEach((a) => cue(st + len(9) * a, 'zip', { gain: 0.4 })); [0.6, 0.68, 0.76].forEach((a) => cue(st + len(9) * a, 'bubbles', { gain: 0.35, dur: 0.25 })); cue(st + len(9) * 0.8, 'sparkle', { gain: 0.5 }); }

  // 10 · loop: reels bring people in, Notes start the conversation (back to the beat-0 inbox, now full)
  { const st = cs(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: 'split: reel card + people | the beat-0 inbox now with notes and filled rows', draw(lt, d, t) {
      room(1);
      line([[540, 420], [540, 1500]], 'rgba(62,44,30,0.35)', 6);
      postCard(270, 760, 0.9 * R2(seg(lt, 0.02, 0.18)), -0.04, 1);
      for (let k = 0; k < 3; k++) face(170 + k * 100, 1150, 0.7 * R2(seg(lt, d * (0.1 + k * 0.04), d * (0.2 + k * 0.04))), P.stoneDark);
      K.slip('REELS: PEOPLE', 270, 1330, R2(seg(lt, d * 0.15, d * 0.3)), -0.04, 40);
      phoneBig(810, 900, 0.75 * R2(seg(lt, d * 0.4, d * 0.55)), 0.03, () => { cut(P_rr(-186, -370, 372, 90, 0), P.sea, { shadow: 0, edge: 0 }); K.label('INBOX', 0, -322, 44); noteHead(-90, -170, 0.6, P.royal, 'hi!', 1, true); noteHead(90, -170, 0.6, P.green, '♪', 1);
        for (let k = 0; k < 3; k++) { const y = 40 + k * 110; circle(-120, y, 36, P.gold); line([[-60, y - 14], [120, y - 14]], P.ink, 14); } });
      K.slip('NOTES: TALK', 810, 1330, R2(seg(lt, d * 0.55, d * 0.7)), 0.04, 40);
      K.ribbon('START THE TALK', 540, 300, R2(seg(lt, d * 0.7, d * 0.95)), 84);
    } });
    cue(st, 'whoosh'); cue(st + len(10) * 0.1, 'pop', { gain: 0.6 }); cue(st + len(10) * 0.45, 'pop', { gain: 0.5 }); cue(st + len(10) * 0.72, 'slam', { gain: 0.8 }); }

  // 11 · follow + send to the friend whose DMs are quiet
  { const st = cs(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, a friend with a quiet phone, a gold plane flies to them, handle slip', draw(lt, d, t) {
      dayPage(20); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 40, dir: -1, top: P.forest, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      bigMark('0', 330, 1250, R2(seg(lt, d * 0.3, d * 0.45)), 0.05, P.crimson, 200);
      const f = eio(seg(lt, d * 0.45, d * 0.8)); plane(lerp(150, 620, f), lerp(1100, 1000, f) - Math.sin(f * Math.PI) * 120, 0.8 * R2(seg(lt, d * 0.4, d * 0.5)), -0.1, P.gold);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(11) * 0.5, 'zip', { gain: 0.4 }); cue(st + len(11) * 0.8, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
