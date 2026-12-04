// Flat vector scenes, one per story card. Lead scenes are 328x104, card scenes 160x66.
// Every shape is drawn here by hand: no raster art, no fonts beyond the page's own.

const W = { lead: [328, 104], card: [160, 66] };

const svg = (kind, body, defs = '') => {
  const [w, h] = W[kind];
  return `<svg class="scene" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision">${defs ? `<defs>${defs}</defs>` : ''}${body}</svg>`;
};

const rect = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
const windows = (x0, y0, cols, rows, dx, dy, w, h, lit, dim, seed = 1) => {
  let out = '';
  let s = seed;
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      s = (s * 9301 + 49297) % 233280;
      out += rect(x0 + c * dx, y0 + r * dy, w, h, s / 233280 > 0.45 ? lit : dim);
    }
  return out;
};

// ---------- lead scenes ----------

function kyiv() {
  const defs = `<linearGradient id="kyS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ea3bd"/><stop offset="1" stop-color="#e8c8a2"/></linearGradient>
  <radialGradient id="kyF" cx="0.5" cy="0.6" r="0.6"><stop offset="0" stop-color="#ffe9a8"/><stop offset="0.5" stop-color="#ff9d2e"/><stop offset="1" stop-color="#d9441c"/></radialGradient>`;
  let b = rect(0, 0, 328, 104, 'url(#kyS)');
  // smoke plume
  b += `<path d="M178 46 C170 30 186 22 182 10 C196 18 214 8 232 2 L262 0 C246 10 230 16 214 22 C200 28 196 38 190 46Z" fill="#5b5f69" opacity="0.85"/>`;
  b += `<path d="M184 44 C182 32 196 26 204 18 C214 16 226 10 240 6 C226 16 212 24 202 32 C196 37 192 41 190 46Z" fill="#7b7f88" opacity="0.8"/>`;
  // distant blocks
  b += rect(0, 40, 34, 56, '#6c7a8f') + rect(36, 30, 26, 66, '#5f6d82') + rect(250, 34, 30, 62, '#5f6d82') + rect(284, 24, 44, 72, '#6c7a8f');
  b += windows(4, 46, 4, 6, 7, 8, 4, 4, '#f6d48a', '#4d5a6d', 3) + windows(40, 36, 3, 7, 7, 8, 4, 4, '#f6d48a', '#4d5a6d', 7);
  b += windows(254, 40, 3, 6, 8, 8, 4, 4, '#f6d48a', '#4d5a6d', 11) + windows(289, 30, 5, 8, 7, 8, 4, 4, '#f6d48a', '#4d5a6d', 5);
  // the mall
  b += rect(70, 46, 170, 50, '#d9dde3') + rect(70, 46, 170, 6, '#9aa3ae');
  b += rect(78, 56, 154, 30, '#7fa6c4');
  for (let x = 78; x <= 232; x += 14) b += rect(x, 56, 1.5, 30, '#e9eef3');
  b += rect(78, 70, 154, 1.5, '#e9eef3');
  b += rect(140, 80, 30, 16, '#3f4b5a');
  // broken roof + fire
  b += `<path d="M160 46 L170 40 L176 47 L184 41 L196 46Z" fill="#3a3a40"/>`;
  b += `<path d="M156 47 C158 34 166 36 168 26 C174 34 178 30 180 22 C186 32 192 34 194 47Z" fill="url(#kyF)"/>`;
  b += `<path d="M166 47 C168 40 172 40 174 34 C177 40 181 40 184 47Z" fill="#fff1b8"/>`;
  // metro sign
  b += `<circle cx="58" cy="70" r="9" fill="#c8102e"/><text x="58" y="74.5" font-family="Segoe UI,Arial" font-weight="700" font-size="12" fill="#fff" text-anchor="middle">M</text>`;
  b += rect(57, 79, 2, 17, '#3b3f46');
  // drone
  b += `<g transform="translate(286 16)"><path d="M0 6 L18 0 L14 6 L18 12Z" fill="#23262d"/><rect x="-6" y="5" width="8" height="2" fill="#23262d"/></g>`;
  b += `<path d="M262 22 L280 22 M266 26 L280 26" stroke="#ffffff" stroke-width="1.2" opacity="0.7"/>`;
  // street
  b += rect(0, 96, 328, 8, '#3a3f4a') + `<path d="M0 100 H328" stroke="#c9ccd2" stroke-width="1" stroke-dasharray="8 7"/>`;
  return svg('lead', b, defs);
}

