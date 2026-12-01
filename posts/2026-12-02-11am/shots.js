// 2 Dec 11am: SAVES AND SHARES: THE SIGNALS THAT PUSH A REEL TO NEW PEOPLE (focus: sends). Paper style.
// Facts (opened 1 Dec 2026): Social Media Today, "Instagram Shares Algorithm Insights To Inform Strategy" (22 Jan 2025):
// Mosseri: "The top three signals that matter most for ranking are watch time, likes and sends"; "pay close attention to
// average watch time, likes per reach, and sends per reach"; "Likes are slightly more important for connected content,
// and sends are slightly more important for unconnected content" (connected = followers, unconnected = non-followers).
// Search Engine Journal (3 Jul 2024): "sends per reach. So out of all the people who saw your video or photo, how many
// of them sent it to a friend in a DM?". Uppbeat (3 Nov 2026), Mosseri on sends per reach: "If you're a new creator,
// that's probably one of the most important metrics you could follow."
// The Jaipur travel creator is a generic invented example; the "five budget spots" idea and the send-ask are nser's advice.
// No real person's likeness, no logos.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, postCard, bigMark, rankCard, clock, retention } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

/** a paper airplane (the DM "send" icon) */
function plane(x, y, s, rot = 0, col = '#FFFBF0') { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_poly([[-120, -10], [130, -70], [-20, 70]]), col, { shadow: 0.7, edge: 4 }); cut(P_poly([[-20, 70], [130, -70], [10, 20]]), P.stone, { shadow: 0.2, edge: 3 }); ctx.restore(); }
/** a paper heart (likes) */
function heart(x, y, s, col = P.crimson) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(0, 60); ctx.bezierCurveTo(-130, -20, -70, -120, 0, -50); ctx.bezierCurveTo(70, -120, 130, -20, 0, 60); ctx.closePath(); }, col, { shadow: 0.6, edge: 4 }); ctx.restore(); }
/** a generic pink city gate (Jaipur feel, not a real monument) */
function gate(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-240, -420, 480, 420, 8), '#D98C7A'); cut(() => { ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(-90, -200); ctx.arc(0, -200, 90, Math.PI, 0); ctx.lineTo(90, 0); ctx.closePath(); }, '#7A3E35', { shadow: 0.3, edge: 3 });
  for (let i = 0; i < 5; i++) cut(P_circ(-200 + i * 100, -440, 40), '#E9A896', { shadow: 0.3, edge: 3 });
  for (let i = 0; i < 2; i++) for (let k = 0; k < 2; k++) cut(P_rr(i ? 130 : -190, -360 + k * 130, 60, 80, 30), '#F3E9D2', { shadow: 0.2, edge: 2 }); ctx.restore(); }
