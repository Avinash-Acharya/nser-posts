// 12 Dec 11am: REGIONAL-LANGUAGE DUBBING AND CAPTIONS: ONE REEL, MANY INDIAN LANGUAGES. Paper style.
// Facts (opened 11 Dec 2026): Meta Newsroom "Translate, Dub, and Lip Sync Your Reels Between Hindi and English" (9 Oct 2025):
// "Meta AI mimics the sound and tone of a creator's voice to translate reels"; optional lip sync; free, "accessible ... to all
// public Instagram accounts in countries where Meta AI is available"; labelled "Translated with Meta AI". Meta Newsroom "Instagram
// Empowers Creators to Go Global with Local Voice Translations and Fonts" (28 Nov 2025, updated Jan 2026): translate reels into
// "Bengali, Tamil, Telugu, Kannada, and Marathi, in addition to Hindi, English, Spanish, and Portuguese"; Edits fonts in
// "Devanagari and Bengali-Assamese scripts". YouTube Help "Use automatic captioning" (6373554): languages include Bengali, Hindi,
// Tamil, Telugu, Marathi, Kannada and more; covers Shorts; "Always review automatic captions". The Jaipur creator is our example.
// Faceless figures, no logos, no non-Latin text on screen (font has no Indic glyphs).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bigMark, rankCard, hand, magnifier, strike, indiaMap, geo, pin } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

/** a vertical reel card with a play triangle */
function vcard(x, y, s, col, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-150, -265, 300, 530, 26), col, { shadow: 0.6, edge: 5 });
  cut(P_circ(0, -30, 62), '#FFFBF0', { shadow: 0.4, edge: 3 }); cut(P_poly([[-18, -62], [-18, 2], [34, -30]]), P.crimson, { shadow: 0, edge: 0 }); ctx.restore(); }
/** sound waves coming out of (x, y); p 0..1, dir 1 = right */
function waves(x, y, s, p, t, dir = 1, col = P.ink) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); ctx.lineWidth = 14; ctx.strokeStyle = col; ctx.lineCap = 'round';
  for (let k = 0; k < 3; k++) { const a = clamp(p * 3 - k) * (0.6 + 0.4 * Math.sin(t * 6 - k)); if (a <= 0) continue; ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(0, 0, 50 + k * 45, -0.7, 0.7); ctx.stroke(); }
  ctx.restore(); }
/** a paper speaker cone */
function speaker(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-70, -45, 60, 90, 10), P.ink, { shadow: 0.5, edge: 3 }); cut(P_poly([[-14, -45], [60, -110], [60, 110], [-14, 45]]), P.ink, { shadow: 0.5, edge: 3 }); ctx.restore(); }
/** a caption bar: n grey text lines that type themselves (p 0..1) */
function capBar(x, y, w, s, p, col = '#FFFBF0') { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-w / 2, -70, w, 140, 18), 'rgba(47,42,38,0.88)', { shadow: 0.5, edge: 0 });
  const lw = (w - 80) * clamp(p); if (lw > 0) { cut(P_rr(-w / 2 + 40, -38, Math.min(lw, w - 80), 26, 13), col, { shadow: 0, edge: 0 }); const l2 = clamp(p * 2 - 1) * (w - 200); if (l2 > 0) cut(P_rr(-w / 2 + 40, 12, l2, 26, 13), col, { shadow: 0, edge: 0 }); }
  ctx.restore(); }
/** a lip-sync mouth that opens with o 0..1 */
function mouth(x, y, s, o) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 120, 30 + 60 * o, 0, 0, TAU); }, P.crimson, { shadow: 0.6, edge: 5 });
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 6, 80, 12 + 40 * o, 0, 0, TAU); }, '#5A1E1A', { shadow: 0, edge: 0 }); ctx.restore(); }
/** a "Aa" font tile */
function fontTile(x, y, s, word, col) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-180, -160, 360, 320, 26), '#FFFBF0', { shadow: 0.7, edge: 5 }); K.label('Aa', 0, -30, 150, col); K.label(word, 0, 105, 40, P.ink); ctx.restore(); }
/** a toggle switch, on 0..1 */
function toggle(x, y, s, on) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-110, -60, 220, 120, 60), on > 0.5 ? P.green : P.stone, { shadow: 0.6, edge: 5 }); cut(P_circ(lerp(-50, 50, eio(on)), 0, 48), '#FFFBF0', { shadow: 0.5, edge: 3 }); ctx.restore(); }
/** a paper plane (send) */
function plane(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_poly([[-120, 10], [130, -70], [-30, 60]]), '#FFFBF0', { shadow: 0.6, edge: 4 }); cut(P_poly([[-30, 60], [130, -70], [-10, 110]]), P.stone, { shadow: 0.3, edge: 3 }); ctx.restore(); }

