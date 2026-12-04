/* Delta Motors — couche premium : vitrine de l'entête, photos absentes, flottants.
   Chargé après delta.js et catalogue.js. Sans JavaScript, la vitrine montre son
   premier modèle et la planche reste complète. */
(function () {
  'use strict';

  /* --- La vitrine de l'entête : le défilé du parc ------------------------- */
  var showcase = document.querySelector('[data-showcase]');
  if (showcase) {
    var slides = [].slice.call(showcase.querySelectorAll('.showcase__slide'));
    var clock = showcase.querySelector('.showcase__clock');
    var current = 0;

    var show = function (i) {
      current = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) {
        s.classList.toggle('is-shown', k === current);
        s.tabIndex = k === current ? 0 : -1;
      });
      // L'horloge doit repartir de zéro : sans ce redémarrage forcé, le
      // navigateur considère son animation déjà jouée et ne la rejoue pas.
      if (clock) { clock.style.animation = 'none'; void clock.offsetWidth; clock.style.animation = ''; }
    };

    /* Le défilé n'a pas de minuterie : il est porté par l'animation de
       l'horloge. Quand elle arrive au bout, on passe au véhicule suivant.
       La suspendre arrête donc le défilé, et la reprendre le reprend là où il
       en était — rien à resynchroniser. */
    showcase.addEventListener('animationend', function (event) {
      if (event.animationName === 'vitrine-palier') { show(current + 1); }
    });

    /* Plusieurs raisons peuvent suspendre le défilé en même temps (le pointeur
       est dessus, l'onglet du navigateur est caché, la vitrine a quitté
       l'écran). On les garde toutes : il ne repart que si aucune ne tient. */
    var raisons = {};
    var suspendre = function (cle, etat) {
      raisons[cle] = etat;
      showcase.classList.toggle('is-paused', Object.keys(raisons).some(function (k) { return raisons[k]; }));
    };

    showcase.addEventListener('pointerenter', function () { suspendre('pointeur', true); });
    showcase.addEventListener('pointerleave', function () { suspendre('pointeur', false); });
    showcase.addEventListener('focusin', function () { suspendre('clavier', true); });
    showcase.addEventListener('focusout', function () { suspendre('clavier', false); });
    // Au doigt, il n'y a pas de « sortie » : une fois touchée, la vitrine reste à l'arrêt.
    showcase.addEventListener('touchstart', function () { suspendre('touche', true); }, { passive: true });
    document.addEventListener('visibilitychange', function () { suspendre('onglet', document.hidden); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        suspendre('hors-ecran', !entries[0].isIntersecting);
      }, { threshold: 0.2 }).observe(showcase);
    }

    show(0);
  }

  /* --- Photo absente : la vignette devient une carte typographique -------- */
  var markMissing = function (img) {
    var frame = img.closest('.sheet__frame');
    if (!frame || frame.classList.contains('is-missing')) { return; }
    frame.dataset.label = img.alt || '';
    frame.classList.add('is-missing');
  };
  document.addEventListener('error', function (event) {
    var img = event.target;
    if (img && img.tagName === 'IMG') { markMissing(img); }
  }, true);
  // les erreurs survenues avant le chargement de ce fichier
  document.querySelectorAll('.sheet__frame img').forEach(function (img) {
    if (img.dataset.fallbackApplied || (img.complete && img.naturalWidth === 0 && img.currentSrc)) { markMissing(img); }
  });

  /* --- Les flottants s'effacent au-dessus du pied de page ------------------ */
  var floating = document.querySelector('.floating');
  var footer = document.querySelector('footer');
  if (floating && footer && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      floating.classList.toggle('is-away', entries[0].isIntersecting);
    }, { threshold: 0.15 }).observe(footer);
  }
})();
