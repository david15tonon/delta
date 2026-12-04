/* Delta Motors — onglets du catalogue complet.
   Sans JavaScript, toutes les gammes restent affichées l'une sous l'autre. */
(function () {
  'use strict';

  var tabs = document.querySelector('.gammes__tabs');
  if (!tabs) { return; }
  var buttons = [].slice.call(tabs.querySelectorAll('[role="tab"]'));
  var panels = buttons.map(function (b) { return document.getElementById(b.getAttribute('aria-controls')); });

  tabs.hidden = false;
  document.querySelector('.gammes').classList.add('has-tabs');

  function select(i, focus) {
    buttons.forEach(function (b, k) {
      var on = k === i;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
      panels[k].hidden = !on;
      if (on) {
        // relance le fondu d'apparition du panneau
        panels[k].classList.remove('is-showing');
        void panels[k].offsetWidth;
        panels[k].classList.add('is-showing');
      }
    });
    if (focus) { buttons[i].focus(); }
  }

  tabs.addEventListener('click', function (event) {
    var b = event.target.closest('[role="tab"]');
    if (b) { select(buttons.indexOf(b), false); }
  });

  tabs.addEventListener('keydown', function (event) {
    var i = buttons.indexOf(document.activeElement);
    if (i < 0) { return; }
    var next = null;
    if (event.key === 'ArrowRight') { next = (i + 1) % buttons.length; }
    else if (event.key === 'ArrowLeft') { next = (i - 1 + buttons.length) % buttons.length; }
    else if (event.key === 'Home') { next = 0; }
    else if (event.key === 'End') { next = buttons.length - 1; }
    if (next !== null) { event.preventDefault(); select(next, true); }
  });

  select(0, false);
})();

/* Fiche technique du Nammi 01 : une rubrique à la fois, en cartes.
   Onglets, boutons Précédent / Suivant et glissement du doigt.
   Sans JavaScript, toutes les rubriques restent affichées. */
(function () {
  'use strict';

  var specs = document.querySelector('.specs');
  if (!specs) { return; }
  var nav = specs.querySelector('.specs__nav');
  var pager = specs.querySelector('.specs__pager');
  var pos = specs.querySelector('.specs__pos');
  var tabs = [].slice.call(nav.querySelectorAll('[role="tab"]'));
  var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });
  var current = 0;

  nav.hidden = false;
  pager.hidden = false;
  specs.classList.add('is-paged');

  function select(i, opts) {
    opts = opts || {};
    current = (i + tabs.length) % tabs.length;
    tabs.forEach(function (t, k) {
      var on = k === current;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panels[k].hidden = !on;
    });
    var p = panels[current];
    p.classList.remove('is-showing', 'from-left');
    void p.offsetWidth;
    p.classList.add('is-showing');
    if (opts.dir < 0) { p.classList.add('from-left'); }
    pos.textContent = (current + 1) + ' / ' + tabs.length;
    // garde l'onglet actif visible dans la barre qui défile
    var t = tabs[current];
    nav.scrollTo({ left: t.offsetLeft - (nav.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' });
    if (opts.focus) { t.focus({ preventScroll: true }); }
    // sur téléphone, ramène le haut de la rubrique à l'écran après Précédent / Suivant
    if (opts.scroll) {
      var top = nav.getBoundingClientRect().top;
      if (top < 0 || top > window.innerHeight * 0.5) {
        window.scrollBy({ top: top - 64, behavior: 'smooth' });
      }
    }
  }

  nav.addEventListener('click', function (e) {
    var t = e.target.closest('[role="tab"]');
    if (t) { var i = tabs.indexOf(t); select(i, { dir: i < current ? -1 : 1 }); }
  });
  nav.addEventListener('keydown', function (e) {
    var map = { ArrowRight: 1, ArrowLeft: -1 };
    if (e.key in map) { e.preventDefault(); select(current + map[e.key], { focus: true, dir: map[e.key] }); }
  });
  pager.addEventListener('click', function (e) {
    var b = e.target.closest('[data-spec-step]');
    if (b) { var d = Number(b.dataset.specStep); select(current + d, { scroll: true, dir: d }); }
  });

  // glisser à gauche / à droite sur les cartes
  var x0 = null, y0 = null;
  specs.addEventListener('touchstart', function (e) {
    if (!e.target.closest('.specs__panel')) { x0 = null; return; }
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
  }, { passive: true });
  specs.addEventListener('touchend', function (e) {
    if (x0 === null) { return; }
    var dx = e.changedTouches[0].clientX - x0;
    var dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      var d = dx < 0 ? 1 : -1;
      select(current + d, { dir: d });
    }
  }, { passive: true });

  select(0);
})();
