<?php
// Traitement du formulaire de devis VAECO. Validation côté serveur + anti-spam (pot de miel, délai, limite par IP).
// Aucun secret dans le front-end : l'adresse de réception reste ici, côté serveur.
declare(strict_types=1);
ini_set('display_errors', '0'); // un avertissement affiché casserait la redirection

const TO = 'contact@vaeco.fr';
const FROM = 'site@vaeco.fr';          // doit être une adresse du domaine vaeco.fr (SPF/DKIM)
const MIN_SECONDS = 3;                 // un humain met plus de 3 s à remplir le formulaire
const MAX_PER_HOUR = 5;                // envois max. par IP et par heure

function back(string $code): void {  // void : compatible PHP 7.4+
    header('Location: /contact/?erreur=' . $code . '#devis', true, 303);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: /contact/', true, 303); exit; }

$field = fn(string $k, int $max = 200): string =>
    mb_substr(trim(str_replace(["\r", "\n", "\0"], ' ', (string)($_POST[$k] ?? ''))), 0, $max);

// 1. Anti-spam : champ caché rempli, envoi trop rapide ou horodatage absent
$ts = (int)($_POST['ts'] ?? 0) / 1000;
if ($field('site_web') !== '' || $ts <= 0 || time() - $ts < MIN_SECONDS) back('spam');

// 2. Limite par IP (fichier hors du site public si possible : voir .htaccess qui bloque /data)
$dir = __DIR__ . '/data';
if (!is_dir($dir)) { @mkdir($dir, 0700, true); @file_put_contents($dir . '/.htaccess', "Require all denied\n"); }
$file = $dir . '/rate-' . hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . date('YmdH')) . '.txt';
$count = is_file($file) ? (int)file_get_contents($file) : 0;
if ($count >= MAX_PER_HOUR) back('spam');
@file_put_contents($file, (string)($count + 1), LOCK_EX);
foreach (glob($dir . '/rate-*.txt') ?: [] as $f) if (filemtime($f) < time() - 7200) @unlink($f);

// 3. Validation (mêmes règles que le navigateur)
$nom = $field('nom', 120);
$tel = $field('telephone', 30);
$email = $field('email', 160);
$services = ['Transport Routier', 'Location De Benne', 'Ampirole Bras De Grue'];
$deps = ['', 'Paris', 'Hauts-de-Seine', 'Seine-Saint-Denis', "Val-d'Oise", 'Yvelines', 'Val-de-Marne', 'Seine-et-Marne', 'Autre'];
$service = $field('service', 60);
$dep = $field('dep', 60);
$message = mb_substr(trim(str_replace("\0", '', (string)($_POST['message'] ?? ''))), 0, 3000);

$ok = mb_strlen($nom) >= 2
    && preg_match('/^(?:\+33\s?|0)[1-9](?:[\s.-]?\d{2}){4}$/', $tel)
    && ($email === '' || filter_var($email, FILTER_VALIDATE_EMAIL))
    && in_array($service, $services, true)
    && in_array($dep, $deps, true)
    && isset($_POST['rgpd']);
if (!$ok) back('champs');
if (preg_match_all('#https?://#i', $message) > 2) back('spam');

// 4. Envoi (en-têtes sans donnée utilisateur, sauf Reply-To validé)
$body = "Nouvelle demande de devis depuis vaeco.fr\n\n"
      . "Nom : $nom\nTéléphone : $tel\nE-mail : " . ($email ?: '—') . "\n"
      . "Service : $service\nDépartement : " . ($dep ?: '—') . "\n\nMessage :\n$message\n";
$headers = ['From' => 'VAECO site <' . FROM . '>', 'Content-Type' => 'text/plain; charset=UTF-8'];
if ($email !== '') $headers['Reply-To'] = $email;

if (!mail(TO, '=?UTF-8?B?' . base64_encode("Demande de devis : $service") . '?=', $body, $headers, '-f' . FROM)) back('spam');  // -f : expéditeur réel = vaeco.fr (SPF)
header('Location: /merci/', true, 303);
