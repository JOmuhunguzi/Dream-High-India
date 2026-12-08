# Dream High India — Website

Website for Dream High India, an international education consultancy based in Uganda.

Plain HTML, CSS and JavaScript, with PHP for the two forms. No build step and no frameworks.

Live static site: https://jomuhunguzi.github.io/Dream-High-India/

## Folder structure

```
dream-high-india/
├── index.html            Home page
├── partners.html         Become a Recruitment Partner page
├── thank-you.html        Shown after a form is sent (when JavaScript is off)
├── privacy.html          Privacy notice
├── robots.txt / sitemap.xml   For search engines
├── css/
│   └── style.css         All styles (design tokens at the top)
├── js/
│   └── main.js           Mobile menu, footer year, form sending
├── php/
│   ├── form-handler.php  Receives both forms and emails them
│   ├── config.php        Email addresses and form settings
│   └── .htaccess         Blocks direct access to config.php (Apache)
├── images/
│   ├── logo.jpg
│   └── hero-student.jpg
├── README.md
└── CHANGELOG.md
```

## Run it locally

- **Pages only:** open the folder in VS Code and use the Live Server extension.
- **With the forms (needs PHP 8+):** from the project folder run
  `php -S localhost:8000` and open http://localhost:8000.
  Note: `mail()` usually doesn't send from a local machine. Test real email on the hosting server.

## Hosting

PHP needs a host that runs PHP, for example cPanel shared hosting (common with Ugandan and international hosts).
Static-only hosts (Netlify, GitHub Pages) will show the pages but the forms won't work.
The current GitHub Pages deployment is static; use a PHP-capable host to enable form submissions.

Deploy options:
1. **cPanel Git Version Control:** connect this GitHub repo and deploy `main` to `public_html`.
2. **FTP / File Manager:** upload the folder contents to `public_html`.

## Before going live

1. In `php/config.php`, set the real recipient addresses and a `from_email` on the website's own domain.
2. Replace every placeholder: search the pages for `[` and `TODO (issue #`.
3. Put the real WhatsApp number in the floating button and footer (`https://wa.me/2567XXXXXXXX`).
4. Send a test from each form and confirm the email arrives (check spam too).

## Workflow

- `main` = live site. Work on a branch per issue (`feature/12-whatsapp-button`), open a pull request with `Closes #12`, review, merge.
- Each release is tagged (`v1.0.0`) and recorded in `CHANGELOG.md`.
