// Dark-blue redraws of the white-background illustrations (AiMesh guide, mesh build-up, topology,
// node status / guides, no-Internet globe). Used only on the ASUS router entry (data-flow="router"),
// drawn straight on the page background — no white panel. Keyed by the original image file name.
(function () {
  const C = {
    floor: '#1d3a63', furn: '#16325a', furn2: '#1f416d', line: '#34507a', bg: '#0b192d',
    dev: '#eef2f7', devEdge: '#a9b8cc', devTop: '#dde5ef', devText: '#9aa8ba',
    blue: '#3aa0e0', glow: '#3fa2f5', green: '#3cb878', link: '#40d27a', yellow: '#f2c94c',
    grey: '#7d8fa8', flower: '#a99bf0', vase: '#5f7593', text: '#ffffff',
  };

  // ZenWiFi-style cube standing on y + h; led = colour of the light bar
  const cube = (x, y, w, h, led = C.blue) => `
    <g transform="translate(${x} ${y})">
      <rect x="5" y="${h - 3}" width="${w - 10}" height="7" rx="3" fill="#06101f" opacity=".55"/>
      <rect width="${w}" height="${h}" rx="${w * 0.09}" fill="${C.dev}" stroke="${C.devEdge}" stroke-width="1.5"/>
      <rect x="${w * 0.06}" y="4" width="${w * 0.88}" height="${h * 0.08}" rx="3" fill="${C.devTop}"/>
      <text x="${w / 2}" y="${h * 0.84}" font-size="${(w * 0.1).toFixed(1)}" font-weight="700" letter-spacing="1" fill="${C.devText}" text-anchor="middle" font-family="Arial, sans-serif">ASUS</text>
      <rect x="${w / 2 - w * 0.08}" y="${h * 0.9}" width="${w * 0.16}" height="3" rx="1.5" fill="${led}"/>
    </g>`;
  const floor = (x, y, w, h = 7) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${C.floor}"/>`;
  // Half-dome glow behind a device (sits on the floor line y)
  const glow = (cx, y, r, color = C.glow) => [1, 0.74, 0.5].map((k, i) =>
    `<path d="M${cx - r * k} ${y} A${r * k} ${r * k} 0 0 1 ${cx + r * k} ${y} Z" fill="${color}" opacity="${[0.1, 0.14, 0.2][i]}"/>`).join('');
  const check = (cx, cy, r, color = C.green) => `
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}"/>
    <path d="M${cx - r * 0.45} ${cy} L${cx - r * 0.1} ${cy + r * 0.35} L${cx + r * 0.48} ${cy - r * 0.33}" fill="none" stroke="#fff" stroke-width="${r * 0.22}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const wifiBadge = (cx, cy, r) => `
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.yellow}"/>
    <g fill="none" stroke="#6b4e00" stroke-width="${r * 0.13}" stroke-linecap="round">
      <path d="M${cx - r * 0.5} ${cy - r * 0.08} A${r * 0.7} ${r * 0.7} 0 0 1 ${cx + r * 0.5} ${cy - r * 0.08}"/>
      <path d="M${cx - r * 0.28} ${cy + r * 0.14} A${r * 0.4} ${r * 0.4} 0 0 1 ${cx + r * 0.28} ${cy + r * 0.14}"/>
    </g>
    <circle cx="${cx}" cy="${cy + r * 0.38}" r="${r * 0.1}" fill="#6b4e00"/>`;
  const windowPane = (x, y, w, h) => `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${C.furn}"/>
    <rect x="${x + w / 2 - 2}" y="${y}" width="4" height="${h}" fill="${C.bg}"/>
    <rect x="${x}" y="${y + h / 2 - 2}" width="${w}" height="4" fill="${C.bg}"/>`;
  const lamp = (cx, y, r) => `
    <path d="M${cx - r} ${y + r * 0.62} A${r} ${r * 0.9} 0 0 1 ${cx + r} ${y + r * 0.62} Z" fill="${C.furn2}"/>
    <path d="M${cx - r * 0.28} ${y + r * 0.62} A${r * 0.28} ${r * 0.28} 0 0 0 ${cx + r * 0.28} ${y + r * 0.62} Z" fill="#2c5486"/>`;
  const vase = (x, y, s = 1) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <path d="M8 22 V-14 M14 22 V-22 M20 22 V-10" stroke="${C.grey}" stroke-width="2"/>
      <circle cx="8" cy="-16" r="6" fill="${C.flower}"/><circle cx="14" cy="-25" r="7" fill="${C.flower}"/><circle cx="21" cy="-12" r="5.5" fill="${C.flower}"/>
      <path d="M6 22 H22 L25 62 H3 Z" fill="${C.vase}"/>
    </g>`;
  const outlet = (x, y) => `
    <rect x="${x}" y="${y}" width="32" height="42" rx="4" fill="${C.furn2}" stroke="${C.line}"/>
    <circle cx="${x + 16}" cy="${y + 21}" r="9" fill="${C.furn}"/>
    <rect x="${x + 12}" y="${y + 17}" width="2.4" height="8" rx="1" fill="${C.grey}"/><rect x="${x + 18}" y="${y + 17}" width="2.4" height="8" rx="1" fill="${C.grey}"/>`;
  const onBubble = (cx, cy, r, tailX, tailY) => `
    <path d="M${cx - r * 0.45} ${cy + r * 0.8} L${tailX} ${tailY} L${cx + r * 0.05} ${cy + r * 0.95} Z" fill="#1f6fe0"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#1f6fe0"/>
    <rect x="${cx - r * 0.33}" y="${cy - r * 0.6}" width="${r * 0.66}" height="${r * 1.2}" rx="${r * 0.1}" fill="#fff"/>
    <rect x="${cx - r * 0.24}" y="${cy - r * 0.08}" width="${r * 0.48}" height="${r * 0.58}" rx="${r * 0.06}" fill="#c9d1dc"/>
    <text x="${cx}" y="${cy - r * 0.2}" font-size="${(r * 0.32).toFixed(1)}" font-weight="700" fill="#333" text-anchor="middle" font-family="Arial, sans-serif">ON</text>`;
  const linkBar = (x1, y1, x2, y2, color, w = 8) => `
    <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w * 2.2}" stroke-linecap="round" opacity=".25"/>
    <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
  const sparkle = (x, y, s = 7) => `<path d="M${x - s} ${y} H${x + s} M${x} ${y - s} V${y + s}" stroke="${C.glow}" stroke-width="2" stroke-linecap="round"/>`;
  const numBadge = (cx, cy, n, fill) => fill
    ? `<circle cx="${cx}" cy="${cy}" r="13" fill="${fill}"/><text x="${cx}" y="${cy + 5}" font-size="15" font-weight="700" fill="#1b1b1b" text-anchor="middle" font-family="Arial, sans-serif">${n}</text>`
    : `<circle cx="${cx}" cy="${cy}" r="12" fill="none" stroke="#fff" stroke-width="2"/><text x="${cx}" y="${cy + 5}" font-size="15" font-weight="700" fill="#fff" text-anchor="middle" font-family="Arial, sans-serif">${n}</text>`;
  const plugCord = (x1, y1, x2, y2) => `
    <path d="M${x1} ${y1} H${x2 - 40} Q${x2 - 28} ${y1} ${x2 - 28} ${y1 - 12} V${y2 + 12} Q${x2 - 28} ${y2} ${x2 - 16} ${y2} H${x2}" fill="none" stroke="#8fa3bd" stroke-width="2.4"/>
    <ellipse cx="${x2 - 4}" cy="${y2}" rx="7" ry="9" fill="#b6c2d2"/>`;

  // Node status: router on top, nodes 1 and 2; node 2's link colour and badge follow the state
  const nodeStatus = (link2, badge2) => ({
    size: [370, 317],
    draw: () => `
      ${linkBar(170, 86, 80, 182, C.link, 9)}
      ${linkBar(200, 86, 290, 182, link2, 9)}
      ${cube(140, 8, 90, 82)}
      ${cube(25, 170, 92, 86)}
      ${cube(253, 170, 92, 86)}
      ${numBadge(71, 296, 1)}
      ${numBadge(299, 296, 2, badge2)}`,
  });

  const ART = {
    // 1_080 Position AiMesh devices properly: open area, flat surface
    'guide-1.jpg': {
      size: [406, 334],
      draw: () => `
        ${windowPane(292, 22, 96, 118)}
        ${lamp(216, 38, 38)}
        ${floor(0, 186, 132)}
        ${cube(32, 130, 54, 56)}
        ${check(88, 131, 12)}
        ${floor(48, 316, 344)}
        ${cube(236, 238, 82, 78)}
        ${check(320, 240, 17)}
        ${vase(344, 254, 0.9)}`,
    },
    // 1_090 Maintain proper distance (1–3 m)
    'guide-2.jpg': {
      size: [422, 340],
      draw: () => `
        ${lamp(218, 40, 40)}
        ${windowPane(304, 16, 100, 120)}
        ${floor(20, 320, 382)}
        ${cube(26, 240, 82, 80)}
        ${cube(314, 240, 82, 80)}
        <path d="M116 282 H306 M116 270 V294 M306 270 V294" stroke="#c9d1dc" stroke-width="2"/>
        <path d="M126 276 L116 282 L126 288 M296 276 L306 282 L296 288" fill="none" stroke="#c9d1dc" stroke-width="2"/>
        <text x="211" y="268" font-size="18" font-weight="700" fill="${C.text}" text-anchor="middle" font-family="Arial, sans-serif">1~3M</text>`,
    },
    // 1_100 Avoid signal interference (microwave)
    'guide-3.jpg': {
      size: [422, 335],
      draw: () => `
        <path d="M24 18 H132" stroke="${C.grey}" stroke-width="4" stroke-linecap="round"/>
        <path d="M44 18 V70 M114 18 V60" stroke="${C.grey}" stroke-width="3"/>
        <circle cx="68" cy="88" r="22" fill="${C.furn2}" stroke="${C.line}" stroke-width="3"/><path d="M68 18 V66" stroke="${C.grey}" stroke-width="3"/>
        <ellipse cx="114" cy="66" rx="10" ry="7" fill="${C.furn2}"/>
        <path d="M172 42 H258" stroke="${C.grey}" stroke-width="3" stroke-linecap="round"/>
        <rect x="186" y="24" width="20" height="16" rx="3" fill="#5b7fb3"/><rect x="214" y="24" width="20" height="16" rx="3" fill="#7ea4d6"/>
        ${glow(230, 315, 135, C.yellow)}
        <rect x="176" y="216" width="142" height="96" rx="8" fill="${C.furn2}" stroke="${C.line}" stroke-width="2"/>
        <rect x="190" y="230" width="92" height="66" rx="4" fill="${C.yellow}" opacity=".75"/>
        <path d="M206 230 V296 M221 230 V296 M236 230 V296 M251 230 V296 M266 230 V296 M190 252 H282 M190 274 H282" stroke="#b8902a" stroke-width="1.5"/>
        <circle cx="300" cy="244" r="4" fill="${C.grey}"/><circle cx="300" cy="262" r="4" fill="${C.grey}"/><circle cx="300" cy="280" r="4" fill="${C.grey}"/>
        <path d="M330 266 H356 V310 H330 Z" fill="${C.vase}"/><path d="M356 276 Q370 278 368 290 Q366 300 356 300" fill="none" stroke="${C.vase}" stroke-width="5"/>
        <rect x="322" y="296" width="14" height="14" rx="2" fill="${C.flower}" opacity=".7"/>
        <path d="M330 186 L320 204 H330 L322 222 L342 198 H331 L340 186 Z" fill="${C.yellow}"/>
        ${floor(278, 182, 136, 6)}
        ${cube(326, 124, 52, 58)}
        ${wifiBadge(372, 126, 12)}
        ${cube(34, 236, 76, 78)}
        ${wifiBadge(108, 238, 17)}
        ${floor(20, 316, 382, 6)}`,
    },
    // 1_110 Power on AiMesh node (ON switch + outlet)
    'guide-4.jpg': {
      size: [422, 284],
      draw: () => `
        ${glow(96, 268, 96)}
        ${plugCord(136, 262, 352, 98)}
        ${outlet(352, 77)}
        ${floor(54, 268, 220, 9)}
        ${cube(56, 188, 80, 80)}
        ${onBubble(262, 66, 42, 232, 122)}`,
    },
    // 1_180 Establishing AiMesh network (clock, two linked cubes)
    'mesh-1.jpg': {
      size: [422, 338],
      draw: () => `
        <circle cx="296" cy="78" r="50" fill="${C.furn}" stroke="${C.line}" stroke-width="3"/>
        <path d="M296 36 V44 M296 112 V120 M254 78 H262 M330 78 H338" stroke="${C.grey}" stroke-width="3" stroke-linecap="round"/>
        <path d="M296 78 L322 60 M296 78 L302 106" stroke="#c9d1dc" stroke-width="4" stroke-linecap="round"/>
        ${glow(110, 318, 100)}${glow(308, 318, 100)}
        ${linkBar(150, 285, 270, 285, C.glow, 7)}
        ${floor(20, 318, 382)}
        ${cube(68, 236, 82, 82)}
        ${cube(268, 236, 82, 82)}`,
    },
    // 1_190 AiMesh network optimisation (node joining)
    'mesh-2.jpg': {
      size: [422, 336],
      draw: () => `
        ${lamp(218, 36, 38)}
        ${windowPane(310, 16, 100, 120)}
        ${vase(296, 130, 0.9)}
        <rect x="282" y="186" width="54" height="5" rx="2" fill="${C.furn2}"/>
        ${glow(214, 316, 100)}
        ${sparkle(158, 168)}${sparkle(268, 146, 5)}
        <path d="M290 186 L286 210" stroke="${C.glow}" stroke-width="3" stroke-linecap="round"/>
        ${floor(108, 316, 214)}
        ${cube(174, 234, 82, 82)}`,
    },
    // 1_200 AiMesh optimisation, can run in background (sofa, floor lamp)
    'mesh-3.jpg': {
      size: [422, 340],
      draw: () => `
        <path d="M338 30 Q360 20 382 30 Q404 40 404 70 V300" fill="none" stroke="${C.grey}" stroke-width="3"/>
        <path d="M318 62 A22 18 0 0 1 362 62 Z" fill="${C.flower}" opacity=".7"/>
        <path d="M384 300 H424" stroke="${C.grey}" stroke-width="4" stroke-linecap="round"/>
        <path d="M262 186 Q262 136 312 134 Q352 132 360 154 L344 200 Q330 216 296 214 L272 212 Q260 208 262 186 Z" fill="${C.furn2}"/>
        ${glow(104, 248, 92)}
        ${sparkle(102, 150)}
        <path d="M58 140 V162 M148 150 V172 M170 146 V168" stroke="${C.glow}" stroke-width="3" stroke-linecap="round"/>
        <rect x="28" y="248" width="150" height="38" rx="4" fill="${C.furn2}"/>
        <path d="M44 286 L40 312 M162 286 L166 312" stroke="${C.grey}" stroke-width="3"/>
        ${vase(184, 256, 0.75)}
        ${cube(64, 172, 80, 78)}`,
    },
    // 1_280 AiMesh topology on Home: Internet → router → 2 nodes over MLO
    'aimesh-topology.jpg': {
      size: [356, 328],
      draw: ({ name }) => {
        const house = (cx, cy, r, fill, ink) => `
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>
          <path d="M${cx - r * 0.42} ${cy - r * 0.02} L${cx} ${cy - r * 0.42} L${cx + r * 0.42} ${cy - r * 0.02} V${cy + r * 0.38} H${cx - r * 0.42} Z" fill="${ink}"/>
          <path d="M${cx - r * 0.14} ${cy + r * 0.16} A${r * 0.16} ${r * 0.16} 0 0 1 ${cx + r * 0.14} ${cy + r * 0.16}" fill="none" stroke="${fill}" stroke-width="2"/>`;
        const pill = (cx, cy, t) => `
          <rect x="${cx - t.length * 4.6 - 12}" y="${cy - 11}" width="${t.length * 9.2 + 24}" height="22" rx="11" fill="${C.furn2}"/>
          <text x="${cx}" y="${cy + 5}" font-size="13" fill="${C.text}" text-anchor="middle">${t}</text>`;
        const mlo = (cx, cy) => `<rect x="${cx - 16}" y="${cy - 8}" width="32" height="16" rx="8" fill="${C.link}"/><text x="${cx}" y="${cy + 4}" font-size="10" font-weight="700" fill="#0b3b1d" text-anchor="middle" font-family="Arial, sans-serif">MLO</text>`;
        const zero = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="9" fill="${C.glow}"/><text x="${cx}" y="${cy + 4}" font-size="11" fill="#fff" text-anchor="middle" font-family="Arial, sans-serif">0</text>`;
        return `
          ${linkBar(178, 80, 178, 140, '#5b7fe0', 6)}
          ${linkBar(160, 192, 92, 262, C.link, 6)}
          ${linkBar(196, 192, 264, 262, C.link, 6)}
          <circle cx="178" cy="44" r="30" fill="${C.glow}" opacity=".18"/>
          <circle cx="178" cy="44" r="22" fill="${C.furn2}" stroke="${C.glow}" stroke-width="2"/>
          <g fill="none" stroke="${C.glow}" stroke-width="1.6"><circle cx="178" cy="44" r="13"/><ellipse cx="178" cy="44" rx="6" ry="13"/><path d="M165 44 H191"/></g>
          ${pill(178, 84, '網際網路')}
          ${house(178, 166, 28, '#2e86f0', '#fff')}${zero(200, 144)}
          ${pill(178, 210, name)}
          ${mlo(124, 228)}${mlo(232, 228)}
          ${house(78, 284, 24, C.furn2, C.glow)}${zero(98, 264)}
          ${house(278, 284, 24, C.furn2, C.glow)}${zero(298, 264)}
          ${pill(78, 318, 'AiMesh 節點')}${pill(278, 318, 'AiMesh 節點')}`;
      },
    },
    // 1_300 node status (offline: grey line, optimising: blue, weak: yellow)
    'node-status-offline.jpg': nodeStatus(C.grey, '#e5a800'),
    'node-status-optimising.jpg': nodeStatus(C.glow, null),
    'node-status-weak.jpg': nodeStatus('#f2a93b', '#e5a800'),
    // 1_310 wait for blinking blue to turn white
    'node-guide-white.jpg': {
      size: [439, 334],
      draw: () => `
        ${windowPane(24, 20, 104, 124)}
        ${glow(218, 316, 112, '#c9d1dc')}
        ${check(218, 156, 17, '#2e7be6')}
        ${vase(300, 254, 0.9)}
        <rect x="292" y="310" width="44" height="6" rx="2" fill="${C.furn2}"/>
        ${floor(20, 316, 340, 5)}
        ${cube(170, 216, 96, 100, '#ffffff')}`,
    },
    // 1_320 improve connection quality when the light is yellow
    'node-guide-yellow.jpg': {
      size: [439, 334],
      draw: () => `
        ${windowPane(168, 20, 104, 124)}
        <path d="M218 170 V140 M218 152 Q206 136 210 124 M218 150 Q232 134 228 122" stroke="${C.grey}" stroke-width="2" fill="none"/>
        <path d="M208 170 H228 L226 186 H210 Z" fill="${C.vase}"/>
        ${linkBar(110, 286, 330, 286, C.yellow, 6)}
        ${floor(14, 318, 412)}
        ${cube(36, 236, 82, 82)}
        ${cube(320, 236, 82, 82, C.yellow)}
        ${wifiBadge(398, 236, 18)}`,
    },
    // 1_330 power on the node if the indicator stays off
    'node-guide-power.jpg': {
      size: [439, 334],
      draw: () => `
        ${glow(140, 314, 104)}
        ${plugCord(180, 308, 378, 140)}
        ${outlet(378, 119)}
        ${floor(64, 314, 224, 9)}
        ${cube(98, 232, 84, 82)}
        ${onBubble(268, 106, 42, 238, 160)}`,
    },
    // 1_340 no Internet: cable into a globe with a warning badge
    'no-internet-globe.jpg': {
      size: [211, 143],
      draw: () => `
        <path d="M6 112 Q40 96 54 86 Q66 78 80 78" fill="none" stroke="${C.glow}" stroke-width="7" stroke-linecap="round"/>
        <circle cx="84" cy="78" r="5" fill="${C.glow}"/>
        <circle cx="136" cy="70" r="58" fill="${C.glow}" opacity=".12"/>
        <circle cx="136" cy="70" r="52" fill="#1f5ea8" stroke="${C.glow}" stroke-width="2.5"/>
        <g fill="none" stroke="#8cc8ff" stroke-width="1.6" opacity=".9">
          <ellipse cx="136" cy="70" rx="22" ry="52"/><ellipse cx="136" cy="70" rx="42" ry="52"/>
          <path d="M84 70 H188 M90 46 H182 M90 94 H182"/>
        </g>
        <circle cx="174" cy="108" r="22" fill="#f5961e"/>
        <rect x="171" y="94" width="6" height="18" rx="3" fill="#fff"/><circle cx="174" cy="119" r="3.4" fill="#fff"/>`,
    },
  };

  window.QIS_DARK_ART = ART;
})();
