const fs = require('fs');
const path = '/home/fr3n3t/Documents/.workspace/delta-motors/claude-propositon';
process.chdir(path);
global.window = {};
require(path + '/assets/data/vehicles.js');
const V = window.DELTA_VEHICLES;

const WA = '2290196117324';
const nf = new Intl.NumberFormat('fr-FR');
const fcfa = n => nf.format(n) + ' FCFA';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const wa = txt => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(txt);

function card(v) {
  const hasPhoto = !!v.sheet && fs.existsSync(v.sheet);
  const flag = `<span class="sheet__flag sheet__flag--${v.status}">${esc(v.statusLabel)}</span>`;

  let frame;
  if (hasPhoto) {
    frame =
`        <div class="sheet__frame">
          <picture><source type="image/webp" srcset="${esc(v.sheet.replace(/\.jpg$/, '.webp'))}"><img src="${esc(v.sheet)}" alt="${esc(v.title)}" width="${v.w}" height="${v.h}" loading="lazy" decoding="async" data-fallback="assets/img/vehicules/_placeholder.svg"></picture>
          ${flag}
        </div>`;
  } else {
    const specs = (v.tags || []).slice(0, 2).map(t => `<li>${esc(t)}</li>`).join('');
    // la pastille d'abord : dans la tuile d'attente elle est dans le flux,
    // et doit se lire en haut comme sur les cartes à photo
    frame =
`        <div class="sheet__frame sheet__frame--await">
          ${flag}
          <ul class="await__specs">${specs}</ul>
          <p class="await__note">Photos sur demande</p>
        </div>`;
  }

  const waText = hasPhoto
    ? `Bonjour Delta Motors, je souhaite des informations sur le ${v.title} (${fcfa(v.price)}).`
    : `Bonjour Delta Motors, pouvez-vous m'envoyer les photos du ${v.title} (${fcfa(v.price)}) ?`;
  const waLabel = 'WhatsApp';

  return `      <article class="sheet__item enter" data-vehicle="${esc(v.id)}" data-brand="${esc(v.brand)}" data-price="${v.price}">
${frame}
        <div class="sheet__body">
          <p class="sheet__brand">${esc(v.brandLabel)}</p>
          <h3 class="sheet__title">${esc(v.title)}</h3>
          <p class="sheet__price">${fcfa(v.price)}</p>
        </div>
        <div class="sheet__actions">
          <a class="sheet__wa" href="${esc(wa(waText))}" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-whatsapp"></use></svg>${waLabel}<span class="visually-hidden"> : ${esc(v.title)}</span></a>
          <button type="button" class="sheet__more">Voir la fiche<span class="visually-hidden"> : ${esc(v.title)}</span></button>
        </div>
      </article>`;
}

const sheet = `      <div class="sheet" id="sheet">\n` + V.map(card).join('\n') + `\n      </div>`;


let html = fs.readFileSync('index.html', 'utf8');
const start = html.indexOf('      <div class="sheet" id="sheet">');
const endMark = '\n\n      <div class="sheet-empty"';
const end = html.indexOf(endMark, start);
if (start < 0 || end < 0) { throw new Error('bornes de la planche introuvables'); }
html = html.slice(0, start) + sheet + html.slice(end);

fs.writeFileSync('index.html', html);
console.log('cartes générées :', V.length, '| sans photo :', V.filter(v => !v.sheet || !fs.existsSync(v.sheet)).length);
