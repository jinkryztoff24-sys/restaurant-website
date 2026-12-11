# Oishiidon Japanese Restaurant: concept website

A static, dependency-free website (plain HTML, CSS and JavaScript). No build step, no paid services, no database. Works on any static host, including Cloudflare Pages, GitHub Pages and Netlify.

> **Status: unofficial concept preview.** This was built as a design pitch, not commissioned by the business. Do not publish it as the restaurant's official site without the owner's permission.

## Project structure

```
oishiidon-site/
  index.html  about.html  menu.html  gallery.html  location.html  contact.html
  css/styles.css        All styling. Colors and fonts are variables at the top.
  js/main.js            Navigation, animations, menu tabs, lightbox, contact form
  assets/img/           Images (currently SVG placeholders named ph-*.svg)
  assets/favicon.svg
  robots.txt            Currently blocks search engines (concept mode)
  _headers              Cache and security headers for Cloudflare Pages / Netlify
```

## Information used (and what is still unconfirmed)

Used from the restaurant's public Facebook listing and Google Maps link:
name, address (213 Emilio Aguinaldo Highway, Tubuan 2, Silang, Cavite), phone (+63 976 405 7401), email, "dine-in" and "outdoor seating", the tagline "Bringing a taste of Tokyo to Cavite", and the Facebook page.

Everything below is a **placeholder or unconfirmed** and must be approved by the owner:

- [ ] Opening hours (public listings disagree, so none are shown)
- [ ] Postal code (listings show 4118 and 4122; not displayed)
- [ ] Full menu, descriptions and prices (sample dish names came from public reviews; prices blank)
- [ ] All photos (SVG placeholders), logo and brand colors
- [ ] Owner/founding story on the About page
- [ ] Instagram, TikTok and other social links (only Facebook is linked)
- [ ] Whether delivery, reservations, kimono rental or other offerings exist (none are claimed on the site)
- [ ] Whether to keep the "Group or event question" topic in the contact form

## How to edit

- **Text:** open the `.html` file in any text editor and change the words. Search for `[` to find bracketed placeholders and `ph-note` to find yellow placeholder notices.
- **Photos:** put files in `assets/img/` (JPG or WebP, ideally under 300 KB each, about 1600 px wide) and change the `src` and `alt` of the matching `<img>`. Keep `width` and `height` attributes accurate.
- **Menu:** each dish is one `menu-item` block in `menu.html`. Copy a block to add a dish.
- **Colors and fonts:** edit the variables at the top of `css/styles.css`.
- **Contact form:** by default it opens the visitor's email app with the message filled in. For direct delivery, create a free form endpoint (Formspree, Web3Forms or Getform), paste its URL into `formEndpoint` at the top of `js/main.js`.
- **Reservations later:** add fields (date, time, party size) in `contact.html`; `main.js` already includes every form field in the message.

## Deploy on Cloudflare Pages (free)

Only do this after the owner has agreed to it, or keep it as a private preview link for the pitch. Dashboard wording changes from time to time, so check Cloudflare's current Pages documentation if a label differs.

**Option A: drag-and-drop (simplest)**
1. Create a free account at dash.cloudflare.com.
2. Go to **Workers & Pages**, choose **Create**, then **Pages**, then **Upload assets**.
3. Name the project (for example `oishiidon-preview`) and upload the contents of the `oishiidon-site` folder (or the zip).
4. Deploy. You get a free `*.pages.dev` address.

**Option B: Git (best for updates and handover)**
1. Create a GitHub repository and upload the files (see Handover below).
2. In Cloudflare, **Workers & Pages** > **Create** > **Pages** > **Connect to Git**, and pick the repository.
3. Framework preset: **None**. Build command: leave empty. Build output directory: `/` (the repository root).
4. Every push to the main branch redeploys automatically.

**Custom domain:** in the Pages project open **Custom domains** and follow the prompts. A `.ph` or `.com` domain is a paid, yearly cost paid to a registrar; the hosting itself stays free.

## Launch checklist (only after the owner approves)

1. Replace every placeholder above with confirmed content.
2. Remove the `concept-banner` line from every page and change the footer text "Concept preview, not an official website".
3. Remove `<meta name="robots" content="noindex, nofollow">` from every page.
4. Replace `robots.txt` with the "Allow" version shown inside it.
5. Add a `sitemap.xml` listing the six pages on the real domain, and a `<link rel="canonical">` on each page.
6. Add `og:image` (a real photo, 1200x630) and `og:url`.
7. Add a Google Business Profile link back to the site (owner action).
8. Test on a phone, tablet and desktop, and send a real test message through the contact form.

## Handover to the owner

1. **Owner accounts first.** The owner creates their own free GitHub and Cloudflare accounts (using a business email they control).
2. **Code:** transfer the repository on GitHub (Settings > General > Danger Zone > Transfer ownership) or add the owner as an admin, then remove yourself if agreed. Also give them a zip of the final files.
3. **Hosting:** either transfer the Cloudflare Pages project to the owner's account by re-creating it from the transferred repository, or add the owner as a member of your Cloudflare account and then migrate.
4. **Domain:** register it in the owner's name, or have it transferred to a registrar account owned by them (unlock the domain, send the authorization code, confirm the transfer). Point it at Cloudflare Pages.
5. **Form endpoint:** if you used Formspree or similar, create the account under the owner's email.
6. **Other accounts:** make sure the owner holds the logins for Google Business Profile, Facebook and any analytics.
7. **Training:** give the owner a short walkthrough of "how to edit" above, plus your support terms in writing.
8. **Sign-off:** keep written approval of final content and a record of what was handed over.
