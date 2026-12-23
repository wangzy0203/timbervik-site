<?php
declare(strict_types=1);

/**
 * TIMBERVIK Wood Processing Machinery — Direct B2B Engineering Inquiry Endpoint
 * Accepts POST (JSON or form-encoded), enforces honeypot, IP rate limit,
 * input validation, CR/LF header sanitization, off-webroot JSONL archiving,
 * and UTF-8 mail() dispatch to sales@timbervik.com.
 */

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');

function tv_respond(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function tv_clean_header(string $value, int $maxLen = 200): string
{
    $clean = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value);
    $clean = trim(preg_replace('/\s+/u', ' ', (string) $clean));
    if (function_exists('mb_substr')) {
        return mb_substr($clean, 0, $maxLen, 'UTF-8');
    }
    return substr($clean, 0, $maxLen);
}

function tv_clean_text(string $value, int $maxLen = 4000): string
{
    $clean = str_replace(["\r\n", "\r"], "\n", $value);
    $clean = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]+/u', '', $clean);
    $clean = trim((string) $clean);
    if (function_exists('mb_substr')) {
        return mb_substr($clean, 0, $maxLen, 'UTF-8');
    }
    return substr($clean, 0, $maxLen);
}

function tv_client_ip(): string
{
    $candidates = [];
    if (!empty($_SERVER['HTTP_CF_CONNECTING_IP'])) {
        $candidates[] = (string) $_SERVER['HTTP_CF_CONNECTING_IP'];
    }
    if (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
        $parts = explode(',', (string) $_SERVER['HTTP_X_FORWARDED_FOR']);
        if (!empty($parts[0])) {
            $candidates[] = trim($parts[0]);
        }
    }
    if (!empty($_SERVER['REMOTE_ADDR'])) {
        $candidates[] = (string) $_SERVER['REMOTE_ADDR'];
    }
    foreach ($candidates as $ip) {
        if (filter_var($ip, FILTER_VALIDATE_IP)) {
            return $ip;
        }
    }
    return '0.0.0.0';
}

function tv_check_rate_limit(string $ip): array
{
    $maxRequests = (int) (getenv('TIMBERVIK_RATE_LIMIT_MAX') ?: 5);
    $windowSec = (int) (getenv('TIMBERVIK_RATE_LIMIT_WINDOW') ?: 600);
    if ($maxRequests < 1) {
        $maxRequests = 5;
    }
    if ($windowSec < 10) {
        $windowSec = 600;
    }

    $rateFile = getenv('TIMBERVIK_RATE_LIMIT_FILE');
    if (!$rateFile) {
        $rateFile = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'timbervik-rfq-ratelimit.json';
    }

    $now = time();
    $allowed = true;
    $retryAfter = 0;

    $fp = @fopen($rateFile, 'c+');
    if ($fp === false) {
        return ['allowed' => true, 'retry_after' => 0];
    }

    if (flock($fp, LOCK_EX)) {
        $raw = stream_get_contents($fp);
        $data = is_string($raw) && $raw !== '' ? json_decode($raw, true) : [];
        if (!is_array($data)) {
            $data = [];
        }

        // Prune expired buckets
        foreach ($data as $k => $timestamps) {
            if (!is_array($timestamps)) {
                unset($data[$k]);
                continue;
            }
            $fresh = array_values(array_filter($timestamps, static fn($ts) => is_int($ts) && ($now - $ts) < $windowSec));
            if (empty($fresh)) {
                unset($data[$k]);
            } else {
                $data[$k] = $fresh;
            }
        }

        $ipKey = hash('sha256', $ip);
        $bucket = $data[$ipKey] ?? [];
        if (count($bucket) >= $maxRequests) {
            $allowed = false;
            $oldest = (int) min($bucket);
            $retryAfter = max(1, $windowSec - ($now - $oldest));
        } else {
            $bucket[] = $now;
            $data[$ipKey] = $bucket;
        }

        rewind($fp);
        ftruncate($fp, 0);
        fwrite($fp, json_encode($data, JSON_UNESCAPED_SLASHES));
        fflush($fp);
        flock($fp, LOCK_UN);
    }
    fclose($fp);

    return ['allowed' => $allowed, 'retry_after' => $retryAfter];
}

