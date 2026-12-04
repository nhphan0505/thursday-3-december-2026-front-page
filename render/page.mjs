// Lays the page out as one 1024x1024 HTML document with inline SVG.
import { META, NUMBERS, LEADS, CARDS, BRIEFS, EXCLUDED } from './stories.mjs';
import { SCENES } from './scenes.mjs';
import { LAND, WATER, makeProjection, ringsToPath } from './map.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const BADGE = {
  OFFICIAL: '#0f1e36',
  CONFIRMED: '#1d7a46',
  REPORTED: '#2a62b8',
  CLAIM: '#c25e00',
  TIMED: '#6a3fb5',
};

const badge = (b) => `<span class="badge" style="background:${BADGE[b]}">${b}</span>`;

function leadCard(s, x) {
  return `<div class="lead" style="left:${x}px">
    <div class="art">${SCENES[s.scene]()}<span class="num">${s.n}</span><span class="flag">${esc(s.flag)}</span></div>
    <div class="txt">
      <div class="tag">${esc(s.tag)}</div>
      <div class="head">${esc(s.head)}</div>
      <div class="body">${esc(s.body)}</div>
      <div class="why"><b>WHY IT MATTERS</b> ${esc(s.why)}</div>
      <div class="foot"><span class="src">${esc(s.src)}</span>${badge(s.badge)}</div>
    </div>
  </div>`;
}

function card(s, x, y) {
  return `<div class="card" style="left:${x}px;top:${y}px">
    <div class="art">${SCENES[s.scene]()}<span class="num">${s.n}</span><span class="flag">${esc(s.flag)}</span></div>
    <div class="txt">
      <div class="tag">${esc(s.tag)}</div>
      <div class="head">${esc(s.head)}</div>
      <div class="body">${esc(s.body)}</div>
      <div class="foot"><span class="src">${esc(s.src)}</span>${badge(s.badge)}</div>
    </div>
  </div>`;
}

// Pins that sit too close to a neighbour are nudged; a hairline joins them to the true spot.
const NUDGE = { 4: [-9, 6], 11: [7, -7], 12: [9, -8], 7: [-8, 6] };

