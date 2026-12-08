<?php
/**
 * Dream High India — form settings.
 * Edit these values on the server. Do not put passwords in this file.
 */

if (!defined('DHI_APP')) {
    http_response_code(403);
    exit;
}

return [
    // Where each form is delivered (TODO issue #9: set the real addresses)
    'recipients' => [
        'student_enquiry'      => 'one1eightsores@gmail.com',
        'partner_registration' => 'one1eightsores@gmail.com',
    ],

    // "From" address: must be an address on the website's own domain,
    // otherwise many mail servers will mark the message as spam.
    'from_email' => 'no-reply@YOUR-DOMAIN',
    'from_name'  => 'Dream High India Website',

    // Page shown when JavaScript is off
    'thank_you_page' => '../thank-you.html',

    // Basic flood protection: minimum seconds between submissions from one visitor
    'min_seconds_between_submissions' => 30,
];
