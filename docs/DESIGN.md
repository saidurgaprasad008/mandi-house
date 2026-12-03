# Mandi House — Design Specification

> Source of truth: the latest Google Stitch export in `stitch_mandi_house_restaurant_website (2).zip`, especially `mandi_house_design_system.md` and its 16 desktop/mobile screen exports. This document translates that visual reference into implementation rules for the Astro project.

## 1. Product and design intent

Mandi House is a fictional contemporary mandi dining concept inspired by Arabian culinary traditions and Indian hospitality. This is a public portfolio demonstration, not an operating restaurant or client engagement.

The visual direction is **Indian luxury dining × modern editorial × advanced glassmorphism**. Food photography and clear information should lead. The interface should feel warm, composed, premium, and readable—not like a generic SaaS dashboard or cyberpunk interface.

Use subtle Indian architectural geometry as inspiration. Do not use literal temple imagery, excessive paisley, heavy ornamentation, or generic gradient backgrounds.

## 2. Non-negotiable colour tokens

Use only these five base colours. Do not introduce green, emerald, sage, teal, blue, purple, or orange. Alpha transparency is allowed only as a treatment of these same colours.

| Token | Hex | Intended use |
|---|---|---|
| Warm Ivory | `#F7F1E8` | Main page background; warm glass base |
| Soft Beige | `#E8DCCB` | Secondary surfaces, solid content areas, subtle borders |
| Deep Indian Red | `#7A1F2B` | Primary actions, active states, important highlights |
| Rich Black | `#171514` | Main text, dark architectural sections, dark glass |
| Pure White | `#FFFFFF` | Elevated surfaces, light glass, inverse text on red |

Suggested semantic mapping:
- Primary / accent: Deep Indian Red
- On-primary: Pure White
- Secondary: Rich Black
- On-secondary: Warm Ivory
- Page surface: Warm Ivory
- Container surface: Soft Beige
- White surface: Pure White
- Main text: Rich Black
- Outline variant: Soft Beige

Do not add semantic colours for dietary tags, stock states, or form errors. Reinforce meaning with explicit text, Lucide icons, and borders; use the existing five-colour system.

## 3. Typography

Use:
- **Crimson Pro** for editorial headlines and display text.
- **Lato** for body copy, navigation, controls, labels, and prices.
- **Noto Sans Telugu** for Telugu script.

| Style | Font | Size / line height | Weight |
|---|---|---:|---:|
| Display large desktop | Crimson Pro | 56 / 62 px | 600 |
| Display large mobile | Crimson Pro | 32 / 38 px | 600 |
| Headline large desktop | Crimson Pro | 36 / 42 px | 600 |
| Headline large mobile | Crimson Pro | 28 / 34 px | 600 |
| Headline medium | Crimson Pro | 24 / 30 px | 600 |
| Title medium | Lato | 18 / 24 px | 700 |
| Body large | Lato | 18 / 28 px | 400 |
| Body medium | Lato | 16 / 24 px | 400 |
| Body small | Lato | 14 / 20 px | 400 |
| Label large | Lato | 14 / 20 px | 700 |
| Label small | Lato | 12 / 16 px | 700 |
| Telugu medium | Noto Sans Telugu | 16 / 24 px | 500 |
| Telugu small | Noto Sans Telugu | 13 / 20 px | 500 |

Use tabular numerals for prices. Format illustrative prices in Indian Rupees (for example, `₹1,250`). Avoid fixed-height controls that clip Telugu text; allow sufficient line-height and vertical padding.

## 4. Layout and spacing

- Desktop: centred 12-column layout, maximum content width 1200 px, 32 px gutters.
- Desktop section spacing: generally 64–96 px vertically.
- Mobile reference width: 390 px; use a single-column flow and 16–24 px page margins.
- Use a 4 px / 8 px spacing rhythm.
- Core spacing values: 4, 8, 16, 24, 32, 64 px.
- Preserve generous whitespace around editorial headings and food photography.

## 5. Glassmorphism rules

Glass is a defining part of this design, but it must be selective. Do not turn every card or reading surface into glass.

### Glass treatments

| Treatment | Background | Border / effect |
|---|---|---|
| Light glass | `rgba(255, 255, 255, 0.55)` | 1 px white border at 0.45 alpha |
| Warm glass | `rgba(247, 241, 232, 0.65)` | 1 px subtle light border |
| Dark glass | `rgba(23, 21, 20, 0.65)` | Light text; restrained border |

