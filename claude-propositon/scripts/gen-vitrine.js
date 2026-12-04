/* Regénère la vitrine de l'entête depuis assets/data/vehicles.js.
 * Les prix et l'état affichés dans le défilé viennent de la même source que le
 * catalogue : ils ne peuvent pas diverger. Lancer : node scripts/gen-vitrine.js */
const fs = require('fs');
const { execFileSync } = require('child_process');
const path = require('path');
const racine = path.join(__dirname, '..');
process.chdir(racine);
global.window = {};
require(path.join(racine, 'assets/data/vehicles.js'));
const byId = Object.fromEntries(window.DELTA_VEHICLES.map(v => [v.id, v]));

// Du haut de gamme au plus accessible : le défilé raconte l'étendue du parc.
const VITRINE = ['haval-tank500', 'exeed-rx', 'haval-h9', 'gw-poer', 'kaiyi-x3-middle'];

const nf = new Intl.NumberFormat('fr-FR');
const fcfa = n => nf.format(n) + ' FCFA';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const slides = VITRINE.map((id, i) => {
  const v = byId[id];
  if (!v) { throw new Error('véhicule absent de vehicles.js : ' + id); }
  if (!v.sheet) { throw new Error('véhicule sans photo dans la vitrine : ' + id); }
  const src = 'assets/img/parc/' + path.basename(v.sheet);   // recadrage serré : le véhicule remplit le cadre
  // dimensions réelles du fichier servi, pas celles du jeu grille/ noté dans vehicles.js
  const [pw, ph] = execFileSync('magick', [src, '-format', '%w %h', 'info:']).toString().split(' ');
  const charge = i === 0 ? 'fetchpriority="high"' : 'loading="lazy"';
  return `          <button type="button" class="showcase__slide${i === 0 ? ' is-shown' : ''}" id="vitrine-${i + 1}" data-vehicle="${esc(v.id)}" aria-label="Ouvrir la fiche : ${esc(v.title)}"${i === 0 ? '' : ' tabindex="-1"'}>
            <span class="showcase__car"><picture><source type="image/webp" srcset="${esc(src.replace(/\.jpg$/, '.webp'))}"><img src="${esc(src)}" alt="" width="${pw}" height="${ph}" ${charge}></picture></span>
            <span class="showcase__shadow" aria-hidden="true"></span>
            <span class="showcase__tag"><b>${fcfa(v.price)}</b><span>${esc(v.title)} · ${esc(v.statusLabel)}</span></span>
            <span class="showcase__open">Voir la fiche</span>
          </button>`;
}).join('\n');

const bloc = `      <div class="showcase" data-showcase>
        <div class="showcase__stage">
${slides}
        </div>
        <!-- L'horloge du defile : invisible, elle ne sert qu'a porter la duree du
             palier. C'est la fin de son animation qui appelle le vehicule suivant,
             et la mettre en pause suffit donc a arreter le defile. -->
        <span class="showcase__clock" aria-hidden="true"></span>
      </div>`;

let html = fs.readFileSync('index.html', 'utf8');
const debut = html.indexOf('      <div class="showcase" data-showcase>');
const marque = '\n    </div>\n\n    <ul class="hero__facts">';
const fin = html.indexOf(marque, debut);
if (debut < 0 || fin < 0) { throw new Error('bornes de la vitrine introuvables'); }
fs.writeFileSync('index.html', html.slice(0, debut) + bloc + html.slice(fin));
console.log('vitrine régénérée :', VITRINE.length, 'véhicules —', VITRINE.join(', '));