function train() {
  const defs = `<linearGradient id="trS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd6ea"/><stop offset="1" stop-color="#eef3f6"/></linearGradient>`;
  let b = rect(0, 0, 328, 104, 'url(#trS)');
  // sea + port
  b += rect(196, 54, 132, 18, '#7aa7c7');
  // cranes
  const crane = (x, h) => `<g fill="none" stroke="#e07a2e" stroke-width="2.4"><path d="M${x} 60 V${60 - h} M${x + 14} 60 V${60 - h} M${x - 10} ${60 - h} H${x + 34} M${x} ${70 - h} L${x + 14} ${80 - h}"/></g><rect x="${x + 22}" y="${60 - h}" width="5" height="9" fill="#e07a2e"/>`;
  b += crane(222, 40) + crane(268, 46);
  // containers
  const cols = ['#c0392b', '#2e86c1', '#27ae60', '#f1c40f', '#8e44ad', '#16a085'];
  for (let i = 0; i < 8; i++) b += rect(200 + i * 15, 48 - (i % 2) * 7, 13, 7, cols[i % cols.length]);
  // hills
  b += `<path d="M0 60 C40 40 70 46 100 52 C130 40 160 44 196 56 V72 H0Z" fill="#9db58f"/>`;
  // flags
  const pole = (x) => rect(x, 8, 1.6, 44, '#56606b');
  b += pole(30) + rect(31.6, 9, 26, 16, '#de2910') + `<polygon points="37,12 38.2,15.6 42,15.6 39,17.8 40.1,21.4 37,19.2 33.9,21.4 35,17.8 32,15.6 35.8,15.6" fill="#ffde00"/>`;
  b += pole(66) + rect(67.6, 9, 26, 16, '#024fa2') + rect(67.6, 11.5, 26, 11, '#ffffff') + rect(67.6, 12.5, 26, 9, '#ed1c27') + `<circle cx="74.5" cy="17" r="3.6" fill="#fff"/><polygon points="74.5,14.2 75.3,16.4 77.6,16.4 75.7,17.8 76.4,20 74.5,18.7 72.6,20 73.3,17.8 71.4,16.4 73.7,16.4" fill="#ed1c27"/>`;
  // station sign
  b += rect(110, 18, 66, 18, '#1d3557') + `<text x="143" y="31" font-family="Segoe UI,Arial" font-weight="700" font-size="11" fill="#fff" text-anchor="middle" letter-spacing="1">TIANJIN</text>`;
  b += rect(118, 36, 2, 20, '#56606b') + rect(166, 36, 2, 20, '#56606b');
  // tracks
  b += rect(0, 88, 328, 3, '#6b5b4b') + rect(0, 96, 328, 3, '#6b5b4b');
  for (let x = 2; x < 328; x += 9) b += rect(x, 86, 4, 15, '#8a7b6a');
  // armoured train (heading left)
  const car = (x, w, loco = false) => {
    let s = `<path d="M${x + (loco ? 10 : 0)} 62 H${x + w} V86 H${x} V${loco ? 72 : 62} ${loco ? `L${x + 10} 62` : ''}Z" fill="#2f4a3a"/>`;
    s += rect(x, 74, w, 3, '#e3c565');
    for (let wx = x + (loco ? 18 : 8); wx < x + w - 8; wx += 14) s += rect(wx, 65, 9, 6, '#cfe0e8');
    s += `<circle cx="${x + 10}" cy="87" r="3.5" fill="#222"/><circle cx="${x + w - 10}" cy="87" r="3.5" fill="#222"/>`;
    return s;
  };
  b += car(14, 72, true) + car(90, 70) + car(164, 70) + car(238, 70);
  b += `<path d="M6 70 H-2 M6 76 H-6" stroke="#2f4a3a" stroke-width="2"/>`;
  return svg('lead', b, defs);
}

