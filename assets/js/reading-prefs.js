(function () {
  var STORAGE_KEY = 'neuroworkers-prefs-v1';
  var VALID_FONTS = ['lexend', 'atkinson', 'opensans', 'verdana', 'arial'];
  var FONT_NAMES = {
    lexend: 'Lexend',
    atkinson: 'Atkinson',
    opensans: 'Open Sans',
    verdana: 'Verdana',
    arial: 'Arial'
  };

  var state = {
    lang: 'es',
    easy: false,
    highlight: false,
    dark: false,
    font: 'lexend'
  };

  function loadPrefs() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var saved = JSON.parse(raw);
      if (saved.lang === 'es' || saved.lang === 'en') state.lang = saved.lang;
      if (typeof saved.easy === 'boolean') state.easy = saved.easy;
      if (typeof saved.highlight === 'boolean') state.highlight = saved.highlight;
      if (typeof saved.dark === 'boolean') state.dark = saved.dark;
      if (typeof saved.font === 'string' && VALID_FONTS.indexOf(saved.font) !== -1) {
        state.font = saved.font;
      }
    } catch (err) {}
  }

  function savePrefs() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {}
  }

  function syncToggleButton(btn, isActive, textEs, textEn) {
    if (!btn) return;
    var label = state.lang === 'en' ? textEn : textEs;
    btn.setAttribute('aria-pressed', String(isActive));
    btn.classList.toggle('active', isActive);
    btn.textContent = isActive ? (label + ' ✓') : label;
  }

  function applyPrefs() {
    var root = document.documentElement;
    var isEn = state.lang === 'en';

    root.lang = state.lang;
    root.setAttribute('data-dark', String(state.dark));
    root.setAttribute('data-easy', String(state.easy));
    root.setAttribute('data-highlight', String(state.highlight));
    root.setAttribute('data-font', state.font);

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

    syncToggleButton(easyBtn, state.easy, 'Lectura fácil', 'Easy read');
    syncToggleButton(highBtn, state.highlight, 'Resaltar ideas', 'Highlight ideas');

    if (darkBtn) {
      var darkText = isEn
        ? (state.dark ? 'Light mode' : 'Dark mode')
        : (state.dark ? 'Modo claro' : 'Modo oscuro');
      darkBtn.setAttribute('aria-pressed', String(state.dark));
      darkBtn.classList.toggle('active', state.dark);
      darkBtn.textContent = darkText;
    }

    if (fontSelect) {
      fontSelect.value = state.font;
      Array.prototype.forEach.call(fontSelect.options, function (opt) {
        var fontLabel = FONT_NAMES[opt.value] || opt.value;
        opt.textContent = (isEn ? 'Font: ' : 'Letra: ') + fontLabel;
      });
    }

    window.dispatchEvent(new CustomEvent('nw:prefschange', {
      detail: {
        lang: state.lang,
        easy: state.easy,
        highlight: state.highlight,
        dark: state.dark,
        font: state.font
      }
    }));
  }

  function bindControls() {
    var langBtn = document.getElementById('langBtn');
    var easyBtn = document.getElementById('easyReadBtn');
    var highBtn = document.getElementById('highlightBtn');
    var darkBtn = document.getElementById('darkBtn');
    var fontSelect = document.getElementById('fontSelect');

    if (langBtn) {
      langBtn.addEventListener('click', function () {
        state.lang = state.lang === 'es' ? 'en' : 'es';
        savePrefs();
        applyPrefs();
      });
    }

    if (easyBtn) {
      easyBtn.addEventListener('click', function () {
        state.easy = !state.easy;
        savePrefs();
        applyPrefs();
      });
    }

    if (highBtn) {
      highBtn.addEventListener('click', function () {
        state.highlight = !state.highlight;
        savePrefs();
        applyPrefs();
      });
    }

    if (darkBtn) {
      darkBtn.addEventListener('click', function () {
        state.dark = !state.dark;
        savePrefs();
        applyPrefs();
      });
    }

    if (fontSelect) {
      fontSelect.addEventListener('change', function (e) {
        var nextFont = e.target.value;
        if (VALID_FONTS.indexOf(nextFont) !== -1) {
          state.font = nextFont;
          savePrefs();
          applyPrefs();
        }
      });
    }
  }

  loadPrefs();
  applyPrefs();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      bindControls();
      applyPrefs();
    });
  } else {
    bindControls();
    applyPrefs();
  }

  window.NWPrefs = {
    get: function () {
      return {
        lang: state.lang,
        easy: state.easy,
        highlight: state.highlight,
        dark: state.dark,
        font: state.font
      };
    },
    set: function (partial) {
      if (!partial || typeof partial !== 'object') return;
      if (partial.lang === 'es' || partial.lang === 'en') state.lang = partial.lang;
      if (typeof partial.easy === 'boolean') state.easy = partial.easy;
      if (typeof partial.highlight === 'boolean') state.highlight = partial.highlight;
      if (typeof partial.dark === 'boolean') state.dark = partial.dark;
      if (typeof partial.font === 'string' && VALID_FONTS.indexOf(partial.font) !== -1) {
        state.font = partial.font;
      }
      savePrefs();
      applyPrefs();
    }
  };
})();