/** a small faceless avatar circle (follower / new person) */
function face(x, y, s, col) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_circ(0, -30, 34), P.skin, { shadow: 0.4, edge: 3 }); cut(P_rr(-46, 10, 92, 60, 28), col, { shadow: 0.4, edge: 3 }); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · likes come, but why don't new people come?
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.1, note: 'a reel on a phone, hearts float up, LIKES counter rolls', draw(lt, d, t) {
      room(1);
      phoneBig(540, 980, 1.2 * R2(seg(lt, 0.02, 0.2)), -0.03, () => { cut(P_rr(-186, -370, 372, 740, 0), P.sea, { shadow: 0, edge: 0 }); postCard(0, -20, 0.9, 0, 1); });
      for (let k = 0; k < 6; k++) { const u = ((lt * 0.7 + k / 6) % 1); heart(800 + Math.sin(k * 2 + lt * 3) * 60, 1300 - u * 800, 0.7 * R2(seg(lt, d * (0.1 + k * 0.05), d * (0.2 + k * 0.05))) * (1 - u * 0.4)); }
      K.slip('LIKES ✓', 540, 330, R2(seg(lt, d * 0.2, d * 0.4)), -0.04, 72);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.16, note: 'an empty door with a crimson ?: NEW PEOPLE?', draw(lt, d, t) {
      nightPage(2);
      cut(P_rr(330, 600, 420, 800, 10), M.wall2, { shadow: 0.8, edge: 5 }); cut(P_rr(370, 640, 340, 760, 6), '#2B2A35', { shadow: 0, edge: 2 });
      for (let k = 0; k < 3; k++) face(250 + k * 290, 1620, 0.9 * R2(seg(lt, d * (0.1 + k * 0.08), d * (0.22 + k * 0.08))) * (k === 1 ? 0 : 1), P.stone);
      bigMark('?', 540, 1000, R2(seg(lt, d * 0.3, d * 0.45)), 0.06 * Math.sin(t * 3), P.crimson, 300);
      K.ribbon('NEW PEOPLE?', 540, 330, R2(seg(lt, d * 0.5, d * 0.85)), 96);
    } });
    cue(st, 'whoosh'); [0.15, 0.25, 0.35].forEach((a) => cue(st + d0 * 0.5 * a, 'plop', { gain: 0.4 })); cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.35, 'pop', { gain: 0.6 }); cue(mid + d0 * 0.5 * 0.55, 'slam', { gain: 0.7 }); }

  // 1 · simply put: top three signals: watch time, likes, sends
  { const st = cs(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT + TOP 3: clock / heart / plane on three cards', draw(lt, d, t) {
      dayPage(3);
      K.slip('SIMPLY PUT', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      bigMark('3', 540, 470, R2(seg(lt, d * 0.1, d * 0.25)), 0.03, P.gold, 260);
      const items = [['WATCH TIME', 0.3], ['LIKES', 0.5], ['SENDS', 0.7]];
      items.forEach(([w, a], k) => { const s = R2(seg(lt, d * a, d * (a + 0.12))); if (s <= 0) return; const y = 800 + k * 300;
        ctx.save(); ctx.translate(540, y); ctx.scale(s, s); cut(P_rr(-400, -120, 800, 240, 16), k === 2 ? '#FFF1D6' : '#FFFBF0'); ctx.restore();
        if (k === 0) clock(300, y, 0.75 * s, t); if (k === 1) heart(300, y + 10, 0.9 * s); if (k === 2) plane(300, y, 0.8 * s, -0.2, P.gold);
        ctx.save(); ctx.translate(640, y); ctx.scale(s, s); K.label(w, 0, 4, 64, k === 2 ? P.crimson : P.ink); ctx.restore(); });
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(1) * 0.12, 'slam', { gain: 0.6 }); [0.3, 0.5, 0.7].forEach((a) => cue(st + len(1) * a, 'pop', { gain: 0.6 })); }

  // 2 · likes matter a bit more for reaching your followers
  { const st = cs(2);
    add({ id: 'S02', at: st, cam: [540, 960], zoom: 0.14, note: 'a big heart, a ring of follower avatars around it lights up: LIKES = FOLLOWERS', draw(lt, d, t) {
      room(4);
      heart(540, 900, 2.2 * R2(seg(lt, 0.02, 0.2)));
      for (let k = 0; k < 6; k++) { const a = k / 6 * TAU - Math.PI / 2; face(540 + Math.cos(a) * 330, 900 + Math.sin(a) * 330 + 30, 0.9 * R2(seg(lt, d * (0.25 + k * 0.06), d * (0.35 + k * 0.06))), P.royal); }
      K.slip('LIKES', 540, 300, R2(seg(lt, d * 0.1, d * 0.25)), -0.03, 70);
      K.ribbon('→ FOLLOWERS', 540, 1560, R2(seg(lt, d * 0.6, d * 0.9)), 92);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.6 }); [0.25, 0.37, 0.49].forEach((a) => cue(st + len(2) * a, 'plop', { gain: 0.4 })); cue(st + len(2) * 0.62, 'slam', { gain: 0.7 }); }

  // 3 · sends matter more for reaching people who don't follow you
  { const st = cs(3);
    add({ id: 'S03', at: st, cam: [540, 960], zoom: 0.16, note: 'a gold paper plane flies out past the follower ring to new grey people far away: SENDS = NEW PEOPLE', draw(lt, d, t) {
      dayPage(5);
      for (let k = 0; k < 4; k++) face(200 + k * 60, 1150 + (k % 2) * 60, 0.7, P.royal);
      K.slip('FOLLOWERS', 270, 1320, R2(seg(lt, 0.02, 0.2)), -0.04, 46);
      const f = eio(seg(lt, d * 0.15, d * 0.6)); K.dashedRoute([[260, 1050], [540, 650], [860, 900]], f);
      const px = lerp(260, 860, f), py = 1050 - Math.sin(f * Math.PI) * 420 - 150 * f; plane(px, py, 1.0 * R2(seg(lt, d * 0.1, d * 0.2)), -0.3 + f * 0.6, P.gold);
      for (let k = 0; k < 4; k++) face(760 + (k % 2) * 140, 1080 + Math.floor(k / 2) * 170, 0.8 * R2(seg(lt, d * (0.5 + k * 0.06), d * (0.6 + k * 0.06))), P.stoneDark);
      K.slip('SENDS', 540, 300, R2(seg(lt, d * 0.05, d * 0.2)), 0.03, 70);
      K.ribbon('→ NEW PEOPLE', 540, 1560, R2(seg(lt, d * 0.65, d * 0.92)), 92);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(3) * 0.2, 'zip', { gain: 0.6 }); [0.52, 0.6, 0.68].forEach((a) => cue(st + len(3) * a, 'plop', { gain: 0.4 })); cue(st + len(3) * 0.7, 'slam', { gain: 0.8 }); }

  // 4 · a send = someone saw your reel and DM'd it to a friend
  { const st = cs(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.14, note: 'a DM chat on a phone: the reel card arrives as a message, bubble "watch this!"', draw(lt, d, t) {
      nightPage(6);
      phoneBig(540, 920, 1.25 * R2(seg(lt, 0.02, 0.18)), 0.02, () => { cut(P_rr(-186, -370, 372, 740, 0), '#F3E9D2', { shadow: 0, edge: 0 }); cut(P_rr(-186, -370, 372, 90, 0), P.sea, { shadow: 0, edge: 0 }); K.label('DM', 0, -322, 44);
        const f = eo(seg(lt, d * 0.25, d * 0.5)); postCard(70, lerp(340, -60, f), 0.55, 0.02, 1); });
      plane(880, 520, R2(seg(lt, d * 0.15, d * 0.3)), -0.3, P.gold);
      bubble('watch this!', 120, 1500, R2(seg(lt, d * 0.55, d * 0.7)), false, 60);
      K.ribbon('= 1 SEND', 540, 300, R2(seg(lt, d * 0.65, d * 0.9)), 96);
    } });
    cue(st, 'whoosh'); cue(st + len(4) * 0.2, 'zip', { gain: 0.5 }); cue(st + len(4) * 0.45, 'plop', { gain: 0.6 }); cue(st + len(4) * 0.58, 'bubbles', { gain: 0.4, dur: 0.3 }); cue(st + len(4) * 0.68, 'slam', { gain: 0.7 }); }

  // 5 · you: travel creator in Jaipur, pretty reel, likes, no sends
  { const st = cs(5), d5 = len(5), mid = st + d5 * 0.45;
    add({ id: 'S05a', at: st, cam: [540, 960], zoom: 0.12, note: 'YOU slip, a traveller with a phone in front of a pink gate: JAIPUR', draw(lt, d, t) {
      dayPage(8); ground(1450);
      gate(640, 1450, 1.15 * R2(seg(lt, 0.05, 0.22)));
      person({ x: 260, y: 1640, h: 620, arm: 70, top: M.hoodie, glow: 0.8 });
      K.slip('YOU', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      K.slip('TRAVEL · JAIPUR', 540, 400, R2(seg(lt, d * 0.3, d * 0.5)), 0.03, 60);
    } });
    add({ id: 'S05b', at: mid, cam: [540, 960], zoom: 0.16, note: 'the reel: hearts pop (gold numbers), but the SENDS meter shows 0 with a struck plane', draw(lt, d, t) {
      room(9);
      postCard(380, 820, 1.4 * R2(seg(lt, 0.02, 0.18)), -0.03, 1);
      for (let k = 0; k < 3; k++) heart(820, 560 + k * 170, 0.7 * R2(seg(lt, d * (0.15 + k * 0.1), d * (0.25 + k * 0.1))));
      K.slip('LIKES ✓', 820, 1100, R2(seg(lt, d * 0.4, d * 0.5)), 0.03, 54);
      plane(330, 1400, R2(seg(lt, d * 0.55, d * 0.68)), -0.2, P.stone); const p = eo(seg(lt, d * 0.7, d * 0.85)); if (p > 0) line([[210, 1460], [210 + 260 * p, 1340]], P.crimson, 16);
      bigMark('0', 700, 1400, R2(seg(lt, d * 0.65, d * 0.8)), 0.04, P.crimson, 260);
      K.ribbon('SENDS: 0', 540, 280, R2(seg(lt, d * 0.75, d * 0.95)), 90);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.4 }); cue(st + d5 * 0.45 * 0.4, 'pop', { gain: 0.5 }); cue(mid, 'whoosh'); [0.15, 0.25, 0.35].forEach((a) => cue(mid + d5 * 0.55 * a, 'plop', { gain: 0.4 })); cue(mid + d5 * 0.55 * 0.72, 'slam', { gain: 0.8 }); }

  // 6 · so it only went round among your followers
  { const st = cs(6);
    add({ id: 'S06', at: st, cam: [540, 960], zoom: 0.18, note: 'the reel card circles inside a fenced ring of follower avatars, never leaving: STUCK IN THE CIRCLE', draw(lt, d, t) {
      nightPage(10);
      ctx.beginPath(); ctx.arc(540, 950, 380, 0, TAU); ctx.setLineDash([30, 22]); ctx.lineWidth = 10; ctx.strokeStyle = P.gold; ctx.stroke(); ctx.setLineDash([]);
      for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; face(540 + Math.cos(a) * 380, 950 + Math.sin(a) * 380 + 30, 0.75 * R2(seg(lt, d * (0.02 + k * 0.03), d * (0.12 + k * 0.03))), P.royal); }
      const a = lt * 2.2; postCard(540 + Math.cos(a) * 200, 950 + Math.sin(a) * 200, 0.55 * R2(seg(lt, d * 0.2, d * 0.35)), a * 0.2, 1);
      for (let k = 0; k < 2; k++) face(k ? 960 : 120, 300 + k * 60, 0.7 * R2(seg(lt, d * 0.4, d * 0.55)), P.stoneDark);
      K.ribbon('ONLY FOLLOWERS', 540, 1600, R2(seg(lt, d * 0.55, d * 0.9)), 86);
    } });
    cue(st, 'whoosh'); cue(st + len(6) * 0.25, 'slide', { gain: 0.4, dur: 0.8 }); cue(st + len(6) * 0.6, 'slam', { gain: 0.7 }); }

  // 7 · game changer: in Insights, sends per reach
  { const st = cs(7), d7 = len(7), mid = st + d7 * 0.45;
    add({ id: 'S07a', at: st, cam: [540, 960], zoom: 0.12, note: 'GAME CHANGER slip, INSIGHTS screen on a phone with a SENDS ÷ REACH line', draw(lt, d, t) {
      room(11);
      K.slip('GAME CHANGER', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      phoneBig(540, 1000, 1.15 * R2(seg(lt, 0.02, d * 0.15)), -0.02, () => { cut(P_rr(-186, -370, 372, 740, 0), '#FFFBF0', { shadow: 0, edge: 0 }); K.label('INSIGHTS', 0, -300, 46);
        retention(-160, -230, 320, 260, seg(lt, d * 0.3, d * 0.8), 0.3, 0);
        K.label('SENDS', 0, 120, 54, P.crimson); line([[-120, 175], [120, 175]], P.ink, 8); K.label('REACH', 0, 235, 54); });
    } });
    add({ id: 'S07b', at: mid, cam: [540, 960], zoom: 0.16, note: '10 viewer avatars, 2 of them send gold planes: SENT ÷ SAW ribbon', draw(lt, d, t) {
      dayPage(12);
      K.slip('SAW IT', 540, 260, R2(seg(lt, 0.02, 0.15)), -0.03, 60);
      for (let k = 0; k < 10; k++) { const x = 170 + (k % 5) * 185, y = 560 + Math.floor(k / 5) * 240; const hot = k === 2 || k === 7;
        face(x, y, 0.95 * R2(seg(lt, d * (0.05 + k * 0.025), d * (0.15 + k * 0.025))), hot && lt > d * 0.45 ? P.gold : P.stone);
        if (hot) plane(x + 40, y - 120 - 40 * eo(seg(lt, d * 0.45, d * 0.65)), 0.55 * R2(seg(lt, d * 0.45, d * 0.58)), -0.3, P.gold); }
      K.slip('SENT IT', 540, 1120, R2(seg(lt, d * 0.5, d * 0.62)), 0.03, 60);
      K.ribbon('SENT ÷ SAW', 540, 1420, R2(seg(lt, d * 0.62, d * 0.85)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d7 * 0.45 * 0.25, 'pop', { gain: 0.5 }); cue(st + d7 * 0.45 * 0.5, 'slide', { gain: 0.4, dur: 0.6 }); cue(mid, 'whoosh'); cue(mid + d7 * 0.55 * 0.48, 'zip', { gain: 0.5 }); cue(mid + d7 * 0.55 * 0.65, 'slam', { gain: 0.8 }); }

  // 8 · craziest: Mosseri says for a new creator it's one of the most important numbers
  { const st = cs(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip, INSTAGRAM HEAD bubble, a new-creator figure holding a gold plane up like a trophy: #1 NUMBER', draw(lt, d, t) {
      nightPage(13);
      K.slip('CRAZIEST PART', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      K.slip('INSTAGRAM HEAD', 540, 380, R2(seg(lt, d * 0.1, d * 0.25)), 0.03, 52);
      bubble('new creator?', 120, 560, R2(seg(lt, d * 0.2, d * 0.35)), false, 64);
      bubble('watch this one', 960, 720, R2(seg(lt, d * 0.35, d * 0.5)), true, 60);
      person({ x: 360, y: 1580, h: 600, arm: 150, top: M.tee, phone: false });
      plane(560, 980 - 20 * Math.sin(t * 3), 1.2 * R2(seg(lt, d * 0.45, d * 0.6)), -0.2, P.gold);
      K.ribbon('TOP NUMBER', 700, 1300, R2(seg(lt, d * 0.65, d * 0.9)), 80);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(8) * 0.25, 'bubbles', { gain: 0.4, dur: 0.3 }); cue(st + len(8) * 0.4, 'bubbles', { gain: 0.4, dur: 0.3 }); cue(st + len(8) * 0.5, 'sparkle', { gain: 0.5 }); cue(st + len(8) * 0.68, 'slam', { gain: 0.8 }); }

  // 9 · step 1: make reels that remind people of a friend (five budget spots in Jaipur)
  { const st = cs(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '1 REMIND OF A FRIEND card, reel card "5 BUDGET SPOTS" with a thought bubble showing a friend', draw(lt, d, t) {
      dayPage(14);
      rankCard(1, 'THINK OF A FRIEND', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.02, 760);
      gate(400, 1250, 0.75 * R2(seg(lt, d * 0.1, d * 0.25)));
      K.slip('5 BUDGET SPOTS', 400, 1350, R2(seg(lt, d * 0.25, d * 0.4)), -0.03, 56);
      const s = R2(seg(lt, d * 0.5, d * 0.65)); if (s > 0) { ctx.save(); ctx.translate(800, 700); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 200, 160, 0, 0, TAU); }, '#FFFBF0'); circle(-160, 200, 28, '#FFFBF0'); circle(-200, 260, 16, '#FFFBF0'); ctx.restore(); face(800, 720, 1.4 * s, P.green); }
      K.slip('"my friend!"', 800, 960, R2(seg(lt, d * 0.65, d * 0.8)), 0.03, 52);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(9) * 0.3, 'pop', { gain: 0.5 }); cue(st + len(9) * 0.55, 'bubbles', { gain: 0.4, dur: 0.4 }); cue(st + len(9) * 0.7, 'sparkle', { gain: 0.5 }); }

  // 10 · step 2: say it at the end: send this to the friend you want to go with
  { const st = cs(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: '2 ASK FOR THE SEND card, last frame of the reel shows "SEND TO YOUR TRIP BUDDY", a plane flies off', draw(lt, d, t) {
      nightPage(15);
      rankCard(2, 'ASK FOR THE SEND', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.02, 720);
      phoneBig(420, 980, 1.05 * R2(seg(lt, 0.05, 0.2)), -0.03, () => { cut(P_rr(-186, -370, 372, 740, 0), P.sea, { shadow: 0, edge: 0 }); K.label('THE END', 0, -250, 40, '#FFFBF0');
        const s = R2(seg(lt, d * 0.3, d * 0.45)); if (s > 0) { ctx.save(); ctx.scale(s, s); cut(P_rr(-160, -120, 320, 240, 16), '#FFFBF0'); K.label('SEND TO', 0, -50, 46, P.ink); K.label('TRIP BUDDY', 0, 30, 44, P.crimson); ctx.restore(); } });
      const f = eio(seg(lt, d * 0.55, d * 0.9)); plane(lerp(600, 900, f), lerp(1100, 560, f), R2(seg(lt, d * 0.5, d * 0.6)), -0.5, P.gold);
      face(900, 1400, R2(seg(lt, d * 0.75, d * 0.88)), P.green);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + len(10) * 0.35, 'pop', { gain: 0.6 }); cue(st + len(10) * 0.6, 'zip', { gain: 0.6 }); cue(st + len(10) * 0.82, 'plop', { gain: 0.5 }); }

  // 11 · loop: likes for followers, sends for new people (back to beat-0 door)
  { const st = cs(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: 'split: heart + blue followers | gold plane + the beat-0 door now full of new people', draw(lt, d, t) {
      room(1);
      line([[540, 420], [540, 1500]], 'rgba(62,44,30,0.35)', 6);
      heart(270, 700, 1.3 * R2(seg(lt, 0.02, 0.18)));
      for (let k = 0; k < 3; k++) face(170 + k * 100, 1050, 0.7 * R2(seg(lt, d * (0.1 + k * 0.04), d * (0.2 + k * 0.04))), P.royal);
      K.slip('FOLLOWERS', 270, 1250, R2(seg(lt, d * 0.15, d * 0.3)), -0.04, 48);
      plane(810, 700, 1.2 * R2(seg(lt, d * 0.4, d * 0.55)), -0.2, P.gold);
      for (let k = 0; k < 5; k++) face(680 + (k % 3) * 130, 1000 + Math.floor(k / 3) * 140, 0.7 * R2(seg(lt, d * (0.5 + k * 0.04), d * (0.6 + k * 0.04))), P.stoneDark);
      K.slip('NEW PEOPLE', 810, 1330, R2(seg(lt, d * 0.55, d * 0.7)), 0.04, 48);
      K.ribbon('SENDS WIN', 540, 300, R2(seg(lt, d * 0.7, d * 0.95)), 96);
    } });
    cue(st, 'whoosh'); cue(st + len(11) * 0.1, 'pop', { gain: 0.6 }); cue(st + len(11) * 0.45, 'zip', { gain: 0.5 }); cue(st + len(11) * 0.72, 'slam', { gain: 0.8 }); }

  // 12 · follow + send to the friend who only counts likes
  { const st = cs(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, a friend staring at a heart counter, a gold plane flies to them, handle slip', draw(lt, d, t) {
      dayPage(20); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 40, dir: -1, top: P.forest, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      heart(330, 1250, 1.0 * R2(seg(lt, d * 0.3, d * 0.45)));
      const f = eio(seg(lt, d * 0.45, d * 0.8)); plane(lerp(150, 620, f), lerp(1100, 1000, f) - Math.sin(f * Math.PI) * 120, 0.8 * R2(seg(lt, d * 0.4, d * 0.5)), -0.1, P.gold);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(12) * 0.5, 'zip', { gain: 0.4 }); cue(st + len(12) * 0.8, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
