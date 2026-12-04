import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
const routes = [
  'en/index.html','te/index.html',
  ...['menu','gallery','about','contact','enquiry','privacy-policy'].flatMap((page)=>[`en/${page}/index.html`,`te/${page}/index.html`]),
  '404.html','sitemap.xml','robots.txt'
];
const dist = join(process.cwd(),'dist');
const missing = routes.filter((route)=>!existsSync(join(dist,route)));
if (missing.length) {
  console.error('Missing generated routes/assets:', missing.join(', '));
  process.exit(1);
}
const html = readFileSync(join(dist,'en','enquiry','index.html'),'utf8');
if (!html.includes('does not transmit') && !html.includes('does not send')) {
  console.error('Enquiry demo disclosure was not found in generated HTML.');
  process.exit(1);
}
console.log(`Route smoke check passed: ${routes.length} generated files found.`);
