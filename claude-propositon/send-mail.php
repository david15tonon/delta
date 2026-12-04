<?php
/**
 * Delta Motors — réception des formulaires de contact (accueil et page contact).
 * Répond en JSON aux envois JavaScript, et redirige proprement si JS est absent.
 */

declare(strict_types=1);

const DESTINATAIRE = 'contact@deltamotors-benin.com';
const EXPEDITEUR   = 'site@deltamotors-benin.com';

/** Vrai si la requête vient du JavaScript du site. */
function veutDuJson(): bool
{
    $entete = $_SERVER['HTTP_X_REQUESTED_WITH'] ?? '';
    $accept = $_SERVER['HTTP_ACCEPT'] ?? '';
    return $entete !== '' || strpos($accept, 'application/json') !== false;
}

/** Termine la requête : JSON pour le JS, redirection pour un envoi sans JS. */
function repondre(bool $ok, string $erreur = '', int $code = 200): void
{
    if (veutDuJson()) {
        http_response_code($code);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'error' => $erreur], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $retour = $_POST['retour'] ?? 'contact.html';
    $retour = preg_match('#^[a-z0-9_\-]+\.html$#i', $retour) === 1 ? $retour : 'contact.html';
    header('Location: ' . $retour . '?envoi=' . ($ok ? 'ok' : 'erreur') . '#formulaire', true, 303);
    exit;
}

/** Nettoie une valeur postée : trim, suppression des sauts de ligne d'en-tête. */
function champ(string $nom, int $longueurMax = 500): string
{
    $valeur = trim((string) ($_POST[$nom] ?? ''));
    $valeur = str_replace(["\r", "\n", "%0a", "%0d"], ' ', $valeur);
    return mb_substr($valeur, 0, $longueurMax);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    repondre(false, 'Méthode non autorisée.', 405);
}

// Pot de miel : un robot remplit ce champ invisible, un humain jamais.
if (trim((string) ($_POST['site'] ?? '')) !== '') {
    repondre(true);
}

$nom       = champ('nom', 120);
$email     = champ('email', 180);
$telephone = champ('telephone', 40);
$sujet     = champ('sujet', 140);
$message   = trim((string) ($_POST['message'] ?? ''));
$message   = mb_substr($message, 0, 5000);
$rappel    = champ('type', 20) === 'rappel';

if ($rappel) {
    // la barre à trois cellules : un nom et un téléphone suffisent
    if ($nom === '' || $telephone === '') {
        repondre(false, 'Indiquez votre nom et votre téléphone.', 422);
    }
    if ($sujet === '')   { $sujet = 'Demande de rappel'; }
    if ($message === '') { $message = 'Demande de rappel déposée depuis le site.'; }
} elseif ($nom === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    repondre(false, 'Nom, adresse e-mail valide et message sont nécessaires.', 422);
}

$objet = 'Site Delta Motors — ' . ($sujet !== '' ? $sujet : 'nouveau message');

$corps = "Nom : {$nom}\n"
    . "E-mail : {$email}\n"
    . 'Téléphone : ' . ($telephone !== '' ? $telephone : 'non communiqué') . "\n"
    . 'Sujet : ' . ($sujet !== '' ? $sujet : 'non précisé') . "\n"
    . 'Page : ' . champ('retour', 60) . "\n\n"
    . "Message :\n{$message}\n";

$entetes = implode("\r\n", [
    'From: Site Delta Motors <' . EXPEDITEUR . '>',
    filter_var($email, FILTER_VALIDATE_EMAIL)
        ? 'Reply-To: ' . $nom . ' <' . $email . '>'
        : 'Reply-To: ' . DESTINATAIRE,
    'Content-Type: text/plain; charset=UTF-8',
    'MIME-Version: 1.0',
]);

$envoye = mail(DESTINATAIRE, '=?UTF-8?B?' . base64_encode($objet) . '?=', $corps, $entetes);

repondre($envoye, $envoye ? '' : "L'envoi n'a pas abouti côté serveur.", $envoye ? 200 : 500);
