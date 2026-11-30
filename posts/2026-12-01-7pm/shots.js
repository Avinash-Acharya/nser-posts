// 1 Dec 7pm: INSTAGRAM SEARCH & SEO: GET FOUND BY KEYWORDS, NOT LUCK. Paper style.
// Facts (opened 30 Nov 2026): Instagram blog, "Breaking Down How Instagram Search Works" (Adam Mosseri, 25 Aug 2021):
// "The text you enter in the search bar is by far the most important signal for Search", matched against "usernames,
// bios, captions, hashtags and places"; tips: "Use a fitting handle and profile name", "Include relevant keywords and
// locations in your bio", "put keywords and hashtags in the caption, not the comments". Social Media Today (25 Aug 2021)
// repeats the same. BestMediaInfo: public content from professional (business/creator, 18+) accounts can appear in
// Google and other search engines from 10 July 2025, opt-out in privacy settings; Tubefilter (18 Jul 2025) confirms the
// 10 July start. The just.me.21 handle and the Pune makeup artist are generic invented examples. No real person, no logos
// (Google and Instagram are named as words only).
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import * as K from './core/kit.js';
import { M, R2, dayPage, nightPage, ground, room, person, phoneBig, bubble, postCard, bigMark, rankCard, strike, magnifier, laptop } from './core/modern.js';
const { P, cut, P_rr, P_poly, P_circ } = K;

/** a search bar that types `text` as p goes 0→1 */
function searchBar(x, y, s, text, p = 1, w = 820) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-w / 2, -60, w, 120, 60), '#FFFBF0', { shadow: 0.7, edge: 5 });
  ctx.lineWidth = 9; ctx.strokeStyle = P.ink; ctx.beginPath(); ctx.arc(-w / 2 + 70, -6, 22, 0, TAU); ctx.stroke(); line([[-w / 2 + 86, 10], [-w / 2 + 104, 28]], P.ink, 9);
  const n = Math.floor(text.length * clamp(p)); ctx.font = '700 50px Caladea'; ctx.fillStyle = P.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(text.slice(0, n), -w / 2 + 130, 4);
  if (p < 1 && Math.floor(Date.now() / 1) >= 0) { const cx = -w / 2 + 130 + ctx.measureText(text.slice(0, n)).width + 6; line([[cx, -26], [cx, 30]], P.crimson, 5); }
  ctx.restore(); }
/** a profile header card: avatar, handle, name line, bio line; hl = which row glows gold (0 none, 1 handle, 2 name, 3 bio) */
function profile(x, y, s, handle, name, bio, hl = 0, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-380, -280, 760, 560, 26), '#FFFBF0');
  cut(P_circ(-250, -150, 80), P.wine, { shadow: 0.3, edge: 4 }); circle(-250, -170, 30, '#F3E9D2'); ell(-250, -100, 50, 28, '#F3E9D2');
  const rows = [[handle, -150, 52], [name, 20, 50], [bio, 140, 46]];
  rows.forEach(([txt, ry, sz], k) => { const xx = k === 0 ? -140 : -330; if (hl === k + 1) cut(P_rr(xx - 16, ry - 42, 680 - (k === 0 ? 190 : 0), 84, 14), P.gold, { shadow: 0, edge: 0 });
    ctx.font = `700 ${sz}px Caladea`; ctx.fillStyle = k === 2 && hl !== 3 ? P.sepia : P.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(txt, xx, ry + 2); });
  ctx.restore(); }
/** a paper heart */
function heart(x, y, s, col = P.crimson) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.moveTo(0, 40); ctx.bezierCurveTo(-90, -20, -45, -90, 0, -40); ctx.bezierCurveTo(45, -90, 90, -20, 0, 40); ctx.closePath(); }, col, { shadow: 0.5, edge: 4 }); ctx.restore(); }
/** a lipstick + brush (makeup props) */
function makeup(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_rr(-40, -20, 80, 160, 10), P.ink, { shadow: 0.6, edge: 3 }); cut(P_rr(-30, -90, 60, 80, 8), P.gold, { shadow: 0.3, edge: 3 }); cut(P_poly([[-26, -90], [26, -90], [26, -150], [-26, -120]]), P.crimson, { shadow: 0.3, edge: 3 });
  cut(P_rr(80, -60, 26, 220, 12), P.sepia, { shadow: 0.5, edge: 3 }); cut(P_poly([[70, -60], [116, -60], [104, -150], [82, -150]]), '#F3C9C9', { shadow: 0.3, edge: 3 }); ctx.restore(); }