function climate() {
  let b = rect(0, 0, 328, 104, '#fbf3e6');
  // axes
  const y = (v) => 87 - v * 26; // 0 .. 2.4
  b += `<path d="M38 ${y(0)} H300" stroke="#5a5a5a" stroke-width="1"/>`;
  for (const [v, lab, col] of [[1.5, '1.5°C', '#d98e04'], [2.0, '2°C', '#c8102e']]) {
    b += `<path d="M38 ${y(v)} H300" stroke="${col}" stroke-width="1.2" stroke-dasharray="4 3"/>`;
    b += `<text x="34" y="${y(v) + 3.5}" font-family="Segoe UI,Arial" font-size="9" font-weight="700" fill="${col}" text-anchor="end">${lab}</text>`;
  }
  // bars: previous monthly record vs November 2026
  const bar = (x, v, fill, top, bottom) =>
    rect(x, y(v), 44, y(0) - y(v), fill) +
    `<text x="${x + 22}" y="${y(v) + 15}" font-family="Georgia,serif" font-weight="700" font-size="12.5" fill="#ffffff" text-anchor="middle">${top}</text>` +
    `<text x="${x + 22}" y="96" font-family="Segoe UI,Arial" font-size="8" font-weight="700" fill="#444" text-anchor="middle">${bottom}</text>`;
  b += bar(66, 1.78, '#f0a35e', '1.78', 'DEC 2023');
  b += bar(140, 2.05, '#c8102e', '2.05', 'NOV 2026');
  // daily peak marker
  b += `<circle cx="236" cy="${y(2.3)}" r="4" fill="#7a0010"/><path d="M236 ${y(2.3)} V${y(0)}" stroke="#7a0010" stroke-width="1" stroke-dasharray="2 2"/>`;
  b += `<text x="244" y="${y(2.3) + 3}" font-family="Segoe UI,Arial" font-size="8.5" font-weight="700" fill="#7a0010">2.3 · DAY</text>`;
  b += `<text x="236" y="96" font-family="Segoe UI,Arial" font-size="8" font-weight="700" fill="#444" text-anchor="middle">28 NOV</text>`;
  b += `<text x="40" y="16" font-family="Segoe UI,Arial" font-size="8.5" font-weight="700" fill="#555">RECORD MONTHS vs 1850–1900 · ERA5</text>`;
  // thermometer
  b += `<rect x="296" y="8" width="10" height="66" rx="5" fill="#fff" stroke="#888"/><rect x="298.5" y="18" width="5" height="58" fill="#c8102e"/><circle cx="301" cy="80" r="9" fill="#c8102e" stroke="#888"/>`;
  return svg('lead', b);
}

// ---------- card scenes ----------

function india() {
  let b = rect(0, 0, 160, 66, '#f6efe3');
  b += `<path d="M0 50 H160 V66 H0Z" fill="#cbbfa8"/>`;
  // circular colonnaded parliament
  b += `<ellipse cx="62" cy="50" rx="52" ry="7" fill="#b9a688"/>`;
  b += rect(12, 32, 100, 18, '#e8d7b9') + rect(12, 29, 100, 4, '#c9b28c');
  for (let x = 15; x < 110; x += 6.5) b += rect(x, 33, 3, 16, '#f7ecd8');
  b += `<path d="M44 29 Q62 16 80 29Z" fill="#d8c3a0"/>`;
  b += rect(61.2, 9, 1.4, 11, '#555');
  b += rect(62.6, 9, 14, 3, '#ff9933') + rect(62.6, 12, 14, 3, '#ffffff') + rect(62.6, 15, 14, 3, '#138808') + `<circle cx="69.6" cy="13.5" r="1.2" fill="#000080"/>`;
  // vote bars
  b += rect(122, 50 - 29, 12, 29, '#138808') + rect(140, 50 - 11, 12, 11, '#c8102e');
  b += `<text x="128" y="18.5" font-family="Segoe UI,Arial" font-weight="700" font-size="8" fill="#138808" text-anchor="middle">177</text>`;
  b += `<text x="146" y="36.5" font-family="Segoe UI,Arial" font-weight="700" font-size="8" fill="#c8102e" text-anchor="middle">65</text>`;
  return svg('card', b);
}

