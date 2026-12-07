# Delta Motors — site vitrine

Site statique (HTML/CSS/JS, sans build) pour le concessionnaire Delta Motors à Cotonou,
accompagné d'une fonction serverless qui reçoit les formulaires de contact.

## Structure

```
index.html            page d'accueil
contact.html          page contact
api/send-mail.js      fonction serverless : réception des formulaires
assets/               css, js, images, vidéos, données du catalogue
vercel.json           URLs propres, redirections, en-têtes de cache
scripts/ tests/       outils de conception, non déployés (.vercelignore)
```

## Déploiement sur Vercel

Aucune étape de build : importer le dépôt sur Vercel, framework « Other »,
répertoire racine `./`, puis déployer.

### Variables d'environnement

Le formulaire passe par [Resend](https://resend.com). Dans Vercel →
Settings → Environment Variables :

| Variable | Obligatoire | Valeur |
| --- | --- | --- |
| `RESEND_API_KEY` | oui | la clé API Resend |
| `MAIL_TO` | non | destinataire, défaut `contact@deltamotors-benin.com` |
| `MAIL_FROM` | non | expéditeur sur un domaine vérifié chez Resend, défaut `Site Delta Motors <site@deltamotors-benin.com>` |

Sans `RESEND_API_KEY` le site s'affiche normalement, mais l'envoi du formulaire
renvoie une erreur et le message est écrit dans les logs de la fonction.

Le domaine de `MAIL_FROM` doit être vérifié dans Resend, sinon l'API refuse l'envoi.

## Développement local

```sh
npx vercel dev
```

Le site est alors servi sur `http://localhost:3000` avec les URLs propres
(`/contact`) et la route `/api/send-mail` active.

## Notes de migration

Le site tournait auparavant sur Apache + PHP :

- `.htaccess` → remplacé par `cleanUrls` dans `vercel.json` ;
- `send-mail.php` (fonction `mail()`) → `api/send-mail.js`, Vercel n'exécute pas PHP ;
- les formulaires postent désormais vers `/api/send-mail` en `x-www-form-urlencoded`,
  et les liens internes utilisent les URLs propres (`/`, `/contact`).
