// Contrôle du site généré, sans navigateur. Lancé par build.mjs ; échoue (code 1) au premier problème trouvé.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const walk = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : []; });
const exists = href => {
  const p = join(DIST, decodeURI(href.split(/[?#]/)[0]));
  return existsSync(p) && (statSync(p).isFile() || existsSync(join(p, 'index.html')));
};

const errors = [], titles = new Map();
for (const file of walk(DIST)) {
  const page = '/' + relative(DIST, file).replace(/\\/g, '/');
  const html = readFileSync(file, 'utf8');
  const fail = msg => errors.push(`${page} : ${msg}`);
  const count = re => (html.match(re) || []).length;
  const noindex = html.includes('content="noindex');
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';

  if (count(/<h1[\s>]/g) !== 1) fail(`${count(/<h1[\s>]/g)} titres H1 (1 attendu)`);
  if (count(/class="btn btn-primary"/g) !== 1) fail(`${count(/class="btn btn-primary"/g)} boutons principaux (1 attendu)`);
  if (!title || title.length > 65) fail(`titre absent ou trop long (${title.length})`);
  if (!noindex && (desc.length < 70 || desc.length > 160)) fail(`description de ${desc.length} caractères (70 à 160)`);
  if (!noindex) titles.set(title, [...(titles.get(title) || []), page]);
  for (const tag of html.match(/<img\b[^>]*>/g) || []) if (!/\balt="[^"]+"/.test(tag)) fail(`image sans texte alternatif : ${tag.slice(0, 80)}`);
  if (/\sstyle="|\son[a-z]+="/.test(html)) fail('style ou script en ligne (bloqué par la CSP)');
  for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) if (!href.startsWith('//') && !exists(href)) fail(`lien cassé : ${href}`);
  for (const [, set] of html.matchAll(/srcset="([^"]*)"/g)) for (const part of set.split(',')) if (!exists(part.trim().split(' ')[0])) fail(`image manquante : ${part.trim()}`);
}
for (const [t, ps] of titles) if (ps.length > 1) errors.push(`titre en double « ${t} » : ${ps.join(', ')}`);

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('Contrôle OK : H1, bouton principal, titres, descriptions, ALT, liens, images.');
