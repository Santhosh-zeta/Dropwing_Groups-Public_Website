<?php
/**
 * Contact form handler for Hostinger (PHP mail()).
 * No passwords live here. The recipient comes from, in order:
 *   1. the DROPWING_CONTACT_TO environment variable, or
 *   2. a file one level ABOVE public_html: contact-config.php returning ['to' => 'you@example.com'],
 *   3. otherwise the public company address below.
 */
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo json_encode(['ok' => false]); exit; }

$to = getenv('DROPWING_CONTACT_TO') ?: '';
$cfg = dirname(__DIR__, 2) . '/contact-config.php';
if (!$to && is_readable($cfg)) { $c = include $cfg; if (is_array($c) && !empty($c['to'])) $to = $c['to']; }
if (!$to) $to = 'dropwinggroups@gmail.com';

// Simple rate limit: 5 messages per IP per hour.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'x';
$rl = sys_get_temp_dir() . '/dw_contact_' . md5($ip);
$hits = array_filter(is_readable($rl) ? (array) json_decode((string) file_get_contents($rl), true) : [], fn($t) => $t > time() - 3600);
if (count($hits) >= 5) { http_response_code(429); echo json_encode(['ok' => false, 'error' => 'rate']); exit; }

$raw = file_get_contents('php://input');
$d = json_decode($raw ?: '[]', true) ?: [];
if (!empty($d['website'])) { echo json_encode(['ok' => true]); exit; } // honeypot

$clean = fn($v, $n = 2000) => trim(mb_substr(str_replace(["\r", "\0"], '', (string) $v), 0, $n));
$name = $clean($d['name'] ?? '', 120);
$email = filter_var($clean($d['email'] ?? '', 200), FILTER_VALIDATE_EMAIL);
$company = $clean($d['company'] ?? '', 160);
$phone = $clean($d['phone'] ?? '', 40);
$budget = $clean($d['budget'] ?? '', 80);
$message = $clean($d['message'] ?? '', 5000);
$needs = is_array($d['needs'] ?? null) ? implode(', ', array_map(fn($x) => $clean($x, 60), $d['needs'])) : '';

if (!$name || !$email || !$message) { http_response_code(422); echo json_encode(['ok' => false, 'error' => 'fields']); exit; }

$subject = 'New enquiry: ' . preg_replace('/[\r\n]+/', ' ', $name) . ($company ? ' (' . preg_replace('/[\r\n]+/', ' ', $company) . ')' : '');
$body = "Name: $name\nCompany: $company\nEmail: $email\nPhone/WhatsApp: $phone\nNeeds: $needs\nBudget: $budget\n\n$message\n\n--\nSent from dropwinggroups.com/contact\n";
$headers = [
  'From: Dropwing Groups Website <noreply@dropwinggroups.com>',
  'Reply-To: ' . $email,
  'Content-Type: text/plain; charset=UTF-8',
];

$ok = @mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers));
if ($ok) { $hits[] = time(); @file_put_contents($rl, json_encode(array_values($hits))); }
http_response_code($ok ? 200 : 500);
echo json_encode(['ok' => (bool) $ok]);
