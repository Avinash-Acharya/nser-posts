// 16 Dec 7pm: INSTAGRAM STORIES LINKS: SENDING FOLLOWERS TO YOUR SHOP OR WEBSITE. Paper style.
// Facts (opened 15 Dec 2026): Instagram blog "Expanding Sharing Links in Stories to Everyone" (27 Oct 2021): "Today, we're
// expanding the ability to add links in Stories to all accounts"; earlier "limited to verified accounts or those with a certain
// number of followers"; "new accounts and accounts that repeatedly share things like hate speech and misinformation, or other
// content that violates our Community Guidelines will not have access to the Link sticker"; how to add: sticker tool -> "Link"
// sticker -> paste link -> "Done"; tapping the sticker shows "color variations"; Instagram wants it "clear what someone will
// see when they tap your link". Engadget (27 Oct 2021): swipe-up "was only available to verified accounts or those with at
// least 10,000 followers".
// The Jaipur jewellery seller and the new collection are our own example. No logos, no real brands, faceless figures.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, bigMark, rankCard, strike, pin, coins, hand, magnifier } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

const PAPER = '#FFFBF0';
/** the link sticker: a rounded white pill with a chain mark and a word; col = pill colour */
function linkSticker(x, y, sc, word = 'SHOP', col = PAPER, ink = P.royal) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.font = '700 46px Caladea';
  const w = ctx.measureText(word).width + 130; cut(P_rr(-w / 2, -42, w, 84, 42), col, { shadow: 0.6, edge: 3 });
  ctx.save(); ctx.translate(-w / 2 + 48, 0); ctx.rotate(-0.6); ctx.lineWidth = 9; ctx.strokeStyle = ink; for (const k of [-1, 1]) { rr(k * 12 - 20, -11, 40, 22, 11); ctx.stroke(); } ctx.restore();
  ctx.fillStyle = ink; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(word, -w / 2 + 88, 3); ctx.restore(); }
/** a story on the phone screen (inner of phoneBig): coloured picture + progress bars; jew = draw a necklace */
function storyInner(col, jew = false) { return () => { cut(P_rr(-186, -370, 372, 740, 0), col, { shadow: 0, edge: 0 });
  for (let k = 0; k < 3; k++) { rr(-160 + k * 110, -350, 100, 8, 4); ctx.fillStyle = 'rgba(255,251,240,0.85)'; ctx.fill(); }
  if (jew) necklace(0, -60, 0.8); else circle(0, -40, 100, 'rgba(255,251,240,0.35)'); }; }
/** a necklace: arc of beads with a crimson pendant */
function necklace(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i <= 14; i++) { const a = Math.PI * 0.1 + Math.PI * 0.8 * i / 14; circle(Math.cos(a) * 150, Math.sin(a) * 120 - 60, 16, P.gold); }
  cut(P_poly([[0, 40], [36, 90], [0, 150], [-36, 90]]), P.crimson, { shadow: 0.5, edge: 3 }); ctx.restore(); }
/** a little shop front with an awning */
function shop(x, y, s, word = 'SHOP') { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-260, -300, 520, 400, 10), PAPER, { shadow: 0.8, edge: 5 });
  for (let k = 0; k < 6; k++) cut(P_poly([[-280 + k * 93, -360], [-187 + k * 93, -360], [-187 + k * 93, -270], [-280 + k * 93, -270]]), k % 2 ? PAPER : P.crimson, { shadow: 0.2, edge: 2 });
  cut(P_rr(-60, -160, 120, 260, 8), P.royal, { shadow: 0.3, edge: 3 }); cut(P_rr(-220, -180, 120, 110, 8), P.sea, { shadow: 0, edge: 3 }); cut(P_rr(100, -180, 120, 110, 8), P.sea, { shadow: 0, edge: 3 });
  K.label(word, 0, -410, 56, P.ink); ctx.restore(); }
/** a verified badge */
function badge(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath();
  for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, r = i % 2 ? 92 : 110; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fillStyle = P.royal; ctx.fill();
  ctx.lineWidth = 18; ctx.strokeStyle = PAPER; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(-10, 32); ctx.lineTo(45, -30); ctx.stroke(); ctx.restore(); }
