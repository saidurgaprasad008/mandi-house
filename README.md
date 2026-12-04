# Mandi House

A bilingual (English and Telugu), static-first restaurant website concept built with Astro 7 and Tailwind CSS 4. This is a fictional restaurant portfolio demonstration, not an operating business.

## Features

- English and Telugu routes for Home, Menu, Gallery, About, Contact, Table Enquiry and Privacy Policy
- Responsive floating navigation, keyboard-accessible mobile drawer and language switcher
- Menu category filters and accessible native-dialog gallery lightbox
- Browser-only table enquiry validation; no form data is sent or stored
- Structured bilingual content in `src/data/site.ts`
- SEO title/description, canonical and hreflang links, sitemap and robots file
- Reduced-motion support, visible focus, skip link and responsive layouts
- Cloudflare Pages-compatible static output

## Requirements

- Node.js 22.23.4 or newer (the current package metadata requires this)
- npm

## Local development

```bash
npm ci
npm run dev
```

## Build and checks

```bash
npm run build
npm run test:routes
npm run preview
```

The route smoke test checks all expected generated HTML routes plus `sitemap.xml` and `robots.txt`. It does not replace browser-based accessibility, responsive, or end-to-end testing.

## Deployment

Build command: `npm run build`
Output directory: `dist`

The production origin is configured as https://mandi-house.vrlss.in. Before deployment, add this custom domain to the Cloudflare Pages project and configure its DNS records. The canonical links, sitemap and robots.txt use this domain. Cloudflare Pages can deploy the dist directory as a static site.
## Content and integrity notes

- The restaurant, venue, operating hours, menu, dishes and prices are fictional examples.
- There is no real address, telephone number, email, customer review, award, rating or certification.
- The enquiry form only validates in the browser. It does not transmit, email or retain submissions.
- Telugu copy is draft content and must receive professional human review before public use.
- The project does not include a backend, database, CMS, ordering, payment processing or owner dashboard.
- Google Fonts are loaded from Google when the visitor is online; see the privacy policy page.

## Project structure

```text
src/
  data/site.ts                 bilingual content and menu data
  layouts/SiteLayout.astro     shared metadata, header, navigation and footer
  pages/
    [lang]/index.astro         bilingual home routes
    [lang]/[page].astro        bilingual content routes
    404.astro                  custom not-found page
    sitemap.xml.ts             sitemap with language alternates
    robots.txt.ts              crawl rules
  styles/global.css            design tokens and responsive styling
public/
  images/                      supplied portfolio imagery
  _headers                     Cloudflare Pages security headers
scripts/check-routes.mjs       generated-route smoke test
docs/                          original project brief and design direction
```

## License and imagery

The source archive supplied the existing image assets. Confirm that you have rights to publish each image before deploying this project publicly.
