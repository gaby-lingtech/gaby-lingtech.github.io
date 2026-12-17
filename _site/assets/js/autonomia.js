(function () {
  'use strict';

  document.addEventListener('click', function (event) {
    var btn = event.target.closest('.autonomia__paso');
    if (!btn) return;

    var paso = btn.getAttribute('data-paso');
    var lang = document.documentElement.getAttribute('lang') || 'es';
    var targetId = 'paso-' + paso + '-' + lang;
    var target = document.getElementById(targetId);

    if (!target) return;

    var expanded = btn.getAttribute('aria-expanded') === 'true';
    var next = !expanded;

    btn.setAttribute('aria-expanded', String(next));
    target.setAttribute('aria-expanded', String(next));

    if (next) {
      target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
})();
