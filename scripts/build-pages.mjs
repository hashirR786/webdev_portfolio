import { readFile, writeFile } from 'node:fs/promises';
import { build } from 'vite';

const pagesUrl = new URL('https://hashirr786.github.io/webdev_portfolio/');
await build({ base: pagesUrl.pathname });

for (const file of ['index.html', 'work/walrus/index.html', 'sitemap.xml', 'robots.txt']) {
  const path = new URL(`../dist/${file}`, import.meta.url);
  const html = await readFile(path, 'utf8');
  const pagesMetadata = html.replaceAll('https://hashirrajeef.com/', pagesUrl.href);
  await writeFile(path, pagesMetadata);
}