/** a browser window with result rows; hit = which row is ours (gold) and its glow */
function browser(x, y, s, query, rows, hit = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-400, -420, 800, 840, 24), '#FFFBF0'); cut(P_rr(-400, -420, 800, 90, 24), P.stone, { shadow: 0, edge: 3 });
  [-350, -315, -280].forEach((cx, k) => circle(cx, -375, 12, [P.crimson, P.gold, P.green][k]));
  searchBar(0, -240, 0.85, query, 1, 820);
  for (let k = 0; k < rows; k++) { const yy = -90 + k * 160; const ours = k === 0 && hit > 0;
    if (ours) cut(P_rr(-350, yy - 55, 700, 130, 16), P.gold, { shadow: 0.4, edge: 3 });
    line([[-320, yy - 10], [ours ? 200 : 120, yy - 10]], ours ? P.ink : P.royal, 20); line([[-320, yy + 35], [260, yy + 35]], 'rgba(62,44,30,0.3)', 12); }
  ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cs = (i) => (i === 0 ? 0 : L(i) - 0.08), len = (i) => (i < T.lines.length - 1 ? L(i + 1) - 0.08 : T.dur) - cs(i);

  // 0 · people search "pune makeup artist", but you never show up. why?
  { const st = cs(0), d0 = len(0), mid = st + d0 * 0.5;
    add({ id: 'S00a', at: st, cam: [540, 960], zoom: 0.1, note: 'big phone, search bar types "pune makeup artist", results list fills (none is you)', draw(lt, d, t) {
      room(1);
      searchBar(540, 330, 1.0 * R2(seg(lt, 0.02, 0.15)), 'pune makeup artist', seg(lt, d * 0.1, d * 0.6), 900);
      phoneBig(540, 1080, 1.2 * R2(seg(lt, 0.05, 0.2)), -0.02, () => {
        for (let k = 0; k < 5; k++) { const f = R2(seg(lt, d * (0.6 + k * 0.06), d * (0.7 + k * 0.06))); if (f <= 0) continue; ctx.save(); ctx.translate(0, -260 + k * 130); ctx.scale(f, f); circle(-120, 0, 36, [P.royal, P.green, P.forest, P.sepia, P.gold][k]); line([[-60, -10], [130, -10]], P.ink, 14); line([[-60, 20], [80, 20]], 'rgba(62,44,30,0.3)', 10); ctx.restore(); } });
    } });
    add({ id: 'S00b', at: mid, cam: [540, 960], zoom: 0.16, note: 'YOU (a makeup artist with lipstick) stands outside the result list, crimson ?: NOT FOUND', draw(lt, d, t) {
      nightPage(2);
      person({ x: 330, y: 1500, h: 640, arm: 70, top: P.wine, glow: 0, phone: false });
      makeup(560, 1150, 1.1 * R2(seg(lt, d * 0.1, d * 0.25)), 0.1);
      bigMark('?', 790, 760, R2(seg(lt, d * 0.3, d * 0.45)), 0.06 * Math.sin(t * 3), P.crimson, 300);
      K.ribbon('WHERE ARE YOU?', 540, 330, R2(seg(lt, d * 0.5, d * 0.85)), 92);
    } });
    cue(st, 'whoosh'); [0.15, 0.25, 0.35, 0.45].forEach((a) => cue(st + d0 * 0.5 * a, 'tock', { gain: 0.35 })); cue(mid, 'whoosh'); cue(mid + d0 * 0.5 * 0.3, 'pop', { gain: 0.6 }); cue(mid + d0 * 0.5 * 0.55, 'slam', { gain: 0.7 }); }

  // 1 · simply put: Instagram search runs on words, like Google
  { const st = cs(1);
    add({ id: 'S01', at: st, cam: [540, 960], zoom: 0.14, note: 'SIMPLY PUT slip, word slips drop into a search bar like coins into a slot: WORDS = SEARCH', draw(lt, d, t) {
      dayPage(3);
      K.slip('SIMPLY PUT', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      searchBar(540, 1050, 1.0 * R2(seg(lt, 0.05, 0.2)), '', 1);
      ['makeup', 'pune', 'bridal'].forEach((w, k) => { const f = eio(seg(lt, d * (0.2 + k * 0.12), d * (0.45 + k * 0.12))); if (f < 0.97) K.slip(w, 300 + k * 240, lerp(560, 1030, f), R2(seg(lt, d * (0.2 + k * 0.12), d * (0.3 + k * 0.12))) * (1 - f * 0.5), (k - 1) * 0.08, 86); });
      K.slip('LIKE GOOGLE', 540, 1260, R2(seg(lt, d * 0.7, d * 0.85)), 0.03, 60);
      K.ribbon('RUNS ON WORDS', 540, 1520, R2(seg(lt, d * 0.6, d * 0.9)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.4, 0.52, 0.64].forEach((a) => cue(st + len(1) * a, 'plop', { gain: 0.5 })); cue(st + len(1) * 0.7, 'slam', { gain: 0.8 }); }

  // 2 · Instagram says the biggest signal is the words people type
  { const st = cs(2);
    add({ id: 'S02', at: st, cam: [540, 960], zoom: 0.14, note: 'INSTAGRAM SAYS slip, a hand types on a big search bar, gold #1 SIGNAL rank badge', draw(lt, d, t) {
      room(4);
      K.slip('INSTAGRAM SAYS', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      searchBar(540, 760, 1.1 * R2(seg(lt, 0.05, 0.2)), 'makeup artist', seg(lt, d * 0.15, d * 0.6), 780);
      bigMark('#1', 540, 1130, R2(seg(lt, d * 0.5, d * 0.65)), -0.03, P.gold, 300);
      K.ribbon('WHAT PEOPLE TYPE', 540, 1500, R2(seg(lt, d * 0.65, d * 0.95)), 86);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); [0.2, 0.3, 0.4, 0.5].forEach((a) => cue(st + len(2) * a, 'tock', { gain: 0.35 })); cue(st + len(2) * 0.55, 'slam', { gain: 0.8 }); }

  // 3 · it matches those words against username, bio, captions, hashtags and places
  { const st = cs(3);
    add({ id: 'S03', at: st, cam: [540, 960], zoom: 0.14, note: 'search bar at top, dashed lines run to five slips USERNAME / BIO / CAPTION / # / PLACE as each is named', draw(lt, d, t) {
      nightPage(5);
      searchBar(540, 300, 0.9 * R2(seg(lt, 0.02, 0.15)), 'makeup artist', 1, 780);
      const items = [['USERNAME', 260, 700], ['BIO', 800, 700], ['CAPTION', 260, 1030], ['#', 800, 1030], ['PLACE', 540, 1330]];
      items.forEach(([s, x, y], k) => { const a = d * (0.12 + k * 0.14); K.dashedRoute([[540, 370], [x, y - 70]], seg(lt, a, a + d * 0.1)); K.slip(s, x, y, R2(seg(lt, a + d * 0.06, a + d * 0.16)), (k % 2 ? 1 : -1) * 0.04, s === '#' ? 90 : 64); });
      K.ribbon('IT MATCHES', 540, 1600, R2(seg(lt, d * 0.8, d * 0.98)), 96);
    } });
    cue(st, 'whoosh'); [0.18, 0.32, 0.46, 0.6, 0.74].forEach((a) => cue(st + len(3) * a, 'pop', { gain: 0.5 })); cue(st + len(3) * 0.85, 'slam', { gain: 0.6 }); }

  // 4 · you: handle just.me.21, bio = one heart emoji
  { const st = cs(4);
    add({ id: 'S04', at: st, cam: [540, 960], zoom: 0.14, note: 'YOU slip, profile card @just.me.21, bio is a single paper heart', draw(lt, d, t) {
      room(8);
      K.slip('YOU', 540, 260, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      profile(540, 880, 1.2 * R2(seg(lt, 0.05, 0.2)), '@just.me.21', '', '', eo(seg(lt, d * 0.2, d * 0.4)) > 0.5 ? 1 : 0, -0.02);
      heart(220, 1060, 0.9 * R2(seg(lt, d * 0.5, d * 0.65)));
      K.ribbon('THAT’S IT?', 540, 1520, R2(seg(lt, d * 0.7, d * 0.95)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.4 }); cue(st + len(4) * 0.3, 'zip', { gain: 0.5 }); cue(st + len(4) * 0.55, 'plop', { gain: 0.6 }); cue(st + len(4) * 0.75, 'slam', { gain: 0.6 }); }

  // 5 · someone looks for a makeup artist, but that word isn't on your page
  { const st = cs(5), d5 = len(5), mid = st + d5 * 0.45;
    add({ id: 'S05a', at: st, cam: [540, 960], zoom: 0.12, note: 'a person with a phone and a search bubble "makeup artist?"', draw(lt, d, t) {
      dayPage(9);
      person({ x: 700, y: 1560, h: 640, arm: 40, dir: -1, top: P.forest, glow: 0.6 });
      bubble('makeup artist?', 90, 700, R2(seg(lt, d * 0.15, d * 0.35)), false, 64);
      magnifier(330, 1100, 1.1 * R2(seg(lt, d * 0.3, d * 0.5)));
    } });
    add({ id: 'S05b', at: mid, cam: [540, 960], zoom: 0.16, note: 'magnifier scans your profile card: no match, crimson X: NOT ON YOUR PAGE', draw(lt, d, t) {
      nightPage(10);
      profile(540, 800, 1.2 * R2(seg(lt, 0.02, 0.18)), '@just.me.21', '', '', 0, 0.02); heart(220, 980, 0.9 * R2(seg(lt, 0.05, 0.2)));
      magnifier(lerp(260, 820, eio(seg(lt, d * 0.1, d * 0.5))), 820, 1.0);
      bigMark('✗', 540, 1280, R2(seg(lt, d * 0.5, d * 0.62)), 0, P.crimson, 300);
      K.ribbon('WORD NOT THERE', 540, 1580, R2(seg(lt, d * 0.6, d * 0.9)), 90);
    } });
    cue(st, 'whoosh'); cue(st + d5 * 0.45 * 0.25, 'bubbles', { gain: 0.4, dur: 0.3 }); cue(st + d5 * 0.45 * 0.45, 'pop', { gain: 0.5 }); cue(mid, 'whoosh'); cue(mid + d5 * 0.55 * 0.1, 'slide', { gain: 0.4, dur: 0.8 }); cue(mid + d5 * 0.55 * 0.55, 'slam', { gain: 0.8 }); }

  // 6 · game changer: since July 2025, public posts from professional accounts can show up on Google
  { const st = cs(6), d6 = len(6), mid = st + d6 * 0.45;
    add({ id: 'S06a', at: st, cam: [540, 960], zoom: 0.12, note: 'GAME CHANGER slip, calendar JUL 2025 in gold, PRO ACCOUNT badge', draw(lt, d, t) {
      room(11);
      K.slip('GAME CHANGER', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 70);
      const s = 1.0 * R2(seg(lt, d * 0.15, d * 0.3)); if (s > 0) { ctx.save(); ctx.translate(540, 760); ctx.rotate(-0.03); ctx.scale(s, s); cut(P_rr(-260, -230, 520, 460, 18), '#FFFBF0'); cut(P_rr(-260, -230, 520, 120, 18), P.crimson, { shadow: 0, edge: 3 }); K.label('JULY', 0, -168, 70, P.edge); K.label('2025', 0, 60, 170, P.gold); ctx.restore(); }
      K.slip('PUBLIC + PRO ACCOUNTS', 540, 1210, R2(seg(lt, d * 0.5, d * 0.7)), 0.03, 60);
    } });
    add({ id: 'S06b', at: mid, cam: [540, 960], zoom: 0.16, note: 'a reel card slides out of Instagram onto a browser results page: GOOGLE TOO', draw(lt, d, t) {
      dayPage(12);
      browser(540, 930, 1.0 * R2(seg(lt, 0.02, 0.18)), 'makeup artist pune', 4, eo(seg(lt, d * 0.45, d * 0.6)));
      const f = eio(seg(lt, d * 0.15, d * 0.5)); postCard(lerp(900, 760, f), lerp(1500, 830, f), 0.55 * R2(seg(lt, d * 0.1, d * 0.2)), 0.1 - 0.1 * f, 1);
      K.ribbon('ON GOOGLE TOO', 540, 280, R2(seg(lt, d * 0.55, d * 0.85)), 96);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + d6 * 0.45 * 0.25, 'slam', { gain: 0.6 }); cue(st + d6 * 0.45 * 0.6, 'pop', { gain: 0.5 }); cue(mid, 'whoosh'); cue(mid + d6 * 0.55 * 0.15, 'slide', { gain: 0.5, dur: 0.7 }); cue(mid + d6 * 0.55 * 0.5, 'sparkle', { gain: 0.6 }); cue(mid + d6 * 0.55 * 0.6, 'slam', { gain: 0.7 }); }

  // 7 · one reel with the right words can bring people from Google too
  { const st = cs(7);
    add({ id: 'S07', at: st, cam: [540, 960], zoom: 0.14, note: 'people figures walk along a dashed route from a browser card to your reel: NEW PEOPLE', draw(lt, d, t) {
      nightPage(13);
      browser(270, 700, 0.5 * R2(seg(lt, 0.02, 0.18)), 'makeup pune', 3, 1);
      postCard(810, 700, 0.9 * R2(seg(lt, 0.05, 0.2)), 0.04, eo(seg(lt, d * 0.6, d * 0.8)));
      K.dashedRoute([[420, 1000], [540, 1150], [760, 1000]], seg(lt, d * 0.15, d * 0.45));
      for (let k = 0; k < 3; k++) { const f = clamp(seg(lt, d * (0.25 + k * 0.1), d * (0.75 + k * 0.08))); if (f > 0) person({ x: lerp(250, 830, f) - k * 60, y: 1480, h: 380, arm: 20, top: [P.royal, P.green, P.gold][k], walk: t * 8 + k, glow: 0 }); }
      K.ribbon('NEW PEOPLE', 540, 1620, R2(seg(lt, d * 0.6, d * 0.9)), 100);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'pop', { gain: 0.5 }); cue(st + len(7) * 0.2, 'slide', { gain: 0.4, dur: 0.6 }); cue(st + len(7) * 0.7, 'sparkle', { gain: 0.5 }); cue(st + len(7) * 0.75, 'slam', { gain: 0.6 }); }

  // 8 · craziest: keywords in the comments don't help search; put them in the caption
  { const st = cs(8), d8 = len(8), mid = st + d8 * 0.5;
    add({ id: 'S08a', at: st, cam: [540, 960], zoom: 0.12, note: 'CRAZIEST PART slip, keyword bubbles in a COMMENTS box get a crimson X', draw(lt, d, t) {
      room(14);
      K.slip('CRAZIEST PART', 540, 230, R2(seg(lt, 0.02, 0.2)), -0.03, 64);
      cut(P_rr(140, 500, 800, 820, 24), '#FFFBF0', { shadow: 0.7, edge: 5 }); K.label('COMMENTS', 540, 570, 56, P.sepia);
      ['#makeup', '#pune', '#bridal'].forEach((s, k) => bubble(s, 200, 720 + k * 170, R2(seg(lt, d * (0.15 + k * 0.1), d * (0.27 + k * 0.1))), false, 58));
      bigMark('✗', 780, 900, R2(seg(lt, d * 0.55, d * 0.68)), 0, P.crimson, 360);
      K.ribbon('NOT IN COMMENTS', 540, 1520, R2(seg(lt, d * 0.65, d * 0.95)), 86);
    } });
    add({ id: 'S08b', at: mid, cam: [540, 960], zoom: 0.16, note: 'post card with a CAPTION strip, keywords slide in, gold check: IN THE CAPTION', draw(lt, d, t) {
      dayPage(15);
      postCard(540, 800, 1.5 * R2(seg(lt, 0.02, 0.18)), -0.02, 1);
      cut(P_rr(160, 1200, 760, 130, 18), '#FFFBF0', { shadow: 0.6, edge: 4 }); ctx.font = '700 52px Caladea'; ctx.fillStyle = P.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      const txt = 'Bridal makeup, Pune'; ctx.fillText(txt.slice(0, Math.floor(txt.length * seg(lt, d * 0.2, d * 0.55))), 200, 1268);
      bigMark('✓', 880, 520, R2(seg(lt, d * 0.55, d * 0.68)), 0, P.green, 240);
      K.ribbon('IN THE CAPTION', 540, 1560, R2(seg(lt, d * 0.65, d * 0.95)), 92);
    } });
    cue(st, 'whoosh'); [0.15, 0.25, 0.35].forEach((a) => cue(st + d8 * 0.5 * a, 'bubbles', { gain: 0.35, dur: 0.25 })); cue(st + d8 * 0.5 * 0.6, 'slam', { gain: 0.8 }); cue(mid, 'whoosh'); [0.25, 0.35, 0.45].forEach((a) => cue(mid + d8 * 0.5 * a, 'tock', { gain: 0.35 })); cue(mid + d8 * 0.5 * 0.6, 'sparkle', { gain: 0.6 }); }

  // 9 · step 1: write your work in the name line, like "Makeup Artist Pune"
  { const st = cs(9);
    add({ id: 'S09', at: st, cam: [540, 960], zoom: 0.14, note: '1 NAME LINE card: profile card, name row types "Makeup Artist Pune" with gold highlight', draw(lt, d, t) {
      dayPage(16);
      rankCard(1, 'NAME LINE', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.02, 560);
      const nm = 'Makeup Artist Pune'; profile(540, 900, 1.2 * R2(seg(lt, 0.05, 0.2)), '@just.me.21', nm.slice(0, Math.floor(nm.length * seg(lt, d * 0.25, d * 0.7))), '', lt > d * 0.7 ? 2 : 0, -0.02);
      makeup(860, 1400, 1.0 * R2(seg(lt, d * 0.3, d * 0.45)), 0.15);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); [0.3, 0.4, 0.5, 0.6].forEach((a) => cue(st + len(9) * a, 'tock', { gain: 0.35 })); cue(st + len(9) * 0.72, 'sparkle', { gain: 0.6 }); }

  // 10 · step 2: work + city in bio, searched words in each caption's first line
  { const st = cs(10), d10 = len(10), mid = st + d10 * 0.45;
    add({ id: 'S10a', at: st, cam: [540, 960], zoom: 0.12, note: '2 BIO card: bio row fills "Bridal makeup · Pune" in gold', draw(lt, d, t) {
      nightPage(17);
      rankCard(2, 'BIO + CITY', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.02, 600);
      const b = 'Bridal makeup · Pune'; profile(540, 900, 1.2 * R2(seg(lt, 0.05, 0.2)), '@just.me.21', 'Makeup Artist Pune', b.slice(0, Math.floor(b.length * seg(lt, d * 0.2, d * 0.7))), lt > d * 0.7 ? 3 : 0, 0.02);
    } });
    add({ id: 'S10b', at: mid, cam: [540, 960], zoom: 0.16, note: '3 FIRST LINE card: a caption whose first line is gold-highlighted search words', draw(lt, d, t) {
      dayPage(18);
      rankCard(3, 'CAPTION LINE 1', 540, 250, R2(seg(lt, 0.02, 0.2)), -0.02, 680);
      cut(P_rr(120, 520, 840, 760, 24), '#FFFBF0', { shadow: 0.7, edge: 5 });
      const hl = eo(seg(lt, d * 0.3, d * 0.6)); if (hl > 0) cut(P_rr(160, 590, 760 * hl, 110, 14), P.gold, { shadow: 0, edge: 0 });
      ctx.font = '700 56px Caladea'; ctx.fillStyle = P.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('Bridal makeup in Pune', 190, 648);
      for (let k = 0; k < 4; k++) line([[190, 790 + k * 110], [k === 3 ? 600 : 880, 790 + k * 110]], 'rgba(62,44,30,0.25)', 16);
      K.ribbon('WORDS PEOPLE SEARCH', 540, 1500, R2(seg(lt, d * 0.6, d * 0.9)), 76);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slam', { gain: 0.5 }); [0.3, 0.45, 0.6].forEach((a) => cue(st + d10 * 0.45 * a, 'tock', { gain: 0.35 })); cue(mid, 'whoosh'); cue(mid + 0.2, 'slam', { gain: 0.5 }); cue(mid + d10 * 0.55 * 0.35, 'zip', { gain: 0.5 }); cue(mid + d10 * 0.55 * 0.65, 'slam', { gain: 0.6 }); }

  // 11 · loop: not luck, keywords (back to the beat-0 search, now you're first)
  { const st = cs(11);
    add({ id: 'S11', at: st, cam: [540, 960], zoom: 0.14, note: 'beat-0 search again, your card jumps to the top in gold; NOT LUCK struck, KEYWORDS slip', draw(lt, d, t) {
      room(1);
      searchBar(540, 520, 0.95 * R2(seg(lt, 0.02, 0.15)), 'pune makeup artist', 1, 900);
      phoneBig(540, 1120, 1.1 * R2(seg(lt, 0.02, 0.15)), -0.02, () => {
        for (let k = 0; k < 5; k++) { const ours = k === 0, f = ours ? R2(seg(lt, d * 0.15, d * 0.35)) : 1; if (f <= 0) continue; ctx.save(); ctx.translate(0, -260 + k * 130); ctx.scale(f, f); if (ours) cut(P_rr(-170, -50, 340, 100, 14), P.gold, { shadow: 0.3, edge: 2 }); circle(-120, 0, 36, ours ? P.wine : [P.royal, P.green, P.forest, P.sepia, P.gold][k]); line([[-60, -10], [130, -10]], P.ink, 14); line([[-60, 20], [80, 20]], 'rgba(62,44,30,0.3)', 10); ctx.restore(); } });
      K.slip('NOT LUCK', 300, 280, R2(seg(lt, d * 0.1, d * 0.25)), -0.04, 70); strike(150, 290, 300, eo(seg(lt, d * 0.3, d * 0.45)));
      K.ribbon('KEYWORDS', 540, 1640, R2(seg(lt, d * 0.45, d * 0.75)), 120);
    } });
    cue(st, 'whoosh'); cue(st + len(11) * 0.2, 'pop', { gain: 0.6 }); cue(st + len(11) * 0.38, 'zip', { gain: 0.6 }); cue(st + len(11) * 0.55, 'slam', { gain: 0.8 }); }

  // 12 · follow + send to the friend who never shows up in search
  { const st = cs(12);
    add({ id: 'S12', at: st, cam: [540, 960], zoom: 0.06, note: 'nser seal, FOLLOW + SEND ribbon, a friend with a magnifier and a ? , handle slip', draw(lt, d, t) {
      dayPage(20); ground(1600, M.wall2);
      const s = seg(lt, 0.2, 0.45), sc = lt < 0.2 ? 0 : lt < 0.45 ? lerp(2.6, 1.5, eo(s)) : 1.5; if (sc) { ctx.save(); ctx.globalAlpha = clamp(s * 3); K.seal(540, 480, sc, 'N'); ctx.restore(); }
      K.ribbon('FOLLOW + SEND', 540, 840, R2(seg(lt, 0.6, 1.0)), 84);
      person({ x: 760, y: 1600, h: 560, arm: 40, dir: -1, top: P.wine, glow: eo(seg(lt, d * 0.5, d * 0.85)) });
      magnifier(330, 1200, 0.9 * R2(seg(lt, d * 0.3, d * 0.45))); bigMark('?', 330, 1200, R2(seg(lt, d * 0.4, d * 0.55)), 0, P.crimson, 130);
      K.slip('@nser.in_officials', 540, 1700, R2(seg(lt, 0.8, 1.1)), -0.02, 60);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'slam', { gain: 0.7 }); cue(st + 0.6, 'pop', { gain: 0.5 }); cue(st + len(12) * 0.4, 'sparkle', { gain: 0.4 }); }

  return { shots: S, cues: CUES };
}
