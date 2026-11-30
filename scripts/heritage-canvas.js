(function (global) {
  'use strict';

  function getTokens() {
    var cs = global.getComputedStyle(document.documentElement);
    function readVar(names, fallback) {
      for (var i = 0; i < names.length; i += 1) {
        var val = cs.getPropertyValue(names[i]).trim();
        if (val) return val;
      }
      return fallback;
    }

    return {
      primary: readVar(['--kt-green-primary', '--ktt-red'], '#0CA048'),
      archival: readVar(['--kt-green-archival', '--ktt-archival'], '#1A934C'),
      deep: readVar(['--kt-green-deep', '--ktt-deep'], '#3C7424'),
      forest: readVar(['--kt-green-forest', '--ktt-forest'], '#095C2D'),
      cream: readVar(['--kt-paper-ivory', '--ktt-cream'], '#FAF5E8'),
      headlineCream: readVar(['--kt-cream-headline', '--ktt-cream'], '#FCF8D0'),
      paper: readVar(['--kt-paper'], '#FAF5E8'),
      torn: readVar(['--kt-paper-torn', '--ktt-torn'], '#F5F0ED'),
      kraft: readVar(['--kt-kraft-tan', '--ktt-kraft'], '#E4D8C0'),
      kraftAged: readVar(['--kt-kraft-aged', '--ktt-kraft-dark'], '#CFA87E'),
      ink: readVar(['--kt-ink-charcoal', '--ktt-ink'], '#1F2419'),
      gold: readVar(['--kt-sku-marigold', '--ktt-gold'], '#FFC719'),
      mint: readVar(['--kt-sku-mint', '--sku-mint'], '#B8E4D3'),
      pink: readVar(['--kt-sku-pink', '--sku-pink'], '#ECC8D4')
    };
  }

  function rng(seed) {
    var s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return function () {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  function fitCanvas(canvas) {
    var rect = canvas.getBoundingClientRect();
    var dpr = global.devicePixelRatio || 1;
    var width = Math.max(1, Math.round(rect.width));
    var height = Math.max(1, Math.round(rect.height));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: width, h: height, dpr: dpr };
  }

  function drawPaperGrain(ctx, w, h, seed, options) {
    var opts = options || {};
    var r = rng(seed);
    var specks = opts.specks || Math.min(1400, Math.round((w * h) / 180));
    var fibers = opts.fibers || Math.min(180, Math.round((w * h) / 1600));

    ctx.save();
    for (var i = 0; i < specks; i += 1) {
      var alpha = 0.025 + r() * 0.055;
      ctx.fillStyle = r() > 0.45
        ? 'rgba(31,36,25,' + alpha + ')'
        : 'rgba(255,255,255,' + (alpha * 1.1) + ')';
      ctx.fillRect(r() * w, r() * h, 1.2, 1.2);
    }

    ctx.lineWidth = 0.7;
    for (var j = 0; j < fibers; j += 1) {
      var fx = r() * w;
      var fy = r() * h;
      var len = 6 + r() * 14;
      var ang = r() * Math.PI * 2;
      ctx.strokeStyle = 'rgba(110,71,38,' + (0.03 + r() * 0.05) + ')';
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.lineTo(fx + Math.cos(ang) * len, fy + Math.sin(ang) * len);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawHeritageFrame(ctx, w, h, t, inset) {
    var pad = inset || 10;
    ctx.save();
    ctx.strokeStyle = t.ink;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

    ctx.strokeStyle = t.gold;
    ctx.lineWidth = 1;
    ctx.strokeRect(pad + 5, pad + 5, w - (pad + 5) * 2, h - (pad + 5) * 2);

    var cs = 8;
    var corners = [
      [pad + 5, pad + 5, 1, 1],
      [w - pad - 5, pad + 5, -1, 1],
      [pad + 5, h - pad - 5, 1, -1],
      [w - pad - 5, h - pad - 5, -1, -1]
    ];

    ctx.strokeStyle = t.primary;
    ctx.lineWidth = 1.75;
    for (var i = 0; i < corners.length; i += 1) {
      var cx = corners[i][0];
      var cy = corners[i][1];
      var dx = corners[i][2];
      var dy = corners[i][3];
      ctx.beginPath();
      ctx.moveTo(cx, cy + dy * cs);
      ctx.lineTo(cx + dx * cs, cy + dy * cs);
      ctx.lineTo(cx + dx * cs, cy);
      ctx.stroke();
    }
    ctx.restore();
  }

  function traceTornEdge(ctx, w, h, y0, amp, rand) {
    ctx.beginPath();
    ctx.moveTo(0, y0);
    for (var px = 0; px <= w; px += 5) {
      var jitter = (rand() - 0.5) * amp * 2 + Math.sin(px * 0.09) * amp * 0.35;
      ctx.lineTo(px, y0 + jitter);
    }
    ctx.lineTo(w, h + 20);
    ctx.lineTo(0, h + 20);
    ctx.closePath();
  }

  function renderTornTop(canvas, t) {
    var m = fitCanvas(canvas);
    var ctx = m.ctx, w = m.w, h = m.h;
    var r = rng(7);
    ctx.clearRect(0, 0, w, h);

    ctx.save();
    ctx.shadowColor = 'rgba(9,92,45,0.22)';
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = -2;
    ctx.fillStyle = t.kraft;
    traceTornEdge(ctx, w, h, h * 0.42, 4.5, r);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = t.paper;
    traceTornEdge(ctx, w, h, h * 0.56, 5.2, r);
    ctx.fill();
    drawPaperGrain(ctx, w, h, 13, { specks: 180, fibers: 24 });
  }

  function renderTornCollage(canvas, t) {
    var m = fitCanvas(canvas);
    var ctx = m.ctx, w = m.w, h = m.h;
    var r = rng(21);
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = t.cream;
    ctx.fillRect(0, 0, w, h);
    drawPaperGrain(ctx, w, h, 31, { specks: 500, fibers: 70 });

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.22)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = -3;
    ctx.fillStyle = t.kraftAged;
    traceTornEdge(ctx, w, h, h * 0.44, 7.5, r);
    ctx.fill();
    ctx.fillStyle = t.kraft;
    traceTornEdge(ctx, w, h, h * 0.60, 7, r);
    ctx.fill();
    ctx.fillStyle = t.torn;
    traceTornEdge(ctx, w, h, h * 0.78, 5.5, r);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = t.ink;
    ctx.font = '700 10px Montserrat, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('ARCHIVAL KRAFT & IVORY PAPER STRATA • 1958 — 2020', 18, 24);
  }

  function drawShieldVector(ctx, cx, cy, scale, fillCol, strokeCol) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.beginPath();
    ctx.moveTo(0, -34);
    ctx.bezierCurveTo(-12, -34, -18, -26, -26, -24);
    ctx.lineTo(-26, 14);
    ctx.bezierCurveTo(-26, 28, -12, 35, 0, 38);
    ctx.bezierCurveTo(12, 35, 26, 28, 26, 14);
    ctx.lineTo(26, -24);
    ctx.bezierCurveTo(18, -26, 12, -34, 0, -34);
    ctx.closePath();
    ctx.fillStyle = fillCol;
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = strokeCol;
    ctx.stroke();

    ctx.beginPath();
    ctx.roundRect(-10, -18, 20, 34, 7);
    ctx.fillStyle = strokeCol;
    ctx.fill();
    ctx.fillRect(-3, 14, 6, 15);
    ctx.restore();
  }

  function getPackagingConfig(t, flavorKey) {
    var configs = {
      dauxanh: {
        tubLabel: 'KEM ĐẬU XANH - 450G',
        cupLabel: 'ĐẬU XANH - 85G',
        accentBand: t.primary,
        accentText: t.headlineCream,
        cupStripe: t.gold,
        cupText: t.ink,
        floorWash: t.mint
      },
      com: {
        tubLabel: 'KEM CỐM HÀ NỘI - 450G',
        cupLabel: 'CỐM NON - 85G',
        accentBand: t.archival,
        accentText: t.headlineCream,
        cupStripe: t.mint,
        cupText: t.ink,
        floorWash: t.mint
      },
      khoaimon: {
        tubLabel: 'KHOAI MÔN / DÂU - 450G',
        cupLabel: 'SỮA DÂU - 85G',
        accentBand: t.forest,
        accentText: t.headlineCream,
        cupStripe: t.pink,
        cupText: t.ink,
        floorWash: t.pink
      },
      suadua: {
        tubLabel: 'SỮA DỪA & VANI - 450G',
        cupLabel: 'SỮA DỪA - 85G',
        accentBand: t.deep,
        accentText: t.headlineCream,
        cupStripe: t.gold,
        cupText: t.ink,
        floorWash: t.gold
      }
    };
    return configs[flavorKey] || configs.dauxanh;
  }

  function renderPackagingPreview(canvas, t, options) {
    var opts = options || {};
    var flavorKey = opts.flavor || canvas.dataset.flavor || 'dauxanh';
    var material = opts.material || canvas.dataset.material || 'ivory';
    var cfg = getPackagingConfig(t, flavorKey);

    var m = fitCanvas(canvas);
    var ctx = m.ctx, w = m.w, h = m.h;
    ctx.clearRect(0, 0, w, h);

    var bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    if (material === 'kraft') {
      bgGrad.addColorStop(0, t.kraft);
      bgGrad.addColorStop(1, t.kraftAged);
    } else {
      bgGrad.addColorStop(0, t.cream);
      bgGrad.addColorStop(1, t.kraft);
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    drawPaperGrain(ctx, w, h, 44);
    drawHeritageFrame(ctx, w, h, t, 10);

    ctx.fillStyle = cfg.floorWash;
    ctx.globalAlpha = 0.34;
    ctx.fillRect(18, h * 0.66, w - 36, h * 0.34 - 18);
    ctx.globalAlpha = 1;

    var tubW = Math.min(186, w * 0.38);
    var tubH = tubW * 0.56;
    var tubX = w * 0.13;
    var tubY = h * 0.32;

    ctx.save();
    ctx.shadowColor = 'rgba(31,36,25,0.22)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = material === 'kraft' ? t.cream : t.kraft;
    ctx.strokeStyle = t.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(tubX, tubY, tubW, tubH, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = t.cream;
    ctx.beginPath();
    ctx.roundRect(tubX - 4, tubY - 10, tubW + 8, 16, 8);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = cfg.accentBand;
    ctx.fillRect(tubX + 10, tubY + tubH * 0.54, tubW - 20, 20);
    ctx.fillStyle = cfg.accentText;
    ctx.font = '700 9.5px Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(cfg.tubLabel, tubX + tubW / 2, tubY + tubH * 0.54 + 13.5);
    drawShieldVector(ctx, tubX + tubW / 2, tubY + 25, 0.38, cfg.accentBand, t.cream);

    var cupW = Math.min(116, w * 0.25);
    var cupX = w * 0.57;
    var cupY = h * 0.39;

    ctx.save();
    ctx.shadowColor = 'rgba(31,36,25,0.22)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 7;
    ctx.beginPath();
    ctx.moveTo(cupX, cupY);
    ctx.lineTo(cupX + cupW, cupY);
    ctx.lineTo(cupX + cupW * 0.86, cupY + cupW * 0.72);
    ctx.lineTo(cupX + cupW * 0.14, cupY + cupW * 0.72);
    ctx.closePath();
    ctx.fillStyle = t.cream;
    ctx.fill();
    ctx.strokeStyle = t.ink;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = cfg.cupStripe;
    ctx.fillRect(cupX + 8, cupY + cupW * 0.26, cupW - 16, 16);
    ctx.strokeStyle = cfg.accentBand;
    ctx.lineWidth = 1.4;
    ctx.strokeRect(cupX + 8, cupY + cupW * 0.26, cupW - 16, 16);
    ctx.fillStyle = cfg.cupText;
    ctx.font = '800 9px Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(cfg.cupLabel, cupX + cupW / 2, cupY + cupW * 0.26 + 11.5);

    ctx.fillStyle = t.ink;
    ctx.font = '800 10.5px Montserrat, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('PACKAGING SYSTEM PREVIEW • ' + cfg.tubLabel, 24, 34);
  }

  function getSignageTheme(t, themeKey) {
    var themes = {
      daylight: {
        label: 'HERITAGE DAYLIGHT',
        backdrop: t.cream,
        facade: t.archival,
        plaqueBg: t.primary,
        plaqueBorder: t.gold,
        plaqueText: t.headlineCream,
        archFill: t.cream,
        shieldFill: t.forest,
        shieldStroke: t.headlineCream
      },
      evening: {
        label: 'EVENING LANTERN',
        backdrop: t.kraft,
        facade: t.forest,
        plaqueBg: t.gold,
        plaqueBorder: t.headlineCream,
        plaqueText: t.ink,
        archFill: t.headlineCream,
        shieldFill: t.primary,
        shieldStroke: t.headlineCream
      },
      kraft: {
        label: 'ANNIVERSARY KRAFT',
        backdrop: t.kraftAged,
        facade: t.ink,
        plaqueBg: t.deep,
        plaqueBorder: t.gold,
        plaqueText: t.headlineCream,
        archFill: t.kraft,
        shieldFill: t.primary,
        shieldStroke: t.cream
      }
    };
    return themes[themeKey] || themes.daylight;
  }

  function renderStorefrontSignage(canvas, t, options) {
    var opts = options || {};
    var themeKey = opts.theme || canvas.dataset.theme || 'daylight';
    var st = getSignageTheme(t, themeKey);

    var m = fitCanvas(canvas);
    var ctx = m.ctx, w = m.w, h = m.h;
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = st.backdrop;
    ctx.fillRect(0, 0, w, h);
    drawPaperGrain(ctx, w, h, 88);
    drawHeritageFrame(ctx, w, h, t, 10);

    var bx = w * 0.10;
    var bw = w * 0.80;
    var by = h * 0.19;
    var bh = h * 0.65;

    ctx.fillStyle = st.facade;
    ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = t.ink;
    ctx.lineWidth = 2;
    ctx.strokeRect(bx, by, bw, bh);

    ctx.fillStyle = st.plaqueBg;
    ctx.fillRect(bx + bw * 0.12, by + 12, bw * 0.70, 38);
    ctx.strokeStyle = st.plaqueBorder;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(bx + bw * 0.12, by + 12, bw * 0.70, 38);

    ctx.fillStyle = st.plaqueText;
    ctx.font = '900 14.5px Anton, Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('KEM TRÀNG TIỀN • SINCE 1958', bx + bw * 0.47, by + 37);

    var archCount = 3;
    var gap = 14;
    var archW = (bw - gap * (archCount + 1)) / archCount;
    var archY = by + 64;
    var archH = bh - 64;

    for (var k = 0; k < archCount; k += 1) {
      var ax = bx + gap + k * (archW + gap);
      ctx.beginPath();
      ctx.moveTo(ax, archY + archH);
      ctx.lineTo(ax, archY + archW * 0.45);
      ctx.arc(ax + archW / 2, archY + archW * 0.45, archW / 2, Math.PI, 0, false);
      ctx.lineTo(ax + archW, archY + archH);
      ctx.closePath();
      ctx.fillStyle = st.archFill;
      ctx.fill();
      ctx.strokeStyle = t.ink;
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }

    drawShieldVector(ctx, bx + bw - 28, by + 31, 0.42, st.shieldFill, st.shieldStroke);

    ctx.fillStyle = t.ink;
    ctx.font = '800 10.5px Montserrat, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('35 TRÀNG TIỀN STOREFRONT SIGNAGE • ' + st.label, 24, 34);
  }

  function renderTextureStudy(canvas, t) {
    var m = fitCanvas(canvas);
    var ctx = m.ctx, w = m.w, h = m.h;
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = t.kraft;
    ctx.fillRect(0, 0, w, h);
    drawPaperGrain(ctx, w, h, 99, { specks: 900, fibers: 120 });

    ctx.fillStyle = t.cream;
    ctx.fillRect(w * 0.08, h * 0.14, w * 0.84, h * 0.72);
    drawPaperGrain(ctx, w, h, 77, { specks: 450, fibers: 65 });
    drawHeritageFrame(ctx, w, h, t, 14);

    drawShieldVector(ctx, w * 0.22, h * 0.50, 0.72, t.primary, t.cream);

    ctx.fillStyle = t.ink;
    ctx.font = '800 12px Montserrat, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('HÀ NỘI HERITAGE ARCHIVAL PRINT SURFACE', w * 0.34, h * 0.42);
    ctx.fillStyle = t.archival;
    ctx.font = '700 18px "Dancing Script", cursive';
    ctx.fillText('Hương vị vượt thời gian — 35 Tràng Tiền', w * 0.34, h * 0.56);
    ctx.fillStyle = t.ink;
    ctx.font = '600 10px Montserrat, sans-serif';
    ctx.fillText('RETINA CANVAS • DPR ' + m.dpr + '× • PROCEDURAL FIBER GRAIN', w * 0.34, h * 0.69);
  }

  function drawAll() {
    var t = getTokens();
    var c1 = document.getElementById('torn-top');
    if (c1) renderTornTop(c1, t);
    var c2 = document.getElementById('d-torn');
    if (c2) renderTornCollage(c2, t);
    var c3 = document.getElementById('canvas-packaging-preview');
    if (c3) renderPackagingPreview(c3, t);
    var c4 = document.getElementById('canvas-signage-preview');
    if (c4) renderStorefrontSignage(c4, t);
    var c5 = document.getElementById('canvas-heritage-study');
    if (c5) renderTextureStudy(c5, t);
  }

  var resizeTimer = null;
  function handleResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(drawAll, 100);
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', drawAll);
    } else {
      drawAll();
    }
    global.addEventListener('resize', handleResize);
  }

  global.KTTCanvas = {
    getTokens: getTokens,
    drawAll: drawAll,
    fitCanvas: fitCanvas,
    drawPaperGrain: drawPaperGrain,
    drawHeritageFrame: drawHeritageFrame,
    renderTornTop: renderTornTop,
    renderTornCollage: renderTornCollage,
    renderPackagingPreview: renderPackagingPreview,
    renderStorefrontSignage: renderStorefrontSignage,
    renderTextureStudy: renderTextureStudy
  };
})(window);