function worldMap(px, py, width) {
  const latTop = 80;
  const latBottom = -56;
  const { project, height } = makeProjection({ x: px, y: py, width, latTop, latBottom });
  const land = ringsToPath(LAND, project);
  const water = ringsToPath(WATER, project);
  let grid = '';
  for (let lat = -40; lat <= 60; lat += 20) {
    const [, gy] = project([0, lat]);
    grid += `<path d="M${px} ${gy.toFixed(1)} H${px + width}" stroke="#c7d6e3" stroke-width="0.6"/>`;
  }
  for (let lon = -150; lon <= 150; lon += 30) {
    const [gx] = project([lon, 0]);
    grid += `<path d="M${gx.toFixed(1)} ${py} V${(py + height).toFixed(1)}" stroke="#c7d6e3" stroke-width="0.6"/>`;
  }
  const [, eqY] = project([0, 0]);
  let pins = '';
  for (const s of [...LEADS, ...CARDS]) {
    if (!s.pin) continue;
    const [tx, ty] = project(s.pin);
    const [dx, dy] = NUDGE[s.n] ?? [0, 0];
    const cx = tx + dx;
    const cy = ty + dy;
    if (dx || dy) pins += `<path d="M${tx.toFixed(1)} ${ty.toFixed(1)} L${cx.toFixed(1)} ${cy.toFixed(1)}" stroke="#7a0010" stroke-width="0.9"/><circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="1.6" fill="#7a0010"/>`;
    pins += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="6.6" fill="#c8102e" stroke="#fff" stroke-width="1.2"/><text x="${cx.toFixed(1)}" y="${(cy + 2.7).toFixed(1)}" font-family="Segoe UI,Arial" font-weight="700" font-size="${s.n > 9 ? 7 : 8}" fill="#fff" text-anchor="middle">${s.n}</text>`;
  }
  return `<svg class="map" width="${width + 2 * px}" height="${(height + 2 * py).toFixed(0)}" xmlns="http://www.w3.org/2000/svg">
    <rect x="${px}" y="${py}" width="${width}" height="${height.toFixed(1)}" fill="#dce9f3"/>
    ${grid}
    <path d="M${px} ${eqY.toFixed(1)} H${px + width}" stroke="#a9c1d6" stroke-width="0.8" stroke-dasharray="3 3"/>
    <path d="${land}" fill="#e9dcc0" stroke="#a89470" stroke-width="0.6" stroke-linejoin="round"/>
    <path d="${water}" fill="#dce9f3" stroke="#a89470" stroke-width="0.5"/>
    ${pins}
  </svg>`;
}

const CSS = `
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body { width: 1024px; height: 1024px; overflow: hidden; position: relative; background: #f3ede2; font-family: 'Segoe UI', Arial, sans-serif; color: #1a1a1a; -webkit-font-smoothing: antialiased; }
.mast { position: absolute; left: 0; top: 0; width: 1024px; height: 136px; background: #0f1e36; border-bottom: 3px solid #c8102e; }
.kicker { position: absolute; left: 16px; top: 10px; font: 700 12.5px 'Segoe UI'; letter-spacing: 2.4px; color: #e0b440; }
.tally { position: absolute; right: 16px; top: 11px; font: 700 11px 'Segoe UI'; letter-spacing: 1.2px; color: #ffffff; }
.tally b { color: #e0b440; font-weight: 700; }
.date { position: absolute; left: 13px; top: 27px; font: 700 58px/1 Georgia, serif; color: #ffffff; letter-spacing: -0.5px; }
.date span { color: #e0b440; }
.edition { position: absolute; right: 16px; top: 38px; width: 186px; text-align: right; font: 400 10.4px/1.35 'Segoe UI'; color: #c9d4e4; border-left: 2px solid #e0b440; padding-left: 8px; }
.edition b { color: #fff; font-weight: 700; }
.deck { position: absolute; left: 16px; top: 101px; width: 1000px; font: 600 13.2px 'Segoe UI'; color: #e8eef7; white-space: nowrap; }
.deck i { font-style: normal; color: #e0b440; padding: 0 3px; }
.numbers { position: absolute; left: 0; top: 136px; width: 1024px; height: 52px; background: #17305a; display: flex; align-items: stretch; }
.numbers .lab { width: 118px; flex: none; padding: 10px 0 0 16px; font: 800 11.5px/1.3 'Segoe UI'; letter-spacing: 0.6px; color: #e0b440; white-space: nowrap; }
.numbers .cell { flex: 1 1 0; min-width: 0; border-left: 1px solid #34507e; padding: 4px 6px 0 9px; }
.numbers .v { font: 700 21px/1.05 Georgia, serif; color: #fff; }
.numbers .l { font: 400 9.2px/1.15 'Segoe UI'; color: #c9d6ea; margin-top: 1px; }
.lead, .card { position: absolute; background: #fffdf8; border: 1px solid #d9cfbd; border-radius: 4px; overflow: hidden; }
.lead { top: 194px; width: 328px; height: 236px; }
.card { width: 194px; height: 162px; }
.art { position: relative; line-height: 0; height: 92px; overflow: hidden; }
.art svg { display: block; width: 100%; height: 100%; }
.card .art { height: 66px; }
.num { position: absolute; left: 6px; top: 6px; width: 22px; height: 22px; border-radius: 11px; background: #c8102e; color: #fff; font: 800 12.5px/22px 'Segoe UI'; text-align: center; border: 1.5px solid #fff; }
.card .num { width: 19px; height: 19px; border-radius: 10px; font: 800 11px/16.5px 'Segoe UI'; left: 4px; top: 4px; }
.flag { position: absolute; right: 0; bottom: 0; background: #c8102e; color: #fff; font: 800 11px/1 'Segoe UI'; padding: 4px 7px; letter-spacing: 0.4px; }
.card .flag { font: 800 8.4px/1 'Segoe UI'; padding: 3px 5px; }
.txt { padding: 6px 10px 0 10px; }
.card .txt { padding: 4px 6px 0 6px; }
.tag { font: 800 9.6px/1.2 'Segoe UI'; letter-spacing: 0.7px; color: #b0102a; }
.card .tag { font: 800 8.6px/1.2 'Segoe UI'; letter-spacing: 0.5px; }
.head { font: 700 18.4px/1.12 Georgia, serif; color: #111; margin-top: 2px; height: 41.5px; overflow: hidden; }
.card .head { font: 700 14.6px/1.12 Georgia, serif; height: 33px; margin-top: 1px; }
.body { font: 400 11px/1.3 'Segoe UI'; color: #333; margin-top: 4px; height: 28.6px; overflow: hidden; }
.card .body { font: 400 10.3px/12.2px 'Segoe UI'; color: #2b2b2b; margin-top: 3px; height: 24.4px; }
.card .art { height: 66px; overflow: hidden; }
.why { font: 400 10.4px/1.3 'Segoe UI'; color: #222; margin-top: 3px; height: 27px; overflow: hidden; }
.why b { color: #b0102a; font-weight: 800; letter-spacing: 0.3px; }
.foot { position: absolute; left: 10px; right: 10px; bottom: 6px; display: flex; justify-content: space-between; align-items: center; }
.card .foot { left: 6px; right: 6px; bottom: 5px; }
.src { font: 700 8.4px 'Segoe UI'; letter-spacing: 0.4px; color: #6b6355; white-space: nowrap; overflow: hidden; text-overflow: clip; }
.card .src { font: 700 7.4px 'Segoe UI'; letter-spacing: 0.2px; max-width: 120px; }
.badge { color: #fff; font: 800 8.6px/1 'Segoe UI'; letter-spacing: 0.6px; padding: 3px 6px; border-radius: 8px; }
.card .badge { font: 800 7.4px/1 'Segoe UI'; padding: 2.5px 5px; letter-spacing: 0.4px; }
.panel { position: absolute; top: 772px; height: 194px; background: #fffdf8; border: 1px solid #d9cfbd; border-radius: 4px; overflow: hidden; }
.ph { font: 800 10.4px 'Segoe UI'; letter-spacing: 1px; color: #b0102a; padding: 4px 10px 0 10px; display: flex; justify-content: space-between; }
.ph span { color: #6b6355; letter-spacing: 0.4px; }
.map { position: absolute; left: 0; top: 18px; }
.maplegend { position: absolute; left: 10px; bottom: 5px; font: 600 8.4px 'Segoe UI'; color: #555; }
.briefs { padding: 1px 10px 0 10px; }
.br { height: 9.55px; font: 400 9.35px/9.55px 'Segoe UI'; color: #222; white-space: nowrap; overflow: hidden; }
.br b { display: inline-block; width: 74px; font: 800 8.2px/9.55px 'Segoe UI'; color: #b0102a; letter-spacing: 0.3px; vertical-align: top; }
.br i { font-style: normal; font: 700 7px/9.55px 'Segoe UI'; color: #8a816f; letter-spacing: 0.3px; margin-left: 4px; }
.excl { position: absolute; left: 12px; top: 971px; width: 1000px; height: 33px; background: #fbe9e7; border: 1px solid #e6b8b1; border-radius: 4px; padding: 3px 9px; font: 400 9.3px/13px 'Segoe UI'; color: #3a2a28; overflow: hidden; }
.excl b { color: #b0102a; font-weight: 800; letter-spacing: 0.4px; }
.legend { position: absolute; left: 12px; top: 1007px; width: 1000px; font: 400 8.5px 'Segoe UI'; color: #5b5346; white-space: nowrap; }
.legend b { font-weight: 800; }
`;

export function renderPage() {
  const leads = LEADS.map((s, i) => leadCard(s, 12 + i * 336)).join('');
  const xs = [12, 213.5, 415, 616.5, 818];
  const row2 = CARDS.slice(0, 5).map((s, i) => card(s, xs[i], 436)).join('');
  const row3 = CARDS.slice(5, 10).map((s, i) => card(s, xs[i], 604)).join('');
  const nums = NUMBERS.map((n) => `<div class="cell"><div class="v">${esc(n.value)}</div><div class="l">${esc(n.label)}</div></div>`).join('');
  const deck = META.deck.split(' · ').map(esc).join('<i>·</i>');
  const briefs = BRIEFS.map((b) => `<div class="br"><b>${esc(b.place)}</b>${esc(b.text)}<i>${esc(b.src)}</i></div>`).join('');
  const legend = ['<b style="color:#0f1e36">OFFICIAL</b> government or agency record', '<b style="color:#1d7a46">CONFIRMED</b> 2+ independent outlets', '<b style="color:#2a62b8">REPORTED</b> one outlet or early count', '<b style="color:#c25e00">CLAIM</b> one side, unverified', '<b style="color:#6a3fb5">TIMED</b> scheduled, happened as set'].join(' · ');
  return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>
  <div class="mast">
    <div class="kicker">${esc(META.kicker)}</div>
    <div class="tally">${esc(META.tally)}</div>
    <div class="date">${esc(META.date)}</div>
    <div class="edition"><b>One day’s world news, one page.</b><br>Each story happened or was first reported on 3 Dec 2026, in any time zone.</div>
    <div class="deck">${deck}</div>
  </div>
  <div class="numbers"><div class="lab">THURSDAY<br>IN NUMBERS</div>${nums}</div>
  ${leads}${row2}${row3}
  <div class="panel" style="left:12px;width:452px">
    <div class="ph">WHERE IT HAPPENED<span>PINS = STORY NUMBERS · 3 IS GLOBAL</span></div>
    ${worldMap(8, 0, 436)}
  </div>
  <div class="panel" style="left:472px;width:540px">
    <div class="ph">ALSO ON THURSDAY 3 DECEMBER<span>18 MORE · 31 IN ALL</span></div>
    <div class="briefs">${briefs}</div>
  </div>
  <div class="excl"><b>DATE CHECK — EXCLUDED (NOT 3 DECEMBER):</b> ${EXCLUDED.map(esc).join(' · ')}</div>
  <div class="legend">${legend} · Scenes are drawn illustrations, not photographs.</div>
  </body></html>`;
}
