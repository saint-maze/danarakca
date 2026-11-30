(function initDanarakcaPixelSprites() {
  var ALLOWED_AVATAR_IDS = [
    'bull',
    'bear',
    'owl',
    'shield',
    'bolt',
    'coin',
    'eagle',
    'rocket',
  ];

  var AVATAR_CATALOG = {
    bull: {
      id: 'bull',
      label: 'Banteng',
      role: 'Bullish',
      accent: '#98ff38',
      pal: { 1: '#f3f3f3', 2: '#317a2d', 3: '#98ff38', 4: '#080808', 5: '#c1c1c1' },
      grid: [
        '.11..........11.',
        '111..........111',
        '115..222222..511',
        '.15223333332251.',
        '..223333333322..',
        '..234433334432..',
        '..234133331432..',
        '..233332233332..',
        '...2332222332...',
        '...2255555522...',
        '...2545555452...',
        '...2555555552...',
        '....25511552....',
        '....22555522....',
        '.....222222.....',
        '................',
      ],
    },
    bear: {
      id: 'bear',
      label: 'Beruang',
      role: 'Hedge',
      accent: '#d98f8f',
      pal: { 1: '#8f4f4f', 2: '#d98f8f', 3: '#f3d4d4', 4: '#080808', 5: '#ff7a6b' },
      grid: [
        '.111........111.',
        '1221........1221',
        '1231111111111321',
        '1122222222222211',
        '.12222222222221.',
        '.12244222244221.',
        '.12241222214221.',
        '.12222333322221.',
        '.12223344332221.',
        '..122334433221..',
        '..122233332221..',
        '...1222552221...',
        '....12222221....',
        '.....112211.....',
        '......1111......',
        '................',
      ],
    },
    owl: {
      id: 'owl',
      label: 'Burung Hantu',
      role: 'Analis',
      accent: '#8fb3d9',
      pal: { 1: '#394c72', 2: '#8fb3d9', 3: '#d9c38f', 4: '#080808', 5: '#e8f1fa' },
      grid: [
        '.11..........11.',
        '.121..1111..121.',
        '..121122221121..',
        '..122222222221..',
        '.12255522555221.',
        '.12533522533521.',
        '.12534522543521.',
        '.12255533555221.',
        '..122233332221..',
        '..122552255221..',
        '..125225522521..',
        '...1225225221...',
        '...1222222221...',
        '....13311331....',
        '....111..111....',
        '................',
      ],
    },
    shield: {
      id: 'shield',
      label: 'Perisai',
      role: 'Tangguh',
      accent: '#98ff38',
      pal: { 1: '#1b4724', 2: '#317a2d', 3: '#98ff38', 4: '#080808', 5: '#f3f3f3' },
      grid: [
        '..333333333333..',
        '.35555555555553.',
        '.32222222222223.',
        '.32111155111123.',
        '.32111533511123.',
        '.32115355351123.',
        '.32111533511123.',
        '.32111155111123.',
        '..321113311123..',
        '..322113311223..',
        '...3221111223...',
        '....32211223....',
        '.....322223.....',
        '......3223......',
        '.......33.......',
        '................',
      ],
    },
    bolt: {
      id: 'bolt',
      label: 'Petir',
      role: 'Taktis',
      accent: '#d9c38f',
      pal: { 1: '#6f6759', 2: '#d9c38f', 3: '#fff4d4', 4: '#98ff38' },
      grid: [
        '.......123......',
        '......1233......',
        '.....12332......',
        '....123321......',
        '...123321.......',
        '..123321........',
        '.12333333321....',
        '.12222223321....',
        '.......1232.....',
        '......12321.....',
        '.....12321......',
        '....12321.......',
        '...12321........',
        '..12341.........',
        '..1441..........',
        '................',
      ],
    },
    coin: {
      id: 'coin',
      label: 'Koin SBN',
      role: 'Kupon',
      accent: '#d9c38f',
      pal: { 1: '#6f6759', 2: '#b89b5e', 3: '#d9c38f', 4: '#fff4d4' },
      grid: [
        '....11111111....',
        '...1333443331...',
        '..134433334431..',
        '.13432222223431.',
        '.13323444322331.',
        '.13323422222331.',
        '.13323444222331.',
        '.13322224322331.',
        '.13323444322331.',
        '.13322222222331.',
        '.13432222223431.',
        '..134433334431..',
        '...1333443331...',
        '....11111111....',
        '................',
        '................',
      ],
    },
    eagle: {
      id: 'eagle',
      label: 'Rajawali',
      role: 'Mandiri',
      accent: '#f3f3f3',
      pal: { 1: '#474747', 2: '#c1c1c1', 3: '#f3f3f3', 4: '#d9c38f', 5: '#080808' },
      grid: [
        '.....33333......',
        '...333333333....',
        '..33322233333...',
        '.3322533322333..',
        '.32255222223333.',
        '..222224444223..',
        '..1222444444....',
        '.1122244144.....',
        '.12222211.......',
        '112222221.......',
        '1222112221......',
        '.11...1221......',
        '.......11.......',
        '................',
        '................',
        '................',
      ],
    },
    rocket: {
      id: 'rocket',
      label: 'Roket',
      role: 'Agresif',
      accent: '#b38fd9',
      pal: { 1: '#5b427a', 2: '#b38fd9', 3: '#f3f3f3', 4: '#8fb3d9', 5: '#ff7a6b', 6: '#d9c38f' },
      grid: [
        '.......33.......',
        '......3333......',
        '......3223......',
        '.....332233.....',
        '.....324423.....',
        '.....324423.....',
        '.....322223.....',
        '....13222231....',
        '...1232222321...',
        '..122321123221..',
        '..11.311113.11..',
        '.....111111.....',
        '......5665......',
        '......5665......',
        '.......55.......',
        '................',
      ],
    },
  };

  var ASSET_ICONS = {
    sukuk: {
      label: 'Sukuk / SBN',
      pal: { 1: '#394c72', 2: '#8fb3d9', 3: '#e8f1fa' },
      grid: [
        '.......33.......',
        '.....223322.....',
        '...2233333322...',
        '..122222222221..',
        '..111111111111..',
        '...23.2332.32...',
        '...23.2332.32...',
        '...23.2332.32...',
        '...23.2332.32...',
        '...23.2332.32...',
        '...23.2332.32...',
        '..122222222221..',
        '.11222222222211.',
        '.11111111111111.',
        '................',
        '................',
      ],
    },
    saham: {
      label: 'Saham',
      pal: { 1: '#7d3a3a', 2: '#d98f8f', 3: '#f3f3f3', 4: '#98ff38' },
      grid: [
        '..........44444.',
        '...........4444.',
        '..........4.4.4.',
        '...2......4...4.',
        '..232....4......',
        '..232..2........',
        '..232.232.......',
        '..222.232..2....',
        '...2..232.232...',
        '......222.232...',
        '.......2..222...',
        '...........2....',
        '.11111111111111.',
        '................',
        '................',
        '................',
      ],
    },
    rdpu: {
      label: 'RD Pasar Uang',
      pal: { 1: '#235e3c', 2: '#8fd9a8', 3: '#e4faec' },
      grid: [
        '................',
        '.....222222.....',
        '....23333332....',
        '....12222221....',
        '...2222222222...',
        '..233333333332..',
        '..122222222221..',
        '...1111111111...',
        '..222222222222..',
        '.23333333333332.',
        '.12222222222221.',
        '..111111111111..',
        '................',
        '................',
        '................',
        '................',
      ],
    },
    emas: {
      label: 'Emas',
      pal: { 1: '#6f6759', 2: '#b89b5e', 3: '#d9c38f', 4: '#fff4d4' },
      grid: [
        '..4......4......',
        '.444............',
        '..4.............',
        '....33333333....',
        '...3444444323...',
        '..344333333223..',
        '.13333333332221.',
        '.12222222222221.',
        '1233333333333221',
        '1344433333322221',
        '1222222222222221',
        '.11111111111111.',
        '................',
        '................',
        '................',
        '................',
      ],
    },
    campuran: {
      label: 'RD Campuran',
      pal: { 1: '#8fb3d9', 2: '#d98f8f', 3: '#8fd9a8', 4: '#b38fd9', 5: '#d9c38f' },
      grid: [
        '................',
        '..11111..22222..',
        '.111111..222222.',
        '.111111..222222.',
        '.111111..222222.',
        '.111111..222222.',
        '..11111..22222..',
        '......5555......',
        '......5555......',
        '..33333..44444..',
        '.333333..444444.',
        '.333333..444444.',
        '.333333..444444.',
        '.333333..444444.',
        '..33333..44444..',
        '................',
      ],
    },
  };

  var PODIUM_ICONS = {
    rank1: {
      pal: { 1: '#6f6759', 2: '#d9c38f', 3: '#fff4d4', 4: '#ff7a6b' },
      grid: [
        '................',
        '.3............3.',
        '.33....33....33.',
        '.233..3333..332.',
        '.22332233223322.',
        '.22222244222222.',
        '..232222222232..',
        '..222222222222..',
        '..122222222221..',
        '..133333333331..',
        '..111111111111..',
        '................',
        '................',
        '................',
        '................',
        '................',
      ],
    },
    rank2: {
      pal: { 1: '#474747', 2: '#9c9c9c', 3: '#c1c1c1', 4: '#f3f3f3' },
      grid: [
        '...111....111...',
        '...121....121...',
        '....121..121....',
        '.....111111.....',
        '....23444432....',
        '...2344334432...',
        '...2333223332...',
        '...2333223332...',
        '...2322222232...',
        '....23333332....',
        '.....122221.....',
        '......1111......',
        '................',
        '................',
        '................',
        '................',
      ],
    },
    rank3: {
      pal: { 1: '#4a2c18', 2: '#8a5a32', 3: '#b8845c', 4: '#d9c38f' },
      grid: [
        '...111....111...',
        '...121....121...',
        '....121..121....',
        '.....111111.....',
        '....23444432....',
        '...2344334432...',
        '...2333223332...',
        '...2333223332...',
        '...2322222232...',
        '....23333332....',
        '.....122221.....',
        '......1111......',
        '................',
        '................',
        '................',
        '................',
      ],
    },
    tangguh: {
      pal: { 1: '#1b4724', 2: '#317a2d', 3: '#98ff38', 4: '#e6ffd6' },
      grid: [
        '..333333333333..',
        '.34444444444443.',
        '.32111111111123.',
        '.32111111141123.',
        '.32111111431123.',
        '.32113114311123.',
        '.32113443111123.',
        '..321133111123..',
        '..322111111223..',
        '...3221111223...',
        '....32211223....',
        '.....322223.....',
        '......3223......',
        '.......33.......',
        '................',
        '................',
      ],
    },
  };

  var WEATHER_ICONS = {
    bullish: {
      label: 'Cerah · Bullish',
      shortLabel: 'Bullish',
      badgeCls: 'border-pulse/40 text-pulse bg-pulse/10',
      pal: { 1: '#98ff38', 2: '#d9c38f', 3: '#fff4d4', 4: '#8fd9a8' },
      frames: [
        [
          '.......2........',
          '..2...232...2...',
          '...2..222..2....',
          '.....22322......',
          '....2233322.....',
          '.2..2333332..2..',
          '....2333332.....',
          '....2233322.....',
          '...2..222..2....',
          '..2...2.2...2...',
          '..........1111..',
          '...1.....11111..',
          '..111...11..11..',
          '.11.11.11...1...',
          '11...111........',
          '................',
        ],
        [
          '......2.2.......',
          '.....23332......',
          '.2....222....2..',
          '..2..22322..2...',
          '....2233322.....',
          '....2333332.....',
          '22..2333332..22.',
          '....2233322.....',
          '..2...222...2...',
          '.2....2.2....2..',
          '...........1111.',
          '....1.....11111.',
          '...111...11..11.',
          '..11.11.11......',
          '.11...111.......',
          '................',
        ],
      ],
    },
    neutral: {
      label: 'Stabil · Netral',
      shortLabel: 'Netral',
      badgeCls: 'border-border-ui text-ash bg-obsidian',
      pal: { 1: '#666666', 2: '#8fb3d9', 3: '#c1c1c1', 4: '#f3f3f3' },
      frames: [
        [
          '................',
          '.....2222.......',
          '...22444422.....',
          '..24444443222...',
          '.2444334433442..',
          '.2333333333332..',
          '..11111111111...',
          '................',
          '..222222222222..',
          '................',
          '....33333333....',
          '................',
          '...1111..1111...',
          '................',
          '................',
          '................',
        ],
        [
          '................',
          '......2222......',
          '....22444422....',
          '...24444443222..',
          '..2444334433442.',
          '..2333333333332.',
          '...11111111111..',
          '................',
          '..222222222222..',
          '................',
          '..333333333333..',
          '................',
          '....11111111....',
          '................',
          '................',
          '................',
        ],
      ],
    },
    storm: {
      label: 'Badai · Risk-Off',
      shortLabel: 'Risk-Off',
      badgeCls: 'border-loss/40 text-loss bg-loss/10',
      pal: { 1: '#474747', 2: '#666666', 3: '#ff7a6b', 4: '#d9c38f' },
      frames: [
        [
          '....22222.......',
          '..222222222.....',
          '.221112222222...',
          '.2111111122222..',
          '..111111111111..',
          '...1111111111...',
          '......343.......',
          '.....343........',
          '....34433.......',
          '.....3343.......',
          '......34........',
          '.....33.........',
          '..2.......2.....',
          '.2.......2......',
          '................',
          '................',
        ],
        [
          '.....22222......',
          '...222222222....',
          '..221112222222..',
          '..2111111122222.',
          '...111111111111.',
          '....1111111111..',
          '.......434......',
          '......344.......',
          '.....34433......',
          '......343.......',
          '.....33.........',
          '....3...........',
          '....2.......2...',
          '...2.......2....',
          '................',
          '................',
        ],
      ],
    },
  };

  var svgCache = {};

  function compileRects(grid, pal) {
    var out = [];
    for (var y = 0; y < grid.length; y++) {
      var row = grid[y];
      var x = 0;
      while (x < row.length) {
        var ch = row.charAt(x);
        var color = ch !== '.' && ch !== ' ' ? pal[ch] : null;
        if (!color) {
          x++;
          continue;
        }
        var span = 1;
        while (x + span < row.length && row.charAt(x + span) === ch) {
          span++;
        }
        out.push('<rect x="' + x + '" y="' + y + '" width="' + span + '" height="1" fill="' + color + '"/>');
        x += span;
      }
    }
    return out.join('');
  }

  function renderSvgFromDef(cacheKey, def, sizePx, extraClass) {
    if (!def) return '';
    if (!svgCache[cacheKey]) {
      svgCache[cacheKey] = compileRects(def.grid, def.pal);
    }
    var sz = Math.max(12, parseInt(sizePx, 10) || 16);
    var cls = 'pixel-sprite shrink-0' + (extraClass ? ' ' + extraClass : '');
    return (
      '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true" class="' + cls + '">' +
      svgCache[cacheKey] +
      '</svg>'
    );
  }

  function hashSeed(seed) {
    var str = String(seed || 'danarakca');
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function sanitizeAvatarId(raw, fallbackSeed) {
    var clean = String(raw || '').trim().toLowerCase();
    if (AVATAR_CATALOG[clean]) return clean;
    if (fallbackSeed) {
      var idx = hashSeed(fallbackSeed) % ALLOWED_AVATAR_IDS.length;
      return ALLOWED_AVATAR_IDS[idx];
    }
    return ALLOWED_AVATAR_IDS[0];
  }

  function renderAvatarSvg(avatarId, fallbackSeed, sizePx, extraClass) {
    var id = sanitizeAvatarId(avatarId, fallbackSeed);
    return renderSvgFromDef('av:' + id, AVATAR_CATALOG[id], sizePx || 20, extraClass);
  }

  function renderAssetIconSvg(assetId, sizePx, extraClass) {
    var id = String(assetId || '').trim().toLowerCase();
    var def = ASSET_ICONS[id];
    return renderSvgFromDef('as:' + id, def, sizePx || 16, extraClass);
  }

  function renderPodiumSvg(podiumKey, sizePx, extraClass) {
    var key = String(podiumKey || '').trim().toLowerCase();
    var def = PODIUM_ICONS[key];
    return renderSvgFromDef('pod:' + key, def, sizePx || 16, extraClass);
  }

  function renderAvatarBadgeHtml(avatarId, fallbackSeed, sizePx) {
    var svg = renderAvatarSvg(avatarId, fallbackSeed, sizePx || 20);
    return '<span class="avatar-frame" aria-hidden="true">' + svg + '</span>';
  }

  function renderLeaderboardBadgeHtml(rankNum, tabMode) {
    var n = parseInt(rankNum, 10) || 1;
    var badgeSvg = '';
    if (tabMode === 'tangguh') {
      if (n <= 5) badgeSvg = renderPodiumSvg('tangguh', 16);
    } else if (n === 1 || n === 2 || n === 3) {
      badgeSvg = renderPodiumSvg('rank' + n, 16);
    }
    if (!badgeSvg) return String(n);
    return (
      '<span class="inline-flex items-center justify-center gap-1">' +
      badgeSvg +
      '<span class="font-mono text-xs text-ash">' + n + '</span>' +
      '</span>'
    );
  }

  function hydrateAssetIcons(rootEl) {
    var scope = rootEl && rootEl.querySelectorAll ? rootEl : document;
    if (!scope || !scope.querySelectorAll) return;
    var nodes = scope.querySelectorAll('[data-asset-icon]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var id = el.getAttribute('data-asset-icon');
      var sz = el.getAttribute('data-icon-size') || '16';
      var svg = renderAssetIconSvg(id, sz);
      if (svg && el.innerHTML !== svg) {
        el.innerHTML = svg;
      }
    }
  }

  function renderWeatherSpriteSvg(sentimentKey, sizePx) {
    var key = WEATHER_ICONS[sentimentKey] ? sentimentKey : 'neutral';
    var def = WEATHER_ICONS[key];
    var sz = Math.max(12, parseInt(sizePx, 10) || 16);
    var c0 = svgCache['wx0:' + key] || (svgCache['wx0:' + key] = compileRects(def.frames[0], def.pal));
    var c1 = svgCache['wx1:' + key] || (svgCache['wx1:' + key] = compileRects(def.frames[1], def.pal));
    return (
      '<span class="pixel-weather-frame" style="width:' + sz + 'px;height:' + sz + 'px" aria-hidden="true">' +
      '<svg width="' + (sz * 2) + '" height="' + sz + '" viewBox="0 0 32 16" shape-rendering="crispEdges" class="pixel-sprite pixel-weather-strip">' +
      '<g>' + c0 + '</g>' +
      '<g transform="translate(16 0)">' + c1 + '</g>' +
      '</svg>' +
      '</span>'
    );
  }

  function resolveCardSentiment(cardObj, returnsObj) {
    if (cardObj && typeof cardObj === 'object') {
      var keys = ['return_sukuk', 'return_saham', 'return_rdpu', 'return_emas', 'return_campuran'];
      var sum = 0;
      var count = 0;
      for (var i = 0; i < keys.length; i++) {
        var v = cardObj[keys[i]];
        if (typeof v === 'number' && isFinite(v)) {
          sum += v;
          count++;
        }
      }
      if (count > 0) {
        var avg = sum / count;
        if (avg > 0.003) return 'bullish';
        if (avg < -0.003) return 'storm';
        return 'neutral';
      }
      var cat = String(cardObj.category || '').toLowerCase();
      if (cat.indexOf('krisis') !== -1 || cat.indexOf('black swan') !== -1 || cat.indexOf('geopolitik') !== -1) {
        return 'storm';
      }
      if (cat.indexOf('boom') !== -1 || cat.indexOf('pasar modal') !== -1) {
        return 'bullish';
      }
    }
    if (returnsObj && typeof returnsObj === 'object') {
      var vals = Object.values(returnsObj);
      if (vals.length > 0) {
        var rSum = 0;
        for (var j = 0; j < vals.length; j++) rSum += Number(vals[j]) || 0;
        var rAvg = rSum / vals.length;
        if (rAvg > 0.011) return 'bullish';
        if (rAvg < 0.004) return 'storm';
      }
    }
    return 'neutral';
  }

  function renderWeatherBadgeHtml(cardObj, returnsObj, compact) {
    var key = resolveCardSentiment(cardObj, returnsObj);
    var def = WEATHER_ICONS[key] || WEATHER_ICONS.neutral;
    var text = compact ? def.shortLabel : def.label;
    return (
      '<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-tag font-mono text-[11px] border ' +
      def.badgeCls +
      '">' +
      renderWeatherSpriteSvg(key, 16) +
      '<span>' + text + '</span>' +
      '</span>'
    );
  }

  function hydrateWeatherBadgeEl(el, cardObj, returnsObj, compact) {
    if (!el) return;
    if (!cardObj) {
      if (el.innerHTML !== '') el.innerHTML = '';
      el.classList.add('hidden');
      return;
    }
    var html = renderWeatherBadgeHtml(cardObj, returnsObj, compact);
    el.classList.remove('hidden');
    if (el.innerHTML !== html) el.innerHTML = html;
  }

  window.DanarakcaPixelSprites = {
    ALLOWED_AVATARS: ALLOWED_AVATAR_IDS,
    AVATARS: AVATAR_CATALOG,
    ASSET_ICONS: ASSET_ICONS,
    PODIUM_ICONS: PODIUM_ICONS,
    WEATHER_ICONS: WEATHER_ICONS,
    sanitizeAvatarId: sanitizeAvatarId,
    renderAvatarSvg: renderAvatarSvg,
    renderAssetIconSvg: renderAssetIconSvg,
    renderPodiumSvg: renderPodiumSvg,
    renderWeatherSpriteSvg: renderWeatherSpriteSvg,
    resolveCardSentiment: resolveCardSentiment,
    renderWeatherBadgeHtml: renderWeatherBadgeHtml,
    hydrateWeatherBadgeEl: hydrateWeatherBadgeEl,
    renderAvatarBadgeHtml: renderAvatarBadgeHtml,
    renderLeaderboardBadgeHtml: renderLeaderboardBadgeHtml,
    hydrateAssetIcons: hydrateAssetIcons,
  };
})();
