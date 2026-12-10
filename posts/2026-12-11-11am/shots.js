// 11 Dec 11am: FAKE BRAND DMS AND SCAMS: RED FLAGS FOR INDIAN CREATORS. Paper style.
// Facts (opened 10 Dec 2026): PIB / MHA "Centre blocks over 100 websites..." (6 Dec 2023, PRID 1982936): "over 100 websites
// involved in organized investment / task based - part time job frauds" blocked; tasks like "Video Likes and Subscribe, Maps
// Rating"; small commissions first, then asked to invest more, money frozen once a larger deposit is made; report on 1930 and
// cybercrime.gov.in. Meta Help Center "Avoid scams and phishing attempts": "Don't trust messages demanding money, offering gifts
// or threatening to delete or ban your account"; genuine emails only from fb.com, facebook.com, facebookmail.com, instagram.com,
// meta.com, metamail.com; don't answer messages asking for your password. Sanchar Saathi "Beware of Fake Job Calls": warning
// signs incl. "Emails from free or non-official domains", "Request for money or bank details"; "call 1930". The brand DM is our
// own example. Faceless figures, no logos.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, laptop, coins, wallet, bigMark, rankCard, hand, magnifier, strike, gift } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

/** a centred message bubble; bad = crimson */
function mb(text, x, y, sc, bad = false, size = 46) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.font = `700 ${size}px Caladea`;
  const w = ctx.measureText(text).width + 70, h = size * 1.7; cut(P_rr(-w / 2, -h / 2, w, h, 26), bad ? P.crimson : '#FFFBF0', { shadow: 0.6, edge: 4 });
  cut(P_poly([[-w / 2 + 30, h / 2 - 4], [-w / 2 + 70, h / 2 - 4], [-w / 2 + 26, h / 2 + 30]]), bad ? P.crimson : '#FFFBF0', { shadow: 0, edge: 0 });
  K.label(text, 0, 4, size, bad ? '#FFFBF0' : P.ink); ctx.restore(); }
/** a padlock */
function lock(x, y, s, col = P.gold) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.arc(0, -90, 70, Math.PI, 0); ctx.lineWidth = 30; ctx.strokeStyle = P.stoneDark; ctx.stroke();
  cut(P_rr(-120, -90, 240, 190, 24), col, { shadow: 0.8, edge: 6 }); circle(0, -10, 20, P.ink); cut(P_rr(-8, -10, 16, 60, 6), P.ink, { shadow: 0, edge: 0 }); ctx.restore(); }
/** a big cross */
function xmark(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line([[-70, -70], [70, 70]], P.crimson, 30); line([[70, -70], [-70, 70]], P.crimson, 30); ctx.restore(); }
/** a tick */
function tick(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line([[-70, 0], [-15, 55], [80, -60]], P.forest, 30); ctx.restore(); }
/** a browser window card */
function site(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-200, -140, 400, 280, 18), '#FFFBF0', { shadow: 0.7, edge: 5 }); cut(P_rr(-200, -140, 400, 54, 18), P.stone, { shadow: 0, edge: 0 });
  [-170, -140, -110].forEach((k) => circle(k, -113, 9, P.sepia)); line([[-150, -20], [150, -20]], P.stone, 16); line([[-150, 40], [90, 40]], P.stone, 16); ctx.restore(); }
/** an envelope with a sender line */
function envelope(x, y, s, word, col = '#FFFBF0', rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-300, -170, 600, 340, 16), col, { shadow: 0.7, edge: 5 }); line([[-300, -170], [0, 30], [300, -170]], P.sepia, 8);
  K.label(word, 0, 110, 48, P.ink); ctx.restore(); }
/** a strong box (deposit) */
function safe(x, y, s, frozen = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-220, -220, 440, 440, 26), P.stoneDark, { shadow: 0.9, edge: 6 }); cut(P_rr(-180, -180, 360, 360, 18), P.stone, { shadow: 0.3, edge: 3 });
  circle(0, 0, 70, P.ink); circle(0, 0, 50, P.stoneDark); line([[0, 0], [Math.cos(frozen * 6) * 45, Math.sin(frozen * 6) * 45]], P.gold, 10);
  if (frozen > 0) { ctx.save(); ctx.globalAlpha = clamp(frozen) * 0.6; ctx.fillStyle = '#DDEBF0'; ctx.beginPath(); ctx.roundRect(-230, -230, 460, 460, 30); ctx.fill(); ctx.restore(); }
  ctx.restore(); }
