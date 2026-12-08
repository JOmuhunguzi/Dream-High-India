<?php
/**
 * Dream High India — form handler
 * Receives the student enquiry and partner registration forms and emails them.
 *
 * Replies with JSON when called by js/main.js, and redirects to the
 * thank-you page when the browser posts the form directly (JavaScript off).
 */

declare(strict_types=1);

define('DHI_APP', true);
$config = require __DIR__ . '/config.php';

date_default_timezone_set('Africa/Kampala');
session_start();

$wantsJson = isset($_SERVER['HTTP_X_REQUESTED_WITH'])
    || (isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false);

function respond(bool $ok, string $message, int $status, bool $json, string $redirect = ''): void
{
    http_response_code($status);
    if ($json) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'message' => $message]);
    } elseif ($ok && $redirect !== '') {
        header('Location: ' . $redirect, true, 303);
    } else {
        header('Content-Type: text/html; charset=utf-8');
        echo '<p>' . htmlspecialchars($message, ENT_QUOTES, 'UTF-8') . '</p><p><a href="../index.html">Back to the website</a></p>';
    }
    exit;
}

/** Trim, strip control characters (stops email header injection) and cap length. */
function clean(string $key, int $max = 200): string
{
    $value = isset($_POST[$key]) && is_string($_POST[$key]) ? $_POST[$key] : '';
    $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $value) ?? '';
    return mb_substr(trim($value), 0, $max);
}

function oneLine(string $value): string
{
    return trim(preg_replace('/[\r\n]+/', ' ', $value) ?? '');
}

// ---- Only accept POST ----
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(false, 'Method not allowed.', 405, $wantsJson);
}

// ---- Spam checks ----
if (clean('website') !== '') {
    // Honeypot filled in: pretend success so bots learn nothing
    respond(true, 'Thank you! We will contact you soon.', 200, $wantsJson, $config['thank_you_page']);
}

$last = $_SESSION['dhi_last_submit'] ?? 0;
if (time() - $last < $config['min_seconds_between_submissions']) {
    respond(false, 'Please wait a moment before sending another message.', 429, $wantsJson);
}

// ---- Which form? ----
$formType = clean('form_type', 40);

$forms = [
    'student_enquiry' => [
        'subject' => 'New student enquiry',
        'fields'  => [
            'name'         => ['Full name', 120, true],
            'phone'        => ['Phone / WhatsApp', 40, true],
            'email'        => ['Email', 160, false],
            'country'      => ['Country', 80, false],
            'level'        => ['Level of study', 60, false],
            'destination'  => ['Preferred destination', 60, false],
            'course'       => ['Course of interest', 160, false],
            'source'       => ['Heard about us via', 60, false],
            'partner_code' => ['Partner name / code', 80, false],
            'message'      => ['Message', 2000, false],
        ],
    ],
    'partner_registration' => [
        'subject' => 'New recruitment partner registration',
        'fields'  => [
            'name'       => ['Full name', 120, true],
            'phone'      => ['Phone / WhatsApp', 40, true],
            'email'      => ['Email', 160, false],
            'country'    => ['Country', 80, false],
            'district'   => ['District / city', 80, false],
            'occupation' => ['Occupation', 120, false],
            'reach'      => ['How they would reach students', 2000, false],
            'agree'      => ['Accepted partner terms', 5, true],
        ],
    ],
];

if (!isset($forms[$formType])) {
    respond(false, 'Unknown form.', 400, $wantsJson);
}

// ---- Validate ----
$form = $forms[$formType];
$data = [];
foreach ($form['fields'] as $key => [$label, $max, $required]) {
    $data[$key] = clean($key, $max);
    if ($required && $data[$key] === '') {
        respond(false, 'Please fill in: ' . $label . '.', 422, $wantsJson);
    }
}

if ($data['email'] !== '' && !filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    respond(false, 'Please enter a valid email address.', 422, $wantsJson);
}
if (!preg_match('/^[0-9+()\-\s]{7,40}$/', $data['phone'])) {
    respond(false, 'Please enter a valid phone number.', 422, $wantsJson);
}

// ---- Build the email ----
$lines = [];
foreach ($form['fields'] as $key => [$label]) {
    $lines[] = $label . ': ' . ($data[$key] !== '' ? $data[$key] : '-');
}
$lines[] = '';
$lines[] = 'Sent: ' . date('Y-m-d H:i');
$lines[] = 'From page: ' . oneLine(mb_substr($_SERVER['HTTP_REFERER'] ?? '-', 0, 200));
$body = implode("\r\n", $lines);

$to       = $config['recipients'][$formType];
$subject  = '=?UTF-8?B?' . base64_encode($form['subject'] . ': ' . oneLine($data['name'])) . '?=';
$fromName = '=?UTF-8?B?' . base64_encode($config['from_name']) . '?=';

$headers = [
    'From: ' . $fromName . ' <' . $config['from_email'] . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
];
if ($data['email'] !== '') {
    $headers[] = 'Reply-To: ' . oneLine($data['email']);
}

$sent = @mail($to, $subject, $body, implode("\r\n", $headers), '-f' . $config['from_email']);

if (!$sent) {
    error_log('[DHI form] mail() failed for form ' . $formType);
    respond(false, 'Sorry, we could not send your message right now. Please contact us on WhatsApp.', 500, $wantsJson);
}

$_SESSION['dhi_last_submit'] = time();

$thanks = $formType === 'partner_registration'
    ? 'Thank you! Your registration request has been sent. Our team will contact you about the next steps.'
    : 'Thank you! Your enquiry has been sent. Our team will contact you to arrange your free consultation.';

respond(true, $thanks, 200, $wantsJson, $config['thank_you_page']);
