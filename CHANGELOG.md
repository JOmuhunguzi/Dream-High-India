# Changelog

All notable changes to the Dream High India website.
Versions follow MAJOR.MINOR.PATCH. v1.0.0 is the first public launch.

## [0.10.0] — 2026-12-10
### Changed — new "Editorial" look (format of museumofthebible.org/events, in Dream High India purple and gold)
- Replaces the Podium style on all pages: white layout, serif headings (Source Serif 4), Mulish body text, Barlow labels, thin dividers instead of heavy cards.
- New top bar (Admissions open 2026–27 · WhatsApp · phone · Partners) above a sticky menu with the Free consultation live-chat button.
- Hero is now a slideshow of services and offers (Admissions open / Free consultation / Become a partner) over the three campus photos, with dots, pause on hover, share by WhatsApp or email. Stays still with reduced motion.
- Universities and blog shown as photo cards (photo, serif title, gold place/date line, short text).
- Blog: centred title with filter tabs (All · Study in India · Scholarships · Visas · Before you fly); blog arrows removed.
- New multi-column footer: Explore, Work with us, Contact, Stay connected.

### Added
- images/slides/parul.jpg, rk.jpg, marwadi.jpg (1600 × 640 slideshow images).

### Removed
- Moving ticker bar (replaced by the top bar).

## [0.9.3] — 2026-12-10
### Added
- University logos as white badges in the top-right corner of each campus photo (images/partners/parul-logo.png, rk-logo.png, marwadi-logo.png). Parul's NAAC A++ mark left out so the three badges match.

### Removed
- images/partners/parul.png (old v0.6.0 logo, no longer used).

## [0.9.2] — 2026-12-10
### Changed
- Marwadi University card: main building photo (images/universities/marwadi.jpg), cropped to leave out the printed logo. All three university cards now have campus photos.

## [0.9.1] — 2026-12-10
### Changed
- RK University card: campus building photo (images/universities/rk.jpg), cropped to leave out the printed logo and address banner.

## [0.9.0] — 2026-12-10
### Changed
- University cards now lead with a campus photo (16:9) and a gold number badge. Parul University: main gate photo (images/universities/parul.jpg). RK and Marwadi show purple "RK" / "MU" panels until their photos are added.
- Partner logos (v0.6.0) removed from the cards; images/partners/parul.png is no longer used.

## [0.8.0] — 2026-12-09
### Added (client feedback)
- Free consultation bar above the footer: "Start live chat" opens JivoChat, plus a WhatsApp button. Menu "Free consultation" button now shows a chat icon and opens JivoChat on every page.
- Testimonials section ("What our students say"): 3 cards with round photo, name, course · university, short quote and a + button to read the full text. Placeholders until real testimonials are supplied.
- Blog section rebuilt as a sliding row with ← → arrows (4 article cards: image, tag, title, date line, summary).
- Social links: Instagram @destinyjauharah, TikTok @raxie and WhatsApp in the footer of every page.

### Changed
- Services now: Study abroad consultancy, University admissions, Career guidance, Visa support, International student support, Airport pick ups.
- University cards show full addresses (Parul 391760, RK 360020, Marwadi 360003).
- Facebook icon removed (no Facebook page given).
- Menu collapses to the menu button below 1300px wide so the logo never overlaps it.

## [0.7.0] — 2026-12-08
### Added
- JivoChat live chat: "Free consultation", "Book free consultation", "Become a partner" (home hero) and "Register now" (partner page) open the chat window. If JivoChat isn't loaded they fall back to the forms. Widget line still to be pasted (see TODO before </body> on each page).
- Privacy notice now covers live chat and lists JivoChat as a service provider.

### Changed
- WhatsApp back to the Uganda number +256 762 861 633 (floating button, footer icon, contact lists). India number +91 6357 326549 stays as a call number.
- Floating WhatsApp button moved to the bottom-left so it doesn't cover the JivoChat button (bottom-right).

## [0.6.0] — 2026-12-08
### Added
- Partner logos on the university cards: Parul University logo (images/partners/parul.png, from Parul's 2026–27 brochure). RK and Marwadi show "RK" / "MU" tiles until their logos are added.

## [0.5.2] — 2026-12-08
### Fixed
- Founder photo cropped to head and shoulders so the face shows in the round frame.
- Added missing images/og-image.jpg (link preview image).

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
