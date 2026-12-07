DREAM HIGH INDIA WEBSITE
========================

What's in this folder
- index.html     Home page (services, 9-step journey, fees, universities, about, student enquiry form)
- partners.html  Become a Recruitment Partner page (registration steps, commission, training, registration form)
- images/        Logo and hero photo

How to put it online
1. Upload everything in this folder (keep the images folder next to the pages) to your web host's public folder (often called public_html or www).
2. Open your domain in a browser. index.html is the home page.
   Free options: Netlify Drop (drag the folder onto app.netlify.com/drop), GitHub Pages or Cloudflare Pages.

Before going live, replace the placeholders (search each page for "[")
- [UGANDA PHONE NUMBER], [WHATSAPP BUSINESS NUMBER], [OFFICIAL EMAIL], [PARTNERS EMAIL], [UGANDA OFFICE ADDRESS]
- [PARTNER UNIVERSITY] names and [City] / [Key programmes]
- [PHOTO] (founder photo) and [ARTICLE IMAGE] blocks
- Social media links: the Instagram, TikTok, Facebook and WhatsApp icons in the footer point to "#". Put your real profile links there
  (WhatsApp format: https://wa.me/2567XXXXXXXX).

Receiving form submissions
The two forms (student enquiry and partner registration) show a thank-you message but do not send anything yet.
To receive them by email, sign up for a form service such as Formspree, Basin or Netlify Forms, then add its address to each form, e.g.:
  <form class="dh-form" action="https://formspree.io/f/YOUR_ID" method="POST" ...>
Once a form has an action, it submits normally.
