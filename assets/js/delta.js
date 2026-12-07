/* Delta Motors — comportements communs. Aucune dépendance.
   Tout ce qui est ici est une amélioration : la page est complète sans JavaScript. */
(function () {
  'use strict';

  document.documentElement.classList.remove('no-js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* --- Barre collante : apparaît une fois la bande passée ----------------- */
  var bar = document.querySelector('.sticky-bar');
  var band = document.querySelector('.band');
  if (bar && band) {
    bar.hidden = false;
    var seuil = function () { return band.offsetHeight - 120; };
    var onScroll = function () { bar.classList.toggle('is-shown', window.scrollY > seuil()); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* --- Le film de la planche : chargé seulement sur grand écran ----------- */
  var film = document.querySelector('[data-film]');
  if (film && window.matchMedia('(min-width: 992px)').matches && !reduce.matches) {
    // preload="none" : le fichier n'est demandé qu'ici, donc jamais sur petit écran
    var lecture = film.play();
    if (lecture && typeof lecture.catch === 'function') { lecture.catch(function () {}); }
  }

  /* --- Entrées de section : titre, texte, image, décalés ------------------- */
  var parts = document.querySelectorAll('.enter');
  if (!parts.length) { /* rien */ }
  else if (reduce.matches || !('IntersectionObserver' in window)) {
    parts.forEach(function (el) { el.classList.add('is-static'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        var el = entry.target;
        var own = Number(el.dataset.enterDelay || 0);
        var rank = Number(el.dataset.enterRank || 0);
        window.setTimeout(function () { el.classList.add('is-in'); }, Math.min(own + rank * 70, 420));
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });

    // rang dans la section : le titre d'abord, puis le texte, puis les images
    document.querySelectorAll('section, header, footer').forEach(function (section) {
      section.querySelectorAll('.enter').forEach(function (el, i) {
        if (!el.dataset.enterRank) { el.dataset.enterRank = String(Math.min(i, 5)); }
      });
    });
    parts.forEach(function (el) { io.observe(el); });
  }

  /* --- Retour en haut ------------------------------------------------------ */
  var top = document.querySelector('.float--top');
  if (top) {
    var toggle = function () { top.hidden = window.scrollY < 700; };
    toggle();
    window.addEventListener('scroll', toggle, { passive: true });
    top.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduce.matches ? 'auto' : 'smooth' });
    });
  }

  /* --- Année courante ------------------------------------------------------ */
  document.querySelectorAll('[data-current-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* --- Formulaires : rappel (3 cellules) et message complet --------------- */
  document.querySelectorAll('form[data-callback-form], form[data-contact-form]').forEach(function (form) {
    var feedback = form.parentNode.querySelector('[data-form-feedback]') ||
                   form.querySelector('[data-form-feedback]');
    var submit = form.querySelector('[type="submit"]');
    var label = submit ? submit.textContent : '';

    var say = function (texte) { if (feedback) { feedback.textContent = texte; } };

    var sent = new URL(window.location.href).searchParams.get('envoi');
    if (sent === 'ok') { say('Message transmis. Un conseiller Delta Motors vous répond pendant les heures d’ouverture.'); }
    else if (sent === 'erreur') { say('L’envoi n’a pas abouti. Appelez le +229 01 96 11 73 24 ou écrivez à contact@deltamotors-benin.com.'); }

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var manquant = null;
      form.querySelectorAll('input, textarea').forEach(function (champ) {
        if (champ.type === 'hidden' || champ.closest('.hp-field')) { return; }
        champ.removeAttribute('aria-invalid');
        if (champ.checkValidity()) { return; }
        champ.setAttribute('aria-invalid', 'true');
        if (!manquant) { manquant = champ; }
      });

      if (manquant) {
        say('Il manque ' + (manquant.labels && manquant.labels[0]
          ? manquant.labels[0].textContent.toLowerCase() : 'une information') + '.');
        manquant.focus();
        return;
      }

      if (submit) { submit.disabled = true; submit.textContent = 'Envoi en cours…'; }
      say('');

      fetch(form.getAttribute('action'), {
        method: 'POST',
        body: new URLSearchParams(new FormData(form)).toString(),
        headers: {
          'X-Requested-With': 'fetch',
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
        }
      })
        .then(function (res) { return res.json().catch(function () { return { ok: res.ok }; }); })
        .then(function (data) {
          if (!data || data.ok !== true) { throw new Error('envoi impossible'); }
          say('C’est noté. Un conseiller vous rappelle pendant les heures d’ouverture.');
          form.reset();
        })
        .catch(function () {
          say('L’envoi n’a pas abouti. Appelez le +229 01 96 11 73 24 ou écrivez à contact@deltamotors-benin.com.');
        })
        .then(function () {
          if (submit) { submit.disabled = false; submit.textContent = label; }
        });
    });
  });

  /* --- Image de remplacement ---------------------------------------------- */
  document.addEventListener('error', function (event) {
    var img = event.target;
    if (img.tagName !== 'IMG' || img.dataset.fallbackApplied) { return; }
    var fallback = img.getAttribute('data-fallback');
    if (!fallback) { return; }
    img.dataset.fallbackApplied = '1';
    img.src = fallback;
  }, true);
})();
