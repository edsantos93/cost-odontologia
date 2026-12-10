// Adapt only the generated preview; the original source stays suitable for a domain root.
import { readdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';
const root = 'dist-hostinger';
const base = '/cost-odontologia';
function visit(dir) {
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, item.name);
    if (item.isDirectory()) visit(path);
    else if (/\.(html|css|js|json)$/.test(item.name)) {
      let text = readFileSync(path, 'utf8');
      text = text.replace(/(["'`(])\/(assets\/|fonts\/|favicon\.ico)/g, `$1${base}/$2`);
      // Router base path is supplied by the preview source patch before compilation.
      if (item.name.endsWith('.html')) text = text.replace('</head>', '<meta name="robots" content="noindex, nofollow" /></head>');
      writeFileSync(path, text);
    }
  }
}
visit(root);
writeFileSync(join(root, '.nojekyll'), '');
writeFileSync(join(root, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
copyFileSync(join(root, 'index.html'), join(root, '404.html'));
