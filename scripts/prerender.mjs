import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const SERVER_ENTRY = path.join(ROOT, 'dist-server', 'entry-server.js');
const INDEX_HTML_PATH = path.join(DIST_DIR, 'index.html');

const rawSiteUrl = process.env.VITE_SITE_URL || 'https://northbound-summit.com';
const siteUrl = rawSiteUrl.replace(/\/+$/, '');

if (!fs.existsSync(SERVER_ENTRY)) {
  throw new Error(`Missing SSR bundle at ${SERVER_ENTRY}`);
}
if (!fs.existsSync(INDEX_HTML_PATH)) {
  throw new Error(`Missing client index.html at ${INDEX_HTML_PATH}`);
}

const serverMod = await import(pathToFileURL(SERVER_ENTRY).href);
const appHtml = await serverMod.render();
const jsonLd = serverMod.buildEventJsonLd(siteUrl);

if (!appHtml || !appHtml.includes('NORTH') || !appHtml.includes('<h1')) {
  throw new Error('Prerender check failed: rendered HTML does not contain hero <h1> markup.');
}

let html = fs.readFileSync(INDEX_HTML_PATH, 'utf8');
html = html.replace(/https:\/\/northbound-summit\.com/g, siteUrl);
html = html.replace(
  /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
  `<script type="application/ld+json">${jsonLd}</script>`
);
html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

fs.writeFileSync(INDEX_HTML_PATH, html, 'utf8');

for (const staticName of ['robots.txt', 'sitemap.xml']) {
  const targetPath = path.join(DIST_DIR, staticName);
  if (fs.existsSync(targetPath)) {
    const updated = fs
      .readFileSync(targetPath, 'utf8')
      .replace(/https:\/\/northbound-summit\.com/g, siteUrl);
    fs.writeFileSync(targetPath, updated, 'utf8');
  }
}

console.warn(`Prerender complete for ${siteUrl}/ (${Buffer.byteLength(html)} bytes).`);
