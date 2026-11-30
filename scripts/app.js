import './heritage-canvas.js';

(function () {
  'use strict';

  var COLOR_BARS = [
    {
      name: 'Primary Heritage Green',
      token: '--kt-green-primary',
      hex: '#0CA048',
      rgb: '12, 160, 72',
      material: 'Pantone 355 C • Flagship Awning & Primary Mark'
    },
    {
      name: 'Archival Green',
      token: '--kt-green-archival',
      hex: '#1A934C',
      rgb: '26, 147, 76',
      material: 'Pantone 7739 C • Heritage Poster & Script Ink'
    },
    {
      name: 'Forest Ink Green',
      token: '--kt-green-forest',
      hex: '#095C2D',
      rgb: '9, 92, 45',
      material: 'Pantone 343 C • Deep Backdrop & Foil Stamping'
    },
    {
      name: 'Paper Ivory',
      token: '--kt-paper-ivory',
      hex: '#FAF5E8',
      rgb: '250, 245, 232',
      material: 'Uncoated Cotton Stock 280gsm • Editorial Ground'
    },
    {
      name: 'Headline Cream',
      token: '--kt-cream-headline',
      hex: '#FCF8D0',
      rgb: '252, 248, 208',
      material: 'Cream Silk Ink • Reversed Display Lettering'
    },
    {
      name: 'Kraft Tan',
      token: '--kt-kraft-tan',
      hex: '#E4D8C0',
      rgb: '228, 216, 192',
      material: 'Natural Kraft Carton • Mochi & Family Tubs'
    },
    {
      name: 'Aged Kraft',
      token: '--kt-kraft-aged',
      hex: '#CFA87E',
      rgb: '207, 168, 126',
      material: 'Recycled Fiber Strata • Waffle Cone & Torn Edge'
    },
    {
      name: 'Ink Charcoal',
      token: '--kt-ink-charcoal',
      hex: '#1F2419',
      rgb: '31, 36, 25',
      material: 'Archival Charcoal • Body Copy & Fine Engraving'
    },
    {
      name: 'Marigold Foil',
      token: '--kt-sku-marigold',
      hex: '#FFC719',
      rgb: '255, 199, 25',
      material: 'Pantone 1235 C • Đậu Xanh SKU & Hairline Rules'
    },
    {
      name: 'Cốm Hà Nội Mint',
      token: '--kt-sku-mint',
      hex: '#B8E4D3',
      rgb: '184, 228, 211',
      material: 'Pastel Studio Tint • Cốm & Sữa Dừa Packaging'
    },
    {
      name: 'Taro Berry Pink',
      token: '--kt-sku-pink',
      hex: '#ECC8D4',
      rgb: '236, 200, 212',
      material: 'Soft Blossom Tint • Khoai Môn & Mochi Dâu'
    },
    {
      name: 'Deep Leaf Green',
      token: '--kt-green-deep',
      hex: '#3C7424',
      rgb: '60, 116, 36',
      material: 'Pantone 364 C • Botanical Leaf & Stamp Ink'
    }
  ];

  var FLAVOR_SHOWCASES = {
    dauxanh: {
      title: 'KEM ĐẬU XANH & GIA ĐÌNH • 450G TUB',
      subtitle: 'Hương vị đậu xanh bùi ngậy truyền thống trên nền hộp Kraft & Paper Ivory',
      image: '/assets/aistudio/social-delivery-pack_db5178d8.jpg',
      alt: 'Kem Tràng Tiền Đậu Xanh 450g tub, Cốm and Cacao 85g cups, and Kem Mochi Vani box',
      accent: '#FFC719',
      spec: 'SKU-01 • MARIGOLD #FFC719 + KRAFT TAN #E4D8C0'
    },
    com: {
      title: 'KEM CỐM HÀ NỘI • 85G CUP',
      subtitle: 'Cốm non Làng Vòng thơm dẻo kết hợp sữa tươi trên nền Mint đặc trưng',
      image: '/assets/aistudio/cup-com_48c7d794.jpg',
      alt: 'Kem Tràng Tiền Cốm Rice Flakes Ice Cream 85g cups with green rice flakes',
      accent: '#B8E4D3',
      spec: 'SKU-02 • CỐM MINT #B8E4D3 + ARCHIVAL GREEN #1A934C'
    },
    khoaimon: {
      title: 'KEM KHOAI MÔN • ỐC QUẾ & HỘP 85G',
      subtitle: 'Ốc quế dập nổi logo Kem Tràng Tiền kết hợp khoai môn mịn mượt sắc hồng phấn',
      image: '/assets/aistudio/cone-taro_f7b7db54.jpg',
      alt: 'Kem Tràng Tiền Khoai Môn Taro Ice Cream cone and cups on blush pink ground',
      accent: '#ECC8D4',
      spec: 'SKU-03 • BERRY PINK #ECC8D4 + WAFFLE KRAFT #CFA87E'
    },
    saurieng: {
      title: 'KEM SẦU RIÊNG • QUE TRUYỀN THỐNG',
      subtitle: 'Kem que dập nổi khiên di sản trên que gỗ, giữ trọn vị sầu riêng tự nhiên',
      image: '/assets/aistudio/popsicle-durian_255158a7.jpg',
      alt: 'Kem Tràng Tiền Sầu Riêng Durian popsicles on crushed ice with embossed wooden stick',
      accent: '#FFC719',
      spec: 'SKU-04 • CREAM #FCF8D0 + FOREST GREEN #095C2D'
    }
  };

  var toastTimer = null;
  function showToast(msg) {
    var toast = document.getElementById('kt-toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2200);
  }

  function copyHex(hex, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(hex).then(function () {
        showToast('Copied ' + hex + ' — ' + label);
      }).catch(function () {
        fallbackCopy(hex, label);
      });
    } else {
      fallbackCopy(hex, label);
    }
  }

  function fallbackCopy(hex, label) {
    var ta = document.createElement('textarea');
    ta.value = hex;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('Copied ' + hex + ' — ' + label);
    } catch (_err) {
      showToast(hex);
    }
    document.body.removeChild(ta);
  }

  function isLightHex(hex) {
    var clean = hex.replace('#', '');
    var r = parseInt(clean.slice(0, 2), 16) / 255;
    var g = parseInt(clean.slice(2, 4), 16) / 255;
    var b = parseInt(clean.slice(4, 6), 16) / 255;
    var lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return lum > 0.48;
  }

  /* ---- 1. Right-Edge Floating Chapter Dots Scrollspy ---- */
  function initChapterDots() {
    var dots = Array.prototype.slice.call(document.querySelectorAll('.chapter-dot-link'));
    var boards = dots.map(function (d) {
      return document.getElementById(d.getAttribute('href').slice(1));
    }).filter(Boolean);

    if (!('IntersectionObserver' in window) || !boards.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var activeId = entry.target.id;
          dots.forEach(function (dot) {
            dot.classList.toggle('is-active', dot.getAttribute('href') === '#' + activeId);
          });
        }
      });
    }, { rootMargin: '-28% 0px -52% 0px', threshold: 0.02 });

    boards.forEach(function (b) { observer.observe(b); });
  }

  /* ---- 2. Board 04: Full-Bleed Color Blocking Bars ---- */
  function initColorBars() {
    var container = document.getElementById('color-bars-stack');
    if (!container) return;

    COLOR_BARS.forEach(function (c) {
      var fg = isLightHex(c.hex) ? '#1F2419' : '#FCF8D0';
      var subFg = isLightHex(c.hex) ? 'rgba(31, 36, 25, 0.76)' : 'rgba(252, 248, 208, 0.82)';

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'color-block-bar';
      btn.style.backgroundColor = c.hex;
      btn.style.color = fg;
      btn.setAttribute('aria-label', 'Copy ' + c.name + ' HEX ' + c.hex);

      btn.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;">' +
          '<span style="font-size:1rem;font-weight:800;letter-spacing:0.01em;">' + c.name + '</span>' +
          '<span class="tabular-nums" style="font-family:var(--font-mono);font-size:0.875rem;font-weight:700;">' + c.hex + '</span>' +
        '</div>' +
        '<div style="margin-top:24px;">' +
          '<p class="tabular-nums" style="margin:0 0 4px;font-family:var(--font-mono);font-size:0.75rem;color:' + subFg + ';">RGB ' + c.rgb + ' • ' + c.token + '</p>' +
          '<p style="margin:0;font-size:0.75rem;font-weight:600;color:' + subFg + ';">' + c.material + '</p>' +
        '</div>';

      btn.addEventListener('click', function () {
        copyHex(c.hex, c.name);
      });

      container.appendChild(btn);
    });
  }

  /* ---- 3. Board 05: Inline Vietnamese Live Type Preview ---- */
  function initInlineTypePreview() {
    var input = document.getElementById('inline-vi-input');
    var antonOut = document.getElementById('specimen-anton-live');
    var scriptOut = document.getElementById('specimen-script-live');
    var bodyOut = document.getElementById('specimen-body-live');

    if (!input) return;

    function sync() {
      var val = input.value.trim() || 'Kem Tràng Tiền — Hương vị vượt thời gian từ 1958';
      if (antonOut) antonOut.textContent = val.toUpperCase();
      if (scriptOut) scriptOut.textContent = val;
      if (bodyOut) bodyOut.textContent = val;
    }

    input.addEventListener('input', sync);
    sync();
  }

  /* ---- 4. Board 07: Flavor-Bar Switcher ---- */
  function initFlavorSwitcher() {
    var tabs = document.querySelectorAll('[data-flavor-tab]');
    var imgEl = document.getElementById('flavor-showcase-img');
    var titleEl = document.getElementById('flavor-showcase-title');
    var subEl = document.getElementById('flavor-showcase-sub');
    var specEl = document.getElementById('flavor-showcase-spec');
    var bandEl = document.getElementById('flavor-showcase-accent');

    if (!tabs.length || !imgEl) return;

    function selectFlavor(key) {
      var data = FLAVOR_SHOWCASES[key] || FLAVOR_SHOWCASES.dauxanh;
      tabs.forEach(function (t) {
        var active = t.getAttribute('data-flavor-tab') === key;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      imgEl.src = data.image;
      imgEl.alt = data.alt;
      imgEl.setAttribute('data-lightbox-caption', data.title + ' — ' + data.subtitle);
      if (titleEl) titleEl.textContent = data.title;
      if (subEl) subEl.textContent = data.subtitle;
      if (specEl) specEl.textContent = data.spec;
      if (bandEl) bandEl.style.backgroundColor = data.accent;
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        selectFlavor(tab.getAttribute('data-flavor-tab'));
      });
    });

    selectFlavor('dauxanh');
  }

  /* ---- 5. Lightbox for Studio Photography ---- */
  function initLightbox() {
    var modal = document.getElementById('kt-lightbox');
    var img = document.getElementById('kt-lightbox-img');
    var caption = document.getElementById('kt-lightbox-caption');
    var closeBtn = document.getElementById('kt-lightbox-close');

    if (!modal || !img) return;

    function open(src, alt, cap) {
      img.src = src;
      img.alt = alt || '';
      if (caption) caption.textContent = cap || alt || '';
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
    }

    function close() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    }

    document.querySelectorAll('[data-lightbox]').forEach(function (el) {
      el.addEventListener('click', function () {
        var targetImg = el.tagName === 'IMG' ? el : el.querySelector('img');
        if (!targetImg) return;
        var cap = targetImg.getAttribute('data-lightbox-caption') || el.getAttribute('data-lightbox-caption') || targetImg.alt;
        open(targetImg.src, targetImg.alt, cap);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
    });
  }

  function boot() {
    initChapterDots();
    initColorBars();
    initInlineTypePreview();
    initFlavorSwitcher();
    initLightbox();
    if (window.KTTCanvas && typeof window.KTTCanvas.drawAll === 'function') {
      window.KTTCanvas.drawAll();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
