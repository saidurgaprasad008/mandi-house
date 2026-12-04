	# Build and verification report

## Implemented

- Seven bilingual content routes (Home, Menu, Gallery, About, Contact, Table Enquiry, Privacy Policy): 14 language-specific pages.
- Custom 404 page.
- Shared responsive header/footer, English/Telugu route switcher, demo notice and Telugu draft notice.
- Mobile navigation drawer with expanded state, Escape/backdrop/close behavior and focus return.
- Menu category filters, gallery lightbox, and browser-only enquiry validation.
- SEO metadata, canonical and hreflang tags, Open Graph/Twitter metadata, sitemap and robots endpoint.
- Cloudflare Pages `_headers` with basic security response headers.
- Responsive styling, visible focus, skip link and reduced-motion support.
- Converted hero image from PNG to WebP for smaller transfer size.

## Checks

- Dependency installation: `npm ci` completed successfully; 206 packages audited with zero reported vulnerabilities.
- Source-level smoke test: `npm run test:source` passed all six checks.
- Production build: `npm run build` completed successfully; 16 pages generated.
- Generated-route smoke test: `npm run test:routes` passed with 17 generated files found.
- Sitemap validation: valid XML containing 14 page URLs, all using the configured custom domain.
- Robots file: verified to reference the custom-domain sitemap.
- Security scan: Gitleaks found no secrets in the project files or scanned Git history.
- Environment: Node.js 26.14.0, satisfying the package requirement of Node.js >=22.23.4.

## Before deployment

1. Run `npm ci`, `npm run build`, `npm run test:source`, and `npm run test:routes` using Node 26.14.0 or another supported Node version.
2. The production origin is configured as https://mandi-house.vrlss.in. Before deployment, add this custom domain to the Cloudflare Pages project and configure its DNS records.
3. Have Telugu translations professionally reviewed.
4. Confirm rights to publish the supplied photography.
5. Test the built pages in a real browser at mobile and desktop widths, including keyboard navigation and the enquiry form.
