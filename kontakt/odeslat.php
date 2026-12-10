<?php
// Odeslání kontaktního formuláře e-mailem Michaele. Žádná hesla ani klíče v kódu.
$komu = 'michaela@michaelahajdokova.cz';
$od   = 'web@michaelahajdokova.cz';

function presmeruj($kam) { header('Location: ' . $kam, true, 303); exit; }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { presmeruj('./'); }

// Past na roboty: skryté pole musí zůstat prázdné.
if (!empty($_POST['web'])) { presmeruj('odeslano/'); }

$jmeno  = trim((string)($_POST['jmeno'] ?? ''));
$email  = trim((string)($_POST['email'] ?? ''));
$zprava = trim((string)($_POST['zprava'] ?? ''));
$telefon = trim(str_replace(["\r", "\n"], ' ', (string)($_POST['telefon'] ?? '')));
$adresaWebu = trim(str_replace(["\r", "\n"], ' ', (string)($_POST['adresa_webu'] ?? '')));

$jmeno = str_replace(["\r", "\n"], ' ', $jmeno);
if ($jmeno === '' || $zprava === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)
    || mb_strlen($jmeno) > 200 || mb_strlen($telefon) > 40 || mb_strlen($adresaWebu) > 300 || mb_strlen($zprava) > 10000) {
    presmeruj('chyba/');
}

$predmet = '=?UTF-8?B?' . base64_encode('Zpráva z webu od ' . $jmeno) . '?=';
$telo = "Jméno: $jmeno\nE-mail: $email\nTelefon: " . ($telefon !== '' ? $telefon : 'nevyplněn') . "\nWeb: " . ($adresaWebu !== '' ? $adresaWebu : 'nevyplněn') . "\n\n$zprava\n";
$hlavicky = "From: Web michaelahajdokova.cz <$od>\r\n"
          . "Reply-To: $email\r\n"
          . "MIME-Version: 1.0\r\n"
          . "Content-Type: text/plain; charset=UTF-8\r\n"
          . "Content-Transfer-Encoding: 8bit\r\n";

$ok = mail($komu, $predmet, $telo, $hlavicky, '-f' . $od);
presmeruj($ok ? 'odeslano/' : 'chyba/');
