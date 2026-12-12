(function () {
  var STORAGE_KEY = 'neuroworkers-prefs-v1';
  var validFonts = ['lexend', 'atkinson', 'opensans', 'verdana', 'arial'];
  var state = { lang: 'es', easy: false, highlight: false, dark: false, font: 'lexend' };

  function load() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      state.lang = saved.lang === 'en' ? 'en' : 'es';
      state.easy = saved.easy === true;
      state.highlight = saved.highlight === true;
      state.dark = saved.dark === true;
      state.font = validFonts.indexOf(saved.font) !== -1 ? saved.font : 'lexend';
    } catch (e) {}
  }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function apply() {
    var root = document.documentElement;
    var en = state.lang === 'en';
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
      langBtn.setAttribute('aria-label', en ? 'Switch to Spanish' : 'Cambiar a inglés');
    }
    if (prefLabel) prefLabel.textContent = en ? 'Customize your reading' : 'Personaliza tu lectura';
    if (easyBtn) {
      easyBtn.setAttribute('aria-pressed', String(state.easy));
      easyBtn.classList.toggle('active', state.easy);
      easyBtn.textContent = (en ? 'Easy read' : 'Lectura fácil') + (state.easy ? ' ✓' : '');
    }
    if (highBtn) {
      highBtn.setAttribute('aria-pressed', String(state.highlight));
      highBtn.classList.toggle('active', state.highlight);
      highBtn.textContent = (en ? 'Highlight ideas' : 'Resaltar ideas') + (state.highlight ? ' ✓' : '');
    }
    if (darkBtn) {
      darkBtn.setAttribute('aria-pressed', String(state.dark));
      darkBtn.classList.toggle('active', state.dark);
      darkBtn.textContent = en ? (state.dark ? 'Light mode' : 'Dark mode') : (state.dark ? 'Modo claro' : 'Modo oscuro');
    }
    if (fontSelect) {
      fontSelect.value = state.font;
      var names = { lexend: 'Lexend', atkinson: 'Atkinson', opensans: 'Open Sans', verdana: 'Verdana', arial: 'Arial' };
      Array.prototype.forEach.call(fontSelect.options, function (opt) {
        opt.textContent = (en ? 'Font: ' : 'Letra: ') + (names[opt.value] || opt.value);
      });
    }

    window.dispatchEvent(new CustomEvent('nw:prefschange', { detail: Object.assign({}, state) }));
  }

  load();
  apply();

  document.addEventListener('DOMContentLoaded', function () {
    apply();
    var map = [
      ['langBtn', function () { state.lang = state.lang === 'es' ? 'en' : 'es'; }],
      ['easyReadBtn', function () { state.easy = !state.easy; }],
      ['highlightBtn', function () { state.highlight = !state.highlight; }],
      ['darkBtn', function () { state.dark = !state.dark; }]
    ];
    map.forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el) el.addEventListener('click', function () { pair[1](); save(); apply(); });
    });
    var fontSelect = document.getElementById('fontSelect');
    if (fontSelect) {
      fontSelect.addEventListener('change', function (e) {
        state.font = e.target.value;
        save();
        apply();
      });
    }
  });

  window.NWPrefs = { get: function () { return Object.assign({}, state); } };
})();
