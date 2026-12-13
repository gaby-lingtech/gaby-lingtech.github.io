(function () {
  'use strict';

  var STORAGE_KEY = 'neuroworkers-prefs-v1';
  var VALID_FONTS = ['lexend', 'atkinson', 'opensans', 'verdana', 'arial'];
  var FONT_LABELS = {
    lexend: 'Lexend',
    atkinson: 'Atkinson',
    opensans: 'Open Sans',
    verdana: 'Verdana',
    arial: 'Arial'
  };
  var DEFAULTS = {
    lang: 'es',
    easy: false,
    highlight: false,
    dark: false,
    font: 'lexend'
  };

  var prefs = {
    lang: DEFAULTS.lang,
    easy: DEFAULTS.easy,
    highlight: DEFAULTS.highlight,
    dark: DEFAULTS.dark,
    font: DEFAULTS.font
  };

  function normalizePrefs(raw) {
    var source = raw && typeof raw === 'object' ? raw : {};
    return {
      lang: source.lang === 'en' ? 'en' : 'es',
      easy: source.easy === true,
      highlight: source.highlight === true,
      dark: source.dark === true,
      font: VALID_FONTS.indexOf(source.font) !== -1 ? source.font : DEFAULTS.font
    };
  }

  function readStoredPrefs() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return normalizePrefs(DEFAULTS);
      return normalizePrefs(JSON.parse(saved));
    } catch (err) {
      return normalizePrefs(DEFAULTS);
    }
  }

  function writeStoredPrefs(nextPrefs) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextPrefs));
    } catch (err) {}
  }

  function applyRootPrefs() {
    var root = document.documentElement;
    root.lang = prefs.lang;
    root.setAttribute('data-dark', String(prefs.dark));
    root.setAttribute('data-easy', String(prefs.easy));
    root.setAttribute('data-highlight', String(prefs.highlight));
    root.setAttribute('data-font', prefs.font);
  }

  function setToggleState(el, active, esText, enText) {
    if (!el) return;
    var baseLabel = prefs.lang === 'en' ? enText : esText;
    el.setAttribute('aria-pressed', String(active));
    el.classList.toggle('active', active);
    el.textContent = active ? baseLabel + ' ✓' : baseLabel;
  }

  function updateFontOptions(selectEl) {
    if (!selectEl) return;
    var prefix = prefs.lang === 'en' ? 'Font: ' : 'Letra: ';
    selectEl.value = prefs.font;
    Array.prototype.forEach.call(selectEl.options, function (option) {
      var fontName = FONT_LABELS[option.value] || option.value;
      option.textContent = prefix + fontName;
    });
  }

  function syncBarUI() {
    var isEn = prefs.lang === 'en';
    var langBtn = document.getElementById('langBtn');
    var prefLabel = document.getElementById('prefLabel');
    var easyBtn = document.getElementById('easyReadBtn');
    var highBtn = document.getElementById('highlightBtn');
    var darkBtn = document.getElementById('darkBtn');
    var fontSelect = document.getElementById('fontSelect');

    if (langBtn) {
      langBtn.setAttribute('aria-label', isEn ? 'Switch to Spanish' : 'Cambiar a inglés');
    }
    if (prefLabel) {
      prefLabel.textContent = isEn ? 'Customize your reading' : 'Personaliza tu lectura';
    }

    setToggleState(easyBtn, prefs.easy, 'Lectura fácil', 'Easy read');
    setToggleState(highBtn, prefs.highlight, 'Resaltar ideas', 'Highlight ideas');

    if (darkBtn) {
      var darkLabel = isEn
        ? (prefs.dark ? 'Light mode' : 'Dark mode')
        : (prefs.dark ? 'Modo claro' : 'Modo oscuro');
      darkBtn.setAttribute('aria-pressed', String(prefs.dark));
      darkBtn.classList.toggle('active', prefs.dark);
      darkBtn.textContent = darkLabel;
    }

    updateFontOptions(fontSelect);
  }

  function notifyChange() {
    window.dispatchEvent(new CustomEvent('nw:prefschange', {
      detail: normalizePrefs(prefs)
    }));
  }

  function commitPrefs(partial) {
    prefs = normalizePrefs({
      lang: partial && partial.lang !== undefined ? partial.lang : prefs.lang,
      easy: partial && partial.easy !== undefined ? partial.easy : prefs.easy,
      highlight: partial && partial.highlight !== undefined ? partial.highlight : prefs.highlight,
      dark: partial && partial.dark !== undefined ? partial.dark : prefs.dark,
      font: partial && partial.font !== undefined ? partial.font : prefs.font
    });
    writeStoredPrefs(prefs);
    applyRootPrefs();
    syncBarUI();
    notifyChange();
  }

  function attachListeners() {
    var langBtn = document.getElementById('langBtn');
    var easyBtn = document.getElementById('easyReadBtn');
    var highBtn = document.getElementById('highlightBtn');
    var darkBtn = document.getElementById('darkBtn');
    var fontSelect = document.getElementById('fontSelect');

    if (langBtn) {
      langBtn.addEventListener('click', function () {
        commitPrefs({ lang: prefs.lang === 'es' ? 'en' : 'es' });
      });
    }
    if (easyBtn) {
      easyBtn.addEventListener('click', function () {
        commitPrefs({ easy: !prefs.easy });
      });
    }
    if (highBtn) {
      highBtn.addEventListener('click', function () {
        commitPrefs({ highlight: !prefs.highlight });
      });
    }
    if (darkBtn) {
      darkBtn.addEventListener('click', function () {
        commitPrefs({ dark: !prefs.dark });
      });
    }
    if (fontSelect) {
      fontSelect.addEventListener('change', function (event) {
        commitPrefs({ font: event.target.value });
      });
    }
  }

  prefs = readStoredPrefs();
  applyRootPrefs();
  syncBarUI();
  notifyChange();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      attachListeners();
      syncBarUI();
    });
  } else {
    attachListeners();
    syncBarUI();
  }

  window.NWPrefs = {
    get: function () {
      return normalizePrefs(prefs);
    },
    set: function (partial) {
      if (!partial || typeof partial !== 'object') return;
      commitPrefs(partial);
    }
  };
})();
