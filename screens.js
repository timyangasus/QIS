// QIS flow screens, in flow order.
// code: page number shown in the demo bar, <flow>_<seq> (e.g. 1_010).
// description: plain-language line shown in the demo bar's page list.
// render(): the screen's HTML. Elements with data-go="<screen id>" navigate;
// screens not added yet show a toast. Layout is in pt on the 440 × 956 canvas.
(function () {
  const ICON = {
    plus: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 4v16M4 12h16"/></svg>',
    login: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4h9v16h-9"/><path d="M3 12h11M10 8l4 4-4 4"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4l-8 8 8 8"/></svg>',
    help: '<svg viewBox="0 0 24 24" width="26" height="26"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M9.2 9.3a2.9 2.9 0 0 1 5.6 1c0 1.9-2.8 2.4-2.8 4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="17.6" r="1.2" fill="#fff"/></svg>',
    qr: '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M3 3h7v7H3zm2 2v3h3V5zm9-2h7v7h-7zm2 2v3h3V5zM3 14h7v7H3zm2 2v3h3v-3zm9-2h2v2h-2zm2 2h2v2h-2zm2-2h3v2h-3zm-4 4h2v3h-2zm4 0h3v3h-3z"/></svg>',
    wifiSolid: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M2.5 9a14 14 0 0 1 19 0"/><path d="M6 12.8a9 9 0 0 1 12 0"/><path d="M9.5 16.5a4 4 0 0 1 5 0"/><circle cx="12" cy="19.6" r="1.4" fill="currentColor" stroke="none"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>',
  };

  // Placeholder product drawings (stand-ins until real product images exist)
  function device(type) {
    return `<span class="dev dev-${type}" aria-hidden="true"><span></span></span>`;
  }

  // ASUS router entry (1_031): the model picked there replaces ZenWiFi BT8 in names and pictures
  const isRouterFlow = () => window.QIS_FLOW === 'router';
  const routerModel = () => JSON.parse(sessionStorage.getItem('qis-model') || '{"name":"RT-AX86U","type":"router"}');
  const productName = () => (isRouterFlow() ? routerModel().name : 'ZenWiFi BT8');
  const seriesTitle = () => (isRouterFlow() ? '華碩無線路由器' : '華碩 ZenWiFi 系列');
  // Scene illustration: the white-background photo, or its dark-blue SVG redraw on the router entry
  function sceneImg(file, { cls = '', w, h, style = '', alt = '' }) {
    const art = window.QIS_DARK_ART && window.QIS_DARK_ART[file];
    const c = cls ? ` class="${cls}"` : '';
    const st = style ? ` style="${style}"` : '';
    if (!isRouterFlow() || !art) return `<img${c} src="assets/${file}" alt="${alt}" width="${w}" height="${h}"${st}>`;
    const [vw, vh] = art.size;
    return `<svg${c} viewBox="0 0 ${vw} ${vh}" width="${w}" height="${h}"${st} aria-hidden="true">${art.draw({ name: productName() })}</svg>`;
  }
  // Product picture: ZenWiFi photo, or the picked router's placeholder drawing scaled into the same box
  function productImg(cls, src, w, h, alt = '') {
    if (!isRouterFlow()) return `<img class="${cls}" src="${src}" alt="${alt}" width="${w}" height="${h}">`;
    const s = Math.min(w / 62, h / 62) * 0.8;
    return `<span class="${cls} prod-dev" style="width:${w}px;height:${h}px;--s:${s.toFixed(2)}" role="img" aria-label="${routerModel().name}">${device(routerModel().type)}</span>`;
  }

  // Placeholder QR code (finder squares + a fixed pattern), not scannable
  const QR_PLACEHOLDER = (() => {
    const finder = (x, y) => `<path d="M${x} ${y}h7v7h-7z M${x + 1} ${y + 1}v5h5v-5z M${x + 2} ${y + 2}h3v3h-3z" fill-rule="evenodd"/>`;
    const dots = [[9,1],[11,2],[9,4],[12,5],[10,7],[1,9],[3,10],[5,9],[8,9],[10,10],[12,9],[14,11],[17,9],[19,10],[9,12],[11,13],[13,14],[15,13],[18,13],[9,15],[12,16],[14,17],[16,15],[19,16],[10,18],[13,19],[15,19],[17,18],[19,19],[11,20],[18,20]];
    return `<svg viewBox="0 0 21 21" width="44" height="44" shape-rendering="crispEdges">${finder(0, 0)}${finder(14, 0)}${finder(0, 14)}${dots.map(([x, y]) => `<rect x="${x}" y="${y}" width="1.5" height="1.5"/>`).join('')}</svg>`;
  })();


  // Realistic-looking (but not scannable) 25×25 QR for the simulated camera feed
  const QR_CAMERA = (() => {
    const N = 25;
    let seed = 20260;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const inFinder = (x, y) => (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9);
    const finder = (x, y) => `<path d="M${x} ${y}h7v7h-7z M${x + 1} ${y + 1}v5h5v-5z M${x + 2} ${y + 2}h3v3h-3z" fill-rule="evenodd"/>`;
    let cells = '';
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        if (inFinder(x, y)) continue;
        const timing = (x === 6 || y === 6);
        const on = timing ? (x + y) % 2 === 0 : rand() < 0.48;
        if (on) cells += `M${x} ${y}h1v1h-1z`;
      }
    }
    const align = `<path d="M16 16h5v5h-5z M17 17v3h3v-3z M18 18h1v1h-1z" fill-rule="evenodd"/>`;
    return `<svg viewBox="-1 -1 ${N + 2} ${N + 2}" width="112" height="112" shape-rendering="crispEdges" fill="#111">
      <rect x="-1" y="-1" width="${N + 2}" height="${N + 2}" fill="#fff"/>
      ${finder(0, 0)}${finder(N - 7, 0)}${finder(0, N - 7)}${align}<path d="${cells}"/>
    </svg>`;
  })();

  // ── Setup forms: shared values (prefilled with reasonable demo values) ──
  const FORM = {
    ssid: 'timmmbt8',
    wifiPassword: 'Asus2026@BT8!',
    separate: false,
    iotSsid: '',
    iotPassword: 'Asus2026@IoT!',
    username: 'timmmbt8',
    adminPassword: 'Admin2026@BT8!',
    adminConfirm: 'Admin2026@BT8!',
  };

  const FIELD_ICON = {
    clear: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9.5"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke-linecap="round"/></svg>',
    eyeOff: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="3"/><path d="M4 4l16 16"/></svg>',
    eye: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="3"/></svg>',
  };

  // Big round icon at the top of each setup form (light-blue disc + long shadow)
  const SETUP_ICON = (() => {
    const disc = inner => `<svg viewBox="0 0 112 112" width="112" height="112" aria-hidden="true">
      <defs><clipPath id="disc"><circle cx="56" cy="56" r="56"/></clipPath></defs>
      <circle cx="56" cy="56" r="56" fill="#d6e9fb"/>
      <path d="M56 56L112 112V44L80 30z" fill="#b9d8f7" clip-path="url(#disc)"/>
      ${inner}</svg>`;
    return {
      wifi: disc('<g fill="none" stroke="#1b74e4" stroke-width="6" stroke-linecap="round"><path d="M28 46a40 40 0 0 1 56 0"/><path d="M37 56a27 27 0 0 1 38 0"/><path d="M46 66a14 14 0 0 1 20 0"/></g><circle cx="56" cy="77" r="6" fill="#1b74e4"/>'),
      iot: disc('<path d="M34 54l22-18 22 18v26H34z" fill="none" stroke="#1b74e4" stroke-width="4.5" stroke-linejoin="round"/><g fill="none" stroke="#1b74e4" stroke-width="3.5" stroke-linecap="round"><path d="M44 58a17 17 0 0 1 24 0"/><path d="M49 64a9 9 0 0 1 14 0"/></g><circle cx="56" cy="70" r="2.8" fill="#1b74e4"/><path d="M76 62l10 6v12l-10 6-10-6V68z" fill="#d6e9fb" stroke="#1b74e4" stroke-width="4" stroke-linejoin="round"/><circle cx="76" cy="74" r="4" fill="none" stroke="#1b74e4" stroke-width="3.5"/>'),
      user: disc('<circle cx="56" cy="44" r="14" fill="#1b74e4"/><path d="M30 82c0-14 11-22 26-22s26 8 26 22z" fill="#1b74e4"/>'),
    };
  })();

  // Underlined form field; password fields get an eye toggle and optional strength meter
  function field({ key, label, type = 'text', clear = false, strength = false }) {
    const id = `f-${key}`;
    const pwd = type === 'password';
    return `<div class="field">
      <label class="field-label" for="${id}">${label}</label>
      <div class="field-row${strength ? ' has-strength' : ''}">
        <input class="field-input" id="${id}" data-key="${key}" type="${type}" value="${FORM[key]}" autocomplete="off" autocapitalize="off" spellcheck="false">
        ${pwd ? `<button class="field-icon" data-action="toggle" aria-label="顯示密碼">${FIELD_ICON.eyeOff}</button>`
              : clear ? `<button class="field-icon" data-action="clear" aria-label="清除">${FIELD_ICON.clear}</button>` : ''}
      </div>
      ${strength ? `<div class="strength" data-for="${key}"><i></i><i></i><i></i><i></i><span></span></div>` : ''}
    </div>`;
  }

  function passwordScore(v) {
    let s = 0;
    if (v.length >= 8) s++;
    if (v.length >= 12) s++;
    if (/[a-z]/.test(v) && /[A-Z]/.test(v)) s++;
    if (/\d/.test(v) && /[^A-Za-z0-9]/.test(v)) s++;
    return v ? Math.max(1, s) : 0;
  }

  const STRENGTH = ['', 'Weak', 'Fair', 'Good', 'Strong'];

  // Wires inputs to FORM, clear / show-password buttons and strength meters
  function bindForm(el, onChange) {
    const update = () => {
      el.querySelectorAll('.strength').forEach(m => {
        const score = passwordScore(FORM[m.dataset.for]);
        m.dataset.score = score;
        m.querySelector('span').textContent = STRENGTH[score];
      });
      if (onChange) onChange();
    };
    // el is the shared screen container, so the listener is removed when the page unmounts
    const onInput = e => {
      const k = e.target.dataset.key;
      if (k) FORM[k] = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
      update();
    };
    el.addEventListener('input', onInput);
    el.querySelectorAll('.field-icon').forEach(btn => btn.addEventListener('click', () => {
      const input = btn.parentElement.querySelector('input');
      if (btn.dataset.action === 'clear') {
        input.value = '';
        FORM[input.dataset.key] = '';
        input.focus();
        update();
      } else {
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.innerHTML = show ? FIELD_ICON.eye : FIELD_ICON.eyeOff;
        btn.setAttribute('aria-label', show ? '隱藏密碼' : '顯示密碼');
      }
    }));
    update();
    return () => el.removeEventListener('input', onInput);
  }

  function setupHeader() {
    return `<header class="navbar navbar-guide">
      <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
      <h1 class="navbar-title navbar-title-bold">System Setup</h1>
    </header>`;
  }

  // ── Firmware update (Figma frames 1_171–1_176): no back button while the router is busy ──
  const fwHeader = (title = 'System Setup') => `<header class="navbar navbar-guide">
      <h1 class="navbar-title navbar-title-bold">${title}</h1>
    </header>`;
  function fwAvailable(update, later) {
    return `
      ${fwHeader()}
      <div class="welcome-body">
        ${productImg('apply-device', 'assets/zenwifi-device.png', 166, 202, 'ZenWiFi 路由器')}
        <h2 class="apply-title">New Firmware Available</h2>
        <hr class="fw-divider">
        <p class="fw-desc">We strongly recommend updating to the latest firmware now for a better and more secure experience, including the newest features and stability enhancements.</p>
        <button class="btn-brand welcome-start fw-update" data-go="${update}" data-label="Update">Update</button>
        <button class="guide-link welcome-advanced fw-later" ${later} data-label="Maybe Later">Maybe Later</button>
      </div>
    `;
  }
  // Progress page that moves on by itself when the bar is full (demo length, not the real 1–2 min)
  function fwProgress({ title, desc, nav }) {
    return `
      ${fwHeader(nav)}
      <div class="welcome-body">
        ${productImg('apply-device', 'assets/zenwifi-device.png', 166, 202, 'ZenWiFi 路由器')}
        <h2 class="apply-title">${title}</h2>
        <div class="progress apply-progress fw-progress" role="progressbar" aria-label="${title}"><span class="progress-fill"></span></div>
        <p class="apply-status">${desc}</p>
      </div>
    `;
  }
  const fwAuto = next => () => {
    const timer = setTimeout(() => location.replace(`#${next}`), 3200);
    return () => clearTimeout(timer);
  };

  // ── 1_210 completion: confetti shapes, burst out from behind the router ──
  const CONFETTI_SHAPE = {
    tri: '<svg viewBox="0 0 20 20" width="20" height="20"><path d="M10 2l8 15H2z" fill="currentColor"/></svg>',
    ring: '<svg viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="4"/></svg>',
    bar: '<svg viewBox="0 0 10 44" width="10" height="44"><rect x="1" y="0" width="8" height="44" rx="2" fill="currentColor"/></svg>',
    chip: '<svg viewBox="0 0 26 16" width="26" height="16"><rect width="26" height="16" rx="2" fill="currentColor"/></svg>',
    dot: '<svg viewBox="0 0 30 30" width="30" height="30"><circle cx="15" cy="15" r="15" fill="currentColor"/></svg>',
    pill: '<svg viewBox="0 0 8 22" width="8" height="22"><rect width="8" height="22" rx="4" fill="currentColor"/></svg>',
    gear: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/><circle cx="12" cy="12" r="6.5"/></svg>',
    globe: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c3 3 3 16 0 19M12 2.5c-3 3-3 16 0 19"/></svg>',
    star: '<svg viewBox="0 0 20 20" width="18" height="18"><path d="M10 1l2.6 6 6.4.6-4.9 4.2 1.5 6.3L10 14.8 4.4 18l1.5-6.3L1 7.6 7.4 7z" fill="currentColor"/></svg>',
  };

  // [shape, color, x, y, rotate, delay] — final offsets from the router's top centre
  const DONE_CONFETTI = [
    ['tri', '#6c63e8', 20, -150, 18, 0],
    ['tri', '#e0574f', -150, -100, -30, .05],
    ['ring', '#d9dde3', -6, -132, 0, .1],
    ['bar', '#2a5bd7', -52, -96, -22, 0],
    ['dot', '#bfe3c0', 62, -110, 0, .08],
    ['globe', '#3a7be0', -150, -58, 0, .12],
    ['ring', '#e0574f', 130, -70, 0, .04],
    ['pill', '#7a74ea', -130, -18, 40, .1],
    ['chip', '#1f3fd6', 104, -30, 20, .02],
    ['gear', '#8f8ae0', -160, 16, 0, .14],
    ['gear', '#8f8ae0', 165, 70, 0, .16],
    ['pill', '#bfe3c0', -118, 34, 70, .06],
    ['star', '#f2c94c', 120, -140, 12, .09],
    ['tri', '#2ec4b6', 150, 10, 80, .11],
    ['dot', '#f7c6d9', -70, -138, 0, .13],
  ];

  const esc = v => String(v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // 1_230 summary row icons: Wi-Fi with band label, user outline
  const SUMMARY_ICON = {
    wifi: (band, color) => `<span class="summary-icon" style="color:${color}" aria-hidden="true">
      <svg viewBox="0 0 30 22" width="30" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M3 8a17 17 0 0 1 24 0"/><path d="M7.5 12.5a10.5 10.5 0 0 1 15 0"/><path d="M12 17a4 4 0 0 1 6 0"/></svg>
      <em>${band}</em></span>`,
    user: `<span class="summary-icon" style="color:#1b74e4" aria-hidden="true"><svg viewBox="0 0 30 30" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2"><circle cx="15" cy="10" r="6"/><path d="M4 28c0-7 5-11 11-11s11 4 11 11z" stroke-linejoin="round"/></svg></span>`,
  };

  // ── 1_280 home dashboard icons ──
  const HOME_ICON = {
    google: '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z" fill="#4285f4"/><path d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z" fill="#34a853"/><path d="M6.4 14a6 6 0 0 1 0-3.9V7.5H3.1a10 10 0 0 0 0 9z" fill="#fbbc05"/><path d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.5L6.4 10C7.2 7.8 9.4 6 12 6z" fill="#ea4335"/></svg>',
    info: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="10.5"/><circle cx="12.8" cy="7.3" r="1.1" fill="currentColor" stroke="none"/><path d="M10.6 10.6h2.4l-1.4 6.4h2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bell: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.6 2H4.4z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0" stroke-linecap="round"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 3.5v17M3.5 12h17"/></svg>',
    gauge: '<svg viewBox="0 0 52 40" width="52" height="40" fill="none" stroke="#9b9b9b" stroke-width="4.5"><path d="M5 36a21 21 0 1 1 42 0z" stroke-linejoin="round"/><circle cx="26" cy="27" r="3.2" stroke-width="3"/><path d="M28.5 25l11-8" stroke-linecap="round" stroke-width="3"/></svg>',
    chevrons: '<svg viewBox="0 0 16 12" width="16" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 1l5 5-5 5M9 1l5 5-5 5"/></svg>',
    down: '<svg viewBox="0 0 34 34" width="34" height="34" fill="none" stroke="#5ac8fa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="17" cy="17" r="15.5"/><path d="M17 9v13M11.5 16.5L17 22l5.5-5.5M11 25.5h12"/></svg>',
    up: '<svg viewBox="0 0 34 34" width="34" height="34" fill="none" stroke="#7ed321" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="17" cy="17" r="15.5"/><path d="M17 25V12M11.5 17.5L17 12l5.5 5.5M11 8.5h12"/></svg>',
    www: '<svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" stroke-width="3"><circle cx="24" cy="24" r="21"/><path d="M3 24h42M24 3c-8 9-8 33 0 42M24 3c8 9 8 33 0 42M7 13h34M7 35h34"/><rect x="5" y="17" width="38" height="14" rx="2" fill="#fff" stroke="none"/><text x="24" y="29" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor" stroke="none" font-family="-apple-system, sans-serif">www</text></svg>',
    homeWifi: '<svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M10 40A20 20 0 1 1 38 40"/><path d="M16 19a11 11 0 0 1 16 0M20 23a5.5 5.5 0 0 1 8 0"/><path d="M15 33l9-8 9 8v9H15z" fill="currentColor" stroke="none"/><circle cx="24" cy="26" r="2" fill="#fff" stroke="none"/></svg>',
    wifiRing: '<svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><circle cx="24" cy="24" r="21"/><path d="M12 20a17 17 0 0 1 24 0M16 25a11 11 0 0 1 16 0M20 30a5 5 0 0 1 8 0"/><circle cx="24" cy="34" r="2.2" fill="currentColor" stroke="none"/></svg>',
    tabHome: '<svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 15L16 4l13 11"/><path d="M7 12v16h18V12" fill="#dbe7fa"/></svg>',
    tabDevices: '<svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="13" y="4" width="13" height="21" rx="2"/><path d="M3 15h12v12H3z"/><path d="M2 27h28"/></svg>',
    tabTips: '<svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 19a8.5 8.5 0 1 1 11 0c-1 .9-1.5 2-1.5 3.3V23h-8v-.7c0-1.3-.5-2.4-1.5-3.3z"/><path d="M12.5 27h7M14 30h4"/></svg>',
    tabFamily: '<svg viewBox="0 0 36 32" width="36" height="32" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="8" r="4.5"/><circle cx="26" cy="8" r="4.5"/><circle cx="18" cy="16" r="4"/><path d="M2 26c0-5 3.5-8 8-8 2 0 3.6.6 4.8 1.6M34 26c0-5-3.5-8-8-8-2 0-3.6.6-4.8 1.6M10 30c0-4 3.5-7 8-7s8 3 8 7z" stroke-linejoin="round"/></svg>',
    tabSettings: '<svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M13.5 3h5l.8 3.4 2.6 1.5 3.3-1 2.5 4.3-2.5 2.4v3l2.5 2.4-2.5 4.3-3.3-1-2.6 1.5-.8 3.4h-5l-.8-3.4-2.6-1.5-3.3 1-2.5-4.3 2.5-2.4v-3L3.8 11.2l2.5-4.3 3.3 1 2.6-1.5z"/><circle cx="16" cy="16" r="4.5"/></svg>',
  };

  // Live traffic chart: scrolls left continuously; download (blue) and upload (green) in Kbps
  function startTrafficChart(canvas, onValue) {
    const W = 416, H = 253, N = 70, STEP = 600;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    // Starts like the design: quiet on the left, a burst on the right
    const down = [], up = [];
    for (let i = 0; i < N; i++) {
      const t = i / N;
      const burst = t < .62 ? 0 : t > .86 && t < .93 ? 900 * Math.sin((t - .86) / .07 * Math.PI) : 90 * Math.random() * (t > .7 ? 2 : 1);
      down.push(Math.max(0, burst + (t < .62 ? Math.random() * 2 : 0)));
      up.push(down[i] * (.25 + Math.random() * .2));
    }

    let burstLeft = 0, burstPeak = 0;
    function nextValue() {
      if (burstLeft <= 0 && Math.random() < .12) { burstLeft = 4 + Math.floor(Math.random() * 6); burstPeak = 150 + Math.random() * 850; }
      let v;
      if (burstLeft > 0) { v = burstPeak * (.4 + Math.random() * .6); burstLeft--; }
      else v = Math.random() < .5 ? Math.random() * 6 : 20 + Math.random() * 80;
      return v;
    }

    let last = performance.now(), offset = 0, raf, scale = 1000;
    function path(vals, top) {
      const dx = W / (N - 2);
      const pts = vals.map((v, i) => [i * dx - offset * dx, H - 2 - Math.min(v / top, 1) * (H - 16)]);
      ctx.beginPath();
      ctx.moveTo(pts[0][0], H);
      ctx.lineTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
        const cx = (x0 + x1) / 2;
        ctx.bezierCurveTo(cx, y0, cx, y1, x1, y1);
      }
      return pts;
    }
    function fill(vals, top, fillColor, lineColor) {
      const pts = path(vals, top);
      ctx.lineTo(pts[pts.length - 1][0], H);
      ctx.closePath();
      ctx.fillStyle = fillColor;
      ctx.fill();
      path(vals, top);
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    function frame(now) {
      offset += (now - last) / STEP;
      last = now;
      while (offset >= 1) {
        offset -= 1;
        down.shift(); up.shift();
        const d = nextValue();
        down.push(d);
        up.push(d * (.15 + Math.random() * .35));
        onValue(d, up[up.length - 1]);
      }
      // Ease the vertical scale toward the visible peak
      const peak = Math.max(60, ...down) * 1.08;
      scale += (peak - scale) * .05;
      ctx.clearRect(0, 0, W, H);
      fill(down, scale, 'rgba(120, 200, 245, .75)', '#5bb8ee');
      fill(up, scale, 'rgba(126, 216, 138, .7)', '#62c96f');
      ctx.fillStyle = '#5ec43c';
      ctx.fillRect(0, H - 2, W, 1.5);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(t => { last = t; frame(t); });
    return () => cancelAnimationFrame(raf);
  }

  const formatRate = kbps => kbps >= 1000
    ? `${(kbps / 1000).toFixed(kbps >= 10000 ? 1 : 2)}<small>Mbps</small>`
    : `${kbps >= 100 ? kbps.toFixed(0) : kbps >= 10 ? kbps.toFixed(1) : kbps.toFixed(2)}<small>Kbps</small>`;

  // ── App pages after setup (1_280, 1_290, 1_360): shared top bar, router card, shortcuts, tab bar ──
  const homeTop = () => `
    <header class="home-top">
      <button class="home-back" data-go="back" aria-label="返回">${ICON.back}</button>
      <button class="home-avatar" data-go="account" data-label="帳號">${HOME_ICON.google}</button>
      <h1 class="home-title">首頁</h1>
      <div class="home-actions">
        <button data-go="router-info" data-label="資訊" aria-label="資訊">${HOME_ICON.info}</button>
        <button data-go="notifications" data-label="通知" aria-label="通知">${HOME_ICON.bell}</button>
        <button data-go="opening" aria-label="新增裝置（重新開始 QIS 設定）">${HOME_ICON.plus}</button>
      </div>
    </header>`;

  // connecting: the router is still coming online (狀態：正在連線…) instead of showing its LAN IP
  const routerCard = (connecting = false) => `
    <section class="router-card">
      <button class="router-card-device" data-go="router-detail" data-label="${productName()}">
        ${productImg('', 'assets/zenwifi-device.png', 36, 44)}
        <span>${productName()}</span>
      </button>
      <button class="router-card-info" data-go="router-detail" data-label="${connecting ? '狀態' : '區域網路 IP'}">
        <span class="rc-label">${connecting ? '狀態' : '區域網路 IP'} <i>${HOME_ICON.chevrons}</i></span>
        <span class="rc-value">${connecting ? '正在連線… <span class="rc-spin" aria-hidden="true"></span>' : '192.168.50.1'}</span>
        <span class="rc-label">無線網路名稱</span>
        <span class="rc-value">${esc(FORM.ssid)}</span>
      </button>
      <button class="router-card-speed" data-go="speed-test" data-label="速度測試" aria-label="速度測試">${HOME_ICON.gauge}</button>
    </section>`;

  const homeShortcuts = on => `
    <div class="home-shortcuts">
      <button${on === 'internet' ? ' class="on"' : ''} data-go="internet-status" data-label="網際網路" aria-label="網際網路">${HOME_ICON.www}</button>
      <button${on === 'aimesh' ? ' class="on"' : ''} data-go="aimesh" data-label="AiMesh" aria-label="AiMesh">${HOME_ICON.homeWifi}</button>
      <button data-go="wifi" data-label="無線網路" aria-label="無線網路">${HOME_ICON.wifiRing}</button>
    </div>`;

  const homeTabs = () => `
    <nav class="tab-bar">
      <button class="tab on">${HOME_ICON.tabHome}<span>首頁</span></button>
      <button class="tab" data-go="devices" data-label="裝置">${HOME_ICON.tabDevices}<span>裝置</span><b class="tab-badge">2</b></button>
      <button class="tab" data-go="tips" data-label="提示">${HOME_ICON.tabTips}<span>提示</span></button>
      <button class="tab" data-go="family" data-label="家庭">${HOME_ICON.tabFamily}<span>家庭</span></button>
      <button class="tab" data-go="settings" data-label="設定">${HOME_ICON.tabSettings}<span>設定</span></button>
    </nav>`;

  // 1_300 navbar: ‹ back, bold "System Setup", ?
  const systemSetupHeader = () => `
    <header class="navbar navbar-guide">
      <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
      <h1 class="navbar-title navbar-title-bold">System Setup</h1>
    </header>`;

  const AIMESH_ICON = {
    optimize: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 9a7.5 7.5 0 0 0-13.6-1.8M5 15a7.5 7.5 0 0 0 13.6 1.8"/><path d="M5 4v3.5h3.5M19 20v-3.5h-3.5"/><circle cx="12" cy="12" r="2"/></svg>',
  };

  // 1_340 Feedback card icon, 1_350 clear-field button
  const FEEDBACK_ICON = '<svg viewBox="0 0 36 36" width="36" height="36" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"><path d="M4 5h28v21H14l-8 6v-6H4z"/><path d="M18 10v8" stroke-linecap="round"/><circle cx="18" cy="22" r="1.3" fill="#fff" stroke="none"/></svg>';
  const FB_CLEAR = '<span class="fb-clear" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="10" cy="10" r="8.5"/><path d="M7 7l6 6M13 7l-6 6" stroke-linecap="round"/></svg></span>';


  // 1_070 → phone IP mismatch: how many times this run fell into it. 1st → Page A 1_071,
  // 2nd and later → Page B 1_072. Try Again / ‹ go back to 1_060 to scan again the first 2 times;
  // from the 3rd QR failure on, to 1_050, where the user can pick QR scan or manual Wi‑Fi again.
  // Setup never carries on with a bad IP; a good result goes on as usual.
  // Cleared on 1_010 (also by RESET)
  // Counted per entry (QR / manual): to the user they are two different ways in, so switching
  // entry starts again from Page A
  const IP_MISMATCH = { qr: 0, manual: 0 };
  const ipRetryTo = () => (IP_MISMATCH.qr >= 3 ? 'qr-intro' : 'qr-scan');
  // Manual Wi‑Fi entry 1_065 sets this while it shows: there the error is a popup over the page
  // (Got it → stay and reconnect) instead of a full page. Counted apart from the QR entry
  let manualIpAlert = null;
  const ipMismatch = () => {
    if (manualIpAlert) return manualIpAlert(++IP_MISMATCH.manual === 1 ? 'a' : 'b');
    location.replace(`#${++IP_MISMATCH.qr === 1 ? 'ip-error-1' : 'ip-error-2'}`);
  };
  const IP_ERROR_TEXT = {
    a: '<p>Turn your phone’s Wi‑Fi off, then turn it back on and reconnect to your router.</p>',
    b: `<ol class="manual-alert-steps">
          <li>Re-plug the cable from your upstream device’s LAN port to this router’s WAN port.</li>
          <li>Turn your phone’s Wi‑Fi off and on.</li>
        </ol>`,
  };
  const MANUAL_ICON = {
    settings: `<svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="#7a7a7a"/><circle cx="20" cy="20" r="15.5" fill="none" stroke="#fff" stroke-width="1.4" stroke-dasharray="1.6 1.6"/>
      <circle cx="20" cy="20" r="12" fill="#fff"/><circle cx="20" cy="20" r="9.5" fill="#555"/>
      <g fill="#fff"><path d="M20 20 L18.6 11.5 h2.8 Z"/><path d="M20 20 L27.4 24.3 l-1.4 2.4 Z"/><path d="M20 20 L14 26.7 l-2.4-1.4 Z"/></g>
      <circle cx="20" cy="20" r="2.6" fill="#fff"/><circle cx="20" cy="20" r="1.3" fill="#555"/>
    </svg>`,
    wifi: `<svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true" fill="none" stroke="#1a1a1a" stroke-width="4.4" stroke-linecap="round">
      <path d="M5 16a21 21 0 0 1 30 0"/><path d="M10.5 22a13 13 0 0 1 19 0"/><path d="M16 27.6a5.6 5.6 0 0 1 8 0" /><circle cx="20" cy="32" r="1.6" fill="#1a1a1a" stroke="none"/>
    </svg>`,
    router: `<svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
      <rect x="2" y="24" width="36" height="10" rx="2" fill="#1a1a1a"/><rect x="5" y="28" width="12" height="2" rx="1" fill="#fff"/><rect x="21" y="28" width="12" height="2" rx="1" fill="#fff"/>
      <path d="M26 24 V12" stroke="#1a1a1a" stroke-width="2.4"/>
      <g fill="none" stroke="#1a1a1a" stroke-width="2" stroke-linecap="round"><path d="M21 9a7 7 0 0 1 10 0"/><path d="M18.5 6a11 11 0 0 1 15 0"/></g>
    </svg>`,
  };
  const IP_ERROR_ICON = `
    <svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">
      <circle cx="60" cy="60" r="60" fill="#e6f1fd"/>
      <g fill="none" stroke="var(--brand)" stroke-width="7" stroke-linecap="round">
        <path d="M30 54 a42 42 0 0 1 60 0"/><path d="M40 65 a28 28 0 0 1 40 0"/><path d="M50 76 a14 14 0 0 1 20 0"/>
      </g>
      <circle cx="60" cy="87" r="5" fill="var(--brand)"/>
      <circle cx="88" cy="86" r="14" fill="#e5413b" stroke="#fff" stroke-width="3"/>
      <path d="M88 78 v9" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><circle cx="88" cy="93" r="2.2" fill="#fff"/>
    </svg>`;
  // QR entry: full page (Setup Guide). Try Again / Back go through the screen's back (replacing this
  // page): 1_060 to scan again, from the 3rd time 1_050; nothing re-runs by itself
  const ipErrorPage = body => `
    <header class="navbar navbar-guide">
      <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
      <h1 class="navbar-title">Setup Guide</h1>
    </header>

    <div class="guide-body">
      <div class="ip-error-icon">${IP_ERROR_ICON}</div>
      <h2 class="guide-title">Something went wrong</h2>
      ${body}
      <div class="step-actions">
        <button class="btn-brand" data-go="back" data-label="Try Again">Try Again</button>
        <button class="guide-link" data-go="feedback-consent" data-label="Feedback">Feedback</button>
      </div>
    </div>`;

  // 1_350 發送 normally lands on 1_360; reported from an error page (1_071 / 1_072) it goes back to that page.
  // Set when that page shows, cleared on the other entries (1_010, 1_340)
  let FEEDBACK_RETURN = null;

  // 1_125 Auto Detect → No: the "can't detect WAN" alert pops up over 1_125 (opening 1_125 first
  // when picked again from the demo bar on another page)
  let WAN_ALERT_PENDING = false;

  // Cable Unplugged = No (1_120 / 1_126): re-run the modem steps 1_033 → 1_035 → 1_036, then 1_126.
  // Cleared when the steps are entered from the device lists (1_030 / 1_031) or the check passes
  let CABLE_RETRY = false;

  // After AiMesh (1_200): Internet Connected? → node 台數 (same options either way; see nodeCountAction).
  // INTERNET: answer to Internet Connected?; FINISH: which branch the 1_230 summary closes;
  // NODE_STATE: which 1_300 node status is shown — 'optimising' (moving blue line), 'weak' (yellow line,
  // connection quality can be improved) or 'offline' (grey line, not responding / no MAC address)
  let INTERNET = true;
  let FINISH = 'single';
  let NODE_STATE = 'optimising';
  // 1_230 product image: one BT8 when only the router is set up (node 台數 0), else the 3-pack
  let SINGLE_DEVICE = true;
  // FW check (RD): run once after 1_170. If 1_171 showed there (Update or Maybe Later), it is not asked
  // again; if it did not show, it is asked once after the 1_230 summary instead (single or mesh)
  let FW_SHOWN = false;
  const finishTarget = () => ({ single: 'home', mesh: 'aimesh-topology' }[FINISH]);
  // Each node state has its own light guide after 1_300: optimising → 1_310 (blinking blue),
  // weak → 1_320 (yellow), not responding → 1_330 (power on)
  const NODE_STATUS = {
    optimising: { guide: 1, text: 'AiMesh Node is optimising.' },
    weak: { guide: 2, text: 'AiMesh Node connection quality can be improved.', warn: true },
    offline: { guide: 3, text: 'AiMesh Node is not responding. (No MAC address)', warn: true },
  };
  const afterMesh = () => window.QIS_decide('internet');
  // node 台數？ is asked after Internet Connected? either way.
  // With Internet: 0 台 → 1_210 (single); ≥ 1 台 → 1_220 (its Trouble shooting shows this node state).
  // Without: 0 台 → mobile data check; ≥ 1 台 → 1_300 node status.
  const nodeCountTarget = () => INTERNET ? 'internet-live-mesh' : 'node-status';
  const nodeCountAction = state => () => {
    SINGLE_DEVICE = !state;
    if (state) NODE_STATE = state;
    if (INTERNET) FINISH = state ? 'mesh' : 'single';
    else if (!state) window.QIS_decide('mobile');
  };
  function showWanAlert() {
    const alert = document.querySelector('.wan-type-alert');
    if (alert) return alert.classList.add('show');
    WAN_ALERT_PENDING = true;
    location.hash = 'wan-type';
  }

  // No countdown: the user says when the time is up, so the button can be tapped any time
  function waitPage({ art, title, desc, note, next, button }) {
    return `
      <header class="navbar navbar-guide">
        <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
        <h1 class="navbar-title">Setup Guide</h1>
      </header>

      <div class="guide-body">
        <div class="guide-illust step-illust">${art}</div>
        <h2 class="guide-title">${title}</h2>
        ${desc ? `<p class="guide-desc">${desc}</p>` : ''}
        ${note ? `<p class="wait-note">${note}</p>` : ''}
        <button class="btn-brand wait-continue" data-go="${next}" data-label="${button}">${button}</button>
      </div>`;
  }

  // Setup steps 1–4 and E1 / E2: redrawn from the qis_1207 deck (white line-art modem and ZenWiFi cube).
  // SMIL timed from 0 like the deck's 5 s clips; plays once, then the timer arcs keep turning. Tap to replay
  const SPLINE = 'calcMode="spline" keySplines=".4 0 .2 1;.4 0 .2 1" keyTimes="0;.5;1"';
  const PPT_FLOOR = (y = 204) => `<rect x="30" y="${y}" width="330" height="8" rx="4" fill="#e7e8e7"/>`;
  const PPT_OUTLET = (x, y) => `
    <rect x="${x}" y="${y}" width="30" height="42" rx="3" fill="#eaeaec" stroke="#dcdcdf"/>
    <circle cx="${x + 15}" cy="${y + 21}" r="9" fill="#e4e5f7"/>
    <rect x="${x + 11}" y="${y + 17}" width="2" height="7" rx="1" fill="#8d90a8"/><rect x="${x + 17}" y="${y + 17}" width="2" height="7" rx="1" fill="#8d90a8"/>`;
  // Plug seen from the side, head at (0,0) pointing right; prongs and head are split so the outlet can sit between them
  const PPT_PRONGS = '<rect x="10" y="-4" width="9" height="2" fill="#9a9a9a"/><rect x="10" y="2" width="9" height="2" fill="#9a9a9a"/>';
  const PPT_HEAD = '<ellipse cx="2" cy="0" rx="8" ry="10" fill="#b4b4b4"/><rect x="-10" y="-4" width="6" height="8" rx="2" fill="#9f9f9f"/>';
  const pptPlug = (part, moves) => `<g>${moves}${part}</g>`;
  // Round "3:00 min" timer: track + a turning blue arc, pops in at `at` s
  const PPT_TIMER = (cx, cy, label, at) => `
    <g transform="translate(${cx} ${cy})" opacity="0">
      <set attributeName="opacity" to="1" begin="${at}s" fill="freeze"/>
      <g transform="scale(.6)">
        <animateTransform attributeName="transform" type="scale" values=".6;1.06;1" keyTimes="0;.7;1" begin="${at}s" dur=".4s" fill="freeze"/>
        <circle r="28" fill="#fff" stroke="#e1effd" stroke-width="5"/>
        <circle r="28" fill="none" stroke="#006cdf" stroke-width="5" stroke-linecap="round" stroke-dasharray="48 128">
          <animateTransform attributeName="transform" type="rotate" from="90" to="450" begin="${at}s" dur="2.4s" repeatCount="indefinite"/>
        </circle>
        <text y="1" text-anchor="middle" font-size="17" font-weight="500" fill="#333">${label}</text>
        <text y="16" text-anchor="middle" font-size="12" font-weight="500" fill="#333">min</text>
      </g>
    </g>`;
  // Modem seen from the back (ports), used on steps 1 and 2
  const PPT_MODEM_BACK = (x, y, s = 1) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <path d="M8 0 H130 Q138 0 140 8 L146 54 Q147 63 138 63 H6 Q-3 63 -2 54 L2 8 Q3 0 8 0 Z" fill="#f7f7f7" stroke="#8f8f8f" stroke-width="1.2"/>
      <path d="M34 6 H103 M34 10.5 H103 M34 15 H103" stroke="#c9c9c9" stroke-width="1.6"/>
      <rect x="8" y="26" width="128" height="28" rx="3" fill="#3d3d3d"/>
      <rect x="18" y="35" width="11" height="9" rx="1.5" fill="#3cb5fb"/>
      ${[40, 58, 76].map(px => `<rect x="${px}" y="35" width="11" height="9" rx="1.5" fill="#fdcb55"/>`).join('')}
      <circle cx="116" cy="40" r="6" fill="#bdbdbd" stroke="#e0e0e0" stroke-width="2"/><circle cx="116" cy="40" r="1.8" fill="#3d3d3d"/>
    </g>`;
  // Modem seen from the front (light bar), used on step 3
  const PPT_MODEM_FRONT = leds => `
    <path d="M86 142 H208 Q216 142 218 150 L222 196 Q223 205 214 205 H80 Q71 205 72 196 L76 150 Q78 142 86 142 Z" fill="#f7f7f7" stroke="#8f8f8f" stroke-width="1.2"/>
    <path d="M112 149 H182 M112 153.5 H182 M112 158 H182" stroke="#c9c9c9" stroke-width="1.6"/>
    <rect x="96" y="185" width="102" height="10" rx="3" fill="#3d3d3d"/>
    ${[110, 128, 146, 164, 182].map(leds).join('')}`;
  // ZenWiFi cube, front (ASUS + light) or back (ports)
  const PPT_CUBE = (x, y, w, h, inner) => `
    <g transform="translate(${x} ${y})">
      <rect x="4" y="${h - 4}" width="${w - 8}" height="8" rx="3" fill="#dcdcdc"/>
      <rect width="${w}" height="${h}" rx="10" fill="#f6f6f6" stroke="#9c9c9c" stroke-width="1.2"/>
      ${inner}
    </g>`;

  const PPT_ART = {
    // 1. Plug pulls out of the wall and drops down (1_033 / 1_052: no timer)
    unplug: (() => {
      const cord = (x, y) => `M241 186 Q246 196 262 196 H${x - 32} Q${x - 20} 196 ${x - 20} 184 V${y + 12} Q${x - 20} ${y} ${x - 8} ${y} H${x}`;
      const at = 'begin=".5s" dur="1.3s" fill="freeze" ' + SPLINE;
      const move = `<animateTransform attributeName="transform" type="translate" values="342 58;306 58;310 112" ${at}/>`;
      return `
      ${PPT_FLOOR()}
      <path d="${cord(342, 58)}" fill="none" stroke="#929392" stroke-width="2.4" stroke-linecap="round">
        <animate attributeName="d" values="${cord(342, 58)};${cord(306, 58)};${cord(310, 112)}" ${at}/>
      </path>
      ${pptPlug(PPT_PRONGS, move)}
      ${PPT_OUTLET(331, 37)}
      ${pptPlug(PPT_HEAD, move)}
      ${PPT_MODEM_BACK(124, 142)}`;
    })(),
    // 2. Router + modem from the back: a cable comes out of the modem's LAN port (Modem LAN),
    //    runs under the shelf and plugs into the router's blue WAN port (Router WAN)
    cable: `
      <rect x="0" y="144" width="390" height="10" fill="#e7e8e7"/>
      ${PPT_CUBE(30, 34, 112, 108, `
        <rect x="12" y="88" width="90" height="15" rx="3" fill="#3d3d3d"/>
        ${[19, 37, 55].map(px => `<rect x="${px}" y="91" width="11" height="9" rx="1.5" fill="#fdcb55"/>`).join('')}
        <rect x="79" y="91" width="11" height="9" rx="1.5" fill="#3cb5fb"/>`)}
      ${PPT_MODEM_BACK(196, 70, 1.12)}
      <path d="M359 128 H390" stroke="#929392" stroke-width="2.4"/>
      <path d="M246 150 V166 Q246 178 234 178 H128 Q115 178 115 166 V150" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" fill="none" stroke="#8a8a8a" stroke-width="2.6" stroke-linecap="round">
        <animate attributeName="stroke-dashoffset" from="1" to="0" begin="1.4s" dur="1.3s" fill="freeze" calcMode="spline" keySplines=".4 0 .2 1" keyTimes="0;1"/>
      </path>
      <g opacity="0"><set attributeName="opacity" to="1" begin=".4s" fill="freeze"/>
        <rect x="241" y="125" width="10" height="13" rx="1.5" fill="#e8e8e8" stroke="#555"/><rect x="243" y="137" width="6" height="14" rx="1" fill="#333"/></g>
      <g opacity="0"><set attributeName="opacity" to="1" begin=".9s" fill="freeze"/>
        <rect x="236" y="116" width="20" height="20" rx="4" fill="none" stroke="#e3a92b" stroke-width="2"/>
        <rect x="200" y="74" width="86" height="21" rx="10.5" fill="#fdcb55"/>
        <text x="243" y="89" text-anchor="middle" font-size="11" font-weight="700" fill="#2b2b2b">Modem LAN</text></g>
      <g opacity="0"><set attributeName="opacity" to="1" begin="2.7s" fill="freeze"/>
        <rect x="110" y="124" width="10" height="13" rx="1.5" fill="#e8e8e8" stroke="#555"/><rect x="112" y="136" width="6" height="14" rx="1" fill="#333"/>
        <rect x="105" y="121" width="20" height="20" rx="4" fill="none" stroke="#006cdf" stroke-width="2"/>
        <rect x="72" y="96" width="86" height="21" rx="10.5" fill="#006cdf"/>
        <text x="115" y="111" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">Router WAN</text></g>`,
    // 3. Plug goes back into the wall, a spinner turns while the modem lights come on one by one,
    //    a green check pops, then a 3:30 min timer shows
    plug: (() => {
      const cord = (x, y) => `M218 189 H${x - 34} Q${x - 22} 189 ${x - 22} 177 V${y + 12} Q${x - 22} ${y} ${x - 10} ${y} H${x}`;
      const at = 'begin=".4s" dur=".8s" fill="freeze" calcMode="spline" keySplines=".4 0 .2 1" keyTimes="0;1"';
      const move = `<animateTransform attributeName="transform" type="translate" from="272 77" to="330 77" ${at}/>`;
      return `
      ${PPT_FLOOR()}
      <path d="${cord(272, 77)}" fill="none" stroke="#7f7f7f" stroke-width="2.4" stroke-linecap="round">
        <animate attributeName="d" from="${cord(272, 77)}" to="${cord(330, 77)}" ${at}/>
      </path>
      ${pptPlug(PPT_PRONGS, move)}
      ${PPT_OUTLET(323, 56)}
      ${pptPlug(PPT_HEAD, move)}
      ${PPT_MODEM_FRONT((cx, i) => `<circle cx="${cx}" cy="190" r="2.2" fill="#6a6a6a"><set attributeName="fill" to="#3fd17a" begin="${1.6 + i * 0.25}s" fill="freeze"/></circle>`)}
      <g transform="translate(147 124)" opacity="0">
        <set attributeName="opacity" to="1" begin="1.4s" fill="freeze"/><set attributeName="opacity" to="0" begin="2.7s" fill="freeze"/>
        <circle r="9" fill="none" stroke="#e1effd" stroke-width="3"/>
        <circle r="9" fill="none" stroke="#006cdf" stroke-width="3" stroke-dasharray="16 41">
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur=".9s" repeatCount="indefinite"/>
        </circle>
      </g>
      <g transform="translate(147 120)" opacity="0">
        <set attributeName="opacity" to="1" begin="2.7s" fill="freeze"/>
        <g transform="scale(.4)">
          <animateTransform attributeName="transform" type="scale" values=".4;1.15;1" keyTimes="0;.7;1" begin="2.7s" dur=".35s" fill="freeze"/>
          <circle r="12" fill="#3cb878"/>
          <path d="M-5 0 L-1.5 3.8 L5.5 -3.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </g>`;
    })(),
    // 4. Router plugged in; an ON switch bubble pops; the light breathes green, then turns solid blue
    power: `
      ${PPT_FLOOR()}
      <path d="M243 188 H300 Q312 188 312 176 V60 Q312 50 322 50 H338" fill="none" stroke="#7f7f7f" stroke-width="2.4" stroke-linecap="round"/>
      ${PPT_OUTLET(334, 29)}
      <g transform="translate(341 50)">${PPT_HEAD}</g>
      ${PPT_CUBE(148, 112, 95, 91, `
        <text x="47.5" y="78" text-anchor="middle" font-size="9" font-weight="700" letter-spacing="1" fill="#b9b9b9">ASUS</text>
        <rect x="37" y="85" width="21" height="3.5" rx="1.75" fill="#19fc4d">
          <animate attributeName="opacity" values="1;.3;1" dur="1.2s" begin="0s" end="2.6s" repeatCount="indefinite"/>
          <set attributeName="fill" to="#006cdf" begin="2.6s" fill="freeze"/>
        </rect>`)}
      <g transform="translate(256 59)">
        <g transform="scale(0)">
          <animateTransform attributeName="transform" type="scale" values="0;1.1;1" keyTimes="0;.7;1" begin=".3s" dur=".4s" fill="freeze"/>
          <path d="M-14 26 L-22 40 L-2 30 Z" fill="#006cdf"/>
          <circle r="31" fill="#006cdf"/>
          <rect x="-11" y="-20" width="22" height="40" rx="3" fill="#f2f2f2" stroke="#4a4a4a" stroke-width="1.4"/>
          <rect x="-8" y="-17" width="16" height="17" rx="1.5" fill="#fff" stroke="#9a9a9a" stroke-width=".8"/>
          <text y="-5" text-anchor="middle" font-size="7.5" font-weight="700" fill="#333">ON</text>
          <path d="M-6 6 H6" stroke="#9a9a9a" stroke-width="1"/>
        </g>
      </g>`,
  };
  // E1 1_034: same unplug clip, then the 3:00 min timer pops in
  PPT_ART.unplugTimer = PPT_ART.unplug + PPT_TIMER(195, 84, '3:00', 2);
  // E2 1_037: same plug-in clip, then the 3:30 min timer pops in
  PPT_ART.plugTimer = PPT_ART.plug + PPT_TIMER(144, 52, '3:30', 3.1);
  // 1_124 Set up your node(s): router (solid blue) on the left, a node slides in, then an "at least 1 m" marker
  const PPT_CUBE_FRONT = led => `
    <text x="47.5" y="78" text-anchor="middle" font-size="9" font-weight="700" letter-spacing="1" fill="#b9b9b9">ASUS</text>
    <rect x="37" y="85" width="21" height="3.5" rx="1.75" fill="${led}"/>`;
  PPT_ART.nodes = `
    ${PPT_FLOOR()}
    ${PPT_CUBE(62, 112, 95, 91, PPT_CUBE_FRONT('#006cdf'))}
    <text x="109.5" y="228" text-anchor="middle" font-size="12" font-weight="600" fill="#8a8a8a">Router</text>
    <g opacity="0">
      <set attributeName="opacity" to="1" begin=".3s" fill="freeze"/>
      <animateTransform attributeName="transform" type="translate" values="90 0;0 0" begin=".3s" dur=".9s" calcMode="spline" keySplines=".2 .8 .3 1" keyTimes="0;1" fill="freeze"/>
      ${PPT_CUBE(233, 112, 95, 91, PPT_CUBE_FRONT('#006cdf'))}
      <text x="280.5" y="228" text-anchor="middle" font-size="12" font-weight="600" fill="#8a8a8a">Node</text>
    </g>
    <g opacity="0">
      <animate attributeName="opacity" from="0" to="1" begin="1.4s" dur=".35s" fill="freeze"/>
      <path d="M166 150 H224" stroke="#006cdf" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M172 144 L165 150 L172 156 M218 144 L225 150 L218 156" fill="none" stroke="#006cdf" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="166" y="114" width="58" height="24" rx="12" fill="#006cdf"/>
      <text x="195" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">≥ 1 m</text>
    </g>`;
  const pptArt = svg => `<svg viewBox="0 0 390 230" width="390" height="230" aria-hidden="true">${svg}</svg>`;

  // Setup steps (from 1_030) and Setup Guide 1_052–1_054: one step per page (qis_1207 deck)
  const SETUP_STEPS = [
    {
      art: pptArt(PPT_ART.unplug),
      title: 'Unplug your modem’s power.',
      desc: 'Unplug the power cable from your cable or DSL modem. Then disconnect your old router and any other devices from the modem.',
      label: 'Modem is unplugged',
    },
    {
      art: pptArt(PPT_ART.cable),
      title: 'Connect modem to your router.',
      desc: 'Use a network cable from the modem’s LAN port to your router’s WAN port.',
      label: 'Cable connected',
    },
    {
      art: pptArt(PPT_ART.plug),
      title: 'Plug the modem back in.',
      desc: 'Reconnect the power cable and wait until the modem is ready.',
      label: 'Modem is ready',
    },
    {
      art: pptArt(PPT_ART.power),
      title: 'Power on your router and check the LED light.',
      lights: true,
      label: 'The light is solid blue',
    },
  ];

  // guide: inside the 1_050 Setup Guide (no ? button, no "not solid blue" link)
  function setupStep(n, next, guide = false) {
    const { art, title, desc, lights, label } = SETUP_STEPS[n];
    return `
      <header class="navbar navbar-guide">
        <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
        <h1 class="navbar-title">Setup Guide</h1>
              </header>

      <div class="guide-body">
        <div class="guide-illust step-illust">${art}</div>
        <h2 class="guide-title">${title}</h2>
        ${desc ? `<p class="guide-desc">${desc}</p>` : ''}
        ${lights ? `
          <ol class="led-steps step-lights">
            <li class="led-step">
              <span class="led-swatch led-swatch-green led-breathing"></span>
              <span class="led-text">
                <span class="led-name">Breathing Green</span>
                <span class="led-desc">Your router is starting up. Please wait until the light becomes solid.</span>
              </span>
            </li>
            <li class="led-step">
              <span class="led-swatch led-swatch-blue"></span>
              <span class="led-text">
                <span class="led-name">Solid Blue</span>
                <span class="led-desc">Ready for setup.</span>
              </span>
            </li>
          </ol>` : ''}
        <div class="step-actions">
          <button class="btn-brand" data-go="${next}" data-label="${label}">${label}</button>
          ${lights && !guide ? '<button class="guide-link" data-go="led-not-blue">It is not solid blue light.</button>' : ''}
        </div>
      </div>
    `;
  }

  // 1_121–1_124 WAN not detected: same Setup Guide layout as setupStep, with its own copy
  function wanGuidePage({ art, title, desc, label, next, extra = '' }) {
    return `
      <header class="navbar navbar-guide">
        <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
        <h1 class="navbar-title">Setup Guide</h1>
      </header>

      <div class="guide-body">
        <div class="guide-illust step-illust">${pptArt(art)}</div>
        <h2 class="guide-title">${title}</h2>
        <p class="guide-desc">${desc}</p>
        ${extra}
        <div class="step-actions">
          <button class="btn-brand" data-go="${next}" data-label="${label}">${label}</button>
        </div>
      </div>
    `;
  }

  // Tap the picture to play its animation again
  function mountStepArt(el) {
    const box = el.querySelector('.step-illust');
    const replay = () => { const svg = box.querySelector('svg'); svg.replaceWith(svg.cloneNode(true)); };
    box.addEventListener('click', replay);
    return () => box.removeEventListener('click', replay);
  }

  // ── 1_370 網路診斷 (ported from Network-Diagnostic) ──
  const DIAG_STEPS = [
    { key: 'device', label: '您的裝置', icon: '<rect x="2.5" y="5" width="13" height="9" rx="1.5"/><path d="M1 17h16"/><rect x="15.5" y="8" width="6" height="10" rx="1.4"/>' },
    { key: 'router', label: '華碩路由器', icon: '<rect x="3" y="13" width="18" height="6" rx="2"/><path d="M7 16h.01M11 16h.01"/><path d="M8 13V9M16 13V9"/><path d="M9.5 6.5a3.5 3.5 0 015 0"/>' },
    { key: 'upstream', label: '上游網路設備', icon: '<rect x="9" y="7" width="6" height="12" rx="1.5"/><path d="M12 16h.01"/><path d="M6.5 9.5a4 4 0 000 5M17.5 9.5a4 4 0 010 5M4 7.5a7.5 7.5 0 000 9M20 7.5a7.5 7.5 0 010 9"/>' },
    { key: 'internet', label: '網際網路', icon: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>' },
  ];
  // DNS is folded into Router / Gateway / Internet (the device row is ping only)
  const DIAG_PING_FAIL = {
    device: { title: 'Wi‑Fi 已關閉。', lines: ['請啟用您行動裝置的 Wi‑Fi。'] },
    router: { title: '華碩路由器似乎是離線狀態。', lines: ['請確認華碩路由器是電源開啟的狀態。', '請檢查是否訊號太遠或干擾。', '請重開路由器後再試一次。'] },
    upstream: { title: '上游網路設備似乎是離線狀態。', lines: ['請確認您的上游網路設備是開啟的狀態。', '請重新插拔線路，並確認所有的線路都有正確連接。', '請嘗試重啟上游網路設備。', '請與您的網路服務供應商聯繫，以修正網路連線問題。'] },
    internet: { title: '您的網路服務供應商似乎出了點問題。', lines: ['請與您的網路服務供應商聯繫，以修正網路連線問題。'] },
  };
  const DIAG_DNS_FAIL = {
    router: { title: '路由器無法解析網站名稱。', lines: ['請重新啟動華碩路由器後再試一次。', '若問題持續，請檢查路由器的 DNS 設定，或變更其他 DNS 服務。'] },
    upstream: { title: '網路服務供應商的 DNS 服務可能異常。', lines: ['請嘗試重啟您的上游網路設備。', '您可以嘗試在華碩路由器中改用其他 DNS 服務。', '若問題持續，請聯絡您的網路服務供應商。'] },
    internet: { title: '網域名稱解析異常。', lines: ['部分網站暫時無法使用，請稍後再試。若問題持續，請聯絡網路服務供應商。'] },
  };
  const DIAG_WARN = { title: '此段連線不穩定。', lines: ['偵測到此段連線偶有中斷，可能影響上網穩定性。'] };
  // Per-row result: ok | warn (ping partly failed) | fail (ping failed) | dns (ping ok, DNS failed)
  // | warndns | faildns. Anything but ok/warn is ❌ and stops the run.
  const DIAG_SCENARIOS = {
    success: ['ok', 'ok', 'ok', 'ok'],
    warn: ['ok', 'warn', 'ok', 'warn'],
    fail: ['ok', 'fail', 'pending', 'pending'],
    mixed: ['ok', 'warn', 'fail', 'pending'],
    dns: ['ok', 'ok', 'dns', 'pending'],
    warndns: ['ok', 'warndns', 'pending', 'pending'],
    faildns: ['ok', 'ok', 'faildns', 'pending'],
  };
  let DIAG_SCENARIO = 'fail';
  const diagSev = st => ['fail', 'dns', 'warndns', 'faildns'].includes(st) ? 'fail' : st;
  const DIAG_HERO_ICON = {
    search: '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.5-4.5"/></svg>',
    success: '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    warn: '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="14"/><line x1="12" y1="18.6" x2="12.01" y2="18.6" stroke-width="4.2"/></svg>',
    fail: '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round"><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></svg>',
  };
  function diagStatusIcon(st) {
    const sev = diagSev(st);
    if (sev === 'ok') return '<span class="diag-badge ok"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>';
    if (sev === 'warn') return '<span class="diag-badge warn"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="13.5"/><line x1="12" y1="18.4" x2="12.01" y2="18.4" stroke-width="4"/></svg></span>';
    if (sev === 'fail') return '<span class="diag-badge fail"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></svg></span>';
    if (sev === 'checking') return '<span class="diag-spin"></span>';
    return '<span class="diag-dash">--</span>';
  }

  window.QIS_SCREENS = [
    {
      id: 'opening',
      code: '1_010',
      mount: () => { IP_MISMATCH.qr = 0; IP_MISMATCH.manual = 0; FEEDBACK_RETURN = null; },
      name: '啟動頁',
      description: '啟動頁：打開 App 的第一個畫面，選擇「設定新網路」或「管理已連接的路由器」',
      figmaNode: '711:109',
      render: () => `
        <div class="opening-hero">
          <img src="assets/opening-hero.webp" alt="手機、電腦等各種裝置透過路由器連上網路" width="722" height="902">
        </div>

        <div class="opening-actions">
          <button class="action-card" data-go="series">
            <span class="action-icon">${ICON.plus}</span>
            <span class="action-text">
              <span class="action-title">設定</span>
              <span class="action-sub">設定新網路</span>
            </span>
            <span class="chevron">${ICON.chevron}</span>
          </button>
          <button class="action-card" data-go="manage" data-label="管理">
            <span class="action-icon">${ICON.login}</span>
            <span class="action-text">
              <span class="action-title">管理</span>
              <span class="action-sub">管理已連接的路由器</span>
            </span>
            <span class="chevron">${ICON.chevron}</span>
          </button>
        </div>

        <div class="opening-links">
          <button class="text-link" data-go="feedback-consent">問題回報</button>
          <button class="text-link" data-go="login">帳號登入</button>
        </div>
      `,
    },
    {
      id: 'series',
      back: 'opening',
      code: '1_020',
      name: '選擇系列裝置',
      description: '選擇設定裝置：選要設定的產品系列（無線路由器 / ZenWiFi / Lyra）',
      figmaNode: '711:111',
      render: () => `
        <header class="navbar">
          <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
          <h1 class="navbar-title">選擇設定裝置</h1>
        </header>

        <div class="series-list">
          ${[
            {
              to: 'series-router',
              title: '華碩無線路由器',
              models: 'RT-AX86U、GT-BE98、RT-BE96U、TUF-AX5400、GT6 ...等',
              devices: ['router', 'gaming', 'router-wide', 'gaming-cube'],
            },
            {
              to: 'series-zenwifi',
              title: '華碩 ZenWiFi 系列',
              models: 'ZenWiFi AX、XD6、XT9、ET9、Pro XT12/ET12、BQ16/BQ16 Pro 等',
              devices: ['cube-white', 'tower-white', 'mini-white', 'slim-white', 'tower-black'],
            },
            {
              to: 'series-lyra',
              title: '華碩 Lyra 系列',
              models: 'Lyra, Lyra Mini, Lyra Trio, Lyra Voice',
              devices: ['disc', 'trio', 'bar'],
            },
          ].map(c => `
            <button class="series-card" data-go="${c.to}" data-label="${c.title}">
              <span class="series-title">${c.title}</span>
              <span class="series-models">${c.models}</span>
              <span class="series-devices">${c.devices.map(device).join('')}</span>
              <span class="chevron">${ICON.chevron}</span>
            </button>
          `).join('')}
        </div>
      `,
    },
    {
      id: 'series-router',
      back: 'series',
      code: '1_031',
      name: '選擇無線路由器',
      description: '華碩無線路由器：從清單中點選型號；之後流程同 ZenWiFi（1_033 起），全部頁面改為深藍底',
      theme: 'light',
      flow: 'router',
      render: () => `
        <header class="navbar">
          <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
          <h1 class="navbar-title">華碩無線路由器</h1>
        </header>

        <div class="scroll-body">
          <div class="model-grid">
            ${[
              ['RT-AX86U', 'router'],
              ['GT-BE98', 'gaming'],
              ['RT-BE96U', 'router-wide'],
              ['TUF-AX5400', 'router'],
              ['GT6', 'gaming-cube'],
            ].map(([model, type]) => `
              <button class="model-tile" data-go="modem-unplug" data-label="${model}" data-type="${type}">
                <span class="model-img">${device(type)}</span>
                <span class="model-name">${model}</span>
              </button>
            `).join('')}
          </div>
        </div>
      `,
      // Remember the picked router so later pages show its name and picture
      mount: el => {
        const pick = e => {
          const t = e.target.closest('.model-tile');
          if (t) sessionStorage.setItem('qis-model', JSON.stringify({ name: t.dataset.label, type: t.dataset.type }));
        };
        CABLE_RETRY = false;
        el.addEventListener('click', pick, true);
        return () => el.removeEventListener('click', pick, true);
      },
    },
    {
      id: 'series-zenwifi',
      back: 'series',
      code: '1_030',
      name: '選擇 ZenWiFi 裝置',
      flow: 'zenwifi',
      description: '華碩 ZenWiFi 系列：從清單中點選要設定的 ZenWiFi 型號',
      figmaNode: '711:115',
      mount: () => { CABLE_RETRY = false; },
      theme: 'light',
      render: () => `
        <header class="navbar">
          <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
          <h1 class="navbar-title">華碩 ZenWiFi 系列</h1>
        </header>

        <div class="scroll-body">
          <div class="model-grid">
            ${[
              ['BD5 Outdoor', 'slim-white'],
              ['BD4 Outdoor', 'slim-white'],
              ['BE5000', 'cube-white'],
              ['BE3600', 'cube-white'],
              ['BD5', 'cube-white'],
              ['BD4', 'cube-white'],
              ['BE14000', 'tower-white'],
              ['BT8P', 'tower-white'],
              ['BT6/BT8', 'tower-white'],
              ['BT10', 'tower-white'],
              ['BQ16 Pro/BE30000', 'tower-white'],
              ['BQ16', 'tower-white'],
              ['ET9/AXE7800', 'cube-white'],
              ['Pro ET12', 'tower-black'],
              ['Pro XT12', 'tower-black'],
            ].map(([model, type]) => `
              <button class="model-tile" data-go="modem-unplug" data-label="${model}">
                <span class="model-img">${device(type)}</span>
                <span class="model-name">${model}</span>
              </button>
            `).join('')}
          </div>
        </div>
      `,
    },
    {
      id: 'modem-unplug',
      get back() { return CABLE_RETRY ? 'welcome' : window.QIS_FLOW === 'router' ? 'series-router' : 'series-zenwifi'; },
      code: '1_033',
      name: 'Step 1 拔下數據機電源',
      description: '設定步驟 1：先拔數據機電源，再拔掉舊路由器和其他裝置；按 Modem is unplugged',
      theme: 'light',
      render: () => setupStep(0, 'modem-connect'),
      mount: mountStepArt,
    },
    {
      id: 'modem-connect',
      back: 'modem-unplug',
      code: '1_035',
      name: 'Step 2 連接網路線',
      description: '設定步驟 2：用網路線從數據機的 LAN 埠接到路由器的 WAN 埠；按 Cable connected',
      theme: 'light',
      render: () => setupStep(1, 'modem-plug'),
      mount: mountStepArt,
    },
    {
      id: 'modem-plug',
      back: 'modem-connect',
      code: '1_036',
      name: 'Step 3 插回數據機電源',
      description: '設定步驟 3：插回數據機電源，等數據機就緒；按 Modem is ready',
      theme: 'light',
      // Normal setup → 1_040; Cable Unplugged = No → 1_126 Try Again
      render: () => setupStep(2, CABLE_RETRY ? 'wan-retry' : 'led-check'),
      mount: mountStepArt,
    },
    {
      id: 'led-check',
      back: 'modem-plug',
      code: '1_040',
      name: 'Step 4 開啟路由器、確認燈號',
      description: '設定步驟 4：打開路由器電源，看燈號從呼吸綠燈變成恆亮藍燈；按 The light is solid blue 到 1_050',
      theme: 'light',
      render: () => setupStep(3, 'qr-intro'),
      mount: mountStepArt,
    },
    {
      id: 'modem-wait-off',
      back: 'welcome',
      code: '1_034',
      name: 'E1 拔電等 3 分鐘',
      description: '未偵測到 WAN 第 1 步：拔掉數據機電源、再拔數據機上的網路線，等 3 分鐘，不倒數；按 Off for 3 minutes 隨時可按，到 1_037',
      theme: 'light',
      render: () => waitPage({
        title: 'No Internet from your modem',
        art: pptArt(PPT_ART.unplugTimer),
        desc: 'We couldn’t detect an Internet connection from your modem. Unplug its power cable, then disconnect the Ethernet cable between the modem and your router. Wait 3 minutes.',
        next: 'modem-wait-start',
        button: 'Off for 3 minutes',
      }),
      mount: mountStepArt,
    },
    {
      id: 'modem-wait-start',
      back: 'modem-wait-off',
      code: '1_037',
      name: 'E2 插回等 3 分半',
      description: '未偵測到 WAN 第 2 步：接回數據機網路線、插回電源，等 3.5 分鐘，不倒數；按 Modem is ready 隨時可按，到 1_140',
      theme: 'light',
      render: () => waitPage({
        title: 'Plug your modem back in.',
        art: pptArt(PPT_ART.plugTimer),
        desc: 'Your modem needs a longer break to recognize your router. Reconnect the Ethernet cable to the modem, plug the power back in, and wait 3.5 minutes.',
        next: 'setup-ssid',
        button: 'Modem is ready',
      }),
      mount: mountStepArt,
    },
    {
      id: 'qr-intro',
      back: 'led-check',
      code: '1_050',
      name: 'QR Code 找裝置',
      description: '掃描 QR Code：說明路由器上的 QR Code 在哪裡，選擇用相機掃描或手動連 WiFi',
      figmaNode: '711:117',
      theme: 'light',
      render: () => `
        <header class="navbar">
          <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
          <h1 class="navbar-title">${seriesTitle()}</h1>
          <button class="navbar-btn navbar-btn-right" data-sheet="open" aria-label="說明">${ICON.help}</button>
        </header>

        <div class="qr-body">
          <p class="qr-subtitle">掃描 ASUS Router 上的 QR Code。</p>

          <div class="qr-illust" aria-hidden="true">
            ${productImg('', 'assets/zenwifi-device.png', 120, 146)}
            <span class="qr-sticker">${QR_PLACEHOLDER}</span>
          </div>

          <div class="qr-hint">
            <p>在您的 ASUS 路由器上可以找到 QR Code。</p>
            <ol>
              <li>在可拆除的透明塑膠環上。</li>
              <li>在背面/底部的標籤上。</li>
            </ol>
          </div>

          <div class="qr-actions">
            <button class="pill-btn" data-go="qr-scan">${ICON.qr}<span>啟用相機和掃描</span></button>
            <button class="pill-btn" data-go="manual-wifi" data-label="手動 WiFi 連線">${ICON.wifiSolid}<span>手動 WiFi 連線</span></button>
          </div>
        </div>

        <div class="action-sheet" data-sheet="close">
          <div class="action-sheet-panel">
            <div class="action-sheet-group">
              <button class="action-sheet-btn" data-go="setup-guide-2">Setup Guide</button>
              <button class="action-sheet-btn" data-go="led-guide">LED Guide</button>
            </div>
            <button class="action-sheet-btn action-sheet-cancel" data-sheet="close">Cancel</button>
          </div>
        </div>
      `,
      // ? opens an iOS action sheet; tapping Cancel or the dimmed area closes it
      mount: el => {
        const sheet = el.querySelector('.action-sheet');
        const onClick = e => {
          const t = e.target.closest('[data-sheet]');
          if (!t || (t === sheet && e.target !== sheet)) return;
          sheet.classList.toggle('show', t.dataset.sheet === 'open');
        };
        el.addEventListener('click', onClick);
        return () => el.removeEventListener('click', onClick);
      },
    },
    {
      id: 'setup-guide-2',
      back: 'qr-intro',
      code: '1_052',
      name: 'Setup Guide 1/3',
      description: '1_050 的 ? → Setup Guide 1/3：同 1_033 步驟 1，拔下數據機電源',
      theme: 'light',
      render: () => setupStep(0, 'setup-guide-3', true),
      mount: mountStepArt,
    },
    {
      id: 'setup-guide-3',
      back: 'setup-guide-2',
      code: '1_053',
      name: 'Setup Guide 2/3',
      description: 'Setup Guide 2/3：同 1_035 步驟 2，連接網路線',
      theme: 'light',
      render: () => setupStep(1, 'setup-guide-4', true),
      mount: mountStepArt,
    },
    {
      id: 'setup-guide-4',
      back: 'setup-guide-3',
      code: '1_054',
      name: 'Setup Guide 3/3',
      description: 'Setup Guide 3/3：同 1_036 步驟 3，插回數據機電源',
      theme: 'light',
      render: () => setupStep(2, 'qr-intro', true),
      mount: mountStepArt,
    },
    {
      id: 'led-guide',
      back: 'qr-intro',
      code: '1_056',
      name: 'LED Guide',
      description: '1_050 的 ? → LED Guide：路由器正面燈號顏色代表的狀態',
      figmaNode: '1891:1333',
      theme: 'light',
      render: () => `
        <header class="navbar navbar-guide">
          <h1 class="navbar-title">LED Guide</h1>
        </header>

        <div class="led-guide-body">
          ${productImg('led-guide-device', 'assets/led-guide-device.jpg', 164, 155)}
          <p class="led-guide-intro">The light on the front of your ${productName()} provides a general status update at a glance.</p>
          <ul class="led-guide-list">
            ${[
              ['green', `Your ${productName()} is starting up.`],
              ['blue', `Your ${productName()} is ready for setup.`],
              ['blue-blink', 'Your node is syncing with the router.'],
              ['white', `Your ${productName()} is online and all is well.`],
              ['yellow', `The connection between your ${productName()} router and the node is weak.`],
              ['red', `Your ${productName()} router has no Internet connection / Your node is disconnected from the router.`],
              ['green-glow', 'Your mesh system is under optimization.<br>*This process might last for 1-10 minutes to verify that any radar in proximity is not using DFS frequencies in compliance with local government regulation.'],
            ].map(([c, t]) => `<li><span class="led-guide-swatch is-${c}"></span><span>${t}</span></li>`).join('')}
          </ul>
          <button class="pill-btn led-guide-ok" data-go="back">OK</button>
        </div>
      `,
    },
    {
      id: 'qr-scan',
      back: 'qr-intro',
      code: '1_060',
      name: '啟用相機掃描',
      description: '相機掃描：把相機對準路由器上的 QR Code，掃到後系統詢問是否加入路由器的 Wi-Fi',
      figmaNode: '711:155',
      theme: 'light',
      render: () => `
        <header class="navbar">
          <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
          <h1 class="navbar-title">連線到ASUS Router</h1>
        </header>

        <div class="scan-body">
          <p class="qr-subtitle">將相機對準 QR Code。</p>

          <button class="scan-view" data-action="scan" aria-label="模擬掃描到 QR Code">
            <!-- Simulated camera feed: close-up of the router with its QR sticker, drifting like a handheld phone -->
            <span class="scan-feed" aria-hidden="true">
              <span class="cam-scene">
                <span class="cam-router"></span>
                <span class="cam-label">
                  ${QR_CAMERA}
                  <span class="cam-label-text">SSID: ASUS_14_BT8</span>
                </span>
              </span>
              <span class="cam-vignette"></span>
              <span class="cam-focus"></span>
            </span>
            <span class="scan-line"></span>
            <span class="scan-corner tl"></span><span class="scan-corner tr"></span>
            <span class="scan-corner bl"></span><span class="scan-corner br"></span>
          </button>

          <div class="scan-hint">
            <p>在您的 ASUS 路由器上可以找到 QR Code。</p>
            <p>1. 在可拆除的透明塑膠環上。<br>2. 在背面/底部的標籤上。</p>
            <p>確定您在光線充足的環境下進行掃描。</p>
          </div>

          <div class="scan-actions">
            <button class="pill-btn" data-go="manual-wifi" data-label="手動 WiFi 連線">${ICON.wifiSolid}<span>手動 WiFi 連線</span></button>
          </div>
        </div>

        <!-- Simulated iOS system alert shown once the QR code is "found" -->
        <div class="ios-alert-layer" hidden>
          <div class="ios-alert" role="alertdialog" aria-labelledby="join-wifi-title">
            <p class="ios-alert-title" id="join-wifi-title">「華碩路由器」想要<br>加入 Wi-Fi 網路「ASUS_14_BT8」嗎？</p>
            <div class="ios-alert-buttons">
              <button data-action="cancel">取消</button>
              <button data-go="detecting">加入</button>
            </div>
          </div>
        </div>
      `,
      // Pretend the camera finds the QR code after a moment (or right away on tap)
      mount: el => {
        const layer = el.querySelector('.ios-alert-layer');
        let timer;
        const found = () => { clearTimeout(timer); layer.hidden = false; el.classList.add('scan-found'); };
        const rescan = () => { layer.hidden = true; el.classList.remove('scan-found'); timer = setTimeout(found, 2500); };
        el.querySelector('[data-action="scan"]').addEventListener('click', found);
        el.querySelector('[data-action="cancel"]').addEventListener('click', rescan);
        rescan();
        return () => clearTimeout(timer);
      },
    },
    {
      id: 'manual-wifi',
      back: 'qr-intro',
      code: '1_065',
      name: '手動 WiFi 連線',
      description: '手動連線：請使用者到手機的 Wi‑Fi 設定，連上路由器預設的 SSID 後回到 App；App 一直在背景搜尋路由器，連上 IP 不對時跳出彈窗',
      theme: 'light',
      render: () => `
        <header class="navbar">
          <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
          <h1 class="navbar-title">Connect to ASUS Router</h1>
        </header>

        <div class="manual-body">
          <p class="manual-title">Be ready to search...</p>
          <span class="ios-spinner manual-spinner" role="progressbar" aria-label="搜尋中">${'<i></i>'.repeat(8)}</span>

          <div class="manual-step">${MANUAL_ICON.settings}<p>1. Open your mobile device's wireless settings.</p></div>
          <div class="manual-step">${MANUAL_ICON.wifi}<div>
            <p>2. Find the default ASUS network name(SSID) and connect.</p>
            <p class="manual-ssid-label">Default Network Name(SSID)</p>
            <p>ASUS / ASUS_XX /<br>ASUS_XX_2G / RT_XX</p>
          </div></div>

          <div class="manual-settings" aria-hidden="true">
            <div class="manual-settings-head"><span class="manual-settings-back">‹</span>Wi-Fi</div>
            <div class="manual-settings-group">
              <div class="manual-settings-row"><span>Wi-Fi</span><span class="manual-toggle"></span></div>
              <div class="manual-settings-row manual-settings-net"><span class="manual-check">✓</span><span class="manual-ssid">ASUS_XX <i>Home</i></span>${'<span class="manual-net-icons">🔒 <b>ⓘ</b></span>'}</div>
            </div>
            <p class="manual-settings-caption">My Networks</p>
            <div class="manual-settings-group">
              <div class="manual-settings-row manual-settings-net"><span class="manual-check"></span><span class="manual-ssid">ASUS_XX <i>Home</i></span>${'<span class="manual-net-icons">🔒 <b>ⓘ</b></span>'}</div>
            </div>
          </div>

          <div class="manual-step">${MANUAL_ICON.router}<p>3. After a successful connection to the SSID, return to ASUS Router App.</p></div>
        </div>

        <div class="wan-type-alert manual-ip-alert" role="alertdialog" aria-labelledby="manual-ip-title">
          <div class="wan-alert-card">
            <h2 id="manual-ip-title">Something went wrong</h2>
            <div class="manual-ip-text"></div>
            <button class="wan-alert-ok">Got it</button>
          </div>
        </div>
      `,
      // The app keeps searching while the user joins the SSID in iOS Settings. Demo: ~1.5 s in, ask the
      // 1_070 result (正常 → 1_080; IP mismatch → popup A / B over this page). Got it closes it and
      // the search goes on, asking again ~1.5 s later
      mount: el => {
        const alert = el.querySelector('.manual-ip-alert');
        let timer;
        const search = () => { clearTimeout(timer); timer = setTimeout(() => window.QIS_decide('ip'), 1500); };
        manualIpAlert = page => {
          el.querySelector('.manual-ip-text').innerHTML = IP_ERROR_TEXT[page];
          alert.classList.add('show');
          el.classList.add('manual-paused'); // search stops while the popup is up: no spinner behind it
        };
        el.querySelector('.wan-alert-ok').addEventListener('click', () => {
          alert.classList.remove('show');
          el.classList.remove('manual-paused');
          search();
        });
        search();
        return () => { clearTimeout(timer); manualIpAlert = null; el.classList.remove('manual-paused'); };
      },
    },
    {
      id: 'detecting',
      back: 'qr-scan',
      code: '1_070',
      name: '偵測路由器',
      description: '偵測中：加入路由器的 Wi-Fi 後，App 正在搜尋 ASUS 路由器',
      figmaNode: '711:107',
      theme: 'light',
      render: () => `
        <header class="navbar">
          <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
          <h1 class="navbar-title">Detecting</h1>
        </header>

        <div class="detecting-body">
          <p class="detecting-text">Searching for ASUS router...</p>
          <span class="ios-spinner" role="progressbar" aria-label="搜尋中">${'<i></i>'.repeat(8)}</span>
        </div>
      `,
      // After ~2s the demo asks how the router check went (normal / phone IP mismatch);
      // each next page replaces this one so Back skips it
      mount: () => {
        const timer = setTimeout(() => window.QIS_decide('ip'), 2000);
        return () => clearTimeout(timer);
      },
    },
    {
      id: 'ip-error-1',
      get back() { return ipRetryTo(); },
      code: '1_071',
      name: 'IP 錯誤 Page A（第 1 次）',
      description: '手機 IP mismatch 第 1 次（QR 入口整頁）：請手機 Wi‑Fi 關掉再開、重新連上路由器；Try Again／‹ 回 1_060 重新掃描',
      theme: 'light',
      mount: () => { FEEDBACK_RETURN = 'ip-error-1'; },
      render: () => ipErrorPage('<p class="guide-desc ip-error-desc">Turn your phone’s Wi‑Fi off, then turn it back on and reconnect to your router.</p>'),
    },
    {
      id: 'ip-error-2',
      get back() { return ipRetryTo(); },
      code: '1_072',
      name: 'IP 錯誤 Page B（第 2 次起）',
      description: '手機 IP mismatch 第 2 次起（QR 入口整頁）：① 重插網路線（上層裝置 LAN → 本機 WAN）② 手機 Wi‑Fi 關掉再開；第 2 次 Try Again／‹ 回 1_060 重新掃描，第 3 次起回 1_050 讓使用者重選掃描或手動，一直循環到成功',
      theme: 'light',
      mount: () => { FEEDBACK_RETURN = 'ip-error-2'; },
      render: () => ipErrorPage(`
        <ol class="unplug-steps ip-error-steps">
          <li class="on">Re-plug the cable from your upstream device’s LAN port to this router’s WAN port.</li>
          <li class="on">Turn your phone’s Wi‑Fi off and on.</li>
        </ol>`),
    },
    ...[
      {
        code: '1_080',
        title: 'Position AiMesh devices Properly',
        desc: 'Ensure AiMesh devices are in an open area and on a flat hard surface.',
        summary: '擺放位置：AiMesh 裝置要放在空曠處、平坦堅硬的表面上',
        figmaNode: '802:285',
        img: 'guide-1.jpg', w: 406, h: 334, top: 19,
      },
      {
        code: '1_090',
        title: 'Maintain Proper Distance',
        desc: 'Place AiMesh devices within 3 meters of each other.',
        summary: '保持距離：AiMesh 裝置之間距離 3 公尺以內',
        figmaNode: '802:266',
        img: 'guide-2.jpg', w: 422, h: 340, top: 19,
      },
      {
        code: '1_100',
        title: 'Avoid Signal Interference',
        desc: 'Keep the AiMesh devices away from appliances and devices that use the 2.4GHz band to avoid interference.',
        summary: '避免干擾：遠離使用 2.4GHz 頻段的家電和裝置',
        figmaNode: '802:246',
        img: 'guide-3.jpg', w: 422, h: 335, top: 19,
      },
      {
        code: '1_110',
        title: 'Power on AiMesh Node',
        desc: 'Turn on the node. It will automatically look for the AiMesh router, and the light will blink blue while connecting.',
        summary: '開啟節點電源：節點會自動尋找 AiMesh 路由器，連線時燈號閃藍燈',
        figmaNode: '802:221',
        img: 'guide-4.jpg', w: 422, h: 284, top: 40,
        extra: `
          <ul class="guide-legend">
            <li><span class="led-swatch-sm led-swatch-green"></span>AiMesh node is starting up.</li>
            <li><span class="led-swatch-sm led-swatch-brand"></span>AiMesh node is syncing with the AiMesh router.</li>
          </ul>
          <button class="guide-link" data-go="led-not-match">LED Color Not Matching Above?</button>
        `,
      },
    ].map((g, i, all) => ({
      id: `guide-${i + 1}`,
      back: i === 0 ? 'qr-scan' : `guide-${i}`,
      code: g.code,
      name: `設定指南 ${i + 1}/${all.length}`,
      description: `設定指南 ${i + 1}/${all.length}：${g.summary}`,
      figmaNode: g.figmaNode,
      theme: 'light',
      render: () => `
        <header class="navbar navbar-guide">
          <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
          <h1 class="navbar-title">Setup Guide</h1>
        </header>

        <div class="guide-body">
          <div class="guide-illust">
            ${sceneImg(g.img, { w: g.w, h: g.h, style: `margin-top:${g.top}px` })}
          </div>
          <h2 class="guide-title">${g.title}</h2>
          <p class="guide-desc">${g.desc}</p>
          ${g.extra || ''}
          <button class="btn-brand" data-go="${i + 1 < all.length ? `guide-${i + 2}` : 'welcome'}" data-label="Next">Next</button>
        </div>
      `,
    })),
    {
      id: 'welcome',
      back: 'guide-4',
      code: '1_120',
      name: '安裝歡迎頁',
      description: '安裝歡迎頁：顯示偵測到的機型 ZenWiFi BT8，按 Get Started 開始設定',
      figmaNode: '757:192',
      theme: 'light',
      render: () => `
        <header class="navbar navbar-guide">
          <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
          <h1 class="navbar-title navbar-title-bold">System Setup</h1>
        </header>

        <div class="welcome-body">
          ${productImg('welcome-device', 'assets/bt8-3pack.jpg', 276, 176, 'ZenWiFi BT8 三入組')}
          <h2 class="welcome-model">${productName()}</h2>
          <button class="btn-brand welcome-start" data-decide="wan">Get Started</button>
          <button class="guide-link welcome-advanced" data-go="advanced-settings">Advanced Settings</button>
        </div>
      `,
    },
    {
      id: 'wan-guide-1',
      back: 'welcome',
      code: '1_121',
      name: 'WAN 未偵測 1/4 接網路線',
      description: 'Cable Unplugged = No 第 1 頁：用網路線把數據機的 LAN 埠接到路由器的 WAN 埠',
      theme: 'light',
      render: () => wanGuidePage({
        art: PPT_ART.cable,
        title: 'Connect modem to your router.',
        desc: 'We couldn’t detect a cable in your router’s WAN port. Use a network cable from the modem’s LAN port to your router’s WAN port.',
        label: 'Cable connected',
        next: 'wan-guide-2',
      }),
      mount: mountStepArt,
    },
    {
      id: 'wan-guide-2',
      back: 'wan-guide-1',
      code: '1_122',
      name: 'WAN 未偵測 2/4 拔數據機電源',
      description: 'Cable Unplugged = No 第 2 頁：重啟數據機（一）拔下數據機電源線',
      theme: 'light',
      render: () => wanGuidePage({
        art: PPT_ART.unplug,
        title: 'Restart your modem.',
        desc: 'Unplug the power cable from your modem.',
        label: 'Modem is unplugged',
        next: 'wan-guide-3',
      }),
      mount: mountStepArt,
    },
    {
      id: 'wan-guide-3',
      back: 'wan-guide-2',
      code: '1_123',
      name: 'WAN 未偵測 3/4 插回數據機電源',
      description: 'Cable Unplugged = No 第 3 頁：重啟數據機（二）插回電源線，等數據機啟動',
      theme: 'light',
      render: () => wanGuidePage({
        art: PPT_ART.plug,
        title: 'Plug the modem back in.',
        desc: 'Reconnect the power cable and wait until the modem is ready.',
        label: 'Modem is ready',
        next: 'wan-guide-4',
      }),
      mount: mountStepArt,
    },
    {
      id: 'wan-guide-4',
      back: 'wan-guide-3',
      code: '1_124',
      name: 'WAN 未偵測 4/4 設定節點',
      description: 'Cable Unplugged = No 第 4 頁：路由器和節點放在同一房間、至少相距 1 公尺，全部開機待命；可看 LED Guide',
      theme: 'light',
      render: () => wanGuidePage({
        art: PPT_ART.nodes,
        title: 'Set up your node(s).',
        desc: `1. During setup, place your ${productName()} router and node(s) in the same room, at least 1 m apart.<br><br>2. Make sure all devices are powered on and ready for setup. Your node(s) will connect to the router automatically.`,
        extra: '<button class="guide-link wan-guide-led" data-go="led-guide">See LED Guide</button>',
        label: 'Next',
        next: 'wan-retry',
      }),
      mount: mountStepArt,
    },
    {
      id: 'wan-retry',
      back: 'modem-plug',
      code: '1_126',
      name: 'WAN 未偵測 重新嘗試',
      description: 'Cable Unplugged = No 引導結束：Try Again 再偵測一次 WAN（同 1_120 的判斷）；Advanced Settings 到 1_125 手動選 WAN Type',
      theme: 'light',
      render: () => `
        <header class="navbar navbar-guide">
          <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
          <h1 class="navbar-title navbar-title-bold">System Setup</h1>
        </header>

        <div class="welcome-body">
          ${productImg('welcome-device', 'assets/bt8-3pack.jpg', 276, 176, 'ZenWiFi BT8 三入組')}
          <h2 class="welcome-model">${productName()}</h2>
          <button class="btn-brand welcome-start" data-decide="wan">Try Again</button>
          <button class="guide-link welcome-advanced" data-go="wan-type" data-label="Advanced Settings">Advanced Settings</button>
        </div>
      `,
    },
    {
      id: 'wan-type',
      back: 'welcome',
      code: '1_125',
      name: '選擇網路連線類型',
      description: 'No Internet（1_130 判斷）或 1_126 Advanced Settings 進入：請使用者選擇 WAN Type（DHCP／PPPoE／Static IP），或按 Auto Detect 再偵測一次',
      figmaNode: '1867:563',
      theme: 'light',
      render: () => `
        <header class="navbar navbar-guide">
          <button class="navbar-btn navbar-btn-ink" data-go="back" aria-label="返回">${ICON.back}</button>
          <h1 class="navbar-title navbar-title-bold">System Setup</h1>
        </header>

        <div class="wan-type-body">
          <p class="wan-type-intro">請選擇您的網路連線類型（WAN Type）</p>
          <p class="wan-type-section">Wan Type</p>
          <div class="wan-type-list">
            ${[
              ['dhcp', 'DHCP（Default）', '最常見，接線即可上網，不需要設定帳號、密碼或 IP。'],
              ['pppoe', 'PPPoE', '需輸入ISP提供的使用者帳號與密碼才能上網。'],
              ['static', 'Static IP', '需輸入特定 IP、遮罩設定資訊。'],
            ].map(([v, t, d]) => `
              <label class="wan-type-option">
                <input type="radio" name="wan-type" value="${v}"${v === 'dhcp' ? ' checked' : ''}>
                <span><b>${t}</b><small>${d}</small></span>
              </label>`).join('')}
          </div>
          <button class="wan-type-special" aria-expanded="false">Special options<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button>
          <div class="wan-type-more">
            <p class="wan-type-section">Phone Modem</p>
            <div class="wan-type-list">
              ${['iPhone', 'Android'].map(v => `
                <label class="wan-type-option wan-type-phone">
                  <input type="radio" name="wan-type" value="${v.toLowerCase()}">
                  <span><b>${v}</b></span>
                </label>`).join('')}
            </div>
            <p class="wan-type-note">No wired internet service, but mobile hotspot is available.</p>
          </div>
          <button class="btn-brand welcome-start wan-type-next" data-go="setup-ssid" data-label="Next">Next</button>
          <button class="wan-type-detect">Auto Detect</button>
        </div>

        <div class="wan-type-hud" role="status">
          <span class="wan-type-spinner">${Array.from({ length: 12 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</span>
          Detecting...
        </div>

        <div class="wan-type-alert" role="alertdialog" aria-labelledby="wan-alert-title">
          <div class="wan-alert-card">
            <h2 id="wan-alert-title">連線無線路由器</h2>
            <p>無法偵測到您的 WAN 狀態。請檢查網路線是否已插入路由器的 WAN 連接埠和數據機的連接埠。若皆已插入，請將網路線拔下然後重新插入，或使用其他網路線嘗試連線。</p>
            <button class="wan-alert-ok">確定</button>
          </div>
        </div>
      `,
      // Special options expands in place; Auto Detect shows the Detecting... HUD, then the demo decision;
      // No pops up an alert and 確定 leaves the user on this page to pick a WAN type
      mount: el => {
        const more = el.querySelector('.wan-type-special');
        const hud = el.querySelector('.wan-type-hud');
        const alert = el.querySelector('.wan-type-alert');
        let timer;
        if (WAN_ALERT_PENDING) { WAN_ALERT_PENDING = false; alert.classList.add('show'); }
        el.querySelector('.wan-alert-ok').addEventListener('click', () => alert.classList.remove('show'));
        more.addEventListener('click', () => more.setAttribute('aria-expanded', more.getAttribute('aria-expanded') !== 'true'));
        el.querySelector('.wan-type-detect').addEventListener('click', () => {
          hud.classList.add('show');
          clearTimeout(timer);
          timer = setTimeout(() => { hud.classList.remove('show'); window.QIS_decide('wanDetect'); }, 1800);
        });
        return () => clearTimeout(timer);
      },
    },
    {
      id: 'wan-detecting',
      back: 'welcome',
      code: '1_130',
      name: '偵測網路連線',
      description: 'WAN 偵測中：已偵測到 WAN（網路線已接），正在檢查網際網路連線狀態；跑完跳出判斷 Internet available?',
      figmaNode: '757:189',
      theme: 'light',
      render: () => `
        <header class="navbar navbar-guide">
          <button class="navbar-btn navbar-btn-ink" data-go="back" aria-label="返回">${ICON.back}</button>
          <h1 class="navbar-title navbar-title-bold">System Setup</h1>
        </header>

        <div class="welcome-body">
          ${productImg('welcome-device', 'assets/bt8-3pack.jpg', 276, 176, 'ZenWiFi BT8 三入組')}
          <h2 class="welcome-model">${productName()}</h2>
          <div class="progress" role="progressbar" aria-label="偵測網路連線"><span class="progress-fill"></span></div>
          <p class="wan-status">Detecting your Internet<br>connection status...</p>
          <button class="btn-brand welcome-start" disabled>Get Started</button>
          <span class="guide-link welcome-advanced is-disabled">Advanced Settings</span>
        </div>
      `,
      // Internet check finishes with the progress bar (2s), then the demo asks: Internet available?
      mount: () => {
        const timer = setTimeout(() => window.QIS_decide('wanInternet'), 2200);
        return () => clearTimeout(timer);
      },
    },
    {
      id: 'setup-ssid',
      back: 'welcome',
      code: '1_140',
      name: '建立 WiFi 網路',
      description: '建立 WiFi 網路：設定主要 WiFi 的名稱（SSID）和密碼（已預先填好）',
      figmaNode: '757:185',
      theme: 'light',
      render: () => `
        ${setupHeader()}
        <div class="setup-body">
          <span class="setup-icon">${SETUP_ICON.wifi}</span>
          <h2 class="setup-title">Create WiFi Network</h2>
          <p class="setup-sub">Personalize your WiFi network name(SSID)<br>and password</p>
          <div class="setup-fields">
            ${field({ key: 'ssid', label: 'WiFi Network Name (SSID)', clear: true })}
            ${field({ key: 'wifiPassword', label: 'WiFi Network Password', type: 'password', strength: true })}
            <label class="checkbox checkbox-small">
              <input type="checkbox" data-key="separate"${FORM.separate ? ' checked' : ''}>
              <span class="checkbox-box"></span>
              <span>Separate WiFi network</span>
            </label>
          </div>
          <button class="btn-brand setup-next" data-go="setup-iot">Next</button>
        </div>
      `,
      mount: el => bindForm(el, () => {
        el.querySelector('.setup-next').disabled = !FORM.ssid || passwordScore(FORM.wifiPassword) < 2;
      }),
    },
    {
      id: 'setup-iot',
      back: 'setup-ssid',
      code: '1_150',
      name: '建立 IoT 網路',
      description: '建立 IoT 網路：為 IoT／舊裝置另建一個 WiFi，名稱預設為主網路名稱加 _IoT，可稍後再設',
      figmaNode: '757:182',
      theme: 'light',
      render: () => {
        if (!FORM.iotSsid) FORM.iotSsid = `${FORM.ssid}_IoT`;
        return `
        ${setupHeader()}
        <div class="setup-body">
          <span class="setup-icon">${SETUP_ICON.iot}</span>
          <h2 class="setup-title">Create Iot Network</h2>
          <p class="setup-sub">The main wireless network has been set.<br>Some IoT or Legacy devices may experience compatibility issues with your WiFi7 advanced technology. To ensure seamless operation, we recommend creating a separate network for these devices.</p>
          <div class="setup-fields setup-fields-iot">
            ${field({ key: 'iotSsid', label: 'WiFi Network Name (SSID)', clear: true })}
            ${field({ key: 'iotPassword', label: 'WiFi Network Password', type: 'password', strength: true })}
          </div>
          <button class="btn-brand setup-next" data-go="setup-account">Next</button>
          <button class="setup-later" data-go="setup-account">Set Up Later</button>
        </div>
      `;
      },
      mount: el => bindForm(el, () => {
        el.querySelector('.setup-next').disabled = !FORM.iotSsid || passwordScore(FORM.iotPassword) < 2;
      }),
    },
    {
      id: 'setup-account',
      back: 'setup-iot',
      code: '1_160',
      name: '設定登入帳號',
      description: '設定本機登入帳號：設定路由器管理介面的帳號和密碼（已預先填好）',
      figmaNode: '757:179',
      theme: 'light',
      render: () => `
        ${setupHeader()}
        <div class="setup-body">
          <span class="setup-icon">${SETUP_ICON.user}</span>
          <h2 class="setup-title">Set up Local Login Account</h2>
          <p class="setup-sub">Set up your ASUS networking device's admin<br>username and password.</p>
          <div class="setup-fields setup-fields-account">
            ${field({ key: 'username', label: 'Username' })}
            ${field({ key: 'adminPassword', label: 'Password', type: 'password', strength: true })}
            ${field({ key: 'adminConfirm', label: 'Confirm Password', type: 'password' })}
            <p class="field-error" hidden>Passwords do not match.</p>
          </div>
          <button class="btn-brand setup-next" data-go="setup-apply">Next</button>
        </div>
      `,
      mount: el => bindForm(el, () => {
        const mismatch = FORM.adminConfirm !== FORM.adminPassword;
        el.querySelector('.field-error').hidden = !mismatch || !FORM.adminConfirm;
        el.querySelector('.setup-next').disabled = !FORM.username || passwordScore(FORM.adminPassword) < 2 || mismatch;
      }),
    },
    {
      id: 'setup-apply',
      back: 'setup-account',
      code: '1_170',
      name: '套用設定',
      description: '套用設定：路由器正在套用剛才的 WiFi 和帳號設定；跑完跳出判斷「需要 FW 更新？」',
      figmaNode: '757:176',
      theme: 'light',
      render: () => `
        ${setupHeader()}
        <div class="welcome-body">
          ${productImg('apply-device', 'assets/zenwifi-device.png', 166, 202, 'ZenWiFi 路由器')}
          <h2 class="apply-title">Setting up your network</h2>
          <div class="progress apply-progress" role="progressbar" aria-label="套用設定"><span class="progress-fill"></span></div>
          <p class="apply-status">Now applying your settings.</p>
        </div>
      `,
      mount: () => {
        const timer = setTimeout(() => window.QIS_decide('fwApply'), 3200);
        return () => clearTimeout(timer);
      },
    },
    {
      id: 'fw-available',
      code: '1_171',
      name: 'FW 有新版本',
      description: '需要 FW 更新 = Yes：New Firmware Available，建議現在更新；Update → 1_172，Maybe Later → 1_173',
      theme: 'light',
      render: () => fwAvailable('fw-updating', 'data-go="fw-applying"'),
      mount: () => { FW_SHOWN = true; },
    },
    {
      id: 'fw-updating',
      code: '1_172',
      name: 'FW 更新中',
      description: 'Firmware Update：更新中請勿關機、勿拔 WAN 線（實際約 2 分 20 秒，DEMO 約 3 秒），跑完 → 1_176',
      theme: 'light',
      render: () => fwProgress({ title: 'Firmware Update', desc: 'Keep your router powered on and do not remove your WAN cable during the update process.' }),
      mount: fwAuto('fw-connect'),
    },
    {
      id: 'fw-applying',
      code: '1_173',
      name: 'FW 稍後：套用設定',
      description: 'Maybe Later：Setting up your network，繼續套用設定（DEMO 約 3 秒），跑完 → 1_174',
      theme: 'light',
      render: () => fwProgress({ title: 'Setting up your network', desc: 'Now applying your settings.' }),
      mount: fwAuto('fw-reactivate'),
    },
    {
      id: 'fw-reactivate',
      code: '1_174',
      name: 'FW 稍後：重新啟用網路',
      description: 'Reactivate Network：需要幾分鐘（實際約 1 分 25 秒，DEMO 約 3 秒），跑完 → 1_176',
      theme: 'light',
      render: () => fwProgress({ title: 'Reactivate Network', desc: 'It takes a few minutes to complete the process.' }),
      mount: fwAuto('fw-connect'),
    },
    {
      id: 'fw-connect',
      code: '1_176',
      name: 'FW 後連回 WiFi',
      description: 'Connect to your WiFi：路由器重新啟動後，手機要連回新的 WiFi（實際 1–3 秒），接著 → 1_175 加入新的 Wi-Fi',
      theme: 'light',
      render: () => `
        ${fwHeader('Setup Guide')}
        <div class="welcome-body">
          ${productImg('apply-device', 'assets/zenwifi-device.png', 166, 202, 'ZenWiFi 路由器')}
          <h2 class="apply-title">Connect to your WiFi</h2>
          <hr class="fw-divider">
          <p class="fw-desc fw-connect-desc">Connect to your new WiFi network:<br><b>${esc(FORM.ssid)}</b></p>
          <span class="wan-type-spinner fw-spinner">${Array.from({ length: 12 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</span>
        </div>
      `,
      mount: fwAuto('join-wifi'),
    },
    {
      id: 'join-wifi',
      back: 'setup-account',
      code: '1_175',
      name: '加入新的 Wi-Fi',
      description: '加入新 Wi-Fi：設定套用後路由器換成新的 WiFi 名稱，系統詢問是否加入，按 Join 繼續建立 AiMesh',
      figmaNode: '1867:1018',
      theme: 'light',
      render: () => `
        <header class="navbar navbar-guide">
          <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
          <h1 class="navbar-title navbar-title-bold">System Setup</h1>
        </header>
        <div class="welcome-body">
          ${productImg('welcome-device', 'assets/bt8-3pack.jpg', 276, 176, 'ZenWiFi BT8 三入組')}
        </div>

        <!-- Simulated iOS system alert: the phone has to join the WiFi name set on 1_140 -->
        <div class="ios-alert-layer">
          <div class="ios-alert" role="alertdialog" aria-labelledby="join-new-wifi-title">
            <p class="ios-alert-title" id="join-new-wifi-title">“ASUS Router” Wants to Join Wi-Fi Network “${esc(FORM.ssid)}”?</p>
            <div class="ios-alert-buttons">
              <button data-go="join-wifi-cancel" data-label="Cancel">Cancel</button>
              <button data-go="mesh-1" data-label="Join">Join</button>
            </div>
          </div>
        </div>
      `,
    },
    // AiMesh build-up: one progress bar that carries on across the three steps
    ...[
      {
        code: '1_180', figmaNode: '803:414', img: 'mesh-1.jpg', h: 338, top: 15, from: 0, to: 33,
        title: 'Establishing AiMesh Network',
        desc: 'Keep the AiMesh devices away from appliances and devices that use the 2.4GHz band to avoid interference.',
        summary: '建立 AiMesh 網路：路由器和節點開始連線',
      },
      {
        code: '1_190', figmaNode: '803:400', img: 'mesh-2.jpg', h: 336, top: 14, from: 33, to: 66,
        title: 'AiMesh Network optimization',
        desc: 'The AiMesh node(s) are now automatically joining the network, no manual setup is needed.',
        summary: 'AiMesh 最佳化：節點自動加入網路，不需要手動設定',
      },
      {
        code: '1_200', figmaNode: '803:383', img: 'mesh-3.jpg', h: 340, top: 20, from: 66, to: 100,
        title: 'AiMesh Network optimization',
        desc: 'We could run the optimization in the background so you can start browsing instantly.',
        summary: 'AiMesh 最佳化：可以改到背景執行，先開始上網',
        background: true,
      },
    ].map((m, i, all) => ({
      id: `mesh-${i + 1}`,
      back: 'setup-account',
      code: m.code,
      name: `AiMesh 建立中 ${i + 1}/${all.length}`,
      description: m.summary,
      figmaNode: m.figmaNode,
      theme: 'light',
      render: () => `
        <header class="navbar navbar-guide">
          <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
          <h1 class="navbar-title">Setup Guide</h1>
        </header>

        <div class="guide-body">
          <div class="guide-illust">
            ${sceneImg(m.img, { w: 422, h: m.h, style: `margin-top:${m.top}px` })}
          </div>
          <h2 class="guide-title guide-title-plain">${m.title}</h2>
          <div class="progress mesh-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${m.to}">
            <span class="progress-fill" style="--from:${m.from}%;--to:${m.to}%"></span>
          </div>
          <p class="guide-desc">${m.desc}</p>
          ${m.background ? '<button class="mesh-background">Run in background</button>' : ''}
        </div>
      `,
      // Each step takes ~3s, then the next one picks up the bar where this one stopped;
      // the last one ends in the Internet Connected? check (or node count when there is no WAN)
      mount: el => {
        const last = i + 1 === all.length;
        el.querySelector('.mesh-background')?.addEventListener('click', afterMesh);
        const timer = setTimeout(() => last ? afterMesh() : location.replace(`#mesh-${i + 2}`), 1700);
        return () => clearTimeout(timer);
      },
    })),
    // Internet is live: node 台數 0 (1_210), or ≥ 1 node (1_220),
    // which adds a note and a Trouble shooting link to the node status pages
    ...[
      {
        id: 'internet-live', code: '1_210', figmaNode: '1867:2040',
        name: '完成：網路已連線',
        description: '網路已連線（單台）：node 台數 0 台時，顯示 Internet Connection is Live!，按 Next 看設定摘要',
      },
      {
        id: 'internet-live-mesh', code: '1_220', figmaNode: '0:377', mesh: true,
        name: '網路已連線：繼續檢查節點',
        description: '網路已連線（有節點）：node 台數 ≥ 1 台時，提示接下來繼續檢查 AiMesh 節點；Next 看設定摘要，Trouble shooting 看節點連線狀態',
      },
    ].map(p => ({
      id: p.id,
      back: 'mesh-3',
      code: p.code,
      name: p.name,
      description: p.description,
      figmaNode: p.figmaNode,
      theme: 'light',
      render: () => `
        <header class="navbar navbar-guide">
          <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
          <h1 class="navbar-title">Setup Guide</h1>
        </header>

        <div class="done-body">
          <div class="done-stage" aria-hidden="true">
            ${[0, 1, 2].map(n => `<span class="done-ripple" style="--n:${n}"></span>`).join('')}
            ${DONE_CONFETTI.map(([shape, color, x, y, r, d]) =>
              `<span class="confetti" style="--x:${x}px;--y:${y}px;--r:${r}deg;--d:${d}s;color:${color}">${CONFETTI_SHAPE[shape]}</span>`
            ).join('')}
            <span class="done-shelf"></span>
            ${productImg('done-router', 'assets/zenwifi-device.png', 92, 112)}
            <span class="done-check"><svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="18" fill="#3bbf5a"/><path class="done-check-mark" d="M12 20.5l5.5 5.5L28.5 14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          </div>
          <h2 class="done-title">Internet Connection is Live!</h2>
          ${p.mesh ? '<p class="done-desc">Let’s keep checking your AiMesh node(s) status in following steps.</p>' : ''}
          <button class="pill-btn done-next" data-go="summary">Next</button>
          ${p.mesh ? '<button class="guide-link done-trouble" data-go="node-status">Trouble shooting</button>' : ''}
        </div>
      `,
    })),
    {
      id: 'summary',
      get back() { return { single: 'internet-live', mesh: 'internet-live-mesh' }[FINISH] || 'mesh-3'; },
      code: '1_230',
      name: '設定摘要',
      description: '設定摘要：列出剛設定好的 WiFi 名稱／密碼、登入帳號和 IoT 訪客網路；依前面的分支接到首頁、AiMesh 拓撲或尚未連網',
      figmaNode: '819:320',
      theme: 'light',
      render: () => {
        const row = (icon, lines) => `<li class="summary-row">${icon}<span>${lines.map(([k, v]) => `${k} : <b>${esc(v)}</b>`).join('<br>')}</span></li>`;
        const wifi = band => row(SUMMARY_ICON.wifi(band, '#1b74e4'), [['WiFi Name', band === '2G' ? FORM.ssid : `${FORM.ssid}_${band}`], ['WiFi Password', FORM.wifiPassword]]);
        // Where Finish / Next goes depends on the branch that led here
        // Single / mesh: FW not shown after 1_170 → Finish asks 需要 FW 更新？ first (1_231)
        const finishGo = to => FW_SHOWN ? `data-go="${to}"` : 'data-decide="fwFinish"';
        const [label, target] = {
          single: ['Finish', finishGo('home')],
          mesh: ['Finish', finishGo('aimesh-topology')],
          mobile: ['Next', 'data-go="no-internet"'],
          offline: ['Finish', 'data-go="home-offline"'],
        }[FINISH];
        return `
        <header class="navbar navbar-guide">
          <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
          <h1 class="navbar-title navbar-title-bold">System Setup</h1>
        </header>

        <div class="summary-body">
          ${SINGLE_DEVICE
            ? productImg('summary-device', 'assets/home-offline-device.jpg', 139, 169, 'ZenWiFi BT8')
            : productImg('summary-device', 'assets/bt8-3pack.jpg', 264, 169, 'ZenWiFi BT8 三入組')}
          ${FINISH === 'single' ? '' : '<p class="summary-done">Setup complete</p>'}
          <section class="summary-section">
            <h2>Summary</h2>
            <ul>
              ${wifi('2G')}${wifi('5G')}${wifi('6G')}
              ${row(SUMMARY_ICON.user, [['Username', FORM.username], ['Password', FORM.adminPassword]])}
            </ul>
          </section>
          <section class="summary-section">
            <h2>Guest Network</h2>
            <ul>
              ${row(SUMMARY_ICON.wifi('IOT', '#5ec43c'), [['WiFi Name', FORM.iotSsid || `${FORM.ssid}_IoT`], ['WiFi Password', FORM.iotPassword]])}
            </ul>
          </section>
          <button class="btn-brand setup-next" ${target}>${label}</button>
        </div>
      `;
      },
    },
    {
      id: 'fw-available-finish',
      code: '1_231',
      name: 'FW 有新版本（摘要後）',
      description: '1_170 之後沒有跳出 FW 更新時，1_230 摘要按 Finish 才檢查（單台、多台都會）：需要 FW 更新 = Yes → New Firmware Available；Update → 1_232，Maybe Later → 首頁／AiMesh 拓撲',
      theme: 'light',
      render: () => fwAvailable('fw-updating-finish', `data-go="${finishTarget() || 'home'}"`),
      mount: () => { FW_SHOWN = true; },
    },
    {
      id: 'fw-updating-finish',
      code: '1_232',
      name: 'FW 更新中（摘要後）',
      description: 'Firmware Update（摘要後）：更新中請勿關機、勿拔 WAN 線（DEMO 約 3 秒），跑完 → 首頁（單台）／AiMesh 拓撲（多台）',
      theme: 'light',
      render: () => fwProgress({ title: 'Firmware Update', desc: 'Keep your router powered on and do not remove your WAN cable during the update process.' }),
      mount: () => {
        const timer = setTimeout(() => location.replace(`#${finishTarget() || 'home'}`), 3200);
        return () => clearTimeout(timer);
      },
    },
    {
      id: 'home',
      back: 'summary',
      code: '1_280',
      name: '首頁',
      description: '首頁：設定完成後進入 App 首頁，顯示路由器資訊和即時上傳／下載流量',
      figmaNode: '1728:569',
      theme: 'light',
      render: () => `
        ${homeTop()}

        <div class="home-body">
          ${routerCard()}

          <h2 class="traffic-title">即時流量</h2>
          <canvas class="traffic-chart" width="416" height="253" aria-label="即時上傳和下載流量圖"></canvas>

          <div class="traffic-stats">
            <div class="traffic-stat">${HOME_ICON.down}<span><em>下載</em><b class="rate-down">36.3<small>Kbps</small></b></span></div>
            <div class="traffic-stat">${HOME_ICON.up}<span><em>上傳</em><b class="rate-up">3.54<small>Kbps</small></b></span></div>
          </div>

          <div class="page-dots" aria-hidden="true"><i class="on"></i><i></i><i></i><i></i></div>
          ${homeShortcuts('internet')}
        </div>

        ${homeTabs()}
      `,
      mount: el => {
        const downEl = el.querySelector('.rate-down');
        const upEl = el.querySelector('.rate-up');
        return startTrafficChart(el.querySelector('.traffic-chart'), (d, u) => {
          downEl.innerHTML = formatRate(d);
          upEl.innerHTML = formatRate(u);
        });
      },
    },
    {
      id: 'aimesh-topology',
      back: 'summary',
      code: '1_290',
      name: 'AiMesh 拓撲',
      description: 'AiMesh 拓撲：多台時設定完成後進入 App 的 AiMesh 頁，顯示路由器和節點的連線狀態',
      figmaNode: '0:81',
      theme: 'light',
      render: () => `
        ${homeTop()}

        <div class="home-body">
          ${routerCard()}
          <h2 class="aimesh-title">AiMesh WiFi 系統</h2>
          ${sceneImg('aimesh-topology.jpg', { cls: 'aimesh-topology', w: 356, h: 328, alt: '網際網路連到 ZenWiFi 路由器，再以 MLO 連到兩台節點' })}
          <div class="aimesh-actions">
            <button data-go="add-node" data-label="新增節點">${ICON.wifiSolid}新增節點</button>
            <button data-go="aimesh-optimize" data-label="最佳化">${AIMESH_ICON.optimize}最佳化</button>
          </div>
          ${homeShortcuts('aimesh')}
        </div>

        ${homeTabs()}
      `,
    },
    // ≥ 1 node: connection status, then three LED troubleshooting steps
    {
      id: 'node-status',
      get back() { return INTERNET ? 'internet-live-mesh' : 'mesh-3'; },
      code: '1_300',
      name: 'AiMesh 節點連線狀態',
      description: 'AiMesh 節點連線狀態：列出每台節點的狀況（已就緒／優化中／連線品質待優化／沒有回應），接著看對應的燈號頁',
      figmaNode: '0:182',
      theme: 'light',
      render: () => {
        const st = NODE_STATUS[NODE_STATE];
        return `
        ${systemSetupHeader()}
        <div class="guide-body">
          ${sceneImg(`node-status-${NODE_STATE}.jpg`, { cls: 'node-status-illust', w: 370, h: 317 })}
          <h2 class="guide-title node-status-title">AiMesh Node(s) Connection Status</h2>
          <ul class="node-status-list">
            <li><span class="node-num">1</span>AiMesh Node is ready.</li>
            <li><span class="node-num${st.warn ? ' node-num-warn' : ''}">2</span>${st.text}</li>
          </ul>
          <button class="btn-brand setup-next" data-go="node-guide-${st.guide}">Next</button>
        </div>
      `;
      },
    },
    ...[
      {
        code: '1_310', figmaNode: '0:85', img: 'node-guide-white.jpg',
        title: 'Stand by the blinking blue light turns white',
        summary: '節點優化中（藍線）：藍燈閃爍代表正在優化，完成後變白燈；一直閃藍燈就用網路線連接',
        body: `
          <p>The blinking blue light indicates connection optimization. Once it is complete, it will turn solid white.</p>
          <p>The device supports MLO connection may take longer.</p>
          <p>If the blinking blue persists, connect the AiMesh router and node using an ethernet cable.</p>`,
      },
      {
        code: '1_320', figmaNode: '0:97', img: 'node-guide-yellow.jpg',
        title: 'Improve connection quality when the light is yellow',
        summary: '連線品質待優化（黃線）：黃燈代表連線品質不佳，調整擺放位置',
        body: `
          <p>To improve the connection quality, please ensure:</p>
          <p>1. Make sure your node is in an open area and on a flat hard surface.</p>
          <p>2. Place AiMesh devices within 3 meters of each other.</p>
          <p>3. Keep the node away from appliances and devices that use the 2.4GHz band to avoid interference.</p>`,
      },
      {
        code: '1_330', figmaNode: '0:109', img: 'node-guide-power.jpg',
        title: 'Power on the node if indicator remains off',
        summary: '節點沒有回應（灰線）：燈不亮就打開節點電源，綠燈啟動中、藍燈同步中',
        body: `
          <p>Turn on the node. It will automatically look for the AiMesh router, and the light will blink blue while connecting.</p>
          <ul class="guide-legend node-guide-legend">
            <li><span class="led-swatch-sm led-swatch-green"></span>AiMesh node is starting up.</li>
            <li><span class="led-swatch-sm led-swatch-brand"></span>AiMesh node is syncing with the AiMesh router.</li>
          </ul>`,
      },
    ].map((g, i) => ({
      id: `node-guide-${i + 1}`,
      back: 'node-status',
      code: g.code,
      name: `節點燈號排除：${['優化中', '連線品質待優化', '沒有回應'][i]}`,
      description: g.summary,
      figmaNode: g.figmaNode,
      theme: 'light',
      render: () => {
        // With Internet (Trouble shooting) back to the summary, without it the mobile data check
        const next = INTERNET ? 'data-go="summary"' : 'data-decide="mobile"';
        return `
        <header class="navbar navbar-guide">
          <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
          <h1 class="navbar-title">Setup Guide</h1>
        </header>
        <div class="guide-body">
          <div class="guide-illust node-guide-illust">
            ${sceneImg(g.img, { w: 439, h: 334 })}
          </div>
          <h2 class="guide-title guide-title-plain node-guide-title">${g.title}</h2>
          <div class="guide-desc node-guide-desc">${g.body}</div>
          <button class="btn-brand setup-next" ${next}>Next</button>
        </div>
      `;
      },
    })),
    // No Internet + mobile data: setup is done but the network is not online yet
    {
      id: 'no-internet',
      back: 'summary',
      code: '1_340',
      mount: () => { FEEDBACK_RETURN = null; },
      name: '尚未連上網際網路',
      description: '尚未連上網際網路：裝置設定已完成但環境還沒連上網，可以回報問題，或按完成設定進首頁',
      figmaNode: '0:150',
      theme: 'light',
      render: () => `
        <header class="navbar navbar-guide">
          <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
          <h1 class="navbar-title navbar-title-bold">System Setup</h1>
        </header>
        <div class="welcome-body">
          ${sceneImg('no-internet-globe.jpg', { cls: 'noinet-globe', w: 211, h: 143 })}
          <h2 class="noinet-title">裝置設定已完成</h2>
          <p class="noinet-sub">您的環境目前尚未連上網際網路</p>
          <button class="feedback-card" data-go="feedback-consent" data-label="Feedback">
            ${FEEDBACK_ICON}
            <span><b>Feedback</b><small>提供問題資訊，協助我們了解您的連線狀況</small></span>
          </button>
          <button class="noinet-done" data-go="home-offline">完成設定</button>
        </div>
      `,
    },
    // Feedback needs the user's consent to send device info first; 拒絕 goes back, 同意 opens the form
    {
      id: 'feedback-consent',
      back: 'no-internet',
      code: '1_345',
      name: '協助改善使用體驗',
      description: '協助改善使用體驗：問題回報會附上裝置資訊，按同意才進 1_350 問題回報，拒絕回上一頁',
      theme: 'light',
      render: () => `
        <header class="navbar consent-navbar">
          <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
          <h1 class="navbar-title consent-title">協助改善使用體驗</h1>
        </header>
        <div class="consent-body">
          <p>當您提交回饋時，系統將包含裝置資訊以協助我們診斷問題並提升使用體驗。點擊同意，即表示我同意華碩以下事項：</p>
          <p><b class="consent-head">- 華碩隱私權聲明</b>: 我同意「<a class="consent-link">華碩隱私權保護政策</a>」並提供我的華碩路由器之型號、韌體版本、手機型號、OS與APP版本、MAC位址、IP地址、網際網路狀態、路由器系統資訊、提交此表單的時間—供華碩診斷及改善您的路由器問題與使用者經驗調查及分析，用來開發、評估華碩的新服務及新功能。</p>
          <p><b class="consent-head">- 華碩歐盟數據法聲明（適用於歐盟產品）</b></p>
          <p>根據《歐盟資料法》第 3(2) 條之規定，請參閱下列關於您資料（「產品資料」）的詳細資訊，此等資料是您使用此華碩產品（「連線產品」）時所產生，並受《歐盟資料法》規範：</p>
          <ol class="consent-list">
            <li>關於產品數據的類型、格式及估計容量的資訊：
              <ol>
                <li>連線產品會產生以下類型的產品數據：如上述華碩隱私權聲明第1段所提及的數據</li>
                <li>產品數據可提供以下格式：json, txt</li>
                <li>產品數據的估計容量：[10 MB]/ 每筆數據。</li>
              </ol>
            </li>
            <li>關於連線產品是否能持續且即時產生產品數據的資訊：是</li>
            <li>關於連線產品是否能在裝置或遠端伺服器儲存產品數據，以及 (如適用) 預計的儲存期限：
              <ol>
                <li>連線產品能在伺服器上儲存產品數據。</li>
                <li>產品數據將儲存 2 年，之後自動刪除。</li>
              </ol>
            </li>
            <li>關於使用者如何存取、取回或刪除產品數據的資訊，包括技術方式，以及使用條款與服務品質：使用者可透過華碩官方網站的「<a class="consent-link">個人資料客戶申請</a>」介面存取、取回或刪除產品數據。</li>
          </ol>
        </div>
        <div class="consent-actions">
          <button class="consent-btn" data-go="back">拒絕</button>
          <button class="consent-btn" data-go="feedback" data-label="同意">同意</button>
        </div>
      `,
    },
    {
      id: 'feedback',
      back: 'feedback-consent',
      code: '1_350',
      name: '問題回報',
      description: '問題回報：填寫地區、電子郵件和問題描述，按發送後到首頁',
      figmaNode: '0:169',
      theme: 'light',
      render: () => `
        <header class="navbar fb-navbar">
          <button class="navbar-btn" data-go="back" aria-label="關閉">${ICON.close}</button>
          <h1 class="navbar-title">問題回報</h1>
          <button class="navbar-btn navbar-btn-right fb-send" data-go="home-offline">發送</button>
        </header>
        <div class="fb-body">
          <p class="fb-label">您所在的地區</p>
          <div class="fb-field">台灣${FB_CLEAR}</div>
          <label class="fb-label" for="fb-email">您的電子郵件地址<span class="fb-required">* 必填</span></label>
          <div class="fb-field fb-input fb-email filled"><input id="fb-email" type="email" value="asus1234@asus.com" placeholder="例如 name@example.com" autocomplete="off" required><button class="fb-email-clear" type="button" aria-label="清除">${FB_CLEAR}</button></div>
          <p class="fb-error" hidden>請輸入有效的電子郵件地址</p>
          <p class="fb-label">問題回報類型</p>
          <button class="fb-field fb-select" data-go="feedback-type" data-label="問題回報類型">設定問題${ICON.chevron}</button>
          <p class="fb-label">問題回報描述</p>
          <button class="fb-field fb-select" data-go="feedback-topic" data-label="問題回報描述">網路設定精靈${ICON.chevron}</button>
          <label class="fb-label" for="fb-comment">評論 / 建議</label>
          <div class="fb-field fb-input fb-comment">
            <textarea id="fb-comment" placeholder="在此輸入" maxlength="2000"></textarea>
            <span class="fb-count">0/2000</span>
          </div>
          <button class="fb-field fb-select fb-attach" data-go="feedback-image" data-label="附加圖片">附加圖片${ICON.chevron}</button>
        </div>

        <div class="wan-type-hud fb-loading show" role="status">
          <span class="wan-type-spinner">${Array.from({ length: 12 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</span>
          Loading...
        </div>
      `,
      mount: el => {
        // Arriving from 1_345 同意: same black spinner HUD as 1_125 Auto Detect for 2 s while the form loads
        const loading = setTimeout(() => el.querySelector('.fb-loading').classList.remove('show'), 2000);

        const text = el.querySelector('#fb-comment');
        const count = el.querySelector('.fb-count');
        text.addEventListener('input', () => { count.textContent = `${text.value.length}/2000`; });

        // Email is required: show the clear button only when filled, and block 發送 until it is valid
        const email = el.querySelector('#fb-email');
        const box = el.querySelector('.fb-email');
        const error = el.querySelector('.fb-error');
        const valid = () => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
        const showError = on => { box.classList.toggle('invalid', on); error.hidden = !on; };
        email.addEventListener('input', () => {
          box.classList.toggle('filled', email.value !== '');
          if (valid()) showError(false);
        });
        el.querySelector('.fb-email-clear').addEventListener('click', () => {
          email.value = '';
          box.classList.remove('filled');
          email.focus();
        });
        const onSend = e => {
          if (!e.target.closest('.fb-send')) return;
          if (valid() && !FEEDBACK_RETURN) return;
          e.stopPropagation();
          if (!valid()) {
            showError(true);
            email.focus();
            return;
          }
          // Back to the error page it was reported from; replace so its Back still goes to 1_060
          location.replace(`#${FEEDBACK_RETURN}`);
          FEEDBACK_RETURN = null;
        };
        el.addEventListener('click', onSend, true);
        return () => { clearTimeout(loading); el.removeEventListener('click', onSend, true); };
      },
    },
    {
      id: 'home-offline',
      back: 'no-internet',
      code: '1_360',
      name: '首頁：網路異常',
      description: '首頁（尚未連網）：路由器還在連線中，下方橘色提示「網路連線可能異常」，可以進入詳細診斷',
      figmaNode: '0:398',
      theme: 'light',
      render: () => `
        ${homeTop()}

        <div class="home-body">
          ${routerCard(true)}
          <h2 class="home-welcome">歡迎使用</h2>
          <p class="home-model">${productName()}</p>
          ${productImg('home-offline-device', 'assets/home-offline-device.jpg', 180, 219, 'ZenWiFi BT8')}
          <div class="page-dots" aria-hidden="true"><i class="on"></i><i></i><i></i><i></i></div>
          ${homeShortcuts()}
        </div>

        <div class="home-alert">
          <span>網路連線可能異常</span>
          <button data-go="diagnosis" data-label="詳細診斷">詳細診斷</button>
        </div>

        ${homeTabs()}
      `,
    },
    {
      id: 'diagnosis',
      back: 'home-offline',
      code: '1_370',
      name: '網路診斷',
      description: '網路診斷：從 1_360「詳細診斷」進來直接開始檢查，依序檢查裝置 → 路由器 → 上游設備 → 網際網路，顯示正常／不穩／異常和排除建議',
      theme: 'light',
      render: () => `
        <div class="diag-hero">
          <header class="navbar diag-navbar">
            <button class="navbar-btn" data-go="back" aria-label="返回">${ICON.back}</button>
            <h1 class="navbar-title">Network Diagnostic</h1>
          </header>
          <div class="diag-head">
            <div class="diag-icon"></div>
            <div><h2 class="diag-title"></h2><p class="diag-sub"></p></div>
          </div>
          <button class="diag-btn" type="button"></button>
        </div>
        <button class="diag-sec" data-decide="diagnosis">連線檢查</button>
        <div class="diag-steps"></div>
      `,
      mount: el => {
        const hero = el.querySelector('.diag-hero');
        const btn = el.querySelector('.diag-btn');
        let statuses = DIAG_STEPS.map(() => 'pending');
        let timers = [];
        const stop = () => { timers.forEach(clearTimeout); timers = []; };

        function renderHero(state, o) {
          hero.dataset.state = state;
          el.querySelector('.diag-icon').innerHTML = DIAG_HERO_ICON[state] || DIAG_HERO_ICON.search;
          el.querySelector('.diag-title').textContent = o.title;
          el.querySelector('.diag-sub').textContent = o.sub;
          btn.textContent = o.btn;
          btn.disabled = !!o.disabled;
        }

        function renderSteps() {
          el.querySelector('.diag-steps').innerHTML = DIAG_STEPS.map((s, i) => {
            const st = statuses[i];
            const pingFail = st === 'fail' || st === 'faildns';
            const dnsFail = st === 'dns' || st === 'warndns' || st === 'faildns';
            const parts = [];
            if (st === 'warn' || st === 'warndns') parts.push(DIAG_WARN);
            if (pingFail) parts.push(DIAG_PING_FAIL[s.key]);
            if (dnsFail) parts.push(DIAG_DNS_FAIL[s.key]);
            // Any error → red callout; ping-unstable alone → orange
            const box = parts.length ? `<div class="diag-box${pingFail || dnsFail ? '' : ' warn'}">${parts.map(p => `
              <div class="diag-part"><b>${p.title}</b>${p.lines.map(l => `<span>${p.lines.length > 1 ? '• ' : ''}${l}</span>`).join('')}</div>`).join('')}</div>` : '';
            return `
              <div class="diag-row">
                <div class="diag-row-icon"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="#5f6368" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${s.icon}</svg></div>
                <div class="diag-row-main">
                  <div class="diag-row-top"><span>${s.label}</span>${diagStatusIcon(st)}</div>
                  ${box}
                </div>
              </div>`;
          }).join('');
        }

        // Page-level state follows the worst row: fail > warn > success
        function applyStatuses() {
          if (statuses.some(x => diagSev(x) === 'fail')) renderHero('fail', { title: '網路連線異常', sub: '請依下方步驟排除問題後，再重新診斷', btn: '重新診斷' });
          else if (statuses.includes('warn')) renderHero('warn', { title: '網路連線不穩定', sub: '目前仍可連線，但部分檢測顯示可能影響上網體驗', btn: '重新診斷' });
          else renderHero('success', { title: '網路連線正常', sub: '網路連線正常運作中，好好享受網際網路吧', btn: '重新診斷' });
          renderSteps();
        }

        // First row spins 4 s, then each next row reveals 1 s apart; a failed row (❌) stops the chain
        function run() {
          stop();
          const plan = DIAG_SCENARIOS[DIAG_SCENARIO];
          statuses = DIAG_STEPS.map(() => 'pending');
          renderHero('running', { title: '診斷您的網路連線', sub: '診斷中，請稍候...', btn: '診斷中...', disabled: true });
          statuses[0] = 'checking';
          renderSteps();
          let i = 0;
          const reveal = () => {
            statuses[i] = plan[i];
            if (diagSev(plan[i]) === 'fail' || i >= DIAG_STEPS.length - 1) return applyStatuses();
            statuses[++i] = 'checking';
            renderSteps();
            timers.push(setTimeout(reveal, 1000));
          };
          timers.push(setTimeout(reveal, 4000));
        }

        btn.addEventListener('click', run);
        run(); // 詳細診斷 from the alert bar goes straight into 診斷中
        return stop;
      },
    },
  ];

  // Demo-only branch points; see app.js (data-decide="<name>")
  window.QIS_DECISIONS = {
    // 1_070: phone joined the router's Wi-Fi, getinfo failed → is the phone IP mismatched?
    ip: {
      index: 0,
      label: '路由器偵測',
      title: '1_070 / 1_065 偵測結果？',
      options: [
        { label: '正常', short: '正常', value: 'ok', action: () => location.replace('#guide-1') },
        { label: 'IP mismatch', short: 'IP mismatch', value: 'mismatch', action: ipMismatch },
      ],
    },
    wan: {
      index: 1,
      label: 'Cable',
      title: 'Cable Unplugged',
      options: [
        { label: 'Yes', short: 'Yes', value: 'yes', to: 'wan-detecting', action: () => { CABLE_RETRY = false; } },
        { label: 'No', short: 'No', value: 'no', to: 'modem-unplug', action: () => { CABLE_RETRY = true; } },
      ],
    },
    // 1_130 progress bar done → can the router reach the Internet?
    wanInternet: {
      index: 2,
      label: 'Internet',
      title: 'Internet available?（1_130 偵測結果）',
      options: [
        { label: '正常 · 可以上網', short: '正常', value: 'ok', action: () => location.replace('#setup-ssid') },
        { label: 'No Internet（Auto WAN Detect + Link_internet ≠ 2）· 選擇 WAN Type（→ 1_125）', short: 'No Internet', value: 'no-internet', action: () => location.replace('#wan-type') },
        { label: 'US SKU · 沒有偵測到 WAN、要不到 IP（→ 1_034 E1）', short: 'US SKU', value: 'no-ip-us', action: () => location.replace('#modem-wait-off') },
      ],
    },
    wanDetect: {
      index: 2,
      label: 'Auto Detect',
      title: 'Auto Detect：這次有偵測到 WAN 嗎？',
      options: [
        { label: 'Yes · WAN Detected', short: 'Yes', value: 'yes', to: 'setup-ssid' },
        { label: 'No · 仍未偵測到 WAN（跳出提示，留在 1_125）', short: 'No', value: 'no', action: showWanAlert },
      ],
    },
    // 1_170 settings applied → is there newer firmware? (Figma: 需要FW 更新)
    fwApply: {
      index: 3,
      label: 'FW（套用後）',
      title: '需要 FW 更新？',
      options: [
        { label: 'Yes', short: 'Yes', value: 'yes', action: () => { FW_SHOWN = true; location.replace('#fw-available'); } },
        { label: 'No', short: 'No', value: 'no', action: () => { FW_SHOWN = false; location.replace('#join-wifi'); } },
      ],
    },
    // After AiMesh (1_200). Picked again from the demo bar, each one also replays the step it decides
    internet: {
      index: 4,
      label: 'Internet',
      title: 'Internet Connected?（link internet = 2 & ping 通 internet）',
      options: [
        { label: 'Yes · 已連上網際網路', short: 'Yes', value: 'yes', action: () => { INTERNET = true; window.QIS_decide('nodeCount'); } },
        { label: 'No · 沒有連上網際網路', short: 'No', value: 'no', action: () => { INTERNET = false; window.QIS_decide('nodeCount'); } },
      ],
    },
    nodeCount: {
      index: 5,
      label: '節點台數',
      title: 'node 台數？',
      options: [
        { label: '0 台', short: '0 台', value: 'none', get to() { return INTERNET ? 'internet-live' : null; }, action: nodeCountAction(null) },
        { label: '≥ 1 台 · 節點優化中（藍線）', short: '≥1 台 優化中', value: 'optimising', get to() { return nodeCountTarget(); }, action: nodeCountAction('optimising') },
        { label: '≥ 1 台 · 連線品質待優化（黃線）', short: '≥1 台 品質待優化', value: 'weak', get to() { return nodeCountTarget(); }, action: nodeCountAction('weak') },
        { label: '≥ 1 台 · 節點沒有回應（灰線）', short: '≥1 台 沒回應', value: 'offline', get to() { return nodeCountTarget(); }, action: nodeCountAction('offline') },
      ],
    },
    mobile: {
      index: 6,
      label: '行動網路',
      title: 'Mobile 行動網路？',
      options: [
        { label: 'Yes', short: 'Yes', value: 'yes', to: 'summary', action: () => { FINISH = 'mobile'; } },
        { label: 'No', short: 'No', value: 'no', to: 'summary', action: () => { FINISH = 'offline'; } },
      ],
    },
    // 1_230 Finish, only when 1_171 did not show after 1_170 (single or mesh)
    fwFinish: {
      index: 7,
      label: 'FW（摘要後）',
      title: '需要 FW 更新？（1_170 後沒跳出過）',
      options: [
        { label: 'Yes', short: 'Yes', value: 'yes', action: () => location.replace('#fw-available-finish') },
        { label: 'No', short: 'No', value: 'no', action: () => location.replace(`#${finishTarget() || 'home'}`) },
      ],
    },
    diagnosis: {
      index: 8,
      label: '診斷',
      title: '網路診斷結果？',
      options: [
        ['success', '都正常'],
        ['warn', '不穩'],
        ['fail', '有錯誤'],
        ['mixed', '錯誤＋不穩'],
        ['dns', 'DNS 異常'],
        ['warndns', 'Ping 不穩＋DNS 異常'],
        ['faildns', 'Ping 異常＋DNS 異常'],
      ].map(([value, label]) => ({
        label, short: label, value,
        to: 'diagnosis',
        action: () => { DIAG_SCENARIO = value; },
      })),
    },
  };
})();
