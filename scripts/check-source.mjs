import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
const required = [
  'src/data/site.ts','src/layouts/SiteLayout.astro','src/pages/[lang]/index.astro',
  'src/pages/[lang]/[page].astro','src/pages/404.astro','src/pages/sitemap.xml.ts',
  'src/pages/robots.txt.ts','src/styles/global.css','public/_headers','public/_redirects',
  'public/images/mandi-house-hero.webp',
  'public/images/gallery/mandi-platter.jpg',
  'public/images/gallery/slow-cooked-chicken.jpg',
  'public/images/gallery/shared-dining.jpg',
  'public/images/gallery/arabian-dessert.jpg',
];
const missing = required.filter((path)=>!existsSync(path));
if (missing.length) { console.error('Missing source files:', missing.join(', ')); process.exit(1); }
const data = readFileSync('src/data/site.ts','utf8');
const routeTemplate = readFileSync('src/pages/[lang]/[page].astro','utf8');
const layout = readFileSync('src/layouts/SiteLayout.astro','utf8');
const checks = [
  ['English and Telugu content', data.includes("en: {") && data.includes("te: {")],
  ['All six content routes', ['menu','gallery','about','contact','enquiry','privacy-policy'].every((key)=>data.includes(`'${key}'`))],
  ['No real enquiry endpoint', layout.includes('form.dataset.success') && routeTemplate.includes('data-required=')],
  ['Native accessible gallery dialog', routeTemplate.includes('<dialog class="lightbox"') && layout.includes('dialog.showModal()')],
  ['Language alternate metadata', layout.includes('hreflang="en"') || layout.includes('hreflang')],
  ['Reduced motion styling', readFileSync('src/styles/global.css','utf8').includes('prefers-reduced-motion')],
];
let failed = false;
for (const [label, ok] of checks) { console.log(`${ok ? 'PASS' : 'FAIL'} ${label}`); if (!ok) failed = true; }
if (failed) process.exit(1);
console.log(`Source smoke check passed (${required.length} required files).`);
