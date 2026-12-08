# Changelog

All notable changes to the Dream High India website.
Versions follow MAJOR.MINOR.PATCH. v1.0.0 is the first public launch.

## [0.5.1] — 2026-12-07
### Changed
- Client request: no fee amounts on the site. The "Clear, honest fees" section (USD 150 = 100 + 50) is replaced by "Clear, honest payments": costs are explained at the free consultation; tuition-paid-to-university and no-guarantee messages kept.
- Menu and footer link "Fees" renamed "Payments" (#payments) on all pages.
- Partner page: UGX 100,000 registration fee amount removed (hero card, step 02, form checkbox). Partner commission (USD 100+) kept.

## [0.5.0] — 2026-12-07
### Changed
- New "Podium" look across all pages (chosen from style options A/B/C): Anton headings, Titillium Web body text, square buttons, gold label boxes, diagonal purple section edges.
- Home hero rebuilt: big block headline, diagonal purple panel with gold edge behind the photo.
- Partner universities shown as numbered cards (01 Parul, 02 RK, 03 Marwadi).

### Added
- Moving announcements bar (ticker) above the menu on every page; pauses on hover and stops for visitors with reduced motion.

### Included from earlier hand edits
- WhatsApp +91 6357 326549 (v0.3.2), email one1eightsores@gmail.com, founder photo, privacy page and SEO files (v0.4.0), form emails set in php/config.php.

## [0.4.0] — 2026-12-07
### Added
- Privacy notice page (privacy.html), linked from both footers and under both forms.
- SEO: canonical links, social share tags and image, robots.txt, sitemap.xml.

## [0.3.2] — 2026-12-06
### Changed
- WhatsApp number changed to +91 6357 326549. Uganda number +256 762 861 633 kept for calls.

## [0.3.1] — 2026-12-06
### Changed
- Partner universities: Parul University (Vadodara), RK University (Rajkot) and Marwadi University (Rajkot) replace the placeholders.
- Contact details: Uganda phone and WhatsApp +256 762 861 633, India phone +91 6357 326549, as tap-to-call and WhatsApp links.
- Floating WhatsApp button and footer WhatsApp icon now open a chat with +256 762 861 633.

## [0.3.0] — 2026-12-05
### Changed
- Restructured the code into separate files: HTML pages, `css/style.css` and `js/main.js`. All inline styles and scripts removed.
- Forms now post to a PHP handler instead of only showing a message.

### Added
- `php/form-handler.php`: validates and emails the student enquiry and partner registration forms (spam honeypot, flood limit, header-injection protection).
- `php/config.php`: recipient email addresses and form settings in one place.
- `php/.htaccess`: blocks direct web access to the config file.
- `thank-you.html`: confirmation page when JavaScript is turned off.
- Mobile menu button: the navigation links were hidden on phones before.
- Floating WhatsApp button (number still to be set, issue #10).
- `README.md` with structure, local setup, hosting and go-live checklist.

## [0.2.0] — 2026-12-05
### Changed
- Rebuilt the content to match the Business Project Plan: Uganda/Africa → India focus, 6 services, 9-step student journey.

### Added
- Fees and transparency section (USD 150 = USD 100 university + USD 50 service fee; tuition paid directly to universities; no guarantees).
- Partner universities, study information, articles and About/founder sections.
- Expanded student enquiry form with referral partner code.
- Become a Recruitment Partner page with registration form.

## [0.1.0] — 2026-12-04
### Added
- First website built from the Dream High India banner design.
