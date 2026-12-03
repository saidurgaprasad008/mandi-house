# Mandi House — Project Brief

## Project summary
Mandi House is a fictional, bilingual (English and Telugu), static-first restaurant website concept inspired by contemporary Indian hospitality and Arabian mandi dining traditions. It is a portfolio demonstration, not an operating restaurant.

## Goals
- Present a premium, food-first restaurant experience.
- Demonstrate responsive UI engineering and accessible interactions.
- Support English and Telugu routes.
- Keep content structured and maintainable.
- Be transparent about all fictional/demo information.

## Confirmed visual direction
Palette:
- Warm Ivory: #F7F1E8
- Soft Beige: #E8DCCB
- Deep Indian Red: #7A1F2B
- Rich Black: #171514
- Pure White: #FFFFFF

No green, emerald, sage, teal, blue, purple or orange.

Typography:
- Crimson Pro for editorial headings.
- Lato for body text and UI.
- Noto Sans Telugu for Telugu text.

Glass UI must be clearly visible but selective:
- Floating glass navigation.
- Glass hero content overlay where suitable.
- Floating glass table-enquiry/reservation CTA.
- Glass menu category filter.
- Glass mobile navigation drawer.
- Selected glass information panels.

Use translucent white/ivory surfaces, backdrop blur, subtle borders and restrained shadows. Keep long-form content and food/menu reading surfaces mostly solid for legibility.

## Pages
1. Home — /en/ and /te/
2. Menu — /en/menu and /te/menu
3. Gallery — /en/gallery and /te/gallery
4. About — /en/about and /te/about
5. Contact — /en/contact and /te/contact
6. Table Enquiry — /en/enquiry and /te/enquiry
7. Privacy Policy — /en/privacy-policy and /te/privacy-policy
8. Custom 404

## Technical direction
- Astro, static-first rendering
- TypeScript / native HTML interactions
- Tailwind CSS with project-level installation and design tokens
- GitHub for source control
- Cloudflare Pages for deployment (free pages.dev subdomain initially)
- Playwright for smoke testing
- Gitleaks, Semgrep and Trivy for proportionate checks

Do not add a backend, database, CMS, customer accounts, online ordering or payment flow unless separately approved. Any table enquiry form must clearly state whether it is a simulated demo or a real transmission.

## Integrity rules
- Clearly disclose that the restaurant is fictional and this is a portfolio demo.
- Do not invent real addresses, phone numbers, reviews, awards, ratings or customer testimonials.
- Menu names and prices are illustrative demo content.
- Telugu copy must be marked as draft pending professional review until verified.
- Never claim form submissions are stored or emailed unless that is genuinely implemented.
- Never put secrets in frontend code or commit .env files.

## Acceptance priorities
1. Correct visual identity and strong glass UI.
2. All 8 pages in responsive desktop/mobile layouts.
3. Accessible navigation, focus states, labels and form validation.
4. Working English/Telugu route switching.
5. Honest demo disclosures.
6. Tests and deployment verification.
