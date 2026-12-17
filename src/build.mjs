// Génère toutes les pages HTML, sitemap.xml et robots.txt dans dist/. Lancer : node src/build.mjs
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, prices, zones, faqGeneral } from './data.mjs';
import { pages } from './pages.mjs';

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
// Version de cache calculée sur le contenu : le CSS/JS change → l'URL change → plus de vieux fichier en cache.
const VERSION = createHash('md5').update(['site.css', 'site.js'].map(f => readFileSync(join(DIST, 'assets', f))).join('')).digest('hex').slice(0, 8);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const LOGO = `<svg viewBox="0 0 290 290" aria-hidden="true"><rect width="290" height="290" fill="#1c1c68"/><path fill="#f0f0fa" d="M12 39h128l-20 32 68 116-43 74zM185 39h85l-42 72z"/></svg>`;
const PHONE_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>`;

const NAV = [
  ['/location-de-benne/', 'Location de benne'],
  ['/camion-ampirole-bras-de-grue/', 'Ampirole'],
  ['/transport-routier/', 'Transport'],
  ['/tarifs/', 'Tarifs'],
  ['/zones-d-intervention/', 'Zones'],
  ['/a-propos/', 'À propos'],
  ['/contact/', 'Contact'],
];

const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': site.url + '/#entreprise',
  name: 'VAECO',
  description: 'Location de bennes, camion ampirole bras de grue avec chauffeur et transport routier pour le BTP et les particuliers en Île-de-France.',
  url: site.url + '/',
  logo: site.url + '/icon-512.png',
  image: site.url + '/assets/og-vaeco.jpg',
  telephone: site.phoneIntl,
  email: site.email,
  priceRange: '300 € – 1 200 € HT',
  address: { '@type': 'PostalAddress', streetAddress: '131 Avenue Jean Jaurès', postalCode: '95100', addressLocality: 'Argenteuil', addressRegion: 'Île-de-France', addressCountry: 'FR' },
  areaServed: zones.map(z => ({ '@type': 'AdministrativeArea', name: z.name })),
};

function img(name, alt, { sizes = '(max-width: 900px) 100vw, 50vw', eager = false, w = 960, ratio = 1 } = {}) {
  const widths = [480, 960, 1440].filter(x => existsSync(join(DIST, 'assets', 'img', `${name}-${x}.webp`)));
  if (!widths.length) throw new Error(`Image manquante : ${name} (lancer python src/images.py)`);
  const srcset = widths.map(x => `/assets/img/${name}-${x}.webp ${x}w`).join(', ');
  return `<img src="/assets/img/${name}-${Math.min(w, widths.at(-1))}.webp" srcset="${srcset}" sizes="${sizes}" alt="${esc(alt)}" width="${w}" height="${Math.round(w * ratio)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}
const RATIO = { 'camion-benne-amovible-vaeco': 1, 'camion-ampirole-bras-de-grue-vaeco': 1302 / 1459, 'camion-porte-benne-chantier': 1, 'benne-gravats-livraison-chantier': 1, 'location-benne-rue-paris': 1368 / 1080 };
const photo = (name, alt, o = {}) => img(name, alt, { ratio: RATIO[name], ...o });

function crumbsHtml(crumbs) {
  if (!crumbs) return '';
  const items = [['/', 'Accueil'], ...crumbs];
  return `<nav class="crumbs" aria-label="Fil d'Ariane"><ol>${items.map(([u, t], i) =>
    i === items.length - 1 ? `<li aria-current="page">${esc(t)}</li>` : `<li><a href="${u}">${esc(t)}</a></li>`).join('')}</ol></nav>`;
}
function crumbsLd(crumbs) {
  const items = [['/', 'Accueil'], ...crumbs];
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([u, t], i) => ({ '@type': 'ListItem', position: i + 1, name: t, item: site.url + u })) };
}