/** a padlock */
function lock(x, y, s, open = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 22; ctx.strokeStyle = P.ink; ctx.beginPath(); ctx.arc(0, -40 - 40 * open, 50, Math.PI, 0); ctx.stroke();
  cut(P_rr(-80, -40, 160, 130, 18), P.gold, { shadow: 0.6, edge: 4 }); circle(0, 15, 16, P.ink); ctx.restore(); }
/** a paper plane (send) */
function plane(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_poly([[-120, 10], [130, -70], [-30, 60]]), PAPER, { shadow: 0.6, edge: 4 }); cut(P_poly([[-30, 60], [130, -70], [-10, 110]]), P.stone, { shadow: 0.3, edge: 3 }); ctx.restore(); }
/** an eye (views) */
function eye(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(-120, 0); ctx.quadraticCurveTo(0, -110, 120, 0); ctx.quadraticCurveTo(0, 110, -120, 0); ctx.closePath(); }, PAPER, { shadow: 0.6, edge: 4 });
  circle(0, 0, 44, P.royal); circle(0, 0, 20, P.ink); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · your stories get views, but nobody reaches your shop?
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.12, note: 'a phone with a story; eyes pop around it: VIEWS ribbon', draw(lt, d, t) {
      room(2);
      phoneBig(540, 880, 0.95 * R2(seg(lt, 0.02, 0.15)), -0.03, storyInner(P.sea));
      [[220, 520], [860, 640], [200, 1150], [870, 1200]].forEach(([x, y], k) => eye(x, y, 0.75 * R2(seg(lt, d * (0.15 + k * 0.1), d * (0.27 + k * 0.1)))));
      K.ribbon('VIEWS', 540, 1560, R2(seg(lt, d * 0.6, d * 0.85)), 130);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.18, note: 'an empty shop front, a big crimson 0: NOBODY REACHES IT', draw(lt, d, t) {
      nightPage(3); ground(1400);
      shop(540, 1180, 1.05 * R2(seg(lt, 0.02, 0.18)));
      bigMark('0', 860, 520, R2(seg(lt, d * 0.3, d * 0.42)), 0.08, P.crimson, 260);
      K.ribbon('0 VISITORS?', 540, 1600, R2(seg(lt, d * 0.5, d * 0.8)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.2, 0.3, 0.4, 0.5].forEach((a) => cue(st + d0 * 0.5 * a, 'pop', { gain: 0.45 })); cue(st + d0 * 0.5 * 0.75, 'slam', { gain: 0.7 });
    cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.12, 'thud', { gain: 0.6 }); cue(mid + d0 * 0.5 * 0.38, 'tock', { gain: 0.8 }); cue(mid + d0 * 0.5 * 0.7, 'slam', { gain: 0.8 }); }

  // 1 · simply put: the link sticker is a button; tap it, your shop opens
  { const st = cs(1), d1 = len(1), mid = st + d1 * 0.5;
    add({ id: 'S01a', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip; a story with a white link sticker SHOP on it; a hand taps it', draw(lt, d, t) {
      dayPage(5);
      K.slip('SIMPLY PUT', 540, 200, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      phoneBig(540, 940, 1.0 * R2(seg(lt, d * 0.05, d * 0.18)), 0, storyInner(P.forest));
      const sp = R2(seg(lt, d * 0.3, d * 0.42)) * (1 - 0.1 * Math.max(0, Math.sin(seg(lt, d * 0.7, d * 0.85) * Math.PI)));
      linkSticker(540, 1080, sp * 1.2);
      hand(640, lerp(1500, 1180, eo(seg(lt, d * 0.55, d * 0.72))), 0.8 * R2(seg(lt, d * 0.5, d * 0.6)), -0.2, true);
      K.ribbon('LINK STICKER', 540, 1620, R2(seg(lt, d * 0.6, d * 0.85)), 100);
    } });
    add({ id: 'S01b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a dashed route flies from the phone to a shop front: TAP = SHOP OPENS', draw(lt, d, t) {
      room(6); ground(1450);
      phoneBig(230, 900, 0.55 * R2(seg(lt, 0.02, 0.15)), -0.06, storyInner(P.forest));
      K.dashedRoute([[300, 760], [520, 560], [700, 700]], eio(seg(lt, d * 0.15, d * 0.5)));
      shop(770, 1250, 0.8 * R2(seg(lt, d * 0.4, d * 0.55)));
      K.ribbon('TAP = OPENS', 540, 1620, R2(seg(lt, d * 0.6, d * 0.85)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d1 * 0.5 * 0.35, 'pop', { gain: 0.7 }); cue(st + d1 * 0.5 * 0.75, 'tock', { gain: 0.8 });
    cue(mid, 'whoosh'); cue(mid + d1 * 0.5 * 0.15, 'zip', { gain: 0.6, dur: 0.6 }); cue(mid + d1 * 0.5 * 0.48, 'pop', { gain: 0.7 }); cue(mid + d1 * 0.5 * 0.75, 'slam', { gain: 0.8 }); }

  // 2 · earlier swipe-up only for verified or 10,000-follower accounts
  { const st = cs(2), d2 = len(2), mid = st + d2 * 0.5;
    add({ id: 'S02a', at: st, cam: [540, 960], zoom: 0.14, note: 'EARLIER slip; a phone with a SWIPE UP arrow; a gold padlock clamps on', draw(lt, d, t) {
      nightPage(7);
      K.slip('EARLIER', 540, 220, R2(seg(lt, 0.02, 0.18)), -0.03, 70);
      phoneBig(540, 920, 0.9 * R2(seg(lt, d * 0.05, d * 0.18)), 0.03, storyInner(P.wine));
      const a = R2(seg(lt, d * 0.2, d * 0.32)); if (a > 0) { ctx.save(); ctx.translate(540, 1050 - 30 * Math.sin(t * 5)); ctx.scale(a, a); cut(P_poly([[-70, 0], [0, -90], [70, 0], [30, 0], [30, 80], [-30, 80], [-30, 0]]), PAPER, { shadow: 0.5, edge: 3 }); ctx.restore(); }
      lock(540, 700, 1.1 * R2(seg(lt, d * 0.5, d * 0.62)));
      K.ribbon('SWIPE UP', 540, 1560, R2(seg(lt, d * 0.3, d * 0.6)), 120);
    } });
    add({ id: 'S02b', at: mid, cam: [540, 960], zoom: 0.18, note: 'only two keys: a blue verified badge OR a gold 10K mark', draw(lt, d, t) {
      room(8);
      K.slip('ONLY FOR', 540, 260, R2(seg(lt, 0.02, 0.18)), -0.03, 70);
      badge(280, 860, 1.3 * R2(seg(lt, d * 0.12, d * 0.27)));
      K.slip('VERIFIED', 280, 1080, R2(seg(lt, d * 0.2, d * 0.32)), -0.03, 58);
      K.slip('OR', 540, 860, R2(seg(lt, d * 0.35, d * 0.45)), 0, 60);
      bigMark('10K', 790, 880, R2(seg(lt, d * 0.45, d * 0.58)), 0.06, P.gold, 200);
      K.slip('FOLLOWERS', 790, 1080, R2(seg(lt, d * 0.55, d * 0.67)), 0.03, 58);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d2 * 0.5 * 0.25, 'zip', { gain: 0.5 }); cue(st + d2 * 0.5 * 0.56, 'tock', { gain: 1 });
    cue(mid, 'whoosh'); cue(mid + d2 * 0.5 * 0.2, 'pop', { gain: 0.6 }); cue(mid + d2 * 0.5 * 0.4, 'pop', { gain: 0.4 }); cue(mid + d2 * 0.5 * 0.52, 'thud', { gain: 0.9 }); }

  // 3 · Oct 2021: Instagram opened links in stories to all accounts
  { const st = cs(3), d3 = len(3);
    add({ id: 'S03', at: st, cam: [540, 960], zoom: 0.14, note: 'gold OCT 2021 timeline marker; the padlock springs open; a crowd of small figures each with a link sticker: ALL ACCOUNTS', draw(lt, d, t) {
      dayPage(9); ground(1450);
      K.timeline(['EARLIER', '2021'], 140, 320, 800, seg(lt, 0.02, 0.3), 1);
      bigMark('OCT 2021', 540, 560, R2(seg(lt, d * 0.2, d * 0.32)), -0.04, P.gold, 140);
      lock(540, 820, 0.9 * R2(seg(lt, d * 0.25, d * 0.35)), eo(seg(lt, d * 0.38, d * 0.48)));
      [150, 330, 510, 690, 870].forEach((x, k) => { const p = R2(seg(lt, d * (0.45 + k * 0.05), d * (0.55 + k * 0.05))); if (p > 0) { person({ x, y: 1450, h: 360 * p, arm: 60, top: [P.crimson, P.royal, P.green, P.wine, P.forest][k], dir: k % 2 ? -1 : 1 }); linkSticker(x, 1020, 0.55 * p, 'LINK'); } });
      K.ribbon('ALL ACCOUNTS', 540, 1620, R2(seg(lt, d * 0.7, d * 0.92)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slide', { gain: 0.5, dur: 0.5 }); cue(st + d3 * 0.26, 'thud', { gain: 0.7 }); cue(st + d3 * 0.42, 'zip', { gain: 0.7 }); [0.5, 0.55, 0.6, 0.65, 0.7].forEach((a) => cue(st + d3 * a, 'pop', { gain: 0.4 })); cue(st + d3 * 0.85, 'slam', { gain: 0.8 }); }

  // 4 · you: you sell handmade jewellery in Jaipur, new collection today
  { const st = cs(4), d4 = len(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.14, note: 'YOU + JAIPUR slips; a maker figure at a table holds up a gold necklace; NEW COLLECTION ribbon', draw(lt, d, t) {
      dayPage(10); ground(1450);
      K.slip('YOU', 280, 220, R2(seg(lt, 0.02, 0.18)), -0.03, 70); K.slip('JAIPUR', 760, 240, R2(seg(lt, d * 0.1, d * 0.22)), 0.04, 64);
      person({ x: 280, y: 1450, h: 640, arm: 130, top: P.wine });
      cut(P_rr(470, 1180, 520, 40, 10), '#8C5E3C', { shadow: 0.6, edge: 3 }); cut(P_rr(500, 1220, 30, 230, 8), '#6E4A2E', { shadow: 0.3, edge: 2 }); cut(P_rr(930, 1220, 30, 230, 8), '#6E4A2E', { shadow: 0.3, edge: 2 });
      necklace(730, 800 + 10 * Math.sin(t * 3), 1.1 * R2(seg(lt, d * 0.2, d * 0.35)));
      [[580, 1140], [700, 1140], [820, 1140]].forEach(([x, y], k) => circle(x, y, 26 * R2(seg(lt, d * (0.35 + k * 0.05), d * (0.45 + k * 0.05))), [P.gold, P.crimson, P.sea][k]));
      K.ribbon('NEW COLLECTION', 540, 1620, R2(seg(lt, d * 0.6, d * 0.85)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d4 * 0.3, 'sparkle', { gain: 0.5 }); [0.4, 0.45, 0.5].forEach((a) => cue(st + d4 * a, 'pop', { gain: 0.4 })); cue(st + d4 * 0.75, 'slam', { gain: 0.8 }); }

  // 5 · story says link in bio, viewer has to go to your profile first
  { const st = cs(5), d5 = len(5), mid = st + d5 * 0.5;
    add({ id: 'S05a', at: st, cam: [540, 960], zoom: 0.14, note: 'the story shows the necklace and a LINK IN BIO slip; a grey ? viewer figure shrugs', draw(lt, d, t) {
      room(11);
      phoneBig(620, 880, 0.95 * R2(seg(lt, 0.02, 0.15)), 0.03, storyInner(P.sea, true));
      K.slip('LINK IN BIO', 620, 1120, R2(seg(lt, d * 0.2, d * 0.32)), -0.04, 54);
      person({ x: 190, y: 1450, h: 500, arm: 30, top: P.stoneDark });
      bigMark('?', 190, 800, R2(seg(lt, d * 0.45, d * 0.56)), -0.1, P.crimson, 180);
      K.ribbon('LINK IN BIO', 540, 1620, R2(seg(lt, d * 0.6, d * 0.85)), 110);
    } });
    add({ id: 'S05b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a long dashed detour: STORY -> PROFILE -> BIO -> SHOP, each step a slip; EXTRA STEPS ribbon', draw(lt, d, t) {
      nightPage(12);
      const pts = [[200, 500], [820, 700], [260, 1000], [820, 1280]]; K.dashedRoute(pts, eio(seg(lt, d * 0.05, d * 0.7)));
      ['STORY', 'PROFILE', 'BIO', 'SHOP'].forEach((w, k) => K.slip(w, pts[k][0], pts[k][1], R2(seg(lt, d * (0.05 + k * 0.17), d * (0.15 + k * 0.17))), (k % 2 ? 0.04 : -0.04), 58));
      K.ribbon('EXTRA STEPS', 540, 1600, R2(seg(lt, d * 0.7, d * 0.92)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d5 * 0.5 * 0.26, 'pop', { gain: 0.6 }); cue(st + d5 * 0.5 * 0.5, 'tock', { gain: 0.6 }); cue(st + d5 * 0.5 * 0.75, 'slam', { gain: 0.7 });
    cue(mid, 'whoosh'); [0.1, 0.27, 0.44, 0.61].forEach((a) => cue(mid + d5 * 0.5 * a, 'pop', { gain: 0.5 })); cue(mid + d5 * 0.5 * 0.8, 'slam', { gain: 0.7 }); }

  // 6 · game changer: make story, sticker tool, link sticker, paste, done
  { const st = cs(6), d6 = len(6), mid = st + d6 * 0.5;
    add({ id: 'S06a', at: st, cam: [540, 960], zoom: 0.14, note: 'GAME CHANGER slip; a phone: the sticker tray slides up, the LINK tile is circled', draw(lt, d, t) {
      dayPage(13);
      K.slip('GAME CHANGER', 540, 200, R2(seg(lt, 0.02, 0.2)), -0.03, 66);
      const tray = eo(seg(lt, d * 0.2, d * 0.45)), pick = seg(lt, d * 0.55, d * 0.7);
      phoneBig(540, 960, 1.0 * R2(seg(lt, d * 0.05, d * 0.18)), 0, () => { storyInner(P.sea, true)();
        if (tray > 0) { cut(P_rr(-186, 370 - 440 * tray, 372, 440, 30), 'rgba(31,29,26,0.88)', { shadow: 0, edge: 0 });
          ['POLL', 'LINK', 'GIF', 'MUSIC'].forEach((w, k) => { const x = -90 + (k % 2) * 180, y = 370 - 440 * tray + 110 + Math.floor(k / 2) * 150; cut(P_rr(x - 75, y - 45, 150, 90, 20), w === 'LINK' && pick > 0 ? P.gold : PAPER, { shadow: 0, edge: 0 }); K.label(w, x, y + 2, 34, P.ink); }); } });
      K.ribbon('STICKER TOOL', 540, 1620, R2(seg(lt, d * 0.3, d * 0.6)), 110);
    } });
    add({ id: 'S06b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a URL slip pastes into a box, DONE bubble, the link sticker lands on the story: 4 TAPS', draw(lt, d, t) {
      room(14);
      phoneBig(540, 900, 1.0 * R2(seg(lt, 0.02, 0.12)), 0, storyInner(P.sea, true));
      K.slip('PASTE LINK', 540, 380, R2(seg(lt, d * 0.08, d * 0.2)), -0.03, 60);
      bubble('DONE', 560, 560, R2(seg(lt, d * 0.3, d * 0.42)), false, 60);
      linkSticker(540, 1100, 1.2 * R2(seg(lt, d * 0.45, d * 0.58)), 'NEW DROP');
      K.ribbon('4 TAPS', 540, 1620, R2(seg(lt, d * 0.6, d * 0.85)), 130);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d6 * 0.5 * 0.2, 'slide', { gain: 0.6, dur: 0.5 }); cue(st + d6 * 0.5 * 0.58, 'tock', { gain: 0.8 });
    cue(mid, 'whoosh'); cue(mid + d6 * 0.5 * 0.12, 'pop', { gain: 0.6 }); cue(mid + d6 * 0.5 * 0.35, 'pop', { gain: 0.6 }); cue(mid + d6 * 0.5 * 0.5, 'thud', { gain: 0.8 }); cue(mid + d6 * 0.5 * 0.75, 'slam', { gain: 0.8 }); }

  // 7 · craziest: new accounts and repeat rule breakers don't get it
  { const st = cs(7), d7 = len(7), mid = st + d7 * 0.5;
    add({ id: 'S07a', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip; a tiny fresh figure with a NEW tag; the link sticker floats past it, crossed', draw(lt, d, t) {
      nightPage(15); ground(1450);
      K.slip('CRAZIEST PART', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      person({ x: 330, y: 1450, h: 480, arm: 80, top: P.sea });
      K.slip('NEW ACCOUNT', 330, 820, R2(seg(lt, d * 0.2, d * 0.32)), -0.04, 54);
      linkSticker(760, 1000, 1.1 * R2(seg(lt, d * 0.35, d * 0.47)));
      strike(600, 1000, 320, seg(lt, d * 0.55, d * 0.65));
      K.ribbon('NO STICKER', 540, 1620, R2(seg(lt, d * 0.65, d * 0.88)), 110);
    } });
    add({ id: 'S07b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a figure stacked with three crimson rule-break cards (strike 1 2 3): no sticker; RULE BREAKERS ribbon', draw(lt, d, t) {
      room(16); ground(1450);
      person({ x: 300, y: 1450, h: 560, arm: 30, top: P.ink });
      ['1', '2', '3'].forEach((n, k) => { const p = R2(seg(lt, d * (0.08 + k * 0.12), d * (0.2 + k * 0.12))); if (p > 0) { ctx.save(); ctx.translate(680 + k * 60, 620 + k * 160); ctx.rotate(-0.1 + k * 0.08); ctx.scale(p, p); cut(P_rr(-120, -70, 240, 140, 14), P.crimson, { shadow: 0.6, edge: 4 }); K.label('RULE ' + n, 0, 4, 46, PAPER); ctx.restore(); } });
      lock(300, 760, 0.9 * R2(seg(lt, d * 0.5, d * 0.6)));
      K.ribbon('RULE BREAKERS', 540, 1620, R2(seg(lt, d * 0.6, d * 0.85)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d7 * 0.5 * 0.26, 'pop', { gain: 0.5 }); cue(st + d7 * 0.5 * 0.42, 'pop', { gain: 0.6 }); cue(st + d7 * 0.5 * 0.6, 'zip', { gain: 0.7 });
    cue(mid, 'whoosh'); [0.14, 0.26, 0.38].forEach((a) => cue(mid + d7 * 0.5 * a, 'thud', { gain: 0.6 })); cue(mid + d7 * 0.5 * 0.56, 'tock', { gain: 0.9 }); cue(mid + d7 * 0.5 * 0.8, 'slam', { gain: 0.7 }); }

  // 8 · step 1: one link per story, straight to that product's page
  { const st = cs(8), d8 = len(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.14, note: '1 ONE LINK card; story with necklace + sticker; a straight arrow to a product page card with the same necklace', draw(lt, d, t) {
      room(18);
      rankCard(1, 'ONE LINK', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 480);
      phoneBig(270, 950, 0.6 * R2(seg(lt, d * 0.08, d * 0.2)), -0.04, storyInner(P.sea, true));
      linkSticker(270, 1110, 0.75 * R2(seg(lt, d * 0.2, d * 0.3)), 'BUY');
      const a = eio(seg(lt, d * 0.3, d * 0.55)); if (a > 0) line([[420, 950], [lerp(420, 600, a), 950]], P.crimson, 16);
      const ps = R2(seg(lt, d * 0.5, d * 0.62)); if (ps > 0) { ctx.save(); ctx.translate(800, 950); ctx.scale(ps, ps); cut(P_rr(-180, -260, 360, 520, 18), PAPER, { shadow: 0.8, edge: 4 }); necklace(0, -110, 0.6); cut(P_rr(-120, 120, 240, 70, 16), P.crimson, { shadow: 0, edge: 0 }); K.label('BUY', 0, 158, 44, PAPER); ctx.restore(); }
      K.ribbon('PRODUCT PAGE', 540, 1580, R2(seg(lt, d * 0.65, d * 0.88)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d8 * 0.15, 'pop', { gain: 0.5 }); cue(st + d8 * 0.25, 'pop', { gain: 0.6 }); cue(st + d8 * 0.4, 'zip', { gain: 0.6 }); cue(st + d8 * 0.56, 'pop', { gain: 0.7 }); cue(st + d8 * 0.8, 'slam', { gain: 0.7 }); }

  // 9 · step 2: tap the sticker to change its colour so it stands out
  { const st = cs(9), d9 = len(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '2 COLOUR card; the sticker on a pale story cycles white -> gold -> crimson as a hand taps; STANDS OUT ribbon', draw(lt, d, t) {
      dayPage(19);
      rankCard(2, 'COLOUR', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 440);
      phoneBig(540, 940, 1.0 * R2(seg(lt, d * 0.05, d * 0.18)), 0, storyInner('#EADFC6', true));
      const ph = seg(lt, d * 0.3, d * 0.75), cols = [[PAPER, P.royal], [P.gold, P.ink], [P.crimson, PAPER]], ci = Math.min(2, Math.floor(ph * 3));
      linkSticker(540, 1100, 1.2 * R2(seg(lt, d * 0.15, d * 0.27)) * (1 + 0.06 * Math.sin(ph * 3 * Math.PI)), 'SHOP', cols[ci][0], cols[ci][1]);
      hand(650, 1230, 0.7 * R2(seg(lt, d * 0.25, d * 0.35)), -0.2, true);
      K.ribbon('STANDS OUT', 540, 1620, R2(seg(lt, d * 0.7, d * 0.92)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d9 * 0.2, 'pop', { gain: 0.6 }); [0.33, 0.48, 0.63].forEach((a) => cue(st + d9 * a, 'tock', { gain: 0.6 })); cue(st + d9 * 0.85, 'slam', { gain: 0.7 }); }

  // 10 · step 3: say in the story what people get when they tap
  { const st = cs(10), d10 = len(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: '3 SAY WHY card; a SEE PRICES line on the story above the sticker; TELL THEM ribbon', draw(lt, d, t) {
      room(20);
      rankCard(3, 'SAY WHY', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 460);
      phoneBig(540, 940, 1.0 * R2(seg(lt, d * 0.05, d * 0.18)), 0, storyInner(P.forest, true));
      const tp = R2(seg(lt, d * 0.3, d * 0.42)); if (tp > 0) { ctx.save(); ctx.translate(540, 940); ctx.scale(tp, tp); cut(P_rr(-160, 60, 320, 70, 14), PAPER, { shadow: 0.4, edge: 3 }); K.label('SEE PRICES', 0, 98, 40, P.ink); ctx.restore(); }
      linkSticker(540, 1160, 1.1 * R2(seg(lt, d * 0.2, d * 0.32)), 'SHOP');
      K.ribbon('TELL THEM WHY', 540, 1620, R2(seg(lt, d * 0.6, d * 0.85)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d10 * 0.26, 'pop', { gain: 0.6 }); cue(st + d10 * 0.36, 'pop', { gain: 0.7 }); cue(st + d10 * 0.78, 'slam', { gain: 0.8 }); }

  // 11 · loop: views are already coming; now send them to the shop
  { const st = cs(11), d11 = len(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.16, note: 'back to the hook: eyes around the story, now a dashed route from the sticker to the shop, the shop door glows', draw(lt, d, t) {
      room(2); ground(1450);
      phoneBig(260, 860, 0.6 * R2(seg(lt, 0.02, 0.14)), -0.04, storyInner(P.sea, true));
      linkSticker(260, 1010, 0.7 * R2(seg(lt, d * 0.05, d * 0.15)), 'SHOP');
      [[120, 470], [400, 470]].forEach(([x, y], k) => eye(x, y, 0.5 * R2(seg(lt, d * (0.08 + k * 0.05), d * (0.18 + k * 0.05)))));
      K.dashedRoute([[360, 1010], [560, 800], [720, 900]], eio(seg(lt, d * 0.25, d * 0.6)));
      shop(780, 1300, 0.7 * R2(seg(lt, d * 0.15, d * 0.28)));
      K.ribbon('SEND THEM', 540, 1620, R2(seg(lt, d * 0.6, d * 0.85)), 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'pop', { gain: 0.6 }); cue(st + d11 * 0.25, 'zip', { gain: 0.6, dur: 0.6 }); cue(st + d11 * 0.62, 'sparkle', { gain: 0.5 }); cue(st + d11 * 0.75, 'slam', { gain: 0.9 }); }

  // 12 · follow + send to the friend who still writes "link in bio"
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
