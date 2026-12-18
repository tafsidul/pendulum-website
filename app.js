/**
 * Pendulum Interactive Hero — Physics, Cord-Wipe Clip-Path Engine, Presets & Customiser
 */
(function () {
  'use strict';

  // =========================================================================
  // 1. Curated Fonts, Color Swatches & 8 Industry Presets
  // =========================================================================

  const FONTS = [
    {
      id: 'archivo',
      label: 'Archivo Black',
      family: '"Archivo Black", "Arial Black", system-ui, sans-serif',
      weight: '900',
      tracking: '-0.03em',
      transform: 'uppercase',
      lineHeight: '0.94'
    },
    {
      id: 'anton',
      label: 'Anton',
      family: '"Anton", Impact, "Arial Narrow Bold", sans-serif',
      weight: '400',
      tracking: '0.015em',
      transform: 'uppercase',
      lineHeight: '0.92'
    },
    {
      id: 'bricolage',
      label: 'Bricolage',
      family: '"Bricolage Grotesque", "Avenir Next", system-ui, sans-serif',
      weight: '800',
      tracking: '-0.035em',
      transform: 'uppercase',
      lineHeight: '0.95'
    },
    {
      id: 'unbounded',
      label: 'Unbounded',
      family: '"Unbounded", "Arial Black", system-ui, sans-serif',
      weight: '800',
      tracking: '-0.03em',
      transform: 'uppercase',
      lineHeight: '0.96'
    },
    {
      id: 'syne',
      label: 'Syne',
      family: '"Syne", "Futura", system-ui, sans-serif',
      weight: '800',
      tracking: '-0.035em',
      transform: 'uppercase',
      lineHeight: '0.94'
    },
    {
      id: 'dmserif',
      label: 'DM Serif',
      family: '"DM Serif Display", Georgia, "Times New Roman", serif',
      weight: '400',
      tracking: '-0.02em',
      transform: 'none',
      lineHeight: '0.98'
    }
  ];

  const SWATCHES = [
    { name: 'Vermilion', bg: '#ff5c28', bg2: '#ff5c28', q: '#3b1608', a: '#ffffff', tile: '#241008', wipe: false },
    { name: 'Chartreuse Split', bg: '#151910', bg2: '#c9f31d', q: '#c9f31d', a: '#14180f', tile: '#1a1f13', wipe: true },
    { name: 'Cobalt Split', bg: '#ffd447', bg2: '#2347f5', q: '#111c54', a: '#ffffff', tile: '#0e1747', wipe: true },
    { name: 'Obsidian', bg: '#121214', bg2: '#121214', q: '#636369', a: '#f5f4f0', tile: '#d9d7d0', wipe: false },
    { name: 'Magenta', bg: '#f23892', bg2: '#f23892', q: '#590d31', a: '#ffffff', tile: '#470a27', wipe: false },
    { name: 'Sunflower', bg: '#ffcc4d', bg2: '#ffcc4d', q: '#9a6a00', a: '#2b1d00', tile: '#241700', wipe: false }
  ];

  const PRESETS = [
    {
      id: 'agency',
      label: 'Agency',
      dot: '#ff5c28',
      brandFirst: 'orbit',
      brandSecond: 'studio',
      tileMode: 'mark',
      tileLetters: 'OS',
      tileAccent: '#ff5c28',
      answer: 'WE GOT YOU.',
      questions: ['NEED A WEBSITE?', 'NEED BRANDING?', 'NEED A REDESIGN?', 'NEED MORE LEADS?'],
      tagline: 'DESIGN · DEVELOPMENT · GROWTH',
      domain: 'orbitstudio.co',
      cta: "Let's talk",
      bg: '#ff5c28',
      bg2: '#1a120d',
      qColor: '#3b1608',
      aColor: '#ffffff',
      tileColor: '#241008',
      colorWipe: false,
      font: 'archivo'
    },
    {
      id: 'coffee',
      label: 'Coffee',
      dot: '#e8dccb',
      brandFirst: 'ember',
      brandSecond: 'roasters',
      tileMode: 'letters',
      tileLetters: 'E',
      tileAccent: '#f2e8da',
      answer: 'SORTED.',
      questions: ['OUT OF BEANS?', 'TIRED AT 2PM?', 'BORING MORNINGS?', 'NEED FRESH ROAST?'],
      tagline: 'ROASTED ON MONDAY · AT YOUR DOOR BY FRIDAY',
      domain: 'emberroasters.co',
      cta: 'Shop coffee',
      bg: '#f2e8da',
      bg2: '#2a1911',
      qColor: '#a38264',
      aColor: '#2a1911',
      tileColor: '#2c1a12',
      colorWipe: false,
      font: 'bricolage'
    },
    {
      id: 'fashion',
      label: 'Fashion',
      dot: '#2b2b30',
      brandFirst: 'maison',
      brandSecond: 'lune',
      tileMode: 'letters',
      tileLetters: 'ML',
      tileAccent: '#141416',
      answer: 'DRESSED.',
      questions: ['NOTHING TO WEAR?', 'DINNER TONIGHT?', 'NEED NEW BASICS?', 'WARDROBE RESET?'],
      tagline: 'NEW IN EVERY THURSDAY · FREE RETURNS',
      domain: 'maisonlune.com',
      cta: 'Shop new in',
      bg: '#121214',
      bg2: '#f5f4f0',
      qColor: '#5c5c63',
      aColor: '#f5f4f0',
      tileColor: '#dbd9d2',
      colorWipe: false,
      font: 'syne'
    },
    {
      id: 'gifts',
      label: 'Gifts',
      dot: '#f23892',
      brandFirst: 'little',
      brandSecond: 'joy',
      tileMode: 'letters',
      tileLetters: 'LJ',
      tileAccent: '#ffffff',
      answer: 'DONE.',
      questions: ['FORGOT A BIRTHDAY?', 'ANNIVERSARY TOMORROW?', 'HARD TO SHOP FOR?', 'NEED IT BY FRIDAY?'],
      tagline: 'GIFT WRAP · HANDWRITTEN CARDS · NEXT-DAY DELIVERY',
      domain: 'littlejoy.shop',
      cta: 'Find a gift',
      bg: '#f23892',
      bg2: '#470a27',
      qColor: '#611036',
      aColor: '#ffffff',
      tileColor: '#470a27',
      colorWipe: false,
      font: 'unbounded'
    },
    {
      id: 'fitness',
      label: 'Fitness',
      dot: '#c9f31d',
      brandFirst: 'pulse',
      brandSecond: 'gym',
      tileMode: 'letters',
      tileLetters: 'P',
      tileAccent: '#c9f31d',
      answer: 'WE GOT YOU.',
      questions: ['NEED MOTIVATION?', 'SKIPPED LEG DAY?', 'READY TO START?', 'NEW PR THIS MONTH?'],
      tagline: 'COACHING · CLASSES · OPEN 5AM TO MIDNIGHT',
      domain: 'pulsegym.fit',
      cta: 'Start a free week',
      bg: '#151910',
      bg2: '#c9f31d',
      qColor: '#c9f31d',
      aColor: '#14180f',
      tileColor: '#1a1f13',
      colorWipe: true,
      font: 'anton'
    },
    {
      id: 'bakery',
      label: 'Bakery',
      dot: '#e8c5a5',
      brandFirst: 'crumb',
      brandSecond: '& co',
      tileMode: 'letters',
      tileLetters: 'C',
      tileAccent: '#f2d9c2',
      answer: 'Freshly baked.',
      questions: ['Need a birthday cake?', 'Craving sourdough?', 'Hosting brunch?', 'Sweet tooth hitting?'],
      tagline: 'BAKED AT 4AM · COLLECT OR DELIVERED',
      domain: 'crumbandco.bakery',
      cta: 'Order now',
      bg: '#e8c5a5',
      bg2: '#331c0e',
      qColor: '#915e3a',
      aColor: '#331c0e',
      tileColor: '#361d0f',
      colorWipe: false,
      font: 'dmserif'
    },
    {
      id: 'software',
      label: 'Software',
      dot: '#2347f5',
      brandFirst: 'stackly',
      brandSecond: '',
      tileMode: 'letters',
      tileLetters: 'S',
      tileAccent: '#ffffff',
      answer: 'TRY STACKLY.',
      questions: ['NEED FEWER MEETINGS?', 'DOCS EVERYWHERE?', 'PROJECTS STALLED?', 'TOO MANY TABS?'],
      tagline: 'ONE WORKSPACE FOR SMALL TEAMS · FREE FOR 14 DAYS',
      domain: 'stackly.app',
      cta: 'Start free',
      bg: '#ffd447',
      bg2: '#2347f5',
      qColor: '#111c54',
      aColor: '#ffffff',
      tileColor: '#0e1747',
      colorWipe: true,
      font: 'unbounded'
    },
    {
      id: 'pets',
      label: 'Pets',
      dot: '#ffcc4d',
      brandFirst: 'good boy',
      brandSecond: 'supply',
      tileMode: 'letters',
      tileLetters: 'GB',
      tileAccent: '#ffcc4d',
      answer: 'FETCHED.',
      questions: ['PUPPY CHEWING EVERYTHING?', 'NEED TREATS?', 'NEED A BIGGER BED?', 'NEW PUPPY AT HOME?'],
      tagline: 'TREATS · TOYS · BEDS · VET-APPROVED',
      domain: 'goodboysupply.co',
      cta: 'Shop for your dog',
      bg: '#ffcc4d',
      bg2: '#2b1d00',
      qColor: '#9a6a00',
      aColor: '#2b1d00',
      tileColor: '#241700',
      colorWipe: false,
      font: 'archivo'
    }
  ];

  // =========================================================================
  // 2. Color Utilities
  // =========================================================================

  function hexToRgb(hex) {
    const clean = (hex || '#000000').replace('#', '').trim();
    const full = clean.length === 3
      ? clean.split('').map((c) => c + c).join('')
      : clean.padEnd(6, '0').slice(0, 6);
    const n = parseInt(full, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function relativeLuminance(hex) {
    const [r, g, b] = hexToRgb(hex).map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  function chromePaletteForBg(bgHex) {
    const lum = relativeLuminance(bgHex);
    const isDark = lum < 0.28;
    return {
      ink: isDark ? '#f5f4f0' : '#1b140d',
      ctaBg: isDark ? '#f5f4f0' : '#1b140d',
      ctaFg: isDark ? '#141210' : '#ffffff'
    };
  }

  // =========================================================================
  // 3. Sutherland-Hodgman Half-Plane Clipping for Razor-Sharp Cord Wipe
  // =========================================================================

  /**
   * Clips the viewport rectangle [0, W] x [0, H] to the LEFT side of the ray
   * passing through (px, py) with direction (sin(theta), cos(theta)).
   * Signed distance: s(x, y) = (x - px) * cos(theta) - (y - py) * sin(theta).
   * Left side is s <= 0. Works seamlessly for every angle 0..360 deg.
   */
  function computeLeftHalfPolygonCss(W, H, px, py, theta) {
    const nx = Math.cos(theta);
    const ny = -Math.sin(theta);

    const rect = [
      [0, 0],
      [W, 0],
      [W, H],
      [0, H]
    ];

    const out = [];
    for (let i = 0; i < 4; i++) {
      const a = rect[i];
      const b = rect[(i + 1) % 4];
      const sa = (a[0] - px) * nx + (a[1] - py) * ny;
      const sb = (b[0] - px) * nx + (b[1] - py) * ny;
      const aIn = sa <= 0;
      const bIn = sb <= 0;

      if (aIn) out.push(a);
      if (aIn !== bIn) {
        const t = sa / (sa - sb);
        out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
      }
    }

    if (out.length < 3) {
      return 'polygon(0px 0px, 0px 0px, 0px 0px)';
    }
    return (
      'polygon(' +
      out.map((p) => `${p[0].toFixed(2)}px ${p[1].toFixed(2)}px`).join(', ') +
      ')'
    );
  }

  // =========================================================================
  // 4. Application State & DOM References
  // =========================================================================

  const dom = {
    stage: document.getElementById('hero-stage'),
    layerQuestion: document.getElementById('layer-question'),
    layerAnswer: document.getElementById('layer-answer'),
    cordCanvas: document.getElementById('cord-canvas'),
    tileCanvas: document.getElementById('tile-canvas'),
    hitTarget: document.getElementById('tile-hit-target'),
    dragHint: document.getElementById('drag-hint'),

    brandFirst: document.querySelectorAll('.js-brand-first'),
    brandSecond: document.querySelectorAll('.js-brand-second'),
    brandBadges: document.querySelectorAll('.js-brand-badge'),
    ctaButtons: document.querySelectorAll('.js-cta-btn'),
    questionText: document.querySelector('.js-question-text'),
    answerText: document.querySelector('.js-answer-text'),
    taglines: document.querySelectorAll('.js-tagline'),
    domains: document.querySelectorAll('.js-domain'),

    presetList: document.getElementById('preset-list'),
    customiseToggle: document.getElementById('customise-toggle'),
    customiseDrawer: document.getElementById('customise-drawer'),
    drawerClose: document.getElementById('drawer-close'),

    inputBrandFirst: document.getElementById('input-brand-first'),
    inputBrandSecond: document.getElementById('input-brand-second'),
    inputTileLetters: document.getElementById('input-tile-letters'),
    inputTileUpload: document.getElementById('input-tile-upload'),
    btnDefaultMark: document.getElementById('btn-default-mark'),

    inputAnswer: document.getElementById('input-answer'),
    inputQuestions: document.getElementById('input-questions'),
    inputTagline: document.getElementById('input-tagline'),
    inputDomain: document.getElementById('input-domain'),
    inputCta: document.getElementById('input-cta'),

    swatchGrid: document.getElementById('swatch-grid'),
    inputBg: document.getElementById('input-bg'),
    inputBg2: document.getElementById('input-bg2'),
    inputQColor: document.getElementById('input-q-color'),
    inputAColor: document.getElementById('input-a-color'),
    inputTileColor: document.getElementById('input-tile-color'),
    inputColorWipe: document.getElementById('input-color-wipe'),
    wipeBg2Wrap: document.getElementById('wipe-bg2-wrap'),
    fontGrid: document.getElementById('font-grid'),

    inputSpeed: document.getElementById('input-speed'),
    readoutSpeed: document.getElementById('readout-speed'),
    inputSize: document.getElementById('input-size'),
    readoutSize: document.getElementById('readout-size'),
    btnPush: document.getElementById('btn-push'),
    btnPause: document.getElementById('btn-pause'),
    btnReset: document.getElementById('btn-reset'),
    btnExportHtml: document.getElementById('btn-export-html'),

    modalBackdrop: document.getElementById('action-modal'),
    modalClose: document.getElementById('modal-close'),
    modalBrand: document.querySelector('.js-modal-brand'),
    modalTitle: document.querySelector('.js-modal-title'),
    modalTagline: document.querySelector('.js-modal-tagline'),
    modalCta: document.querySelector('.js-modal-cta'),
    modalForm: document.getElementById('modal-form'),
    modalEmail: document.getElementById('modal-email'),
    modalFeedback: document.getElementById('modal-feedback')
  };

  let activePresetId = PRESETS[0].id;
  let config = null;
  config = clonePreset(PRESETS[0]);
  config.speed = 1.0;
  config.tileSize = 1.0;
  let uploadedImageEl = null;
  let uploadedDataUrl = null;

  function clonePreset(p) {
    return {
      ...p,
      questions: [...p.questions],
      speed: config ? config.speed : 1.0,
      tileSize: config ? config.tileSize : 1.0
    };
  }

  // =========================================================================
  // 5. Renderer & Physics State
  // =========================================================================

  const renderer = new window.Pendulum3DRenderer(dom.tileCanvas, dom.cordCanvas);

  const physics = {
    width: window.innerWidth,
    height: window.innerHeight,
    pivotX: window.innerWidth * 0.5,
    pivotY: -window.innerHeight * 0.92,
    cordLength: window.innerHeight * 1.56,
    currentLength: window.innerHeight * 1.56,
    baseTileRadius: 58,
    targetAmplitude: 0.34,

    // Start slightly left moving right so the first sweep happens immediately on load
    theta: -0.31,
    omega: 0.34,
    paused: false,

    // Secondary 3D motion
    tileLagZ: 0,
    tileLagVel: 0,
    spinY: 0,
    spinVelY: 0,
    hovering: false,
    hoverScale: 1.0,
    dragLift: 0.0,

    // Drag & throw tracking
    dragging: false,
    pointerId: null,
    dragHistory: [],

    // Question cycling state
    questionIndex: 0,
    armedForNextQuestion: true,
    hasInteracted: false
  };

  function updateGeometryMetrics() {
    const W = window.innerWidth;
    const H = window.innerHeight;
    physics.width = W;
    physics.height = H;
    renderer.resize(W, H);

    const isPortrait = W < H;
    physics.pivotX = W * 0.5;
    physics.pivotY = isPortrait ? -H * 0.65 : -H * 0.92;
    physics.cordLength = isPortrait ? H * 1.24 : H * 1.54;
    if (!physics.dragging) {
      physics.currentLength = physics.cordLength;
    }

    // Target swing arc cleanly clears the headline horizontally on every viewport
    const desiredHorizontalReach = isPortrait ? W * 0.44 : Math.min(W * 0.36, H * 0.58);
    physics.targetAmplitude = Math.max(
      0.24,
      Math.min(0.46, Math.asin(Math.min(0.85, desiredHorizontalReach / physics.cordLength)))
    );

    physics.baseTileRadius = Math.max(38, Math.min(64, Math.min(W, H) * 0.072));
  }

  // =========================================================================
  // 6. Apply Config to DOM, CSS Tokens & 3D Tile Texture
  // =========================================================================

  function applyConfigToView() {
    const root = document.documentElement;
    const bgQuestion = config.bg;
    const bgAnswer = config.colorWipe ? config.bg2 : config.bg;

    root.style.setProperty('--bg-question', bgQuestion);
    root.style.setProperty('--bg-answer', bgAnswer);
    root.style.setProperty('--color-question', config.qColor);
    root.style.setProperty('--color-answer', config.aColor);
    root.style.setProperty('--tile-color', config.tileColor);

    const qChrome = chromePaletteForBg(bgQuestion);
    const aChrome = chromePaletteForBg(bgAnswer);

    root.style.setProperty('--q-ink', qChrome.ink);
    root.style.setProperty('--q-cta-bg', qChrome.ctaBg);
    root.style.setProperty('--q-cta-fg', qChrome.ctaFg);
    root.style.setProperty('--a-ink', aChrome.ink);
    root.style.setProperty('--a-cta-bg', aChrome.ctaBg);
    root.style.setProperty('--a-cta-fg', aChrome.ctaFg);

    // Apply display font preset
    const fontObj = FONTS.find((f) => f.id === config.font) || FONTS[0];
    root.style.setProperty('--display-font', fontObj.family);
    root.style.setProperty('--display-weight', fontObj.weight);
    root.style.setProperty('--display-tracking', fontObj.tracking);
    root.style.setProperty('--display-transform', fontObj.transform);
    root.style.setProperty('--display-line-height', fontObj.lineHeight);

    // Update text content across both wipe layers
    dom.brandFirst.forEach((el) => { el.textContent = config.brandFirst; });
    dom.brandSecond.forEach((el) => {
      el.textContent = config.brandSecond;
      el.style.display = config.brandSecond.trim() ? 'inline' : 'none';
    });
    dom.ctaButtons.forEach((el) => { el.textContent = config.cta; });
    dom.taglines.forEach((el) => { el.textContent = config.tagline; });
    dom.domains.forEach((el) => { el.textContent = config.domain; });

    dom.answerText.textContent = config.answer;
    const validQuestions = config.questions.filter((q) => q.trim().length > 0);
    if (validQuestions.length === 0) validQuestions.push('NEED A WEBSITE?');
    physics.questionIndex = physics.questionIndex % validQuestions.length;
    dom.questionText.textContent = validQuestions[physics.questionIndex];

    // Modal copy sync
    const fullBrand = [config.brandFirst, config.brandSecond].filter(Boolean).join(' ');
    dom.modalBrand.textContent = fullBrand;
    dom.modalTitle.textContent = config.answer;
    dom.modalTagline.textContent = config.tagline;
    dom.modalCta.textContent = config.cta;
    document.title = `${fullBrand || 'Pendulum'} — ${config.answer}`;

    // Update 3D tile artwork texture
    renderer.updateTileArtwork({
      mode: config.tileMode,
      letters: config.tileLetters,
      tileColor: config.tileColor,
      accentColor: config.tileAccent || config.bg,
      imageEl: uploadedImageEl
    });

    // Update font pill active states
    dom.fontGrid.querySelectorAll('.font-pill').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.font === config.font);
    });
  }

  function syncControlsFromConfig() {
    dom.inputBrandFirst.value = config.brandFirst;
    dom.inputBrandSecond.value = config.brandSecond;
    dom.inputTileLetters.value = config.tileLetters;
    dom.inputAnswer.value = config.answer;
    dom.inputQuestions.value = config.questions.join('\n');
    dom.inputTagline.value = config.tagline;
    dom.inputDomain.value = config.domain;
    dom.inputCta.value = config.cta;

    dom.inputBg.value = config.bg;
    dom.inputBg2.value = config.bg2;
    dom.inputQColor.value = config.qColor;
    dom.inputAColor.value = config.aColor;
    dom.inputTileColor.value = config.tileColor;
    dom.inputColorWipe.checked = Boolean(config.colorWipe);
    dom.wipeBg2Wrap.classList.toggle('is-visible', Boolean(config.colorWipe));

    dom.inputSpeed.value = String(config.speed);
    dom.readoutSpeed.textContent = `${config.speed.toFixed(2).replace(/\.00$/, '.0')}×`;
    dom.inputSize.value = String(config.tileSize);
    dom.readoutSize.textContent = `${config.tileSize.toFixed(2).replace(/\.00$/, '.0')}×`;
  }

  function selectPreset(presetId) {
    const preset = PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    activePresetId = preset.id;
    uploadedImageEl = null;
    uploadedDataUrl = null;
    config = clonePreset(preset);
    physics.questionIndex = 0;

    // Gentle celebratory sweep impulse when switching presets
    if (!physics.dragging) {
      physics.omega += (physics.omega >= 0 ? 0.25 : -0.25);
      physics.spinVelY += 1.6;
    }

    dom.presetList.querySelectorAll('.preset-pill').forEach((btn) => {
      const isCurrent = btn.dataset.preset === preset.id;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-selected', String(isCurrent));
    });

    syncControlsFromConfig();
    applyConfigToView();
  }

  // =========================================================================
  // 7. Build UI Lists (Presets, Swatches, Fonts) & Event Bindings
  // =========================================================================

  function buildDynamicControls() {
    // 8 Industry preset pills
    PRESETS.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'preset-pill' + (p.id === activePresetId ? ' is-active' : '');
      btn.dataset.preset = p.id;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(p.id === activePresetId));

      const dot = document.createElement('span');
      dot.className = 'preset-dot';
      dot.style.background = p.colorWipe
        ? `linear-gradient(135deg, ${p.bg} 50%, ${p.bg2} 50%)`
        : p.dot;

      const label = document.createElement('span');
      label.textContent = p.label;

      btn.append(dot, label);
      btn.addEventListener('click', () => selectPreset(p.id));
      dom.presetList.appendChild(btn);
    });

    // 6 Quick palette swatches
    SWATCHES.forEach((s) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'swatch-btn';
      btn.title = s.name;
      btn.style.background = s.wipe
        ? `linear-gradient(135deg, ${s.bg} 50%, ${s.bg2} 50%)`
        : s.bg;
      btn.addEventListener('click', () => {
        config.bg = s.bg;
        config.bg2 = s.bg2;
        config.qColor = s.q;
        config.aColor = s.a;
        config.tileColor = s.tile;
        config.colorWipe = s.wipe;
        syncControlsFromConfig();
        applyConfigToView();
      });
      dom.swatchGrid.appendChild(btn);
    });

    // 6 Display font pills
    FONTS.forEach((f) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'font-pill';
      btn.dataset.font = f.id;
      btn.textContent = f.label;
      btn.style.fontFamily = f.family;
      btn.addEventListener('click', () => {
        config.font = f.id;
        applyConfigToView();
      });
      dom.fontGrid.appendChild(btn);
    });
  }

  function bindControls() {
    // Drawer open / close
    const setDrawer = (open) => {
      dom.customiseDrawer.classList.toggle('is-open', open);
      dom.customiseDrawer.setAttribute('aria-hidden', String(!open));
      dom.customiseToggle.setAttribute('aria-expanded', String(open));
    };

    dom.customiseToggle.addEventListener('click', () => {
      setDrawer(!dom.customiseDrawer.classList.contains('is-open'));
    });
    dom.drawerClose.addEventListener('click', () => setDrawer(false));

    // Brand fields
    dom.inputBrandFirst.addEventListener('input', (e) => {
      config.brandFirst = e.target.value;
      applyConfigToView();
    });
    dom.inputBrandSecond.addEventListener('input', (e) => {
      config.brandSecond = e.target.value;
      applyConfigToView();
    });
    dom.inputTileLetters.addEventListener('input', (e) => {
      config.tileLetters = e.target.value;
      config.tileMode = 'letters';
      applyConfigToView();
    });
    dom.btnDefaultMark.addEventListener('click', () => {
      config.tileMode = 'mark';
      applyConfigToView();
    });
    dom.inputTileUpload.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          uploadedImageEl = img;
          uploadedDataUrl = reader.result;
          config.tileMode = 'image';
          applyConfigToView();
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });

    // Copy fields
    dom.inputAnswer.addEventListener('input', (e) => {
      config.answer = e.target.value;
      applyConfigToView();
    });
    dom.inputQuestions.addEventListener('input', (e) => {
      config.questions = e.target.value.split('\n');
      applyConfigToView();
    });
    dom.inputTagline.addEventListener('input', (e) => {
      config.tagline = e.target.value;
      applyConfigToView();
    });
    dom.inputDomain.addEventListener('input', (e) => {
      config.domain = e.target.value;
      applyConfigToView();
    });
    dom.inputCta.addEventListener('input', (e) => {
      config.cta = e.target.value;
      applyConfigToView();
    });

    // Color pickers
    dom.inputBg.addEventListener('input', (e) => {
      config.bg = e.target.value;
      applyConfigToView();
    });
    dom.inputBg2.addEventListener('input', (e) => {
      config.bg2 = e.target.value;
      applyConfigToView();
    });
    dom.inputQColor.addEventListener('input', (e) => {
      config.qColor = e.target.value;
      applyConfigToView();
    });
    dom.inputAColor.addEventListener('input', (e) => {
      config.aColor = e.target.value;
      applyConfigToView();
    });
    dom.inputTileColor.addEventListener('input', (e) => {
      config.tileColor = e.target.value;
      applyConfigToView();
    });
    dom.inputColorWipe.addEventListener('change', (e) => {
      config.colorWipe = e.target.checked;
      dom.wipeBg2Wrap.classList.toggle('is-visible', config.colorWipe);
      if (config.colorWipe) {
        const bg2Lum = relativeLuminance(config.bg2);
        const aLum = relativeLuminance(config.aColor);
        if (Math.abs(bg2Lum - aLum) < 0.25) {
          config.aColor = bg2Lum < 0.32 ? '#ffffff' : '#141210';
          dom.inputAColor.value = config.aColor;
        }
      }
      applyConfigToView();
    });

    // Motion controls
    dom.inputSpeed.addEventListener('input', (e) => {
      config.speed = parseFloat(e.target.value);
      dom.readoutSpeed.textContent = `${config.speed.toFixed(2).replace(/\.00$/, '.0')}×`;
    });
    dom.inputSize.addEventListener('input', (e) => {
      config.tileSize = parseFloat(e.target.value);
      dom.readoutSize.textContent = `${config.tileSize.toFixed(2).replace(/\.00$/, '.0')}×`;
    });
    dom.btnPush.addEventListener('click', () => {
      physics.paused = false;
      dom.btnPause.textContent = 'Pause';
      const dir = physics.omega >= 0 ? 1 : -1;
      physics.omega = dir * Math.max(1.85, Math.abs(physics.omega) + 1.45);
      physics.spinVelY += dir * 6.5;
      hideDragHint();
    });
    dom.btnPause.addEventListener('click', () => {
      physics.paused = !physics.paused;
      dom.btnPause.textContent = physics.paused ? 'Resume' : 'Pause';
    });
    dom.btnReset.addEventListener('click', () => {
      config.speed = 1.0;
      config.tileSize = 1.0;
      physics.paused = false;
      dom.btnPause.textContent = 'Pause';
      selectPreset(activePresetId);
    });

    // Export customised HTML
    dom.btnExportHtml.addEventListener('click', exportStandaloneHtml);

    // Contact / Action Modal
    const setModal = (open) => {
      dom.modalBackdrop.classList.toggle('is-open', open);
      dom.modalBackdrop.setAttribute('aria-hidden', String(!open));
      if (open) {
        dom.modalFeedback.textContent = '';
        setTimeout(() => dom.modalEmail.focus(), 80);
      }
    };

    document.querySelectorAll('.js-open-modal').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        setModal(true);
      });
    });

    dom.modalClose.addEventListener('click', () => setModal(false));
    dom.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === dom.modalBackdrop) setModal(false);
    });
    dom.modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = dom.modalEmail.value.trim();
      if (!email) return;
      dom.modalFeedback.textContent = `Thanks! We'll follow up at ${email}.`;
      dom.modalEmail.value = '';
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setModal(false);
        setDrawer(false);
      }
    });
  }

  // =========================================================================
  // 8. Grab & Throw Pointer + Keyboard Physics Interaction
  // =========================================================================

  function hideDragHint() {
    if (!physics.hasInteracted) {
      physics.hasInteracted = true;
      dom.dragHint.classList.add('is-hidden');
    }
  }

  function bindTileInteraction() {
    const hit = dom.hitTarget;

    hit.addEventListener('pointerenter', () => {
      physics.hovering = true;
    });
    hit.addEventListener('pointerleave', () => {
      physics.hovering = false;
    });

    hit.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      e.preventDefault();
      hideDragHint();

      physics.dragging = true;
      physics.pointerId = e.pointerId;
      physics.omega = 0;
      physics.dragHistory = [{ x: e.clientX, y: e.clientY, t: performance.now() }];

      hit.setPointerCapture(e.pointerId);
      hit.classList.add('is-dragging');
      document.body.classList.add('is-dragging');
      updateFromPointer(e.clientX, e.clientY);
    });

    hit.addEventListener('pointermove', (e) => {
      if (!physics.dragging || e.pointerId !== physics.pointerId) return;
      e.preventDefault();
      updateFromPointer(e.clientX, e.clientY);

      const now = performance.now();
      physics.dragHistory.push({ x: e.clientX, y: e.clientY, t: now });
      while (physics.dragHistory.length > 8 && now - physics.dragHistory[0].t > 90) {
        physics.dragHistory.shift();
      }
    });

    const releaseTile = (e) => {
      if (!physics.dragging || (e && e.pointerId !== physics.pointerId)) return;
      physics.dragging = false;
      physics.pointerId = null;
      hit.classList.remove('is-dragging');
      document.body.classList.remove('is-dragging');

      // Calculate tangential angular throw velocity from recent pointer motion
      const hist = physics.dragHistory;
      if (hist.length >= 2) {
        const first = hist[0];
        const last = hist[hist.length - 1];
        const dt = Math.max(0.012, (last.t - first.t) / 1000);
        const vx = (last.x - first.x) / dt;
        const vy = (last.y - first.y) / dt;

        // Tangential unit vector along increasing theta: (cos(theta), -sin(theta))
        const vTan = vx * Math.cos(physics.theta) - vy * Math.sin(physics.theta);
        const len = Math.max(240, physics.currentLength);
        const throwOmega = Math.max(-4.2, Math.min(4.2, (vTan / len) * 1.15));
        physics.omega = throwOmega;

        // Add playful 3D Y-axis spin proportional to horizontal flick speed
        physics.spinVelY += Math.max(-14, Math.min(14, vx * 0.008));
      }
      physics.dragHistory = [];
    };

    hit.addEventListener('pointerup', releaseTile);
    hit.addEventListener('pointercancel', releaseTile);

    // Keyboard throw accessibility
    hit.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        physics.omega = Math.min(3.5, physics.omega + 1.3);
        physics.spinVelY += 4.5;
        hideDragHint();
      } else if (e.key === 'ArrowLeft') {
        physics.omega = Math.max(-3.5, physics.omega - 1.3);
        physics.spinVelY -= 4.5;
        hideDragHint();
      } else if (e.key === ' ') {
        e.preventDefault();
        physics.paused = !physics.paused;
        dom.btnPause.textContent = physics.paused ? 'Resume' : 'Pause';
      }
    });
  }

  function updateFromPointer(clientX, clientY) {
    const dx = clientX - physics.pivotX;
    const dy = Math.max(60, clientY - physics.pivotY);
    const angle = Math.atan2(dx, dy);
    const clampedAngle = Math.max(-1.05, Math.min(1.05, angle));

    const prevTheta = physics.theta;
    physics.theta = clampedAngle;

    // Gentle elastic cord pull while dragging
    const rawDist = Math.hypot(dx, dy);
    const minLen = physics.cordLength * 0.72;
    const maxLen = physics.cordLength * 1.16;
    physics.currentLength = Math.max(minLen, Math.min(maxLen, rawDist));

    // Slight reactive tilt while dragging
    physics.spinVelY += (clampedAngle - prevTheta) * 16;
  }

  // =========================================================================
  // 9. Main 60fps Animation Loop (Physics + Clip-Path + WebGL Render)
  // =========================================================================

  let lastFrameTime = performance.now();

  function stepAnimation(now) {
    const dt = Math.min(0.04, Math.max(0.001, (now - lastFrameTime) / 1000));
    lastFrameTime = now;

    // 1. Pendulum Angular Physics
    if (!physics.dragging && !physics.paused) {
      // Natural angular frequency scaled by user swing speed slider
      const w0 = 1.62 * config.speed;
      const gTerm = -w0 * w0 * Math.sin(physics.theta);

      // Energy-regulated drive: high throws gracefully damp down, low swings gently pump up
      const energy = 0.5 * physics.omega * physics.omega + w0 * w0 * (1 - Math.cos(physics.theta));
      const targetEnergy = w0 * w0 * (1 - Math.cos(physics.targetAmplitude));
      const energyErr = targetEnergy - energy;

      // Stronger damping when thrown above target, soft pump when below
      const regCoeff = energyErr < 0 ? 0.52 : 0.38;
      let alpha = gTerm + regCoeff * (energyErr / Math.max(0.4, w0 * w0)) * physics.omega;

      // Prevent resting equilibrium lock at theta=0, omega=0
      if (Math.abs(physics.theta) < 0.015 && Math.abs(physics.omega) < 0.02) {
        alpha += 0.9 * w0;
      }

      physics.omega += alpha * dt;
      physics.omega = Math.max(-5.2, Math.min(5.2, physics.omega));
      physics.theta += physics.omega * dt;

      // Soft physical wall bounce if thrown extremely high
      if (physics.theta > 1.12) {
        physics.theta = 1.12;
        physics.omega = -Math.abs(physics.omega) * 0.6;
      } else if (physics.theta < -1.12) {
        physics.theta = -1.12;
        physics.omega = Math.abs(physics.omega) * 0.6;
      }

      // Smoothly return stretched cord length back to natural cordLength
      physics.currentLength += (physics.cordLength - physics.currentLength) * Math.min(1, dt * 10);

      // Secondary Z-wobble lag on the hanging tile
      const lagForce = -alpha * 0.055 - 22.0 * physics.tileLagZ - 5.2 * physics.tileLagVel;
      physics.tileLagVel += lagForce * dt;
      physics.tileLagZ += physics.tileLagVel * dt;
    } else if (physics.dragging) {
      physics.tileLagZ *= Math.pow(0.05, dt);
      physics.tileLagVel = 0;
    }

    // 2. Smooth 3D Y-axis spin spring back to nearest upright multiple of 2*PI
    const nearestFullTurn = Math.round(physics.spinY / (Math.PI * 2)) * Math.PI * 2;
    const spinSpring = (nearestFullTurn - physics.spinY) * 14.0 - physics.spinVelY * 3.8;
    physics.spinVelY += spinSpring * dt;
    physics.spinY += physics.spinVelY * dt;

    // 3. Smooth hover scale & drag lift
    const targetHover = physics.dragging ? 1.07 : physics.hovering ? 1.045 : 1.0;
    physics.hoverScale += (targetHover - physics.hoverScale) * Math.min(1, dt * 14);
    const targetLift = physics.dragging ? 1.0 : physics.hovering ? 0.28 : 0.0;
    physics.dragLift += (targetLift - physics.dragLift) * Math.min(1, dt * 12);

    // 4. Compute exact screen coordinates of tile center
    const tileX = physics.pivotX + physics.currentLength * Math.sin(physics.theta);
    const tileY = physics.pivotY + physics.currentLength * Math.cos(physics.theta);
    const tileRadiusPx = physics.baseTileRadius * config.tileSize;

    // 5. Advance Question Index invisibly when cord is past the right edge of the text
    updateQuestionCycle();

    // 6. Apply razor-sharp Sutherland-Hodgman cord clip-path to Answer layer
    const clipPoly = computeLeftHalfPolygonCss(
      physics.width,
      physics.height,
      physics.pivotX,
      physics.pivotY,
      physics.theta
    );
    dom.layerAnswer.style.clipPath = clipPoly;

    // 7. Keep interactive drag hit-box aligned on top of the swinging 3D tile
    const hitSize = Math.round(tileRadiusPx * 2.35);
    dom.hitTarget.style.width = `${hitSize}px`;
    dom.hitTarget.style.height = `${hitSize}px`;
    dom.hitTarget.style.transform = `translate3d(${(tileX - hitSize * 0.5).toFixed(1)}px, ${(tileY - hitSize * 0.5).toFixed(1)}px, 0)`;

    // 8. Pick clean cord contrast color & studio room bounce tint
    const bgLum = config.colorWipe
      ? 0.5 * (relativeLuminance(config.bg) + relativeLuminance(config.bg2))
      : relativeLuminance(config.bg);
    const cordColor = bgLum < 0.22 ? 'rgba(235, 235, 240, 0.86)' : 'rgba(20, 16, 12, 0.90)';
    const bounceColor = config.colorWipe && physics.theta > 0 ? config.bg2 : config.bg;

    // 9. Render 3D WebGL Tile + 2D Cord & Soft Shadow
    // Subtle natural air-resistance yaw & pitch proportional to swing speed
    const aeroYaw = Math.max(-0.42, Math.min(0.42, physics.omega * 0.24));
    const aeroPitch = Math.max(-0.22, Math.min(0.22, Math.abs(physics.omega) * 0.08 + physics.dragLift * 0.08));

    renderer.render({
      pivotX: physics.pivotX,
      pivotY: physics.pivotY,
      tileX,
      tileY,
      tileRadiusPx,
      tileColor: config.tileColor,
      bounceColor,
      cordColor,
      rotZ: physics.theta + physics.tileLagZ,
      rotY: physics.spinY + aeroYaw,
      rotX: aeroPitch,
      hoverScale: physics.hoverScale,
      dragLift: physics.dragLift
    });

    requestAnimationFrame(stepAnimation);
  }

  function updateQuestionCycle() {
    const validQuestions = config.questions.filter((q) => q.trim().length > 0);
    if (validQuestions.length <= 1) return;

    // Arm when cord has swung well left (so current question was shown clearly)
    if (physics.theta < -physics.targetAmplitude * 0.35) {
      physics.armedForNextQuestion = true;
    }

    // Check whether the cord has cleanly cleared the right edge of the headline
    if (physics.armedForNextQuestion && physics.theta > physics.targetAmplitude * 0.65) {
      const rect = dom.questionText.getBoundingClientRect();
      const cordXAtTop = physics.pivotX + (rect.top - physics.pivotY) * Math.tan(physics.theta);
      const cordXAtBot = physics.pivotX + (rect.bottom - physics.pivotY) * Math.tan(physics.theta);
      const clearedText = Math.min(cordXAtTop, cordXAtBot) > rect.right + 10;
      const atExtreme = physics.theta > physics.targetAmplitude * 0.92;

      if (clearedText || atExtreme) {
        physics.questionIndex = (physics.questionIndex + 1) % validQuestions.length;
        dom.questionText.textContent = validQuestions[physics.questionIndex];
        physics.armedForNextQuestion = false;
      }
    }
  }

  // =========================================================================
  // 10. Export Clean Customised Standalone HTML File
  // =========================================================================

  function exportStandaloneHtml() {
    const exportCfg = {
      brandFirst: config.brandFirst,
      brandSecond: config.brandSecond,
      tileMode: config.tileMode,
      tileLetters: config.tileLetters,
      tileAccent: config.tileAccent,
      tileImage: config.tileMode === 'image' ? uploadedDataUrl : null,
      answer: config.answer,
      questions: config.questions.filter((q) => q.trim().length > 0),
      tagline: config.tagline,
      domain: config.domain,
      cta: config.cta,
      bg: config.bg,
      bg2: config.bg2,
      qColor: config.qColor,
      aColor: config.aColor,
      tileColor: config.tileColor,
      colorWipe: config.colorWipe,
      font: config.font,
      speed: config.speed,
      tileSize: config.tileSize
    };

    const fontObj = FONTS.find((f) => f.id === exportCfg.font) || FONTS[0];
    const qChrome = chromePaletteForBg(exportCfg.bg);
    const aChrome = chromePaletteForBg(exportCfg.colorWipe ? exportCfg.bg2 : exportCfg.bg);
    const fullBrand = [exportCfg.brandFirst, exportCfg.brandSecond].filter(Boolean).join(' ') || 'Pendulum';

    // Grab the live renderer source directly so the exported file is 100% self-contained
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escapeHtml(fullBrand)} — ${escapeHtml(exportCfg.answer)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo+Black&family=Bricolage+Grotesque:wght@800&family=DM+Serif+Display&family=Inter:wght@400;600;700;800&family=Syne:wght@800&family=Unbounded:wght@800&display=swap" rel="stylesheet" />
<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:100%;height:100%;overflow:hidden;font-family:Inter,system-ui,sans-serif;user-select:none;background:${exportCfg.bg}}
.stage{position:relative;width:100vw;height:100dvh;overflow:hidden}
.layer{position:absolute;inset:0;will-change:clip-path}
.layer--q{z-index:1;background:${exportCfg.bg};color:${qChrome.ink}}
.layer--a{z-index:2;background:${exportCfg.colorWipe ? exportCfg.bg2 : exportCfg.bg};color:${aChrome.ink}}
.vignette{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 75% 65% at 50% 42%,rgba(255,255,255,.14) 0%,transparent 62%),radial-gradient(ellipse 110% 100% at 50% 50%,transparent 55%,rgba(0,0,0,.14) 100%)}
.chrome{position:relative;z-index:2;width:100%;height:100%;display:grid;grid-template-rows:auto 1fr auto;padding:clamp(18px,2.6vw,32px) clamp(20px,3.6vw,48px)}
.top{display:flex;align-items:center;justify-content:space-between}
.brand{display:inline-flex;align-items:center;gap:10px;text-decoration:none;color:inherit;font-size:clamp(17px,1.45vw,22px);letter-spacing:-.03em}
.badge{width:22px;height:22px;border-radius:6px;background:${exportCfg.tileColor};box-shadow:0 2px 6px rgba(0,0,0,.18)}
.brand span{opacity:.78;font-weight:400}
.cta{border:none;border-radius:999px;padding:11px 22px;font-size:14px;font-weight:600;cursor:pointer;text-decoration:none}
.layer--q .cta{background:${qChrome.ctaBg};color:${qChrome.ctaFg}}
.layer--a .cta{background:${aChrome.ctaBg};color:${aChrome.ctaFg}}
.center{display:flex;align-items:center;justify-content:center;text-align:center;transform:translateY(-4%)}
h1,.ans{font-family:${fontObj.family};font-weight:${fontObj.weight};letter-spacing:${fontObj.tracking};text-transform:${fontObj.transform};line-height:${fontObj.lineHeight};font-size:clamp(2.65rem,8.8vw,7.6rem);max-width:15ch;text-wrap:balance;text-decoration:none}
.layer--q h1{color:${exportCfg.qColor}}
.layer--a .ans{color:${exportCfg.aColor}}
.foot{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center}
.tag{font-size:clamp(10.5px,.95vw,12.5px);font-weight:700;letter-spacing:.16em;text-transform:uppercase;opacity:.9}
.dom{font-size:14px;font-weight:600;opacity:.68;color:inherit;text-decoration:none}
canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#cord{z-index:4}#tile{z-index:5}
#hit{position:absolute;top:0;left:0;z-index:6;cursor:grab;touch-action:none;border-radius:32px}
#hit:active{cursor:grabbing}
</style>
</head>
<body>
<main class="stage">
  <section class="layer layer--q"><div class="vignette"></div><div class="chrome">
    <header class="top"><a class="brand" href="#contact"><i class="badge"></i><strong>${escapeHtml(exportCfg.brandFirst)}</strong><span>${escapeHtml(exportCfg.brandSecond)}</span></a><a class="cta" href="#contact">${escapeHtml(exportCfg.cta)}</a></header>
    <div class="center"><h1 id="q">${escapeHtml(exportCfg.questions[0] || 'NEED A WEBSITE?')}</h1></div>
    <footer class="foot"><p class="tag">${escapeHtml(exportCfg.tagline)}</p><a class="dom" href="#contact">${escapeHtml(exportCfg.domain)}</a></footer>
  </div></section>
  <section id="ans-layer" class="layer layer--a"><div class="vignette"></div><div class="chrome">
    <header class="top"><a class="brand" href="#contact"><i class="badge"></i><strong>${escapeHtml(exportCfg.brandFirst)}</strong><span>${escapeHtml(exportCfg.brandSecond)}</span></a><a class="cta" href="#contact">${escapeHtml(exportCfg.cta)}</a></header>
    <div class="center"><a class="ans" href="#contact">${escapeHtml(exportCfg.answer)}</a></div>
    <footer class="foot"><p class="tag">${escapeHtml(exportCfg.tagline)}</p><a class="dom" href="#contact">${escapeHtml(exportCfg.domain)}</a></footer>
  </div></section>
  <canvas id="cord"></canvas><canvas id="tile"></canvas><div id="hit"></div>