const footer = () => `
<footer class="site-footer">
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <a class="brand" href="/" aria-label="VAECO, accueil">${LOGO}<span class="visually-hidden">VAECO</span></a>
        <p>Location de bennes, camion ampirole bras de grue et transport routier pour les professionnels du BTP et les particuliers en Île-de-France.</p>
      </div>
      <div><h2>Services</h2><ul>
        <li><a href="/location-de-benne/">Location de benne</a></li>
        <li><a href="/benne-gravats-terre/">Benne gravats et terre</a></li>
        <li><a href="/benne-dib/">Benne DIB</a></li>
        <li><a href="/benne-bois-vegetaux/">Benne bois et végétaux</a></li>
        <li><a href="/camion-ampirole-bras-de-grue/">Ampirole bras de grue</a></li>
        <li><a href="/transport-routier/">Transport routier</a></li>
        <li><a href="/tarifs/">Tarifs</a></li>
      </ul></div>
      <div><h2>Zones de service</h2><ul>
        ${zones.map(z => `<li><a href="/${z.slug}/">Location de benne ${z.short}</a></li>`).join('\n        ')}
      </ul></div>
      <div><h2>Contact</h2><ul>
        <li>Siège : 131 Avenue Jean Jaurès<br>95100 Argenteuil<br>Dépôt : Feucherolles (78)</li>
        <li><a href="tel:${site.phoneIntl}">${site.phone}</a></li>
        <li><a href="mailto:${site.email}">${site.email}</a></li>
        <li><a href="/guides/">Guides pratiques</a></li>
        <li><a href="/faq/">Questions fréquentes</a></li>
      </ul></div>
    </div>
    <div class="foot-bottom">
      <span>© ${new Date().getFullYear()} VAECO. Tous droits réservés.</span>
      <span>
        <a href="/mentions-legales/">Mentions légales</a> ·
        <a href="/politique-de-confidentialite/">Confidentialité (RGPD)</a> ·
        <a href="/cgu/">CGU</a> ·
        <a href="/cookies/">Cookies</a> ·
        <button type="button" data-open-consent>Gérer mes cookies</button> ·
        <a href="/plan-du-site/">Plan du site</a>
      </span>
    </div>
  </div>
</footer>
<div class="cookie" id="cookie" role="dialog" aria-labelledby="cookie-title" aria-describedby="cookie-text" hidden>
  <h2 id="cookie-title" tabindex="-1">Vos choix de confidentialité</h2>
  <p id="cookie-text">Ce site n'utilise aucun cookie publicitaire. Nous mesurons l'audience sans cookie ni donnée personnelle, et la carte Google Maps n'est chargée qu'avec votre accord. <a href="/cookies/">En savoir plus</a></p>
  <div class="prefs" hidden>
    <label><input type="checkbox" checked disabled> Nécessaires : mémoriser vos choix (toujours actifs)</label>
    <label><input type="checkbox" id="c-stats"> Mesure d'audience anonyme (Plausible, sans cookie)</label>
    <label><input type="checkbox" id="c-maps"> Contenus externes : carte Google Maps (dépose des cookies Google)</label>
    <button type="button" class="btn btn-choice" data-consent="save">Enregistrer mes choix</button>
  </div>
  <div class="actions">
    <button type="button" class="btn btn-choice" data-consent="none">Tout refuser</button>
    <button type="button" class="btn btn-choice" data-consent="all">Tout accepter</button>
    <button type="button" class="btn btn-ghost" data-consent="prefs">Personnaliser</button>
  </div>
</div>`;

function layout(p) {
  const url = site.url + p.path;
  const ld = [p.path === '/' ? localBusiness : { '@context': 'https://schema.org', '@type': 'WebPage', name: p.title, url, isPartOf: { '@id': site.url + '/#entreprise' } }];
  if (p.crumbs) ld.push(crumbsLd(p.crumbs));
  if (p.ld) ld.push(...[].concat(p.ld));
  const nav = NAV.map(([u, t]) => `<li><a href="${u}"${u === p.path ? ' aria-current="page"' : ''}>${t}</a></li>`).join('');
  const hero = p.hero === false ? '' : p.hero ?? `
<section class="hero page-hero">
  ${p.heroImg ? photo(p.heroImg, p.heroAlt, { eager: true, sizes: '100vw', w: 1440 }) : ''}
  <div class="wrap" data-enter>
    ${crumbsHtml(p.crumbs)}
    ${p.eyebrow ? `<span class="eyebrow">${p.eyebrow}</span>` : ''}
    <h1>${p.h1}</h1>
    ${p.intro ? `<p class="lead">${p.intro}</p>` : ''}
    ${p.heroCta ?? ''}
  </div>
</section>`;
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
${p.noindex ? '' : `<link rel="canonical" href="${url}">`}
<meta name="theme-color" content="#031246">
<meta property="og:type" content="website">
<meta property="og:locale" content="fr_FR">
<meta property="og:site_name" content="VAECO">
<meta property="og:title" content="${esc(p.ogTitle || p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.url}/assets/og-vaeco.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Camion porte-benne VAECO avec deux bennes rouges">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/albert-sans-latin.woff2?v=2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v=${VERSION}">
<script src="/assets/site.js?v=${VERSION}" defer></script>
${ld.map(o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n')}
</head>
<body>
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="site-header">
  <div class="wrap">
    <a class="brand" href="/">${LOGO}<span>VAECO</span></a>
    <nav class="nav" id="nav" aria-label="Navigation principale"><ul>${nav}</ul></nav>
    <a class="header-phone" href="tel:${site.phoneIntl}" aria-label="Appeler VAECO au ${site.phone}">${PHONE_SVG}<span class="label">${site.phone}</span></a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" aria-label="Ouvrir le menu"><span></span><span></span><span></span></button>
  </div>
</header>
<main id="contenu">
${hero}
${p.body}
</main>
${footer()}
</body>
</html>
`;
}

const all = pages({ photo, esc, site, prices, zones, faqGeneral });
for (const p of all) {
  const file = p.file || join(p.path.slice(1), 'index.html');
  const out = join(DIST, file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, layout(p));
}

// Sitemap + robots
const today = new Date().toISOString().slice(0, 10);
const indexable = all.filter(p => !p.noindex && !p.file);
writeFileSync(join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map(p => `  <url><loc>${site.url}${p.path}</loc><lastmod>${today}</lastmod><priority>${p.priority ?? 0.7}</priority></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(DIST, 'robots.txt'), `User-agent: *
Allow: /
Disallow: /merci/
Disallow: /contact.php
Disallow: /data/

Sitemap: ${site.url}/sitemap.xml
`);
console.log(`${all.length} pages, ${indexable.length} dans le sitemap`);
await import('./check.mjs');
