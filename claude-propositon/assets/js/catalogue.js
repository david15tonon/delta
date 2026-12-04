/* Delta Motors — le catalogue : budget, marques, prévisualisation, fiche.
   Les 25 cartes sont déjà dans le HTML : ce fichier ne fait que les trier.
   Sans JavaScript, le catalogue complet reste lisible, chaque prix est affiché
   et les deux boutons de chaque carte (WhatsApp, fiche) restent utilisables. */
(function () {
  'use strict';

  var data = window.DELTA_VEHICLES;
  var sheet = document.getElementById('sheet');
  if (!sheet || !Array.isArray(data)) { return; }

  var WA = '2290196117324';
  var PLACEHOLDER = 'assets/img/vehicules/_placeholder.svg';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  var byId = {};
  data.forEach(function (v) { byId[v.id] = v; });

  var items = [].slice.call(sheet.querySelectorAll('.sheet__item[data-vehicle]'));
  var count = document.getElementById('sheet-count');
  var empty = document.getElementById('sheet-empty');
  var filters = document.querySelector('.marques-filter');
  var budget = document.getElementById('budget');
  var budgetValue = document.getElementById('budget-value');
  var controls = document.getElementById('sheet-controls');

  var nf = new Intl.NumberFormat('fr-FR');
  var fcfa = function (n) { return nf.format(n) + ' FCFA'; };
  var esc = function (v) {
    return String(v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var pluriel = function (n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); };
  var waLink = function (v) {
    var texte = v.image
      ? 'Bonjour Delta Motors, je souhaite des informations sur le ' + v.title + ' (' + fcfa(v.price) + ').'
      : 'Bonjour Delta Motors, pouvez-vous m\'envoyer les photos du ' + v.title + ' (' + fcfa(v.price) + ') ?';
    return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(texte);
  };

  /* --- Les puces de marque, construites depuis les données ---------------- */
  var ORDER = ['haval', 'greatwall', 'jac', 'changan', 'dongfeng', 'byd', 'kaiyi', 'geely', 'exeed', 'kinglong', 'other'];
  var labels = {};
  var counts = {};
  data.forEach(function (v) {
    labels[v.brand] = v.brandLabel;
    counts[v.brand] = (counts[v.brand] || 0) + 1;
  });

  var puce = function (key, label, n) {
    return '<button type="button" class="chip" data-filter="' + key + '" aria-pressed="false">' +
      esc(label) +
      '<span class="chip__count" aria-hidden="true">' + n + '</span>' +
      '<span class="visually-hidden">, ' + pluriel(n, 'modèle') + '</span></button>';
  };

  if (filters) {
    filters.innerHTML = puce('all', 'Toutes les marques', data.length) +
      ORDER.filter(function (k) { return counts[k]; }).map(function (k) {
        return puce(k, labels[k], counts[k]);
      }).join('');
  }

  /* --- Le tri -------------------------------------------------------------- */
  var marque = 'all';
  var plafond = budget ? Number(budget.max) : Infinity;
  var prices = data.map(function (v) { return v.price; });
  var pmin = Math.min.apply(null, prices);

  function apply() {
    var shown = 0;
    var cheapest = Infinity;
    var dearest = 0;

    items.forEach(function (el) {
      var prix = Number(el.dataset.price);
      var ok = (marque === 'all' || el.dataset.brand === marque) && prix <= plafond;
      el.hidden = !ok;
      if (ok) {
        shown += 1;
        cheapest = Math.min(cheapest, prix);
        dearest = Math.max(dearest, prix);
      }
    });

    if (empty) { empty.hidden = shown !== 0; }
    if (count) {
      count.textContent = shown === 0
        ? 'Aucun modèle sous ' + fcfa(plafond) + (marque === 'all' ? '.' : ' chez ' + labels[marque] + '.')
        : shown + (shown > 1 ? ' modèles affichés' : ' modèle affiché') +
          ', de ' + fcfa(cheapest) + ' à ' + fcfa(dearest) +
          (marque === 'all' ? '.' : ' chez ' + labels[marque] + '.');
    }
    if (filters) {
      /* Le compteur de chaque marque suit le budget : il ne promet jamais
         un modèle que le curseur vient d'écarter. */
      var sousBudget = {};
      var total = 0;
      items.forEach(function (el) {
        if (Number(el.dataset.price) > plafond) { return; }
        sousBudget[el.dataset.brand] = (sousBudget[el.dataset.brand] || 0) + 1;
        total += 1;
      });
      filters.querySelectorAll('.chip').forEach(function (chip) {
        var key = chip.dataset.filter;
        var n = key === 'all' ? total : (sousBudget[key] || 0);
        chip.setAttribute('aria-pressed', String(key === marque));
        chip.dataset.void = String(n === 0);
        var pastille = chip.querySelector('.chip__count');
        if (pastille) { pastille.textContent = String(n); }
        var dit = chip.querySelector('.visually-hidden');
        if (dit) { dit.textContent = ', ' + pluriel(n, 'modèle'); }
      });
    }

    var url = new URL(window.location.href);
    if (marque === 'all') { url.searchParams.delete('marque'); } else { url.searchParams.set('marque', marque); }
    if (budget && plafond >= Number(budget.max)) { url.searchParams.delete('budget'); }
    else { url.searchParams.set('budget', String(plafond)); }
    window.history.replaceState({}, '', url);
  }

  function setMarque(key, scroll) {
    if (key !== 'all' && !counts[key]) { return; }
    marque = key;
    apply();
    if (scroll) {
      var parc = document.getElementById('parc');
      if (parc) { parc.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' }); }
    }
  }

  if (controls) { controls.addEventListener('submit', function (e) { e.preventDefault(); }); }

  if (budget) {
    var onBudget = function () {
      plafond = Number(budget.value);
      if (budgetValue) { budgetValue.textContent = fcfa(plafond); }
      apply();
    };
    budget.addEventListener('input', onBudget);
  }

  document.addEventListener('click', function (event) {
    /* WhatsApp part sur WhatsApp : il ne déclenche pas l'ouverture de la fiche. */
    if (event.target.closest('a[href]')) { return; }

    var chip = event.target.closest('[data-filter]');
    if (chip) { setMarque(chip.dataset.filter, false); return; }

    var lien = event.target.closest('[data-marque-link]');
    if (lien) { setMarque(lien.dataset.marqueLink, false); return; }

    var ligne = event.target.closest('[data-marque]');
    if (ligne) { setMarque(ligne.dataset.marque, true); return; }

    var vignette = event.target.closest('[data-vehicle]');
    if (vignette) { openModal(vignette.dataset.vehicle, vignette); }
  });

  /* --- Index des marques : la prévisualisation ----------------------------- */
  var rows = document.getElementById('index-rows');
  var preview = document.getElementById('index-preview');
  if (rows && preview) {
    var images = [].slice.call(preview.querySelectorAll('img'));
    var show = function (id) {
      images.forEach(function (img) { img.classList.toggle('is-shown', img.dataset.previewFor === id); });
    };
    show(images.length ? images[0].dataset.previewFor : '');
    var mark = function (event) {
      var row = event.target.closest('.index-row');
      if (!row) { return; }
      rows.classList.add('is-hovered');
      show(row.dataset.preview);
    };
    rows.addEventListener('pointerover', mark);
    rows.addEventListener('focusin', mark);
    rows.addEventListener('pointerleave', function () { rows.classList.remove('is-hovered'); });
    rows.addEventListener('focusout', function () { rows.classList.remove('is-hovered'); });
  }

  /* --- La fiche ------------------------------------------------------------ */
  var modal = document.getElementById('vehicle-modal');
  var lastFocus = null;
  var STATUS = { stock: 'En stock', route: 'Stock en route', commande: 'Sur commande' };

  function openModal(id, source) {
    var v = byId[id];
    if (!v || !modal) { return; }
    lastFocus = source || document.activeElement;

    var visuel = modal.querySelector('[data-modal-image]');
    visuel.classList.toggle('modal__visual--await', !v.image);
    visuel.innerHTML = v.image
      ? '<picture><source type="image/webp" srcset="' + esc(v.image.replace(/\.jpg$/, '.webp')) + '">' +
        '<img src="' + esc(v.image) + '" alt="' + esc(v.title) + '" width="800" height="600" data-fallback="' + PLACEHOLDER + '"></picture>'
      : '<div class="await"><ul class="await__specs">' +
        (v.tags || []).slice(0, 3).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') +
        '</ul><p class="await__note">Photos sur demande : un conseiller vous les envoie sur WhatsApp.</p></div>';

    modal.querySelector('[data-modal-brand]').textContent = v.brandLabel;
    modal.querySelector('[data-modal-title]').textContent = v.title;
    modal.querySelector('[data-modal-price]').textContent = fcfa(v.price);
    modal.querySelector('[data-modal-status]').textContent = STATUS[v.status] + ' · ' + v.summary;
    modal.querySelector('[data-modal-description]').textContent = v.description;

    var features = modal.querySelector('[data-modal-features]');
    features.innerHTML = v.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('');
    modal.querySelector('[data-modal-features-block]').hidden = v.features.length === 0;
    modal.querySelector('[data-modal-whatsapp]').href = waLink(v);

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal__close').focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) { return; }
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && document.contains(lastFocus)) { lastFocus.focus(); }
  }

  if (modal) {
    modal.addEventListener('click', function (event) {
      if (event.target.closest('[data-modal-close]') || event.target.classList.contains('modal__veil')) { closeModal(); }
    });
    document.addEventListener('keydown', function (event) {
      if (modal.hidden) { return; }
      if (event.key === 'Escape') { closeModal(); return; }
      if (event.key !== 'Tab') { return; }
      var focusables = modal.querySelectorAll('a[href], button:not([disabled])');
      if (!focusables.length) { return; }
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
  }

  /* --- État demandé dans l'URL --------------------------------------------- */
  var params = new URL(window.location.href).searchParams;
  var wanted = params.get('marque');
  if (wanted && counts[wanted]) { marque = wanted; }
  var wantedBudget = Number(params.get('budget'));
  if (budget && wantedBudget >= pmin && wantedBudget <= Number(budget.max)) {
    budget.value = String(wantedBudget);
    plafond = wantedBudget;
    if (budgetValue) { budgetValue.textContent = fcfa(plafond); }
  }
  apply();
})();