</main>
<script>
const CFG = ${JSON.stringify(exportCfg)};
// Minimal 2D glossy beveled tile + exact cord-wipe physics for single-file portability
const cordC = document.getElementById('cord'), tileC = document.getElementById('tile'), ansL = document.getElementById('ans-layer'), qEl = document.getElementById('q'), hit = document.getElementById('hit');
const cCtx = cordC.getContext('2d'), tCtx = tileC.getContext('2d');
let W = innerWidth, H = innerHeight, dpr = Math.min(devicePixelRatio||1,2);
let px = W/2, py = -H*0.92, L = H*1.54, curL = L, amp = 0.34, th = -0.31, om = 0.34, qi = 0, armed = true, drag = false, hist = [];
let img = null; if(CFG.tileImage){ img = new Image(); img.src = CFG.tileImage; }
function resize(){ W=innerWidth; H=innerHeight; dpr=Math.min(devicePixelRatio||1,2); [cordC,tileC].forEach(c=>{c.width=W*dpr;c.height=H*dpr}); cCtx.setTransform(dpr,0,0,dpr,0,0); tCtx.setTransform(dpr,0,0,dpr,0,0); px=W/2; py=W<H?-H*.65:-H*.92; L=W<H?H*1.24:H*1.54; if(!drag)curL=L; amp=Math.max(.24,Math.min(.46,Math.asin(Math.min(.85,(W<H?W*.44:Math.min(W*.36,H*.58))/L)))); }
addEventListener('resize', resize); resize();
hit.addEventListener('pointerdown', e=>{ drag=true; om=0; hit.setPointerCapture(e.pointerId); hist=[{x:e.clientX,y:e.clientY,t:performance.now()}]; });
hit.addEventListener('pointermove', e=>{ if(!drag)return; const dx=e.clientX-px, dy=Math.max(60,e.clientY-py); th=Math.max(-1.05,Math.min(1.05,Math.atan2(dx,dy))); curL=Math.max(L*.72,Math.min(L*1.16,Math.hypot(dx,dy))); hist.push({x:e.clientX,y:e.clientY,t:performance.now()}); if(hist.length>7)hist.shift(); });
addEventListener('pointerup', ()=>{ if(!drag)return; drag=false; if(hist.length>1){ const a=hist[0],b=hist[hist.length-1],dt=Math.max(.012,(b.t-a.t)/1000); om=Math.max(-4.2,Math.min(4.2,(((b.x-a.x)/dt*Math.cos(th)-(b.y-a.y)/dt*Math.sin(th))/curL)*1.15)); } });
function clip(){ const nx=Math.cos(th), ny=-Math.sin(th), r=[[0,0],[W,0],[W,H],[0,H]], o=[]; for(let i=0;i<4;i++){ const a=r[i],b=r[(i+1)%4],sa=(a[0]-px)*nx+(a[1]-py)*ny,sb=(b[0]-px)*nx+(b[1]-py)*ny; if(sa<=0)o.push(a); if((sa<=0)!==(sb<=0)){ const t=sa/(sa-sb); o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]); } } return o.length<3?'polygon(0 0,0 0,0 0)':'polygon('+o.map(p=>p[0].toFixed(1)+'px '+p[1].toFixed(1)+'px').join(',')+')'; }
let last = performance.now();
function loop(now){ const dt=Math.min(.04,(now-last)/1000); last=now;
if(!drag){ const w0=1.62*CFG.speed, E=.5*om*om+w0*w0*(1-Math.cos(th)), Et=w0*w0*(1-Math.cos(amp)); om+=(-w0*w0*Math.sin(th)+(Et<E?.52:.38)*((Et-E)/(w0*w0))*om)*dt; th+=om*dt; curL+=(L-curL)*Math.min(1,dt*10); }
const tx=px+curL*Math.sin(th), ty=py+curL*Math.cos(th), r=Math.max(38,Math.min(64,Math.min(W,H)*.072))*CFG.tileSize;
if(CFG.questions.length>1){ if(th<-amp*.35)armed=true; if(armed&&th>amp*.75){ qi=(qi+1)%CFG.questions.length; qEl.textContent=CFG.questions[qi]; armed=false; } }
ansL.style.clipPath=clip(); hit.style.width=hit.style.height=(r*2.3)+'px'; hit.style.transform='translate3d('+(tx-r*1.15)+'px,'+(ty-r*1.15)+'px,0)';
cCtx.clearRect(0,0,W,H); tCtx.clearRect(0,0,W,H);
cCtx.save(); cCtx.beginPath(); cCtx.moveTo(px,py); cCtx.lineTo(tx-Math.sin(th)*(r*1.12),ty-Math.cos(th)*(r*1.12)); cCtx.strokeStyle='rgba(20,16,12,.88)'; cCtx.lineWidth=2.1; cCtx.stroke(); cCtx.restore();
tCtx.save(); tCtx.translate(tx,ty); tCtx.rotate(-th); tCtx.shadowColor='rgba(0,0,0,.28)'; tCtx.shadowBlur=32; tCtx.shadowOffsetX=14; tCtx.shadowOffsetY=24;
tCtx.beginPath(); tCtx.roundRect(-r,-r,r*2,r*2,r*.54); tCtx.fillStyle=CFG.tileColor; tCtx.fill(); tCtx.shadowColor='transparent';
const g=tCtx.createLinearGradient(-r,-r,r,r); g.addColorStop(0,'rgba(255,255,255,.28)'); g.addColorStop(.45,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(255,255,255,.12)'); tCtx.fillStyle=g; tCtx.fill();
if(img&&img.complete){ tCtx.drawImage(img,-r*.72,-r*.72,r*1.44,r*1.44); } else { tCtx.fillStyle='#fff'; tCtx.font='900 '+(r*.85)+'px system-ui,sans-serif'; tCtx.textAlign='center'; tCtx.textBaseline='middle'; tCtx.fillText((CFG.tileLetters||'O').slice(0,3),0,r*.04); }
tCtx.restore(); requestAnimationFrame(loop); }
requestAnimationFrame(loop);
</script>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(exportCfg.brandFirst || 'pendulum').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-hero.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // =========================================================================
  // 11. Bootstrap
  // =========================================================================

  buildDynamicControls();
  bindControls();
  bindTileInteraction();
  updateGeometryMetrics();
  syncControlsFromConfig();
  applyConfigToView();

  window.addEventListener('resize', updateGeometryMetrics);

  // Fade drag hint gracefully after 6.5s if untouched
  setTimeout(hideDragHint, 6500);

  // Kick off animation loop
  requestAnimationFrame(stepAnimation);
})();
