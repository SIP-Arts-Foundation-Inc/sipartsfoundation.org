<?php
// Count aggregate webinar referrals only. Never accept or store personal details,
// cookies, user agents, IPs, referrers, registration data, or clinical-study activity.
declare(strict_types=1);
header('Referrer-Policy: no-referrer');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
const DESTINATION = 'https://lp.constantcontactpages.com/ev/reg/t2sh64y';
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST' || ($_POST['opportunity'] ?? '') !== 'webinar') {
    header('Location: /opportunities/', true, 303); exit;
}
$source = $_POST['source'] ?? 'direct';
$allowed = ['facebook','instagram','tiktok','linkedin','email','qr','direct','other'];
if (!is_string($source) || !in_array($source, $allowed, true)) { $source = 'other'; }
// Count only when a verified private directory outside the webroot is available.
try {
    $root = realpath((string)($_SERVER['DOCUMENT_ROOT'] ?? ''));
    $home = getenv('HOME') ?: '';
    if (function_exists('posix_getpwuid') && function_exists('posix_geteuid')) {
        $account = posix_getpwuid(posix_geteuid());
        if (is_array($account) && isset($account['dir'])) { $home = $account['dir']; }
    }
    $home = $home !== '' ? realpath($home) : false;
    if (!$root || !$home || $home === '/' || $root === $home || strncmp($root, $home . DIRECTORY_SEPARATOR, strlen($home . DIRECTORY_SEPARATOR)) !== 0) {
        throw new RuntimeException('Private data directory unavailable');
    }
    umask(0077);
    $dir = $home . '/.sip-opportunities-private';
    if (!is_dir($dir) && !@mkdir($dir, 0700, false) && !is_dir($dir)) { throw new RuntimeException('Unable to create directory'); }
    if (is_link($dir) || !is_dir($dir) || !is_writable($dir)) { throw new RuntimeException('Unsafe directory'); }
    $path = $dir . '/referrals.json';
    $lockPath = $dir . '/referrals.lock';
    if (is_link($path) || is_link($lockPath)) { throw new RuntimeException('Unsafe file'); }
    $lock = @fopen($lockPath, 'c');
    if (!$lock || !flock($lock, LOCK_EX)) { if (is_resource($lock)) fclose($lock); throw new RuntimeException('Counter unavailable'); }
    try {
        $counts = ['schema'=>1,'webinar'=>[]];
        if (is_file($path)) {
            $decoded = json_decode((string)file_get_contents($path), true);
            if (!is_array($decoded) || ($decoded['schema'] ?? null) !== 1 || !is_array($decoded['webinar'] ?? null)) { throw new RuntimeException('Invalid counter data'); }
            $counts = $decoded;
        }
        $counts['webinar'][$source] = (int)($counts['webinar'][$source] ?? 0) + 1;
        $temp = tempnam($dir, 'counts-');
        if (!$temp) { throw new RuntimeException('Counter unavailable'); }
        try {
            $json = json_encode($counts, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
            if ($json === false || file_put_contents($temp, $json . "\n") === false || !@rename($temp, $path)) { throw new RuntimeException('Counter write failed'); }
        } finally {
            if (is_file($temp)) { @unlink($temp); }
        }
    } finally { flock($lock, LOCK_UN); fclose($lock); }
} catch (Throwable $e) { error_log('SIP opportunities: aggregate counter unavailable.'); }
// Even if counter storage fails, never block families accessing registration.
header('Location: ' . DESTINATION, true, 303);
exit;
