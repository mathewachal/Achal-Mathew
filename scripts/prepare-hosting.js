const fs = require('node:fs');
const path = require('node:path');

const output = 'hosting-build';
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
for (const entry of ['index.html', '404.html', 'robots.txt', 'sitemap.xml', 'css', 'js', 'images']) {
  fs.cpSync(entry, path.join(output, entry), { recursive: true });
}
