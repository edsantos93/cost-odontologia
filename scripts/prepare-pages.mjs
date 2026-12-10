// Adapt only the generated preview; the original source stays suitable for a domain root.
import { readdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';
const root = 'dist-hostinger';
const base = '/cost-odontologia';
const version = process.env.GITHUB_SHA?.slice(0, 12) ?? 'preview';
let routerOverrides = 0;
function visit(dir) {
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, item.name);
    if (item.isDirectory()) visit(path);
    else if (/\.(html|css|js|json)$/.test(item.name)) {
      let text = readFileSync(path, 'utf8');
      text = text.replace(/(["'`(])\/(assets\/|fonts\/|favicon\.ico)/g, `$1${base}/$2`);
      // TanStack Start sets its generated base path again during hydration.
      // Adapt that generated value only in the preview, with an assertion below.
      text = text.replace(/\.update\(\{basepath:""/g, () => {
        routerOverrides++;
        return `.update({basepath:"${base}"`;
      });
      // Vite's dynamic-import preload helper also prefixes its dependency paths.
      text = text.replace(/return"\/"\+([a-zA-Z_$][\w$]*)\}/g, `return"${base}/"+$1}`);
      text = text.replace(/href:"\/"/g, `href:"${base}/"`);
      // The preview rewrites compiled resources after Vite hashes them.
      // Version their URLs so browsers never reuse a previous transformed build.
      text = text.replace(/\.js(?=["'])/g, `.js?v=${version}`);
      if (item.name.endsWith('.html')) {
        text = text.replace(/href="\/"/g, `href="${base}/"`);
        text = text.replace('</head>', '<meta name="robots" content="noindex, nofollow" /></head>');
      }
      writeFileSync(path, text);
    }
  }
}
visit(root);
if (routerOverrides !== 1) throw new Error(`Expected one Start hydration base-path override, found ${routerOverrides}`);
writeFileSync(join(root, '.nojekyll'), '');
writeFileSync(join(root, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
copyFileSync(join(root, 'index.html'), join(root, '404.html'));