function ethiopia() {
  let b = rect(0, 0, 160, 66, '#078930') + rect(0, 22, 160, 22, '#fcdd09') + rect(0, 44, 160, 22, '#da121a');
  b += rect(0, 0, 160, 66, '#ffffff', 'opacity="0.55"');
  // two seats -> one
  const chair = (x, y, s, fill) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="0" y="0" width="16" height="18" rx="2" fill="${fill}"/><rect x="-2" y="16" width="20" height="6" rx="2" fill="${fill}"/><rect x="0" y="22" width="2.5" height="8" fill="${fill}"/><rect x="13.5" y="22" width="2.5" height="8" fill="${fill}"/></g>`;
  b += chair(12, 10, 0.74, '#3b4a5a') + chair(12, 35, 0.74, '#3b4a5a');
  b += `<text x="33" y="21" font-family="Segoe UI,Arial" font-size="7.5" font-weight="700" fill="#222">PM</text><text x="33" y="46" font-family="Segoe UI,Arial" font-size="7.5" font-weight="700" fill="#222">PRES.</text>`;
  b += `<path d="M58 19 Q72 32 86 32 M58 45 Q72 32 86 32" stroke="#222" stroke-width="2" fill="none"/><polygon points="86,27 95,32 86,37" fill="#222"/>`;
  b += chair(102, 9, 1.42, '#0f1e36');
  b += `<circle cx="113.4" cy="20" r="5.6" fill="#0f47af"/><polygon points="113.4,15.6 114.5,19 118,19 115.2,21 116.2,24.3 113.4,22.3 110.6,24.3 111.6,21 108.8,19 112.3,19" fill="#fcdd09"/>`;
  return svg('card', b);
}

function clipper() {
  let b = rect(0, 0, 160, 66, '#0b1530');
  for (const [x, y] of [[8, 10], [30, 50], [52, 14], [96, 10], [146, 52], [126, 20], [70, 56], [150, 12]]) b += `<circle cx="${x}" cy="${y}" r="0.9" fill="#fff"/>`;
  b += `<circle cx="44" cy="40" r="22" fill="#2f6db3"/>`;
  b += `<path d="M40 23 C46 23 50 27 49 31 C52 34 54 38 52 43 C50 48 46 53 43 57 C41 53 40 49 37 45 C35 41 33 38 35 33 C34 28 36 25 40 23Z" fill="#7fb069"/>`;
  b += `<path d="M44 18 C 80 8 104 12 104 31 C 104 49 128 52 156 47" stroke="#ffd166" stroke-width="1.4" fill="none" stroke-dasharray="3 2.5"/>`;
  b += `<path d="M12 58 C 16 30 28 20 44 18" stroke="#ffd166" stroke-width="1.4" fill="none" stroke-dasharray="3 2.5"/>`;
  // spacecraft
  b += `<g transform="translate(98 26) rotate(-18)"><rect x="-26" y="-3" width="22" height="6" fill="#4f7bd1" stroke="#cfd8e6" stroke-width="0.6"/><rect x="6" y="-3" width="22" height="6" fill="#4f7bd1" stroke="#cfd8e6" stroke-width="0.6"/><rect x="-4" y="-5" width="10" height="10" fill="#e6e9ef"/><circle cx="1" cy="-7" r="3" fill="#fff"/></g>`;
  b += `<text x="155" y="40" font-family="Segoe UI,Arial" font-size="6.8" font-weight="700" fill="#ffd166" text-anchor="end">→ JUPITER 2030</text>`;
  return svg('card', b);
}

function senate() {
  let b = rect(0, 0, 160, 66, '#efe6d8');
  b += rect(0, 0, 160, 8, '#3b2a1e');
  b += `<path d="M6 34 Q80 14 154 34 V40 Q80 22 6 40Z" fill="#7b4a2a"/>`;
  for (let i = 0; i < 7; i++) {
    const x = 18 + i * 21;
    const yy = 22 + Math.abs(3 - i) * 1.8;
    b += `<circle cx="${x}" cy="${yy}" r="4" fill="#5b4636"/><rect x="${x - 6}" y="${yy + 4}" width="12" height="6" rx="3" fill="#2d3e50"/>`;
  }
  // witness table
  b += rect(52, 52, 56, 10, '#7b4a2a') + `<circle cx="80" cy="44" r="4.5" fill="#3e2c22"/><rect x="73" y="48" width="14" height="6" rx="3" fill="#111"/>`;
  b += `<path d="M90 52 L94 44" stroke="#111" stroke-width="1.2"/><circle cx="94.5" cy="43.5" r="1.6" fill="#111"/>`;
  // chip icon
  b += `<g transform="translate(122 46)"><rect x="0" y="0" width="16" height="16" rx="2" fill="#76b900"/><rect x="4" y="4" width="8" height="8" fill="#111"/>${[2, 6, 10, 14].map((v) => `<rect x="${v - 0.6}" y="-3" width="1.2" height="3" fill="#555"/><rect x="${v - 0.6}" y="16" width="1.2" height="3" fill="#555"/>`).join('')}</g>`;
  b += `<g transform="translate(14 46)"><rect width="22" height="12" fill="#fff" stroke="#bbb"/><text x="11" y="9" font-family="Segoe UI,Arial" font-size="7" font-weight="700" fill="#333" text-anchor="middle">US</text></g>`;
  return svg('card', b);
}

function riyadh() {
  let b = rect(0, 0, 160, 66, '#152238');
  b += `<circle cx="104" cy="12" r="7" fill="#ffd166"/><circle cx="104" cy="12" r="12" fill="#ffd166" opacity="0.25"/>`;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    b += `<path d="M${104 + Math.cos(a) * 8} ${12 + Math.sin(a) * 8} L${104 + Math.cos(a) * 15} ${12 + Math.sin(a) * 15}" stroke="#ffb347" stroke-width="1.2"/>`;
  }
  b += `<path d="M150 4 L110 11" stroke="#d0d6e0" stroke-width="1" stroke-dasharray="2 2"/>`;
  b += `<path d="M100 20 L92 34 M106 20 L104 36 M98 18 L84 28" stroke="#ffb347" stroke-width="1" stroke-dasharray="2 2"/>`;
  // Kingdom Centre-like tower
  b += `<path d="M30 66 L36 14 L46 14 L52 66Z" fill="#8193ab"/><path d="M38 14 Q41 30 44 14Z" fill="#152238"/><rect x="38" y="30" width="6" height="2" fill="#152238"/>`;
  // Faisaliah-like spike
  b += `<path d="M60 66 L70 18 L80 66Z" fill="#a0afc2"/><circle cx="70" cy="34" r="3" fill="#ffd166"/>`;
  // office towers
  b += rect(86, 34, 18, 32, '#6d7f99') + rect(108, 26, 16, 40, '#7b8da6') + rect(128, 40, 26, 26, '#62738c') + rect(4, 40, 22, 26, '#62738c');
  b += windows(89, 38, 3, 6, 5, 5, 2.5, 2.5, '#ffe7a0', '#4a5a72', 9) + windows(111, 30, 3, 7, 4.5, 5, 2.5, 2.5, '#ffe7a0', '#4a5a72', 4);
  b += `<path d="M86 36 C88 30 90 32 91 27 C93 31 95 31 96 36Z" fill="#ff8c2b"/>`;
  return svg('card', b);
}

function umbrella() {
  let b = rect(0, 0, 160, 66, '#e9eef5');
  // Danish flag
  b += rect(44, 38, 72, 24, '#c8102e') + rect(66, 38, 7, 24, '#fff') + rect(44, 47, 72, 6, '#fff');
  // umbrella in French colours
  b += `<path d="M30 34 Q80 -6 130 34 Z" fill="#fff"/><path d="M30 34 Q42 6 63 5 Q55 20 55 34Z" fill="#002395"/><path d="M105 34 Q105 20 97 5 Q118 6 130 34Z" fill="#ed2939"/>`;
  b += `<path d="M30 34 Q36 30 42.5 34 Q49 30 55 34 Q61 30 67.5 34 Q74 30 80 34 Q86 30 92.5 34 Q99 30 105 34 Q111 30 117.5 34 Q124 30 130 34" fill="none" stroke="#2b2b2b" stroke-width="1"/>`;
  b += rect(79.2, 2, 1.6, 34, '#2b2b2b');
  return svg('card', b);
}

function flight() {
  let b = rect(0, 0, 160, 66, '#cfe4f3') + rect(0, 42, 160, 24, '#5e9cc6');
  b += `<path d="M0 42 Q20 37 36 42Z" fill="#c9b27c"/><path d="M116 42 Q138 36 160 39 V42Z" fill="#7fae6a"/>`;
  b += `<path d="M22 40 Q72 2 118 40" stroke="#1d3557" stroke-width="1.4" fill="none" stroke-dasharray="4 3"/>`;
  b += `<g transform="translate(80 18) rotate(16)"><path d="M-12 0 L12 0 L15 -1.5 L12 -3 L-12 -1.6Z" fill="#1d3557"/><path d="M-2 -1 L-8 -10 L-4 -10 L5 -1Z" fill="#1d3557"/><path d="M-2 0 L-8 9 L-4 9 L5 0Z" fill="#1d3557"/><path d="M-12 -1 L-15 -6 L-12 -6 L-8 -1Z" fill="#1d3557"/></g>`;
  b += `<text x="8" y="53" font-family="Segoe UI,Arial" font-weight="700" font-size="8" fill="#fff">MADRID</text>`;
  b += `<text x="155" y="33" font-family="Segoe UI,Arial" font-weight="700" font-size="7.5" fill="#1d3557" text-anchor="end">CARACAS</text>`;
  b += rect(132, 10, 22, 4.5, '#ffcc00') + rect(132, 14.5, 22, 4.5, '#00247d') + rect(132, 19, 22, 4.5, '#cf142b');
  return svg('card', b);
}

function himalaya() {
  let b = rect(0, 0, 160, 66, '#dfe8ef');
  b += `<path d="M0 48 L24 18 L38 32 L58 8 L80 34 L98 16 L120 40 L140 22 L160 40 V66 H0Z" fill="#7d8ea3"/>`;
  b += `<path d="M24 18 L30 26 L26 25 L20 23Z M58 8 L66 18 L60 16 L54 19 L51 16Z M98 16 L106 26 L100 24 L94 24Z M140 22 L146 30 L140 28 L135 28Z" fill="#fff"/>`;
  b += `<path d="M58 14 C60 30 52 40 46 66 H74 C66 46 66 34 62 16Z" fill="#a9b7a4"/>`;
  b += `<path d="M48 56 C54 50 60 54 66 50 C70 56 72 60 74 66 H46Z" fill="#8a6e4b"/>`;
  for (let i = 0; i < 6; i++) {
    const x = 92 + i * 11;
    b += rect(x, 54, 5, 9, '#f4f1e8') + `<path d="M${x + 2.5} 47 C${x + 5} 50 ${x + 4} 53 ${x + 2.5} 54 C${x + 1} 53 ${x} 50 ${x + 2.5} 47Z" fill="#ffb12a"/>`;
  }
  return svg('card', b);
}

function court() {
  let b = rect(0, 0, 160, 66, '#eef0f3');
  b += rect(0, 58, 160, 8, '#c9ccd2');
  b += rect(18, 26, 84, 32, '#ffffff') + rect(18, 22, 84, 5, '#d4d8de');
  b += rect(52, 6, 16, 20, '#ffffff') + rect(50, 4, 20, 3, '#d4d8de');
  for (let x = 22; x < 100; x += 9) b += rect(x, 30, 4, 26, '#e1e5ea');
  b += rect(54, 42, 12, 16, '#9aa6b5');
  // gavel
  b += `<g transform="translate(126 30) rotate(-35)"><rect x="-14" y="-5" width="20" height="10" rx="2" fill="#7b4a2a"/><rect x="-2" y="4" width="4" height="22" fill="#9a6a44"/></g>`;
  b += rect(112, 54, 34, 5, '#7b4a2a');
  return svg('card', b);
}

function haiti() {
  let b = rect(0, 0, 160, 66, '#d7e9f5') + rect(0, 44, 160, 22, '#4f8fbf');
  b += `<path d="M0 44 L0 30 C30 28 60 34 96 32 L118 44Z" fill="#9bb07a"/>`;
  b += rect(16, 22, 40, 18, '#f1ede4') + rect(16, 20, 40, 3, '#b8b0a0') + windows(20, 26, 5, 2, 7, 6, 4, 3, '#5d7a99', '#5d7a99');
  b += rect(36, 6, 1.4, 14, '#555') + rect(37.4, 6, 14, 4, '#0047ab') + rect(37.4, 10, 14, 2, '#fff') + rect(37.4, 12, 14, 4, '#0047ab');
  // power plant
  b += rect(66, 24, 26, 14, '#b4b9c0') + rect(70, 10, 5, 14, '#9097a1') + rect(80, 14, 5, 10, '#9097a1');
  b += `<path d="M72 10 C70 4 76 4 74 0" stroke="#c8cdd4" stroke-width="2" fill="none"/>`;
  // patrol boat
  b += `<path d="M100 52 H146 L140 60 H104Z" fill="#f4f4f4"/><rect x="114" y="46" width="16" height="6" fill="#dfe3e8"/><rect x="104" y="56" width="36" height="2" fill="#c8102e"/>`;
  // helicopter
  b += `<g transform="translate(122 14)"><ellipse cx="0" cy="0" rx="9" ry="4" fill="#3d4f2f"/><rect x="6" y="-1" width="14" height="2" fill="#3d4f2f"/><path d="M-14 -6 H14" stroke="#222" stroke-width="1.2"/><rect x="-0.6" y="-6" width="1.2" height="3" fill="#222"/></g>`;
  return svg('card', b);
}

function markets() {
  let b = rect(0, 0, 160, 66, '#101c2e');
  for (let y = 12; y < 44; y += 9) b += `<path d="M6 ${y} H92" stroke="#24344d" stroke-width="0.8"/>`;
  b += `<path d="M6 25 L18 21 L30 23 L42 17 L54 19 L66 15 L76 21 L86 25 L92 27" stroke="#ff5a5f" stroke-width="1.8" fill="none"/>`;
  b += `<text x="8" y="38" font-family="Segoe UI,Arial" font-size="7.2" font-weight="700" fill="#ff8a8e">DOW −0.20%</text>`;
  b += `<text x="8" y="46.5" font-family="Segoe UI,Arial" font-size="7.2" font-weight="700" fill="#6fdc8c">S&amp;P +0.06%</text>`;
  b += `<text x="8" y="55" font-family="Segoe UI,Arial" font-size="7.2" font-weight="700" fill="#6fdc8c">NASDAQ +0.34%</text>`;
  // weekly jobless claims, previous week vs this week
  b += `<text x="129" y="15" font-family="Segoe UI,Arial" font-size="6.3" font-weight="700" fill="#c9d6e8" text-anchor="middle">JOBLESS CLAIMS</text>`;
  b += rect(108, 26, 18, 29, '#5f7ea8') + rect(132, 30, 18, 25, '#ffd166');
  b += `<text x="117" y="24" font-family="Segoe UI,Arial" font-size="7.2" font-weight="700" fill="#c9d6e8" text-anchor="middle">191K</text>`;
  b += `<text x="141" y="28" font-family="Segoe UI,Arial" font-size="7.2" font-weight="700" fill="#ffd166" text-anchor="middle">181K</text>`;
  return svg('card', b);
}

function aid() {
  let b = rect(0, 0, 160, 66, '#f3e3c8') + rect(0, 50, 160, 16, '#d9b98a');
  b += `<path d="M20 50 V26 L60 16 L100 26 V50Z" fill="#e9e2d6"/><path d="M20 26 L60 16 L100 26" stroke="#9c8f7c" stroke-width="2" fill="none"/>`;
  b += `<path d="M62 18 L70 24 L66 26 L74 30 L68 31" stroke="#3a3a3a" stroke-width="1.4" fill="none"/>`;
  b += rect(52, 34, 16, 16, '#7a6a55');
  b += rect(34, 8, 1.2, 12, '#555') + rect(35.2, 8, 10, 6, '#ffffff', 'stroke="#2a6fb0" stroke-width="0.8"');
  b += `<path d="M66 18 C60 8 72 6 68 0 C80 6 84 10 78 18Z" fill="#6b6b6b" opacity="0.8"/>`;
  for (const [x, y] of [[106, 42], [118, 42], [112, 34], [130, 42]]) b += rect(x, y, 11, 8, '#c48a4a', 'stroke="#8a5a2a" stroke-width="0.6"');
  b += `<g transform="translate(126 12)"><path d="M-8 0 H8 M0 -2 V2" stroke="#222" stroke-width="1.6"/><circle cx="-8" cy="0" r="3" fill="none" stroke="#222"/><circle cx="8" cy="0" r="3" fill="none" stroke="#222"/></g>`;
  return svg('card', b);
}

export const SCENES = { kyiv, train, climate, india, ethiopia, clipper, senate, riyadh, umbrella, flight, himalaya, court, haiti, markets, aid };