/** a task card on a phone: icon + word + coin */
function task(y, word, kind, done) { cut(P_rr(-160, y - 60, 320, 120, 20), '#FFFBF0', { shadow: 0.4, edge: 3 });
  if (kind === 'heart') cut(() => { ctx.beginPath(); ctx.moveTo(-110, y + 25); ctx.bezierCurveTo(-170, y - 15, -130, y - 55, -110, y - 25); ctx.bezierCurveTo(-90, y - 55, -50, y - 15, -110, y + 25); }, P.crimson, { shadow: 0, edge: 2 });
  if (kind === 'play') { cut(P_rr(-145, y - 30, 70, 60, 14), P.crimson, { shadow: 0, edge: 2 }); cut(P_poly([[-120, y - 16], [-120, y + 16], [-92, y]]), '#FFFBF0', { shadow: 0, edge: 0 }); }
  if (kind === 'star') K.label('★', -110, y + 4, 60, P.gold);
  K.label(word, 20, y + 4, 34, P.ink); if (done > 0) { ctx.save(); ctx.globalAlpha = clamp(done); circle(125, y, 26, P.gold); K.label('₹', 125, y + 3, 30, P.ink); ctx.restore(); } }
/** a paper plane (send) */
function plane(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_poly([[-120, 10], [130, -70], [-30, 60]]), '#FFFBF0', { shadow: 0.6, edge: 4 }); cut(P_poly([[-30, 60], [130, -70], [-10, 110]]), P.stone, { shadow: 0.3, edge: 3 }); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · a brand DMs you: big deal, just open this link first? stop.
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.6;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.12, note: 'a phone with a DM from BRAND: BIG DEAL! then a crimson CLICK LINK bubble; gold DEAL stamp', draw(lt, d, t) {
      room(2);
      phoneBig(540, 900, 1.05 * R2(seg(lt, 0.02, 0.18)), -0.02, () => {
        K.label('BRAND', 0, -300, 40, P.sepia); line([[-150, -260], [150, -260]], P.stone, 4); });
      mb('BIG DEAL!', 540, 720, R2(seg(lt, d * 0.15, d * 0.3)), false, 56);
      mb('CLICK LINK', 540, 960, R2(seg(lt, d * 0.4, d * 0.55)), true, 56);
      bigMark('DEAL', 820, 360, R2(seg(lt, d * 0.25, d * 0.38)), 0.08, P.gold, 130);
      K.ribbon('BRAND DM', 540, 1650, R2(seg(lt, d * 0.6, d * 0.85)), 116);
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.18, note: 'a hand pops up flat in front of the crimson link bubble: STOP', draw(lt, d, t) {
      dayPage(3);
      mb('CLICK LINK', 540, 600, 1.2, true, 60);
      hand(540, 1050, 1.3 * R2(seg(lt, 0.02, 0.2)), 0, false);
      bigMark('STOP', 540, 1500, R2(seg(lt, d * 0.25, d * 0.45)), -0.04, P.crimson, 220);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d0 * 0.6 * 0.2, 'plop', { gain: 0.5 }); cue(st + d0 * 0.6 * 0.45, 'pop', { gain: 0.7 }); cue(st + d0 * 0.6 * 0.7, 'slam', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + 0.1, 'thud', { gain: 0.8 }); cue(mid + d0 * 0.4 * 0.35, 'slam', { gain: 0.9 }); }

  // 1 · simply put: asks for money, password or OTP = scam
  { const st = cs(1), d1 = len(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip; three items pop: coins (MONEY), a padlock (PASSWORD), an OTP slip; crimson SCAM ribbon', draw(lt, d, t) {
      room(5);
      K.slip('SIMPLY PUT', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      const a = R2(seg(lt, d * 0.12, d * 0.25)); if (a > 0) coins(240, 900, 1.1 * a, 5);
      K.slip('MONEY', 240, 1040, a, -0.04, 48);
      lock(540, 820, R2(seg(lt, d * 0.25, d * 0.38)));
      K.slip('PASSWORD', 540, 1040, R2(seg(lt, d * 0.28, d * 0.4)), 0.03, 48);
      const o = R2(seg(lt, d * 0.4, d * 0.52)); if (o > 0) { ctx.save(); ctx.translate(840, 820); ctx.scale(o, o); cut(P_rr(-130, -90, 260, 180, 20), '#FFFBF0', { shadow: 0.7, edge: 5 }); K.label('* * * *', 0, 10, 50, P.ink); ctx.restore(); }
      K.slip('OTP', 840, 1040, R2(seg(lt, d * 0.42, d * 0.54)), -0.03, 48);
      K.ribbon('= SCAM', 540, 1600, R2(seg(lt, d * 0.62, d * 0.85)), 130);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.15, 0.3, 0.45].forEach((a) => cue(st + d1 * a, 'plop', { gain: 0.5 })); cue(st + d1 * 0.7, 'slam', { gain: 0.9 }); }

  // 2 · Dec 2023: govt blocked 100+ task-fraud websites
  { const st = cs(2), d2 = len(2);
    add({ id: 'S02', at: st, cam: [540, 960], zoom: 0.14, note: 'gold DEC 2023 stamp; a grid of browser-window cards each gets a crimson X; gold 100+ ; BLOCKED ribbon', draw(lt, d, t) {
      K.parchment(6);
      bigMark('DEC 2023', 540, 260, R2(seg(lt, 0.03, 0.2)), -0.04, P.gold, 150);
      for (let k = 0; k < 6; k++) { const x = 280 + (k % 2) * 520, y = 600 + Math.floor(k / 2) * 330, s = R2(seg(lt, d * (0.1 + k * 0.05), d * (0.22 + k * 0.05)));
        site(x, y, 0.9 * s, (k % 3 - 1) * 0.04); xmark(x, y, 0.8 * R2(seg(lt, d * (0.4 + k * 0.04), d * (0.48 + k * 0.04)))); }
      { const g = R2(seg(lt, d * 0.6, d * 0.72)); if (g > 0) { ctx.save(); ctx.translate(540, 930); ctx.rotate(0.03); ctx.scale(g, g); cut(P_rr(-260, -150, 520, 300, 24), '#FFFBF0', { shadow: 0.9, edge: 6 }); ctx.restore(); } }
      bigMark('100+', 540, 930, R2(seg(lt, d * 0.62, d * 0.74)), 0.04, P.gold, 200);
      K.ribbon('BLOCKED', 540, 1620, R2(seg(lt, d * 0.7, d * 0.9)), 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'thud', { gain: 0.9 }); [0.44, 0.48, 0.52, 0.56, 0.6, 0.64].forEach((a) => cue(st + d2 * a, 'tock', { gain: 0.4 })); cue(st + d2 * 0.68, 'thud', { gain: 0.8 }); cue(st + d2 * 0.82, 'slam', { gain: 0.8 }); }

  // 3 · like videos, subscribe, rate on Maps, paid per task
  { const st = cs(3), d3 = len(3);
    add({ id: 'S03', at: st, cam: [540, 960], zoom: 0.14, note: 'a phone with three task cards LIKE / SUBSCRIBE / RATE, each gets a gold ₹ coin; PAY PER TASK', draw(lt, d, t) {
      room(8);
      K.slip('TASKS', 540, 200, R2(seg(lt, 0.02, 0.18)), -0.03, 66);
      phoneBig(540, 880, 1.1 * R2(seg(lt, 0.02, 0.18)), 0.02, () => {
        task(-200, 'LIKE', 'heart', seg(lt, d * 0.25, d * 0.32));
        task(0, 'SUBSCRIBE', 'play', seg(lt, d * 0.38, d * 0.45));
        task(200, 'RATE', 'star', seg(lt, d * 0.5, d * 0.57)); });
      K.ribbon('₹ PER TASK', 540, 1640, R2(seg(lt, d * 0.65, d * 0.88)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.28, 0.41, 0.53].forEach((a) => cue(st + d3 * a, 'coin', { gain: 0.6 })); cue(st + d3 * 0.75, 'slam', { gain: 0.7 }); }

  // 4 · you: small creator, day one a little commission really comes in
  { const st = cs(4), d4 = len(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.14, note: 'YOU slip; a creator with a phone smiles as a few gold coins drop beside: DAY 1 slip, +₹ gold', draw(lt, d, t) {
      dayPage(9); ground(1450);
      K.slip('YOU', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      person({ x: 360, y: 1450, h: 620, arm: 70, top: P.royal, glow: eo(seg(lt, d * 0.4, d * 0.7)) });
      const c = seg(lt, d * 0.35, d * 0.6); if (c > 0) coins(760, lerp(900, 1400, eob(c)), 1.0, 3);
      K.slip('DAY 1', 760, 560, R2(seg(lt, d * 0.12, d * 0.25)), 0.04, 70);
      bigMark('+₹', 760, 800, R2(seg(lt, d * 0.55, d * 0.67)), -0.05, P.gold, 140);
      K.ribbon('IT WORKS?', 540, 1680, R2(seg(lt, d * 0.68, d * 0.9)), 110);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d4 * 0.2, 'plop', { gain: 0.5 }); cue(st + d4 * 0.55, 'coin', { gain: 0.8 }); cue(st + d4 * 0.8, 'slam', { gain: 0.6 }); }

  // 5 · bigger task, deposit first; once a big amount goes in, all frozen
  { const st = cs(5), d5 = len(5), mid = st + d5 * 0.5;
    add({ id: 'S05a', at: st, cam: [540, 960], zoom: 0.12, note: 'crimson bubble DEPOSIT FIRST; a big coin stack slides into a steel safe', draw(lt, d, t) {
      room(10);
      mb('DEPOSIT FIRST', 540, 360, R2(seg(lt, 0.02, 0.2)), true, 60);
      safe(540, 1050, 1.1 * R2(seg(lt, d * 0.1, d * 0.25)));
      const f = eio(seg(lt, d * 0.35, d * 0.75)); if (f > 0 && f < 0.98) coins(lerp(180, 540, f), lerp(1200, 1050, f), 1.1 * (1 - f * 0.6), 7);
      K.ribbon('BIG AMOUNT', 540, 1650, R2(seg(lt, d * 0.6, d * 0.85)), 106);
    } });
    add({ id: 'S05b', at: mid, cam: [540, 960], zoom: 0.16, note: 'the safe ices over, a padlock snaps shut on it: crimson FROZEN', draw(lt, d, t) {
      nightPage(11);
      safe(540, 900, 1.3, seg(lt, d * 0.1, d * 0.4));
      lock(540, 560, R2(seg(lt, d * 0.3, d * 0.45)), P.crimson);
      K.ribbon('FROZEN', 540, 1600, R2(seg(lt, d * 0.5, d * 0.75)), 130);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.7 }); cue(st + d5 * 0.5 * 0.4, 'slide', { gain: 0.5, dur: 0.6 }); cue(st + d5 * 0.5 * 0.75, 'thud', { gain: 0.6 });
    cue(mid, 'whoosh'); cue(mid + d5 * 0.5 * 0.4, 'tock', { gain: 0.9 }); cue(mid + d5 * 0.5 * 0.6, 'slam', { gain: 0.9 }); }

  // 6 · game changer: Meta: don't trust messages demanding money or threatening to ban your account
  { const st = cs(6), d6 = len(6);
    add({ id: 'S06', at: st, cam: [540, 960], zoom: 0.14, note: 'GAME CHANGER slip; META SAYS card; two crimson bubbles PAY ₹ FIRST and BAN ALERT each get struck through: DON\'T TRUST', draw(lt, d, t) {
      dayPage(12);
      K.slip('GAME CHANGER', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      K.slip('META SAYS', 540, 420, R2(seg(lt, d * 0.08, d * 0.2)), 0.03, 60);
      mb('PAY ₹ FIRST', 540, 740, R2(seg(lt, d * 0.2, d * 0.32)), true, 62);
      mb('BAN ALERT!', 540, 1060, R2(seg(lt, d * 0.4, d * 0.52)), true, 62);
      strike(300, 750, 480, seg(lt, d * 0.55, d * 0.63)); strike(310, 1070, 460, seg(lt, d * 0.62, d * 0.7));
      K.ribbon("DON'T TRUST", 540, 1620, R2(seg(lt, d * 0.7, d * 0.9)), 106);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d6 * 0.25, 'pop', { gain: 0.6 }); cue(st + d6 * 0.45, 'pop', { gain: 0.6 }); cue(st + d6 * 0.6, 'zip', { gain: 0.6 }); cue(st + d6 * 0.68, 'zip', { gain: 0.6 }); cue(st + d6 * 0.82, 'slam', { gain: 0.8 }); }

  // 7 · craziest: real Meta emails come from domains like instagram.com, not Gmail
  { const st = cs(7), d7 = len(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.14, note: 'CRAZIEST PART slip; envelope @instagram.com gets a green tick; envelope @gmail.com gets a crimson X: CHECK THE DOMAIN', draw(lt, d, t) {
      room(15);
      K.slip('CRAZIEST PART', 540, 220, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      envelope(540, 620, 1.0 * R2(seg(lt, d * 0.1, d * 0.25)), '@instagram.com', '#FFFBF0', -0.03);
      tick(840, 520, R2(seg(lt, d * 0.3, d * 0.4)));
      envelope(540, 1100, 1.0 * R2(seg(lt, d * 0.45, d * 0.58)), '@gmail.com', '#F2D9C9', 0.03);
      xmark(840, 1000, R2(seg(lt, d * 0.62, d * 0.72)));
      K.ribbon('CHECK THE DOMAIN', 540, 1640, R2(seg(lt, d * 0.72, d * 0.92)), 80);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d7 * 0.2, 'plop', { gain: 0.5 }); cue(st + d7 * 0.35, 'sparkle', { gain: 0.6 }); cue(st + d7 * 0.52, 'plop', { gain: 0.5 }); cue(st + d7 * 0.67, 'thud', { gain: 0.8 }); cue(st + d7 * 0.85, 'slam', { gain: 0.7 }); }

  // 8 · step 1: check the brand's website and official email; free email = warning
  { const st = cs(8), d8 = len(8);
    add({ id: 'S08', at: st, cam: [540, 960], zoom: 0.14, note: '1 CHECK THE BRAND card; a laptop with a website, magnifier sweeps; crimson slip FREE EMAIL? = RED FLAG', draw(lt, d, t) {
      room(18);
      rankCard(1, 'CHECK THE BRAND', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 720);
      laptop(540, 880, 1.0 * R2(seg(lt, d * 0.05, d * 0.2)), () => { line([[-200, -330], [200, -330]], P.stone, 18); line([[-200, -250], [120, -250]], P.stone, 14); line([[-200, -180], [160, -180]], P.stone, 14); });
      magnifier(lerp(300, 720, eio(seg(lt, d * 0.2, d * 0.5))), 660, 0.8 * R2(seg(lt, d * 0.18, d * 0.28)));
      mb('FREE EMAIL?', 540, 1260, R2(seg(lt, d * 0.5, d * 0.62)), true, 58);
      K.ribbon('RED FLAG', 540, 1650, R2(seg(lt, d * 0.7, d * 0.9)), 120);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d8 * 0.25, 'slide', { gain: 0.4, dur: 0.6 }); cue(st + d8 * 0.55, 'pop', { gain: 0.7 }); cue(st + d8 * 0.8, 'slam', { gain: 0.8 }); }

  // 9 · step 2: never pay for a deal; never give OTP or password
  { const st = cs(9), d9 = len(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '2 NEVER PAY card; coins and a wallet snap shut with crimson X; OTP card + padlock: KEEP IT SECRET', draw(lt, d, t) {
      dayPage(19);
      rankCard(2, 'NEVER PAY', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 600);
      wallet(300, 800, 1.0 * R2(seg(lt, d * 0.05, d * 0.2)), 1 - seg(lt, d * 0.25, d * 0.4));
      xmark(300, 800, R2(seg(lt, d * 0.35, d * 0.45)));
      const o = R2(seg(lt, d * 0.45, d * 0.57)); if (o > 0) { ctx.save(); ctx.translate(770, 800); ctx.scale(o, o); cut(P_rr(-150, -100, 300, 200, 20), '#FFFBF0', { shadow: 0.7, edge: 5 }); K.label('OTP', 0, -40, 44, P.sepia); K.label('* * * *', 0, 40, 46, P.ink); ctx.restore(); }
      lock(770, 1150, R2(seg(lt, d * 0.58, d * 0.7)), P.gold);
      K.ribbon('NO OTP, NO PASSWORD', 540, 1640, R2(seg(lt, d * 0.7, d * 0.9)), 62);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d9 * 0.32, 'tock', { gain: 0.6 }); cue(st + d9 * 0.42, 'thud', { gain: 0.8 }); cue(st + d9 * 0.5, 'pop', { gain: 0.5 }); cue(st + d9 * 0.65, 'tock', { gain: 0.8 }); cue(st + d9 * 0.82, 'slam', { gain: 0.7 }); }

  // 10 · step 3: caught? call 1930 at once, or report on the cybercrime portal
  { const st = cs(10), d10 = len(10);
    add({ id: 'S10', at: st, cam: [540, 960], zoom: 0.14, note: '3 REPORT IT card; phone dialling a gold 1930 that rings; slip cybercrime.gov.in', draw(lt, d, t) {
      nightPage(20);
      rankCard(3, 'REPORT IT', 540, 240, R2(seg(lt, 0.02, 0.2)), -0.02, 600);
      phoneBig(540, 900, 0.95 * R2(seg(lt, d * 0.05, d * 0.2)), 0.03 * Math.sin(t * 30) * seg(lt, d * 0.35, d * 0.5) * (1 - seg(lt, d * 0.5, d * 0.55)), () => {
        K.label('CALLING', 0, -220, 36, P.sepia); circle(0, 220, 60, P.forest); });
      bigMark('1930', 540, 870, R2(seg(lt, d * 0.2, d * 0.32)), -0.03, P.gold, 170);
      K.slip('cybercrime.gov.in', 540, 1440, R2(seg(lt, d * 0.55, d * 0.67)), 0.02, 64);
      K.ribbon('CALL 1930', 540, 1680, R2(seg(lt, d * 0.7, d * 0.9)), 116);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); cue(st + d10 * 0.26, 'thud', { gain: 0.9 }); cue(st + d10 * 0.4, 'boing', { gain: 0.4 }); cue(st + d10 * 0.6, 'pop', { gain: 0.6 }); cue(st + d10 * 0.82, 'slam', { gain: 0.8 }); }

  // 11 · loop: a brand pays you; whoever asks you for money is not a brand
  { const st = cs(11), d11 = len(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: 'a BRAND figure slides coins to a creator (green arrow), then an arrow the other way gets a crimson X: BRANDS PAY YOU', draw(lt, d, t) {
      dayPage(1); ground(1450);
      person({ x: 230, y: 1450, h: 520, arm: 40, top: P.green, phone: false });
      person({ x: 850, y: 1450, h: 520, arm: 70, dir: -1, top: P.royal, glow: eo(seg(lt, d * 0.3, d * 0.5)) });
      K.slip('BRAND', 230, 760, R2(seg(lt, 0.02, 0.15)), -0.04, 54); K.slip('YOU', 850, 760, R2(seg(lt, 0.05, 0.18)), 0.04, 54);
      const f = eio(seg(lt, d * 0.12, d * 0.4)); if (f > 0) coins(lerp(330, 720, f), 1100 - Math.sin(f * Math.PI) * 150, 0.6, 3);
      const b = R2(seg(lt, d * 0.45, d * 0.55)); if (b > 0) { line([[700, 520], [380, 520]], P.crimson, 14 * b); cut(P_poly([[380, 480], [380, 560], [320, 520]]), P.crimson, { shadow: 0, edge: 0 }); K.label('₹?', 540, 460, 60 * b, P.crimson); }
      xmark(540, 530, R2(seg(lt, d * 0.58, d * 0.68)));
      K.ribbon('BRANDS PAY YOU', 540, 1680, R2(seg(lt, d * 0.65, d * 0.9)), 92);
    } });
    cue(st, 'whoosh'); cue(st + d11 * 0.15, 'slide', { gain: 0.5, dur: 0.6 }); cue(st + d11 * 0.4, 'coin', { gain: 0.7 }); cue(st + d11 * 0.5, 'pop', { gain: 0.5 }); cue(st + d11 * 0.62, 'thud', { gain: 0.9 }); cue(st + d11 * 0.82, 'slam', { gain: 0.9 }); }

  // 12 · follow + send to the friend who gets brand DMs every day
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
