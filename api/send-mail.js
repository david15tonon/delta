/**
 * Delta Motors — réception des formulaires de contact (accueil et page contact).
 * Remplace l'ancien send-mail.php : Vercel n'exécute pas PHP.
 * Répond en JSON aux envois JavaScript, et redirige proprement si JS est absent.
 *
 * Variables d'environnement attendues sur Vercel :
 *   RESEND_API_KEY  — clé API Resend (https://resend.com), obligatoire
 *   MAIL_TO         — destinataire   (défaut : contact@deltamotors-benin.com)
 *   MAIL_FROM       — expéditeur sur un domaine vérifié chez Resend
 *                     (défaut : Site Delta Motors <site@deltamotors-benin.com>)
 */

const DESTINATAIRE = process.env.MAIL_TO || 'contact@deltamotors-benin.com';
const EXPEDITEUR = process.env.MAIL_FROM || 'Site Delta Motors <site@deltamotors-benin.com>';

/** Vrai si la requête vient du JavaScript du site. */
function veutDuJson(req) {
  const entete = req.headers['x-requested-with'] || '';
  const accept = req.headers['accept'] || '';
  return entete !== '' || accept.includes('application/json');
}

/** Nettoie une valeur postée : trim, suppression des sauts de ligne d'en-tête. */
function champ(corps, nom, longueurMax = 500) {
  const brut = corps && corps[nom] != null ? String(corps[nom]) : '';
  return brut.trim().replace(/[\r\n]|%0a|%0d/gi, ' ').slice(0, longueurMax);
}

/** Lit le corps de la requête, qu'il soit urlencodé ou JSON. */
async function lireCorps(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body); }
    catch { return Object.fromEntries(new URLSearchParams(req.body)); }
  }
  let brut = '';
  for await (const morceau of req) brut += morceau;
  if (!brut) return {};
  try { return JSON.parse(brut); }
  catch { return Object.fromEntries(new URLSearchParams(brut)); }
}

/** Termine la requête : JSON pour le JS, redirection pour un envoi sans JS. */
function repondre(req, res, corps, ok, erreur = '', code = 200) {
  if (veutDuJson(req)) {
    res.status(code).json({ ok, error: erreur });
    return;
  }
  let retour = champ(corps, 'retour', 60);
  if (retour === '' || !/^\/[a-z0-9_\-/]*$/i.test(retour)) retour = '/contact';
  res.writeHead(303, { Location: retour + '?envoi=' + (ok ? 'ok' : 'erreur') + '#formulaire' });
  res.end();
}

function estEmail(valeur) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valeur);
}

module.exports = async function handler(req, res) {
  const corps = await lireCorps(req);

  if (req.method !== 'POST') {
    return repondre(req, res, corps, false, 'Méthode non autorisée.', 405);
  }

  // Pot de miel : un robot remplit ce champ invisible, un humain jamais.
  if (champ(corps, 'site') !== '') {
    return repondre(req, res, corps, true);
  }

  const nom = champ(corps, 'nom', 120);
  const email = champ(corps, 'email', 180);
  const telephone = champ(corps, 'telephone', 40);
  let sujet = champ(corps, 'sujet', 140);
  let message = String(corps.message || '').trim().slice(0, 5000);
  const rappel = champ(corps, 'type', 20) === 'rappel';

  if (rappel) {
    // la barre à trois cellules : un nom et un téléphone suffisent
    if (nom === '' || telephone === '') {
      return repondre(req, res, corps, false, 'Indiquez votre nom et votre téléphone.', 422);
    }
    if (sujet === '') sujet = 'Demande de rappel';
    if (message === '') message = 'Demande de rappel déposée depuis le site.';
  } else if (nom === '' || message === '' || !estEmail(email)) {
    return repondre(req, res, corps, false, 'Nom, adresse e-mail valide et message sont nécessaires.', 422);
  }

  const objet = 'Site Delta Motors — ' + (sujet !== '' ? sujet : 'nouveau message');
  const texte = [
    'Nom : ' + nom,
    'E-mail : ' + (email || 'non communiqué'),
    'Téléphone : ' + (telephone !== '' ? telephone : 'non communiqué'),
    'Sujet : ' + (sujet !== '' ? sujet : 'non précisé'),
    'Page : ' + champ(corps, 'retour', 60),
    '',
    'Message :',
    message,
    '',
  ].join('\n');

  if (!process.env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY absente : impossible d’envoyer le message.\n' + texte);
    return repondre(req, res, corps, false, "L'envoi n'a pas abouti côté serveur.", 500);
  }

  try {
    const reponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + process.env.RESEND_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: EXPEDITEUR,
        to: [DESTINATAIRE],
        subject: objet,
        text: texte,
        reply_to: estEmail(email) ? nom + ' <' + email + '>' : DESTINATAIRE,
      }),
    });

    if (!reponse.ok) {
      console.error('Resend a refusé l’envoi :', reponse.status, await reponse.text());
      return repondre(req, res, corps, false, "L'envoi n'a pas abouti côté serveur.", 500);
    }
  } catch (erreur) {
    console.error('Envoi impossible :', erreur);
    return repondre(req, res, corps, false, "L'envoi n'a pas abouti côté serveur.", 500);
  }

  return repondre(req, res, corps, true);
};
