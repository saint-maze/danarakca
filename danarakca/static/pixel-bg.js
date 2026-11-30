(function initDanarakcaPixelBackground() {
  var fxLib = window.DanarakcaPixelFx;
  if (!fxLib) return;

  var WIDTH = 320;
  var HEIGHT = 180;
  var ASPECT = WIDTH / HEIGHT;
  var TARGET_INTERVAL_MS = 1000 / 30;
  var MOOD_TRANSITION_SEC = 0.9;

  function parseHexRgb(hexStr) {
    var clean = String(hexStr || '#000000').replace('#', '');
    var n = parseInt(clean, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function packAbgr(r, g, b) {
    return (255 << 24) | ((b & 255) << 16) | ((g & 255) << 8) | (r & 255);
  }

  function compilePreset(def) {
    return {
      light: def.light,
      paletteRgb: def.palette.map(parseHexRgb),
      upperRgb: def.upper.map(parseHexRgb),
    };
  }

  // Presets aligned with Danarakca DESIGN.md tokens & cards.json categories
  var MOOD_PRESETS = {
    default: compilePreset({
      light: 0.85,
      palette: ['#0a120d', '#112618', '#1b4724', '#317a2d', '#5eb833', '#98ff38', '#e6ffd6'],
      upper: ['#0d0f16', '#161b2c', '#222d48', '#394c72', '#6480a6', '#8fb3d9', '#eef4fa'],
    }),
    growth: compilePreset({
      light: 0.95,
      palette: ['#0a160f', '#12321c', '#1f5a2d', '#3a9135', '#68ce38', '#98ff38', '#f0ffe6'],
      upper: ['#0c1518', '#142a2e', '#1e4b4c', '#30746b', '#5da68d', '#8fd9a8', '#eefaf3'],
    }),
    risk: compilePreset({
      light: 0.80,
      palette: ['#180b0b', '#301414', '#54211f', '#8a342f', '#c95348', '#ff7a6b', '#ffe0dc'],
      upper: ['#120e14', '#221822', '#382532', '#593b47', '#8a6068', '#d98f8f', '#faeeee'],
    }),
    sovereign: compilePreset({
      light: 0.86,
      palette: ['#0b121c', '#132438', '#1e3c5c', '#32608c', '#5b89ba', '#8fb3d9', '#e8f1fa'],
      upper: ['#100e1c', '#1e1938', '#31285c', '#4e418a', '#7c6bb8', '#b38fd9', '#f3ecfa'],
    }),
    commodity: compilePreset({
      light: 0.88,
      palette: ['#17130a', '#2e2511', '#4d3e1c', '#7a642a', '#ad8f48', '#d9c38f', '#fff6dc'],
      upper: ['#0f1118', '#1a2030', '#2b354d', '#475775', '#6f6759', '#8fb3d9', '#f2f6fa'],
    }),
  };

  function resolveMoodKey(categoryName) {
    var cat = String(categoryName || '').trim().toLowerCase();
    if (!cat) return 'default';
    if (cat.indexOf('krisis') !== -1 || cat.indexOf('black swan') !== -1 || cat.indexOf('geopolitik') !== -1) {
      return 'risk';
    }
    if (cat.indexOf('boom') !== -1 || cat.indexOf('pasar modal') !== -1) {
      return 'growth';
    }
    if (cat.indexOf('fiskal') !== -1 || cat.indexOf('sbn') !== -1 || cat.indexOf('sukuk') !== -1 || cat.indexOf('moneter') !== -1) {
      return 'sovereign';
    }
    if (cat.indexOf('komoditas') !== -1) {
      return 'commodity';
    }
    return 'default';
  }

  var mode = (document.body && document.body.dataset && document.body.dataset.pixelBg) || 'app';
  var stage = document.getElementById('pixelBgStage');
  if (!stage) {
    stage = document.createElement('div');
    stage.id = 'pixelBgStage';
    stage.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(stage, document.body.firstChild);
  }
  stage.className = 'pixel-bg-stage is-' + mode;

  var canvas = stage.querySelector('#pixelBgCanvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'pixelBgCanvas';
    stage.appendChild(canvas);
  }
  canvas.className = 'pixel-bg-canvas';
  canvas.width = WIDTH;
  canvas.height = HEIGHT;

  if (!stage.querySelector('.pixel-bg-scrim')) {
    var scrim = document.createElement('div');
    scrim.className = 'pixel-bg-scrim';
    stage.appendChild(scrim);
  }

  var ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  var createFrame = fxLib.createFrame;
  var clearFrame = fxLib.clearFrame;
  var createFx = fxLib.createFx;
  var composite = fxLib.composite;
  var aurora = fxLib.aurora;
  var shootingStarsMod = fxLib.shootingStars;

  var isStarsMode = (mode === 'stars' && !!shootingStarsMod);

  // Pre-allocated integer ramps so draw loop never allocates hex strings or arrays
  var livePaletteInts = new Array(7);
  var liveUpperInts = new Array(7);
  var fromMood = MOOD_PRESETS.default;
  var targetMood = MOOD_PRESETS.default;
  var currentMoodKey = 'default';
  var moodBlend = 1;

  function writePackedRamps(fromObj, toObj, t) {
    var k = t < 0 ? 0 : t > 1 ? 1 : t;
    for (var i = 0; i < 7; i++) {
      var fp = fromObj.paletteRgb[i];
      var tp = toObj.paletteRgb[i];
      livePaletteInts[i] = packAbgr(
        Math.round(fp[0] + (tp[0] - fp[0]) * k),
        Math.round(fp[1] + (tp[1] - fp[1]) * k),
        Math.round(fp[2] + (tp[2] - fp[2]) * k)
      );
      var fu = fromObj.upperRgb[i];
      var tu = toObj.upperRgb[i];
      liveUpperInts[i] = packAbgr(
        Math.round(fu[0] + (tu[0] - fu[0]) * k),
        Math.round(fu[1] + (tu[1] - fu[1]) * k),
        Math.round(fu[2] + (tu[2] - fu[2]) * k)
      );
    }
    return fromObj.light + (toObj.light - fromObj.light) * k;
  }

  var initialLight = writePackedRamps(fromMood, targetMood, 1);

  var frame = createFrame(WIDTH, HEIGHT);
  var fx = null;

  if (isStarsMode) {
    // origin is [160, 180] so sky renders cleanly across full 320x180 viewport
    fx = createFx(shootingStarsMod, {
      x: 160,
      y: 180,
      light: 0.92,
      palette: ['#182d20', '#2b6b2b', '#52b838', '#d9c38f', '#98ff38', '#ffffff'],
      sky: ['#0d121a', '#172336', '#263a54', '#567a9e', '#dceaff'],
      seed: 4,
    });
  } else {
    fx = createFx(aurora, {
      x: 160,
      y: 170,
      light: initialLight,
      palette: livePaletteInts,
      upper: liveUpperInts,
    });
  }
  var imageData = ctx.createImageData(WIDTH, HEIGHT);

  var headerEl = document.querySelector('header');
  var rafId = 0;
  var layoutQueued = false;
  var lastHeaderBottom = -1;
  var lastTargetW = -1;
  var lastTargetH = -1;
  var lastOffsetY = 999999;
  var lastNow = 0;
  var lastDrawNow = 0;

  function syncStageGeometry() {
    layoutQueued = false;
    var headerBottom = 0;
    if (headerEl && typeof headerEl.getBoundingClientRect === 'function') {
      headerBottom = Math.max(0, Math.round(headerEl.getBoundingClientRect().bottom));
    }
    if (headerBottom !== lastHeaderBottom) {
      lastHeaderBottom = headerBottom;
      stage.style.setProperty('--pixel-bg-top', headerBottom + 'px');
    }

    var availW = window.innerWidth || document.documentElement.clientWidth || 1280;
    var viewH = window.innerHeight || document.documentElement.clientHeight || 720;
    var availH = Math.max(180, viewH - headerBottom);

    var targetW = availW;
    var targetH = Math.round(availW / ASPECT);
    var offsetY = targetH > availH ? -Math.round((targetH - availH) * 0.22) : 0;

    if (targetW !== lastTargetW) {
      lastTargetW = targetW;
      canvas.style.width = targetW + 'px';
    }
    if (targetH !== lastTargetH) {
      lastTargetH = targetH;
      canvas.style.height = targetH + 'px';
    }
    if (offsetY !== lastOffsetY) {
      lastOffsetY = offsetY;
      canvas.style.top = offsetY + 'px';
      canvas.style.left = '0px';
    }
  }

  function scheduleLayoutSync() {
    if (layoutQueued) return;
    layoutQueued = true;
    window.requestAnimationFrame(syncStageGeometry);
  }

  function setMood(moodKey) {
    var nextKey = MOOD_PRESETS[moodKey] ? moodKey : 'default';
    if (nextKey === currentMoodKey) return;
    // Snapshot current interpolated state as starting point cleanly
    var snapPalette = new Array(7);
    var snapUpper = new Array(7);
    var k = moodBlend;
    for (var i = 0; i < 7; i++) {
      var fp = fromMood.paletteRgb[i];
      var tp = targetMood.paletteRgb[i];
      snapPalette[i] = [
        Math.round(fp[0] + (tp[0] - fp[0]) * k),
        Math.round(fp[1] + (tp[1] - fp[1]) * k),
        Math.round(fp[2] + (tp[2] - fp[2]) * k),
      ];
      var fu = fromMood.upperRgb[i];
      var tu = targetMood.upperRgb[i];
      snapUpper[i] = [
        Math.round(fu[0] + (tu[0] - fu[0]) * k),
        Math.round(fu[1] + (tu[1] - fu[1]) * k),
        Math.round(fu[2] + (tu[2] - fu[2]) * k),
      ];
    }
    fromMood = {
      light: fromMood.light + (targetMood.light - fromMood.light) * k,
      paletteRgb: snapPalette,
      upperRgb: snapUpper,
    };
    targetMood = MOOD_PRESETS[nextKey];
    currentMoodKey = nextKey;
    moodBlend = 0;
  }

  function setCategory(categoryName) {
    setMood(resolveMoodKey(categoryName));
  }

  var activeCelebration = null;

  function celebrate() {
    if (!fxLib.confetti || activeCelebration || document.hidden) return;
    var CW = 200;
    var CH = 140;
    var overlay = document.createElement('canvas');
    overlay.width = CW;
    overlay.height = CH;
    overlay.setAttribute('aria-hidden', 'true');
    overlay.style.cssText =
      'position:fixed;inset:0;width:100%;height:100%;object-fit:contain;object-position:center bottom;pointer-events:none;z-index:45;image-rendering:pixelated;';
    document.body.appendChild(overlay);
    var oCtx = overlay.getContext('2d', { alpha: true });
    if (!oCtx) {
      overlay.remove();
      return;
    }

    var cFrame = createFrame(CW, CH);
    var cFx = createFx(fxLib.confetti, {
      x: 100,
      y: 126,
      palette: ['#98ff38', '#d9c38f', '#8fb3d9', '#ff7a6b', '#b38fd9', '#f3f3f3', '#8fd9a8'],
    });
    var cImg = oCtx.createImageData(CW, CH);
    var prevNow = 0;
    var cRaf = 0;

    function cleanup() {
      if (cRaf) window.cancelAnimationFrame(cRaf);
      overlay.remove();
      activeCelebration = null;
    }

    function step(now) {
      cRaf = 0;
      if (document.hidden) {
        cleanup();
        return;
      }
      var dt = prevNow ? Math.min((now - prevNow) / 1000, 0.08) : 0.016;
      prevNow = now;
      cFx.update(dt);
      clearFrame(cFrame);
      cFx.draw(cFrame);
      composite(cFrame, cImg.data, null);
      oCtx.putImageData(cImg, 0, 0);
      if (cFx.done()) {
        cleanup();
        return;
      }
      cRaf = window.requestAnimationFrame(step);
    }

    activeCelebration = cleanup;
    cRaf = window.requestAnimationFrame(step);
  }

  function renderFrame(dt) {
    if (!isStarsMode && moodBlend < 1) {
      moodBlend = Math.min(1, moodBlend + dt / MOOD_TRANSITION_SEC);
      fx.options.light = writePackedRamps(fromMood, targetMood, moodBlend);
    }
    fx.update(dt);
    clearFrame(frame);
    fx.draw(frame);
    composite(frame, imageData.data, null);
    ctx.putImageData(imageData, 0, 0);
  }

  function stopLoop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastNow = 0;
    lastDrawNow = 0;
  }

  function tick(now) {
    rafId = 0;
    if (document.hidden) {
      return;
    }
    if (!lastNow) {
      lastNow = now;
      lastDrawNow = now;
      renderFrame(0.033);
    } else if (now - lastDrawNow >= TARGET_INTERVAL_MS) {
      var dt = Math.min((now - lastNow) / 1000, 0.1);
      lastNow = now;
      lastDrawNow = now;
      renderFrame(dt);
    }
    rafId = window.requestAnimationFrame(tick);
  }

  function syncPlayback() {
    if (document.hidden) {
      stopLoop();
      return;
    }
    if (!rafId) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  window.addEventListener('resize', scheduleLayoutSync, { passive: true });
  window.addEventListener('scroll', scheduleLayoutSync, { passive: true });
  if (typeof window.ResizeObserver === 'function' && headerEl) {
    var headerObserver = new window.ResizeObserver(scheduleLayoutSync);
    headerObserver.observe(headerEl);
  }
  document.addEventListener('visibilitychange', syncPlayback);

  window.DanarakcaPixelBg = {
    setMood: setMood,
    setCategory: setCategory,
    celebrate: celebrate,
    getMood: function () { return currentMoodKey; },
    getMode: function () { return isStarsMode ? 'stars' : 'aurora'; },
    resolveMoodKey: resolveMoodKey,
  };

  syncStageGeometry();
  renderFrame(isStarsMode ? 0.75 : 1.8);
  syncPlayback();
})();