Default glass treatment:
- `backdrop-filter: blur(20px)` (roughly 16–24 px is acceptable where the design needs it).
- Crisp 1 px translucent border.
- Soft layered shadow similar to `0 8px 32px rgba(23, 21, 20, 0.08)`.
- Provide a readable opaque or near-opaque fallback when backdrop filters are unsupported.
- Check text contrast against the actual image/background behind each glass surface.

### Required glass placements

1. Floating glass desktop navigation.
2. Glass hero content overlay where the screen composition calls for it.
3. Floating glass Table Enquiry / reservation call-to-action.
4. Sticky glass menu category navigation.
5. Selected glass information panels, used sparingly.
6. Glass mobile navigation drawer.

Keep menu item descriptions, long-form About content, privacy policy text, and form fields on solid Warm Ivory / Soft Beige / White surfaces for readability.

## 6. Shape, borders, and elevation

- Small radius: 4 px.
- Default radius: 8 px.
- Medium radius: 12 px.
- Full pill radius: reserve for compact category filters and availability badges.
- Buttons, inputs, and cards should use restrained architectural corners.
- Use elevation to separate layers, not to make every element appear to float.

## 7. Motion and interaction

- Short state transitions: 150 ms, ease-out.
- Surface entrance transitions: about 200 ms, `cubic-bezier(0.2, 0, 0, 1)`.
- No bounce effects, looping decorative motion, or layout-shifting hover effects.
- Respect `prefers-reduced-motion`.
- Interactive states must be visible without relying on colour alone.
- Keyboard focus: clear 2 px Deep Indian Red outline with a Warm Ivory offset.

## 8. Iconography and imagery

- Use Lucide icons consistently; do not use emoji as interface icons.
- Pair dietary, availability, and validation icons with explicit text labels.
- Use properly licensed food and dining photography.
- Optimise images to WebP/AVIF where practical and include intrinsic width and height to reduce layout shift.
- Provide meaningful alt text; decorative images should use empty alt text.
- Avoid fake restaurant photography presented as documentary evidence of a real venue.

## 9. Page and responsive screen coverage

The Stitch export includes desktop and mobile references for these eight page types:

1. Home
2. Menu
3. Table Enquiry
4. Gallery
5. About
6. Contact
7. Privacy Policy
8. Custom 404

Implement English and Telugu routes for the content pages. The 404 experience must work for both language contexts where practical. Treat the Stitch screens as visual references, not as production-ready application code.

Shared site elements:
- Header and navigation
- Persistent, subtle fictional-demo disclosure
- Footer
- Context-preserving English / Telugu language switcher

Mobile navigation must be keyboard accessible, expose its expanded/collapsed state, and provide a clear way to close the drawer.

## 10. Content and demo integrity

- Clearly disclose that Mandi House is a fictional portfolio demonstration and is not an operating restaurant.
- Do not invent a real street address, phone number, legal entity, customer reviews, star ratings, awards, certifications, or testimonials.
- Mark illustrative menu items, prices, hours, and location details as demo content where they appear.
- Telugu copy is a draft pending professional human review; show a clear notice on Telugu routes.
- The Table Enquiry flow must accurately state whether it is a real submission endpoint or a browser-only demonstration. Never claim that data is stored or emailed unless that is genuinely implemented.
- Privacy Policy wording must match the actual data handling behaviour.

## 11. Implementation boundaries

This is a static-first portfolio project:
- Astro + TypeScript + Tailwind CSS.
- Native HTML and lightweight TypeScript for interactions where possible.
- GitHub for source control; Cloudflare Pages for deployment.
- No custom owner dashboard, CMS, customer accounts, online ordering, payment processing, inventory system, or database in v1.0.
- Do not add React or a backend solely to make the project appear more complex.

Translate the tokens into CSS custom properties and Tailwind theme values. Keep content data separate from page components. Reuse shared components for navigation, footer, glass surfaces, buttons, badges, and form fields.

## 12. Quality gates

Before calling the design implementation complete, verify:
- The five-colour limit is respected.
- Desktop and mobile layouts follow the Stitch references without horizontal overflow.
- Glass treatments are visibly present in the six required placements and remain legible.
- Solid reading surfaces remain easy to scan.
- Telugu text is not clipped and the draft notice is visible.
- Keyboard focus, contrast, reduced motion, and accessible labels are implemented.
- No fabricated real-world restaurant claims or fake social proof appear.