// city points (geo is lon, lat -> canvas)
const JAIPUR = geo(75.8, 26.9), CHENNAI = geo(80.27, 13.08), KOLKATA = geo(88.4, 22.6), HYD = geo(78.5, 17.4), BLR = geo(77.6, 12.97), MUM = geo(72.9, 19.1);

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · your Hindi reel heard in Tamil or Telugu, in your own voice? possible now
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.12, note: 'a phone with a reel; HINDI slip; sound waves; the slip flips to TAMIL then TELUGU', draw(lt, d, t) {
      room(2);
      phoneBig(540, 880, 1.1 * R2(seg(lt, 0.02, 0.18)), -0.02, () => { cut(P_rr(-186, -370, 372, 740, 0), P.sea, { shadow: 0, edge: 0 }); person({ x: 0, y: 370, h: 460, arm: 50, top: P.wine, phone: false }); });
      waves(800, 760, 1, seg(lt, d * 0.15, d * 0.4), t, 1, P.crimson);
      const ph = lt < d * 0.45 ? 'HINDI' : lt < d * 0.7 ? 'TAMIL' : 'TELUGU';
      K.slip(ph, 540, 1440, R2(seg(lt, d * 0.1, d * 0.22)) * (1 + 0.08 * Math.sin(t * 10) * (lt > d * 0.45 ? 1 : 0)), -0.03, 90);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.18, note: 'YOUR VOICE ribbon over a speaker; gold NOW stamp', draw(lt, d, t) {
      dayPage(3);
      speaker(420, 820, 1.6 * R2(seg(lt, 0.02, 0.2))); waves(540, 820, 1.4, seg(lt, d * 0.1, d * 0.4), t, 1, P.crimson);
      K.ribbon('YOUR VOICE', 540, 1260, R2(seg(lt, d * 0.25, d * 0.5)), 116);
      bigMark('NOW', 760, 420, R2(seg(lt, d * 0.55, d * 0.72)), 0.08, P.gold, 160);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.3, 'sparkle', { gain: 0.5 }); cue(st + d0 * 0.5 * 0.9, 'plop', { gain: 0.5 });
    cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.35, 'slam', { gain: 0.7 }); cue(mid + d0 * 0.5 * 0.62, 'thud', { gain: 0.8 }); }

  // 1 · simply put: Meta AI dubs your reel into another language
  { const st = cs(1), d1 = len(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip; reel card (HINDI) -> dashed route -> reel card (TAMIL): DUBBED', draw(lt, d, t) {
      room(5);
      K.slip('SIMPLY PUT', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      vcard(270, 820, 0.85 * R2(seg(lt, d * 0.05, d * 0.18)), P.sea, -0.04); K.slip('HINDI', 270, 1140, R2(seg(lt, d * 0.1, d * 0.22)), -0.04, 54);
      K.dashedRoute([[440, 820], [540, 700], [640, 820]], seg(lt, d * 0.25, d * 0.45));
      vcard(810, 820, 0.85 * R2(seg(lt, d * 0.42, d * 0.55)), P.gold, 0.04); K.slip('TAMIL', 810, 1140, R2(seg(lt, d * 0.48, d * 0.6)), 0.04, 54);
      K.slip('META AI', 540, 560, R2(seg(lt, d * 0.3, d * 0.42)), 0.03, 50);
      K.ribbon('DUBBED', 540, 1620, R2(seg(lt, d * 0.65, d * 0.88)), 130);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d1 * 0.35, 'slide', { gain: 0.5, dur: 0.5 }); cue(st + d1 * 0.5, 'pop', { gain: 0.6 }); cue(st + d1 * 0.75, 'slam', { gain: 0.8 }); }

  // 2 · Hindi + English, now Bengali, Tamil, Telugu, Kannada, Marathi
  { const st = cs(2), d2 = len(2);
    add({ id: 'S02', at: st, cam: [540, 900], zoom: 0.1, note: 'India map; HINDI + ENGLISH slips at top; pins drop on Kolkata, Chennai, Hyderabad, Bengaluru, Mumbai with BENGALI/TAMIL/TELUGU/KANNADA/MARATHI; gold +5', draw(lt, d, t) {
      indiaMap(6);
      K.slip('HINDI', 300, 200, R2(seg(lt, 0.02, 0.12)), -0.04, 56); K.slip('ENGLISH', 760, 200, R2(seg(lt, 0.05, 0.15)), 0.04, 56);
      const pts = [[KOLKATA, 'BENGALI', 60], [CHENNAI, 'TAMIL', 160], [HYD, 'TELUGU', 160], [BLR, 'KANNADA', -170], [MUM, 'MARATHI', -150]];
      pts.forEach(([[x, y], w, dx], k) => { const a = d * (0.22 + k * 0.11); pin(x, y, R2(seg(lt, a, a + 0.25)));
        K.slip(w, clamp(x + dx, 200, 880), y - 150, R2(seg(lt, a + 0.1, a + 0.35)), (k % 2 ? 0.04 : -0.04), 40); });
      bigMark('+5', 860, 1520, R2(seg(lt, d * 0.8, d * 0.95)), -0.06, P.gold, 200);
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'pop', { gain: 0.5 }); [0.22, 0.33, 0.44, 0.55, 0.66].forEach((a) => cue(st + d2 * a, 'plop', { gain: 0.6 })); cue(st + d2 * 0.85, 'slam', { gain: 0.8 }); }

  // 3 · free, for every public Instagram account
  { const st = cs(3), d3 = len(3);
    add({ id: 'S03', at: st, cam: [540, 960], zoom: 0.16, note: 'a price tag PRICE 0, a big gold FREE stamp lands; PUBLIC slip with an open lock', draw(lt, d, t) {
      dayPage(7);
      const g = R2(seg(lt, 0.02, 0.18)); if (g > 0) { ctx.save(); ctx.translate(540, 780); ctx.rotate(-0.1); ctx.scale(g, g); cut(P_poly([[-260, -150], [200, -150], [300, 0], [200, 150], [-260, 150]]), '#FFFBF0', { shadow: 0.8, edge: 6 }); circle(190, 0, 26, P.stone); K.label('PRICE 0', -40, 10, 90, P.ink); ctx.restore(); }
      bigMark('FREE', 540, 1120, R2(seg(lt, d * 0.25, d * 0.42)), -0.08, P.gold, 220);
      K.ribbon('PUBLIC ACCOUNTS', 540, 1560, R2(seg(lt, d * 0.55, d * 0.8)), 92);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d3 * 0.35, 'thud', { gain: 0.9 }); cue(st + d3 * 0.7, 'slam', { gain: 0.7 }); }

  // 4 · you: fashion creator in Jaipur, all reels in Hindi
  { const st = cs(4), d4 = len(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.14, note: 'YOU + JAIPUR slips; a creator holding a hanger with a kurta; three reel cards behind, each tagged HINDI', draw(lt, d, t) {
      dayPage(10); ground(1450);
      K.slip('YOU', 300, 220, R2(seg(lt, 0.02, 0.18)), -0.03, 70); K.slip('JAIPUR', 760, 240, R2(seg(lt, d * 0.12, d * 0.25)), 0.04, 66);
      person({ x: 300, y: 1450, h: 620, arm: 70, top: P.crimson, phone: false });
      const hg = R2(seg(lt, d * 0.2, d * 0.35)); if (hg > 0) { ctx.save(); ctx.translate(470, 980); ctx.scale(hg, hg); line([[-60, -110], [0, -150], [60, -110]], P.ink, 10); cut(P_poly([[-90, -110], [90, -110], [120, 160], [-120, 160]]), P.gold, { shadow: 0.6, edge: 4 }); ctx.restore(); }
      [0, 1, 2].forEach((k) => { vcard(700 + k * 120, 760 + k * 40, 0.45 * R2(seg(lt, d * (0.4 + k * 0.08), d * (0.5 + k * 0.08))), [P.sea, P.wine, P.green][k], 0.06 * (k - 1)); });
      K.ribbon('ALL HINDI', 540, 1680, R2(seg(lt, d * 0.7, d * 0.92)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d4 * 0.3, 'plop', { gain: 0.5 }); [0.45, 0.53, 0.61].forEach((a) => cue(st + d4 * a, 'pop', { gain: 0.5 })); cue(st + d4 * 0.8, 'slam', { gain: 0.7 }); }

  // 5 · someone in Chennai hears your own voice in Tamil
  { const st = cs(5), d5 = len(5);
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.14, note: 'CHENNAI slip; a viewer on a sofa with a phone; waves from the phone; TAMIL bubble; gold YOUR VOICE ribbon', draw(lt, d, t) {
      room(11);
      K.slip('CHENNAI', 540, 220, R2(seg(lt, 0.02, 0.18)), -0.03, 70);
      cut(P_rr(160, 960, 760, 260, 40), P.royal, { shadow: 0.6, edge: 5 });
      person({ x: 420, y: 1300, h: 560, arm: 90, top: P.gold, phone: true, dir: 1 });
      cut(P_rr(160, 1150, 760, 160, 40), P.royal, { shadow: 0.8, edge: 6 }); cut(P_rr(130, 1050, 120, 260, 40), P.royal, { shadow: 0.6, edge: 5 }); cut(P_rr(830, 1050, 120, 260, 40), P.royal, { shadow: 0.6, edge: 5 });
      waves(560, 820, 1, seg(lt, d * 0.25, d * 0.5), t, 1, P.crimson);
      K.slip('TAMIL', 780, 700, R2(seg(lt, d * 0.4, d * 0.55)), 0.05, 70);
      K.ribbon('YOUR VOICE', 540, 1620, R2(seg(lt, d * 0.65, d * 0.88)), 116);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d5 * 0.3, 'sparkle', { gain: 0.5 }); cue(st + d5 * 0.48, 'pop', { gain: 0.6 }); cue(st + d5 * 0.8, 'slam', { gain: 0.8 }); }

  // 6 · game changer: mimics your voice and tone, optional lip sync
  { const st = cs(6), d6 = len(6), mid = st + d6 * 0.5;
    add({ id: 'S06a', at: st, cam: [540, 960], zoom: 0.14, note: 'GAME CHANGER slip; two matching sound waves (yours vs AI) side by side: SAME TONE', draw(lt, d, t) {
      nightPage(12);
      K.slip('GAME CHANGER', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      const wv = (y, col, p) => { if (p <= 0) return; ctx.lineWidth = 16; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.beginPath(); for (let x = 140; x <= 140 + 800 * p; x += 10) ctx.lineTo(x, y + Math.sin(x / 40 + t * 4) * 50 * Math.sin(x / 260)); ctx.stroke(); };
      K.slip('YOU', 540, 520, R2(seg(lt, d * 0.08, d * 0.2)), -0.03, 50); wv(700, P.edge, seg(lt, d * 0.1, d * 0.45));
      K.slip('META AI', 540, 940, R2(seg(lt, d * 0.35, d * 0.47)), 0.03, 50); wv(1120, P.gold, seg(lt, d * 0.4, d * 0.75));
      K.ribbon('SAME TONE', 540, 1560, R2(seg(lt, d * 0.7, d * 0.92)), 120);
    } });
    add({ id: 'S06b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a big paper mouth opening and closing in sync; toggle switches ON: LIP SYNC', draw(lt, d, t) {
      dayPage(13);
      mouth(540, 760, 1.4 * R2(seg(lt, 0.02, 0.2)), 0.5 + 0.5 * Math.sin(t * 12));
      toggle(540, 1150, 1.2 * R2(seg(lt, d * 0.2, d * 0.35)), seg(lt, d * 0.4, d * 0.55));
      K.slip('OPTIONAL', 820, 1150, R2(seg(lt, d * 0.45, d * 0.58)), 0.06, 40);
      K.ribbon('LIP SYNC', 540, 1560, R2(seg(lt, d * 0.6, d * 0.85)), 126);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d6 * 0.5 * 0.2, 'slide', { gain: 0.4, dur: 0.6 }); cue(st + d6 * 0.5 * 0.5, 'slide', { gain: 0.4, dur: 0.6 }); cue(st + d6 * 0.5 * 0.8, 'slam', { gain: 0.7 });
    cue(mid, 'whoosh'); cue(mid + d6 * 0.5 * 0.45, 'tock', { gain: 0.8 }); cue(mid + d6 * 0.5 * 0.7, 'slam', { gain: 0.8 }); }

  // 7 · craziest: YouTube Shorts auto captions in many languages
  { const st = cs(7), d7 = len(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip; a phone with a Short; a caption bar types itself; language slips HINDI TAMIL BENGALI pop around: AUTO CAPTIONS', draw(lt, d, t) {
      dayPage(15);
      K.slip('CRAZIEST PART', 540, 200, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      phoneBig(540, 860, 1.0 * R2(seg(lt, d * 0.05, d * 0.2)), 0.02, () => { cut(P_rr(-186, -370, 372, 740, 0), P.sea, { shadow: 0, edge: 0 }); person({ x: 0, y: 370, h: 420, arm: 40, top: P.green, phone: false });
        capBar(0, 230, 330, 1, seg(lt, d * 0.25, d * 0.55)); });
      K.slip('SHORTS', 540, 380, R2(seg(lt, d * 0.1, d * 0.22)), 0.03, 50);
      [['HINDI', 180, 700], ['TAMIL', 900, 800], ['BENGALI', 190, 1080]].forEach(([w, x, y], k) => K.slip(w, x, y, R2(seg(lt, d * (0.45 + k * 0.08), d * (0.57 + k * 0.08))), (k % 2 ? 0.06 : -0.06), 42));
      K.ribbon('AUTO CAPTIONS', 540, 1620, R2(seg(lt, d * 0.72, d * 0.92)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d7 * 0.3, 'slide', { gain: 0.5, dur: 0.8 }); [0.5, 0.58, 0.66].forEach((a) => cue(st + d7 * a, 'pop', { gain: 0.5 })); cue(st + d7 * 0.85, 'slam', { gain: 0.8 }); }

  // 8 · careful: auto captions can be wrong, check once before posting
  { const st = cs(8), d8 = len(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.16, note: 'a caption bar with one crimson wrong word; magnifier finds it; a tick lands: CHECK FIRST', draw(lt, d, t) {
      room(16);
      const g = R2(seg(lt, 0.02, 0.2)); if (g > 0) { ctx.save(); ctx.translate(540, 820); ctx.scale(g, g); cut(P_rr(-420, -110, 840, 220, 24), 'rgba(47,42,38,0.9)', { shadow: 0.7, edge: 0 });
        cut(P_rr(-370, -30, 220, 50, 25), '#FFFBF0', { shadow: 0, edge: 0 }); cut(P_rr(-120, -30, 200, 50, 25), P.crimson, { shadow: 0, edge: 0 }); cut(P_rr(110, -30, 260, 50, 25), '#FFFBF0', { shadow: 0, edge: 0 }); ctx.restore(); }
      const m = eio(seg(lt, d * 0.2, d * 0.45)); magnifier(lerp(200, 520, m), lerp(1150, 860, m), 0.9 * R2(seg(lt, d * 0.15, d * 0.25)));
      K.slip('WRONG?', 760, 560, R2(seg(lt, d * 0.4, d * 0.52)), 0.05, 60);
      const tk = R2(seg(lt, d * 0.6, d * 0.72)); if (tk > 0) { ctx.save(); ctx.translate(540, 1250); ctx.scale(tk, tk); line([[-80, 0], [-20, 60], [100, -80]], P.green, 34); ctx.restore(); }
      K.ribbon('CHECK FIRST', 540, 1600, R2(seg(lt, d * 0.7, d * 0.92)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d8 * 0.3, 'slide', { gain: 0.4, dur: 0.6 }); cue(st + d8 * 0.46, 'thud', { gain: 0.8 }); cue(st + d8 * 0.66, 'tock', { gain: 0.8 }); cue(st + d8 * 0.85, 'slam', { gain: 0.7 }); }

  // 9 · step 1: turn on Meta AI translation
  { const st = cs(9), d9 = len(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '1 TRANSLATE ON card; a phone with a toggle row; a hand flips it to green: ON', draw(lt, d, t) {
      room(18);
      rankCard(1, 'TRANSLATE', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 600);
      phoneBig(540, 900, 1.05 * R2(seg(lt, d * 0.05, d * 0.2)), 0, () => { cut(P_rr(-186, -370, 372, 740, 0), '#FFFBF0', { shadow: 0, edge: 0 });
        for (let k = 0; k < 3; k++) cut(P_rr(-150, -300 + k * 120, 180, 30, 15), P.stone, { shadow: 0, edge: 0 });
        cut(P_rr(-150, 80, 160, 36, 18), P.ink, { shadow: 0, edge: 0 }); toggle(100, 98, 0.6, seg(lt, d * 0.45, d * 0.58)); });
      hand(lerp(820, 640, eio(seg(lt, d * 0.25, d * 0.45))), lerp(1400, 1120, eio(seg(lt, d * 0.25, d * 0.45))), 0.8 * R2(seg(lt, d * 0.2, d * 0.3)), -0.3, true);
      K.ribbon('ON', 540, 1640, R2(seg(lt, d * 0.62, d * 0.85)), 150);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d9 * 0.35, 'slide', { gain: 0.4, dur: 0.4 }); cue(st + d9 * 0.52, 'tock', { gain: 0.9 }); cue(st + d9 * 0.75, 'slam', { gain: 0.8 }); }

  // 10 · step 2: local fonts in Edits (Devanagari, Bengali)
  { const st = cs(10), d10 = len(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: '2 LOCAL FONTS card; EDITS slip; two Aa tiles DEVANAGARI and BENGALI pop', draw(lt, d, t) {
      dayPage(19);
      rankCard(2, 'LOCAL FONTS', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 640);
      K.slip('EDITS APP', 540, 520, R2(seg(lt, d * 0.08, d * 0.2)), 0.03, 60);
      fontTile(300, 900, 1.0 * R2(seg(lt, d * 0.12, d * 0.27)), 'DEVANAGARI', P.crimson);
      fontTile(780, 900, 1.0 * R2(seg(lt, d * 0.27, d * 0.42)), 'BENGALI', P.royal);
      K.ribbon('YOUR SCRIPT', 540, 1600, R2(seg(lt, d * 0.68, d * 0.9)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d10 * 0.15, 'pop', { gain: 0.5 }); cue(st + d10 * 0.4, 'pop', { gain: 0.6 }); cue(st + d10 * 0.55, 'pop', { gain: 0.6 }); cue(st + d10 * 0.8, 'slam', { gain: 0.7 }); }

  // 11 · loop: one reel, many languages
  { const st = cs(11), d11 = len(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.16, note: 'one reel card in the centre, language slips fan out around it: 1 REEL', draw(lt, d, t) {
      room(1);
      vcard(540, 860, 1.0 * R2(seg(lt, 0.02, 0.2)), P.sea, 0);
      [['HINDI', 200, 520], ['TAMIL', 880, 520], ['TELUGU', 180, 1200], ['MARATHI', 890, 1200], ['BENGALI', 540, 1330]].forEach(([w, x, y], k) => K.slip(w, x, y, R2(seg(lt, d * (0.05 + k * 0.05), d * (0.2 + k * 0.05))), (k % 2 ? 0.05 : -0.05), 46));
      K.ribbon('1 REEL', 540, 1620, R2(seg(lt, d * 0.35, d * 0.6)), 140);
    } });
    cue(st, 'whoosh'); [0.08, 0.13, 0.18, 0.23, 0.28].forEach((a) => cue(st + d11 * a, 'pop', { gain: 0.5 })); cue(st + d11 * 0.45, 'slam', { gain: 0.9 }); }

  // 12 · follow + send to the friend who only posts in one language
  { const st = cs(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, a paper plane flies to a friend, handle slip', draw(lt, d, t) {
      dayPage(20); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 60, dir: -1, top: P.wine, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      const f = eio(seg(lt, d * 0.4, d * 0.8)); if (f > 0 && f < 1) plane(lerp(240, 620, f), lerp(1250, 1150, f) - Math.sin(f * Math.PI) * 120, 0.6, -0.2);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(12) * 0.5, 'zip', { gain: 0.4 }); cue(st + len(12) * 0.8, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
