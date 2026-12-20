# Dropwing Groups: website

The public website of **Dropwing Groups** (dropwinggroups.com): Dropwing Design Studio, Fenixa Solutions, PerSyniX and Grovia.

## Stack

- Next.js 15 (App Router) + TypeScript, exported as **static HTML** (`output: "export"`)
- Tailwind CSS 4, Framer Motion, self-hosted fonts (Inter, Cormorant Garamond, Cinzel)
- No server or database. The contact form posts to `public/api/contact.php` (PHP `mail()` on Hostinger)

## Edit content

Almost all text lives in **`src/content/site.ts`**: companies, services, FAQs, people, work, contact details.
Pages, structured data, `sitemap.xml` and `llms.txt` are all generated from it. Lines marked `CHECK:` need confirming.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # writes the static site to ./out
```

## Deploy to Hostinger

1. `npm run build`
2. Upload the **contents** of `out/` (including `.htaccess` and `api/contact.php`) to `public_html/` of dropwinggroups.com.
3. Contact form recipient (optional): create `contact-config.php` one level **above** `public_html`:
   ```php
   <?php return ['to' => 'hello@dropwinggroups.com'];
   ```
   Without it, mail goes to the public company address. No passwords are stored in this repo.

`.htaccess` forces HTTPS, redirects `www` to the apex domain, redirects old URLs (e.g. `/who-we-are`) to the new pages, serves `404.html`, and sets caching and security headers.

## SEO and GEO

- Per-page titles, descriptions, canonical URLs, Open Graph and Twitter cards
- JSON-LD: Organization + ProfessionalService with sub-organisations, WebSite, BreadcrumbList, Service, FAQPage
- `sitemap.xml`, `robots.txt` (AI crawlers welcome), `llms.txt` and `llms-full.txt`