function tv_write_jsonl(array $record): bool
{
    $line = json_encode($record, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n";
    if (!is_string($line)) {
        return false;
    }

    // 1. Explicit test override via server environment variable (never HTTP input)
    $envLog = getenv('TIMBERVIK_LOG_FILE');
    if (is_string($envLog) && $envLog !== '') {
        $dir = dirname($envLog);
        if (!is_dir($dir)) {
            @mkdir($dir, 0750, true);
        }
        return @file_put_contents($envLog, $line, FILE_APPEND | LOCK_EX) !== false;
    }

    // 2. Primary off-webroot archive: two levels above /public_html/api/
    $primaryFile = dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . 'timbervik-inquiries.log';
    $primaryDir = dirname($primaryFile);
    if (is_dir($primaryDir) && is_writable($primaryDir)) {
        if (@file_put_contents($primaryFile, $line, FILE_APPEND | LOCK_EX) !== false) {
            return true;
        }
    }

    // 3. Fallback restricted directory with explicit Require all denied .htaccess
    $fallbackDir = __DIR__ . DIRECTORY_SEPARATOR . '.timbervik-private';
    if (!is_dir($fallbackDir)) {
        @mkdir($fallbackDir, 0750, true);
    }
    $htaccessPath = $fallbackDir . DIRECTORY_SEPARATOR . '.htaccess';
    if (!file_exists($htaccessPath)) {
        @file_put_contents(
            $htaccessPath,
            "Require all denied\n<IfModule !mod_authz_core.c>\n  Order allow,deny\n  Deny from all\n</IfModule>\n"
        );
    }
    $indexGuard = $fallbackDir . DIRECTORY_SEPARATOR . 'index.php';
    if (!file_exists($indexGuard)) {
        @file_put_contents($indexGuard, "<?php http_response_code(403); exit;\n");
    }
    $fallbackFile = $fallbackDir . DIRECTORY_SEPARATOR . 'timbervik-inquiries.log';
    return @file_put_contents($fallbackFile, $line, FILE_APPEND | LOCK_EX) !== false;
}

function tv_messages(string $lang): array
{
    if ($lang === 'de') {
        return [
            'ok' => 'Vielen Dank. Ihre Anfrage wurde im Werk erfasst. Unser Export-Ingenieurteam meldet sich innerhalb von 24–48 Stunden.',
            'validation' => 'Bitte geben Sie Ihren Namen, eine gültige E-Mail-Adresse sowie Land/Zielhafen an.',
            'rate_limit' => 'Zu viele Anfragen von dieser IP-Adresse. Bitte warten Sie einige Minuten oder schreiben Sie an sales@timbervik.com.',
            'server_err' => 'Die Anfrage konnte derzeit nicht gespeichert werden. Bitte nutzen Sie den Direktversand per WhatsApp oder E-Mail.',
        ];
    }
    if ($lang === 'ru') {
        return [
            'ok' => 'Спасибо. Ваш запрос зарегистрирован на заводе. Инженеры экспортного отдела ответят в течение 24–48 часов.',
            'validation' => 'Пожалуйста, укажите имя, корректный e-mail и страну/пункт доставки.',
            'rate_limit' => 'Слишком много запросов с этого IP-адреса. Повторите попытку позже или напишите на sales@timbervik.com.',
            'server_err' => 'Не удалось сохранить запрос на сервере. Воспользуйтесь прямой отправкой через WhatsApp или E-Mail ниже.',
        ];
    }
    return [
        'ok' => 'Thank you. Your inquiry has been received by our export engineering desk. We respond within 24–48 hours.',
        'validation' => 'Please provide your name, a valid email address, and country or destination port.',
        'rate_limit' => 'Too many inquiry requests from this IP address. Please wait a few minutes or email sales@timbervik.com.',
        'server_err' => 'Unable to archive your inquiry right now. Please use the direct WhatsApp or Email buttons below.',
    ];
}

// 1. Method enforcement
$method = strtoupper((string) ($_SERVER['REQUEST_METHOD'] ?? 'GET'));
if ($method !== 'POST') {
    header('Allow: POST');
    tv_respond(405, [
        'ok' => false,
        'error' => 'Method Not Allowed',
        'message' => 'Only POST requests are accepted.',
    ]);
}

// 2. Parse payload (JSON or form-encoded)
$contentType = strtolower((string) ($_SERVER['CONTENT_TYPE'] ?? ''));
$rawInput = file_get_contents('php://input');
if (!is_string($rawInput)) {
    $rawInput = '';
}
if (strlen($rawInput) > 65536) {
    tv_respond(413, [
        'ok' => false,
        'error' => 'Payload Too Large',
        'message' => 'Inquiry payload exceeds size limit.',
    ]);
}

$input = [];
if (str_contains($contentType, 'application/json') || (empty($_POST) && str_starts_with(ltrim($rawInput), '{'))) {
    $decoded = json_decode($rawInput, true);
    if (!is_array($decoded)) {
        tv_respond(400, [
            'ok' => false,
            'error' => 'Invalid JSON',
            'message' => 'Malformed JSON payload.',
        ]);
    }
    $input = $decoded;
} else {
    $input = $_POST;
}

$langRaw = strtolower(tv_clean_header((string) ($input['lang'] ?? 'en'), 8));
$lang = in_array($langRaw, ['en', 'de', 'ru'], true) ? $langRaw : 'en';
$msgs = tv_messages($lang);

// 3. Honeypot anti-spam check
$honeypot = trim((string) ($input['website'] ?? $input['hp_field'] ?? ''));
if ($honeypot !== '') {
    tv_respond(400, [
        'ok' => false,
        'error' => 'Invalid submission',
        'message' => 'Invalid inquiry submission.',
    ]);
}

// 4. File-locked IP rate limiting
$clientIp = tv_client_ip();
$rate = tv_check_rate_limit($clientIp);
if (!$rate['allowed']) {
    header('Retry-After: ' . (string) $rate['retry_after']);
    tv_respond(429, [
        'ok' => false,
        'error' => 'Too Many Requests',
        'message' => $msgs['rate_limit'],
    ]);
}

// 5. Sanitize fields (prevent CR/LF header injection)
$name = tv_clean_header((string) ($input['name'] ?? ''), 120);
$company = tv_clean_header((string) ($input['company'] ?? ''), 160);
$emailRaw = (string) ($input['email'] ?? '');
$email = tv_clean_header($emailRaw, 180);
$phone = tv_clean_header((string) ($input['phone'] ?? ''), 60);
$country = tv_clean_header((string) ($input['country'] ?? ''), 160);
$role = tv_clean_header((string) ($input['role'] ?? ''), 120);
$series = tv_clean_header((string) ($input['series'] ?? ''), 100);
$model = tv_clean_header((string) ($input['model'] ?? ''), 100);
$power = tv_clean_header((string) ($input['power'] ?? ''), 120);
$material = tv_clean_header((string) ($input['material'] ?? ''), 240);
$output = tv_clean_header((string) ($input['output'] ?? ''), 240);
$notes = tv_clean_text((string) ($input['notes'] ?? ''), 3000);
$page = tv_clean_header((string) ($input['page'] ?? '/contact/'), 200);

// Reject CR/LF attempts explicitly if injected into email address
$hasHeaderInjection = preg_match('/[\r\n]/', $emailRaw) === 1;
$emailValid = !$hasHeaderInjection && filter_var($email, FILTER_VALIDATE_EMAIL) !== false;

$missing = [];
if ($name === '') {
    $missing[] = 'name';
}
if (!$emailValid) {
    $missing[] = 'email';
}
if ($country === '' && $phone === '' && $material === '' && $notes === '') {
    $missing[] = 'country';
}

if (!empty($missing)) {
    tv_respond(422, [
        'ok' => false,
        'error' => 'Validation Failed',
        'fields' => $missing,
        'message' => $msgs['validation'],
    ]);
}

// 6. Generate receipt ID and archive to off-webroot JSONL log FIRST
try {
    $rand = strtoupper(bin2hex(random_bytes(3)));
} catch (Throwable $e) {
    $rand = strtoupper(substr(md5(uniqid('tv', true)), 0, 6));
}
$receiptId = 'TV-' . gmdate('Ymd') . '-' . $rand;
$timestampUtc = gmdate('Y-m-d\TH:i:s\Z');

$record = [
    'id' => $receiptId,
    'timestamp_utc' => $timestampUtc,
    'brand' => 'TIMBERVIK',
    'lang' => $lang,
    'page' => $page,
    'ip' => $clientIp,
    'name' => $name,
    'company' => $company,
    'email' => $email,
    'phone' => $phone,
    'country' => $country,
    'role' => $role,
    'series' => $series,
    'model' => $model,
    'power' => $power,
    'material' => $material,
    'output' => $output,
    'notes' => $notes,
    'user_agent' => tv_clean_header((string) ($_SERVER['HTTP_USER_AGENT'] ?? ''), 240),
];

$logged = tv_write_jsonl($record);

// 7. Dispatch UTF-8 email via Hostinger PHP mail()
$to = 'sales@timbervik.com';
$subjectPlain = sprintf(
    '[TIMBERVIK RFQ %s] %s | %s (%s)',
    $receiptId,
    $series !== '' ? $series : 'General Inquiry',
    $country !== '' ? $country : $name,
    strtoupper($lang)
);
$subjectEncoded = '=?UTF-8?B?' . base64_encode($subjectPlain) . '?=';

$bodyLines = [
    'TIMBERVIK Wood Processing Machinery — New Website RFQ',
    '=====================================================',
    'Receipt ID: ' . $receiptId,
    'Submitted (UTC): ' . $timestampUtc,
    'Language / Page: ' . strtoupper($lang) . ' (' . $page . ')',
    '-----------------------------------------------------',
    'Name: ' . $name,
    'Company: ' . ($company !== '' ? $company : '-'),
    'Email: ' . $email,
    'Phone / WhatsApp: ' . ($phone !== '' ? $phone : '-'),
    'Country / Port: ' . ($country !== '' ? $country : '-'),
    'Customer Role: ' . ($role !== '' ? $role : '-'),
    '-----------------------------------------------------',
    'Series of Interest: ' . ($series !== '' ? $series : '-'),
    'Model / Build: ' . ($model !== '' ? $model : '-'),
    'Power / Emissions: ' . ($power !== '' ? $power : '-'),
    'Raw Material / Max Dia.: ' . ($material !== '' ? $material : '-'),
    'Target Size / Capacity: ' . ($output !== '' ? $output : '-'),
    '-----------------------------------------------------',
    "Project Notes:\n" . ($notes !== '' ? $notes : '-'),
];
$mailBody = implode("\n", $bodyLines) . "\n";

$headers = [
    'From: TIMBERVIK Website <no-reply@timbervik.com>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: TIMBERVIK-RFQ-PHP',
];

$disableMail = getenv('TIMBERVIK_DISABLE_MAIL') === '1';
$mailed = false;
if ($disableMail) {
    $mailed = false;
} elseif (function_exists('mail')) {
    $mailed = @mail($to, $subjectEncoded, $mailBody, implode("\r\n", $headers));
}

if (!$logged && !$mailed) {
    tv_respond(500, [
        'ok' => false,
        'id' => $receiptId,
        'logged' => false,
        'mailed' => false,
        'message' => $msgs['server_err'],
    ]);
}

tv_respond(200, [
    'ok' => true,
    'id' => $receiptId,
    'logged' => $logged,
    'mailed' => $mailed,
    'message' => $msgs['ok'],
]);
