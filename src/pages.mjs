// Contenu de chaque page. Règle : un seul bouton principal (.btn-primary) par page.
import { conditions } from './data.mjs';

const ICONS = {
  truck: '<path d="M3 6h11v9H3zM14 9h4l3 3v3h-7"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
  bin: '<path d="M3 8h18l-2 11H5zM8 8V5h8v3"/>',
  crane: '<path d="M4 20h16M6 20V8l10-4v6M16 10v4M12 4l8 4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin: '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  euro: '<path d="M17 6a7 7 0 1 0 0 12M4 10h9M4 14h9"/>',
  recycle: '<path d="M7 19H4l3-5M17 19h3l-3-5M9 5l3-2 3 5M8 14l-3-5M16 14l3-5"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
};
const icon = n => `<div class="icon"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg></div>`;

export function pages({ photo, esc, site, prices, zones, faqGeneral }) {
  const tel = `<a class="phone" href="tel:${site.phoneIntl}">${site.phone}</a>`;
  const quoteBtn = (label = 'Demander un devis gratuit', href = '/contact/#devis') => `<a class="btn btn-primary" href="${href}">${label}</a>`;
  const heroCta = (label, href) => `<div class="hero-actions">${quoteBtn(label, href)}<a class="phone" href="tel:${site.phoneIntl}">ou appelez le ${site.phone}</a></div>`;

  const priceCards = (only) => `<div class="grid g3">${Object.entries(prices).filter(([k]) => !only || only.includes(k)).map(([k, p]) => `
    <article class="card price lift">
      <span class="tag">Dès ${p.from} € HT</span>
      <h3>${p.label}</h3>
      <table><caption class="visually-hidden">Tarifs ${esc(p.label)}</caption><tbody>
      ${Object.entries(p.sizes).filter(([s]) => +s <= 10).map(([s, v]) => `<tr><td>Benne ${s} m³</td><td>${v} € HT</td></tr>`).join('')}
      </tbody></table>
      <ul class="checks"><li>Livraison et enlèvement inclus</li><li>Traitement des déchets inclus</li><li>7 jours de location</li></ul>
      <a class="link-arrow" href="/${{ gravats: 'benne-gravats-terre', dib: 'benne-dib', bois: 'benne-bois-vegetaux' }[k]}/">Ce qui va dans cette benne</a>
    </article>`).join('')}</div>`;

  const depOptions = ['Paris', 'Hauts-de-Seine', 'Seine-Saint-Denis', "Val-d'Oise", 'Yvelines', 'Val-de-Marne', 'Seine-et-Marne', 'Autre'];
  const configurator = (dep = "Val-d'Oise", type = 'gravats') => `
  <div class="configurator" data-configurator>
    <form class="opts" aria-label="Configurateur de benne">
      <fieldset><legend>1. Vos déchets</legend><div class="chips">
        ${Object.entries(prices).map(([k, p]) => `<label><input type="radio" name="type" value="${k}"${k === type ? ' checked' : ''}><span>${p.label.replace(' (Déchets Industriels Banals)', '')}</span></label>`).join('')}
      </div></fieldset>
      <fieldset><legend>2. Le volume</legend><div class="chips" data-sizes></div></fieldset>
      <div class="field"><label for="cfg-dep">3. Le département du chantier</label>
        <select id="cfg-dep" name="dep">${depOptions.map(d => `<option${d === dep ? ' selected' : ''}>${d}</option>`).join('')}</select></div>
    </form>
    <div class="result" aria-live="polite">
      <h3 data-label>Votre benne</h3>
      <p class="total" data-total>—</p>
      <p>Prix public HT, confirmé par devis.</p>
      <ul class="checks"><li>Livraison et enlèvement</li><li>Traitement des déchets</li><li>${conditions.included}</li></ul>
      <p class="muted" style-x>Semaine supplémentaire : 50 € HT. Hors zone : supplément selon la distance.</p>
      <div class="hero-actions on-dark"><a class="btn btn-ghost" data-quote href="/contact/#devis">Recevoir ce devis</a><a class="phone" data-wa href="https://wa.me/33642959494" rel="noopener" target="_blank">Envoyer par WhatsApp</a></div>
    </div>
  </div>
  <script type="application/json" id="prices">${JSON.stringify(Object.fromEntries(Object.entries(prices).map(([k, p]) => [k, { label: p.label.replace(' (Déchets Industriels Banals)', ''), sizes: p.sizes }])))}</script>`;

  const faqBlock = (items) => `<div class="faq">${items.map(([q, a]) => `<details><summary>${q}</summary><div>${a}</div></details>`).join('')}</div>`;
  const faqLd = items => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() } })) });

  const ctaBand = (title = 'Une benne pour votre chantier ?', text = 'Devis gratuit, réponse rapide, livraison rapide en Île-de-France.') => `
  <section class="section"><div class="wrap"><div class="cta-band on-dark">
    <div><h2>${title}</h2><p>${text}</p></div>
    <a class="btn btn-ghost" href="tel:${site.phoneIntl}">Appeler le ${site.phone}</a>
  </div></div></section>`;

  const services = `<div class="grid g3">
    <a class="card photo-card" href="/location-de-benne/"><div class="ph">${photo('benne-gravats-livraison-chantier', 'Benne rouge VAECO déposée devant un chantier de rénovation', { sizes: '(max-width:600px) 100vw, 33vw' })}</div>
      <div class="body"><h3>Location de benne</h3><p>Bennes de 8 à 30 m³ pour gravats, terre, DIB, bois et végétaux, livrées sur votre chantier ou à votre domicile.</p><span class="link-arrow">Découvrir</span></div></a>
    <a class="card photo-card" href="/camion-ampirole-bras-de-grue/"><div class="ph">${photo('camion-ampirole-bras-de-grue-vaeco', 'Camion ampirole Mercedes VAECO avec son bras de levage et une benne rouge', { sizes: '(max-width:600px) 100vw, 33vw' })}</div>
      <div class="body"><h3>Ampirole bras de grue</h3><p>Camion ampirole avec chauffeur pour vos travaux et le transport de bennes ampirole.</p><span class="link-arrow">Découvrir</span></div></a>
    <a class="card photo-card" href="/transport-routier/"><div class="ph">${photo('camion-benne-amovible-vaeco', 'Camion porte-benne VAECO tractant une remorque chargée de bennes', { sizes: '(max-width:600px) 100vw, 33vw' })}</div>
      <div class="body"><h3>Transport routier</h3><p>Transport de marchandises et de matériaux, en France et à l’international, à tarifs compétitifs.</p><span class="link-arrow">Découvrir</span></div></a>
  </div>`;

  const steps = `<ol class="steps">
    <li><strong>Devis gratuit</strong>Adresse, type de déchets et volume.</li>
    <li><strong>Validation</strong>Prix et dates de dépôt et de retrait.</li>
    <li><strong>Livraison</strong>Sur la voirie ou sur votre terrain.</li>
    <li><strong>Remplissage</strong>7 jours inclus, sans dépasser les bords.</li>
    <li><strong>Enlèvement</strong>À la date prévue, déchets traités.</li>
  </ol>`;

  const zoneLinks = `<div class="grid g4">${zones.map(z => `<a class="card" href="/${z.slug}/">${icon('pin')}<h3>${z.name}</h3><p class="muted">Département ${z.dep}</p><span class="link-arrow">Location de benne ${z.short.replace(/ \(\d+\)/, '')}</span></a>`).join('')}
    <a class="card" href="/zones-d-intervention/">${icon('truck')}<h3>Hors zone ?</h3><p class="muted">Livraison possible avec supplément.</p><span class="link-arrow">Toutes les zones</span></a></div>`;

  const out = [];

  /* ---------- Accueil ---------- */
  out.push({
    path: '/', priority: 1.0,
    title: 'Location de benne en Île-de-France dès 300 € HT | VAECO',
    description: 'Location de bennes gravats, DIB, bois et végétaux de 8 à 30 m³ à Paris et en Île-de-France. Livraison et traitement inclus. Devis gratuit : 06 42 95 94 94.',
    ld: faqLd(faqGeneral.slice(0, 4)),
    hero: `
<section class="hero hero-home">
  ${photo('camion-benne-amovible-vaeco', 'Camion porte-benne VAECO avec deux bennes rouges sur une route de chantier', { eager: true, sizes: '100vw', w: 1440 })}
  <div class="wrap" data-enter>
    <span class="eyebrow">Location de bennes · Yvelines (78) et ouest parisien</span>
    <h1>Location de bennes et transport BTP en Île-de-France</h1>
    <p class="lead">Bennes de 8 à 30 m³ <strong>dès 300 € HT</strong>, livraison, enlèvement et traitement des déchets inclus, 7 jours de location compris. Pour les pros du BTP comme pour les particuliers.</p>
    ${heroCta('Demander un devis gratuit')}
    <ul class="trust">
      <li><span class="stars" aria-hidden="true">★★★★★</span><span><strong>Service 5 étoiles</strong><br>basé sur des avis réels</span></li>
      <li><span><strong>Plus de 5 ans</strong><br>d’expérience</span></li>
      <li><span><strong>Des milliers</strong><br>de clients satisfaits</span></li>
    </ul>
  </div>
</section>`,
    body: `
<section class="section"><div class="wrap">
  <div class="section-head"><span class="eyebrow">Nos services</span><h2>Trois métiers pour vos chantiers</h2><p class="lead">Construction, rénovation ou démolition : VAECO met à votre disposition des bennes et des camions adaptés au transport des matériaux et à l’évacuation des déchets.</p></div>
  ${services}
</div></section>

<section class="section alt" id="configurateur"><div class="wrap">
  <div class="section-head"><span class="eyebrow">Prix en 10 secondes</span><h2>Configurez votre benne, voyez le prix</h2><p class="lead">Choisissez vos déchets et le volume : le prix affiché comprend déjà la livraison, l’enlèvement et le traitement.</p></div>
  ${configurator()}
</div></section>

<section class="section"><div class="wrap">
  <div class="section-head"><span class="eyebrow">Tarifs</span><h2>Des prix clairs, tout compris</h2><p class="lead">Choisissez parmi nos tarifs adaptés à vos besoins. Pas de frais cachés : livraison et enlèvement inclus dans la zone définie.</p></div>
  ${priceCards()}
  <p><a class="link-arrow" href="/tarifs/">Grands volumes, options et conditions</a></p>
</div></section>

<section class="section on-dark"><div class="wrap">
  <div class="section-head"><span class="eyebrow">Comment ça marche</span><h2>Votre benne en cinq étapes</h2></div>
  ${steps}
</div></section>

<section class="section"><div class="wrap split">
  <div>
    <span class="eyebrow">À propos</span>
    <h2>Une entreprise de transport spécialisée dans la benne</h2>
    <p>Notre parc réunit les principaux modèles des chantiers BTP : bennes basculantes, hydrauliques et amovibles. Nous vous aidons à choisir la bonne benne et à la gérer, avec des tarifs abordables et une assistance technique.</p>
    <ul class="checks"><li><strong>Simplicité</strong> : une location accessible et sans effort.</li><li><strong>Rapidité</strong> : réservation en quelques clics, livraison rapide.</li><li><strong>Proximité</strong> : un dépôt à Feucherolles (78), à 30 km de Paris.</li></ul>
    <a class="link-arrow" href="/a-propos/">Qui sommes-nous</a>
  </div>
  <div class="frame">${photo('location-benne-rue-paris', 'Camion VAECO livrant une benne rouge dans une rue commerçante', { sizes: '(max-width:900px) 100vw, 45vw' })}</div>
</div></section>

<section class="section alt"><div class="wrap">
  <div class="section-head"><span class="eyebrow">Zones de service</span><h2>Nous livrons dans toute l’Île-de-France</h2></div>
  ${zoneLinks}
</div></section>

<section class="section"><div class="wrap">
  <div class="section-head"><span class="eyebrow">FAQ</span><h2>Vos questions sur la location de benne</h2></div>
  ${faqBlock(faqGeneral.slice(0, 4))}
  <p><a class="link-arrow" href="/faq/">Toutes les questions</a></p>
</div></section>
${ctaBand()}`,
  });

  /* ---------- Location de benne (pilier) ---------- */
  out.push({
    path: '/location-de-benne/', priority: 0.9, crumbs: [['/location-de-benne/', 'Location de benne']],
    title: 'Location de benne 8 à 30 m³ : gravats, DIB, bois | VAECO',
    description: 'Louez une benne pour gravats, terre, DIB, bois ou végétaux : bennes basculantes, hydrauliques et amovibles livrées partout en Île-de-France, dès 300 € HT.',
    heroImg: 'benne-gravats-livraison-chantier', heroAlt: 'Benne VAECO posée devant un chantier', eyebrow: 'Location de benne',
    h1: 'Location de benne pour chantiers et particuliers',
    intro: 'Une benne livrée sur votre chantier ou à votre domicile, enlevée à la date prévue, déchets traités selon leur nature. Dès 300 € HT, 7 jours inclus.',
    heroCta: heroCta('Demander un devis gratuit'),
    body: `
<section class="section"><div class="wrap">
  <div class="section-head"><h2>Quelle benne pour quels déchets ?</h2><p class="lead">Le tri conditionne le prix : une benne bien remplie avec le bon type de déchets vous évite tout déclassement.</p></div>
  ${priceCards()}
</div></section>
<section class="section alt"><div class="wrap split">
  <div>
    <h2>Notre parc de bennes</h2>
    <p>Nous proposons les modèles les plus utilisés sur les chantiers du BTP :</p>
    <ul class="checks"><li><strong>Bennes basculantes</strong> pour décharger rapidement les matériaux ;</li><li><strong>Bennes hydrauliques</strong> pour les charges lourdes ;</li><li><strong>Bennes amovibles</strong>, déposées puis reprises par notre camion porte-benne.</li></ul>
    <p>Volumes : 8 et 10 m³ pour la plupart des chantiers, jusqu’à 30 m³ en DIB pour les gros volumes.</p>
    <a class="link-arrow" href="/guides/choisir-sa-benne/">Comment choisir le bon volume</a>
  </div>
  <div class="frame">${photo('camion-porte-benne-chantier', 'Camion porte-benne VAECO avec une benne grise sur un chantier', { sizes: '(max-width:900px) 100vw, 45vw' })}</div>
</div></section>
<section class="section"><div class="wrap">
  <div class="section-head"><h2>Calculez le prix de votre benne</h2></div>
  ${configurator()}
</div></section>
<section class="section on-dark"><div class="wrap"><div class="section-head"><h2>Le déroulé d’une location</h2></div>${steps}</div></section>
${ctaBand()}`,
  });

  /* ---------- Bennes par déchet ---------- */
  const wasteInfo = {
    gravats: { path: '/benne-gravats-terre/', h1: 'Benne gravats et terre', img: 'benne-gravats-livraison-chantier',
      title: 'Location benne gravats et terre dès 300 € HT | VAECO',
      desc: 'Benne gravats et terre de 8, 10 ou 12 m³ pour chantier, rénovation ou terrassement. Livraison, enlèvement et traitement inclus. Île-de-France.',
      intro: 'Pour les chantiers de construction, de rénovation et de terrassement : béton, briques, parpaings, carrelage, pierres et terre.',
      yes: ['Béton, briques, parpaings', 'Carrelage, tuiles, faïence', 'Pierres, cailloux, sable', 'Terre (sans végétaux)'],
      no: ['Plâtre et plaques de plâtre', 'Bois, plastique, métal mélangés', 'Déchets verts', 'Déchets dangereux (amiante, peintures, solvants)'],
      warn: 'Une benne gravats qui contient du plâtre ou des déchets mélangés est déclassée en DIB et facturée au tarif DIB. Les gravats sont lourds : une benne trop chargée est facturée au volume supérieur.' },
    dib: { path: '/benne-dib/', h1: 'Benne DIB (déchets industriels banals)', img: 'camion-porte-benne-chantier',
      title: 'Location benne DIB 8 à 30 m³ dès 420 € HT | VAECO',
      desc: 'Benne DIB pour déchets non dangereux de chantier ou d’activité : 8 à 30 m³, livraison, enlèvement et traitement inclus en Île-de-France.',
      intro: 'Pour les déchets non dangereux en mélange : idéal pour un chantier de démolition, un vidage de local ou une rénovation complète.',
      yes: ['Déchets de chantier en mélange', 'Plâtre et plaques de plâtre', 'Plastiques, emballages, cartons', 'Bois, métaux, isolants non dangereux'],
      no: ['Amiante', 'Pots de peinture, solvants, huiles', 'Bouteilles de gaz, batteries', 'Pneus'],
      warn: 'Pour les déchets dangereux, une filière spécifique est obligatoire : appelez-nous avant de les mettre dans la benne.' },
    bois: { path: '/benne-bois-vegetaux/', h1: 'Benne bois et végétaux', img: 'camion-benne-amovible-vaeco',
      title: 'Location benne bois et végétaux dès 350 € HT | VAECO',
      desc: 'Benne 8 ou 10 m³ pour branchages, déchets verts, palettes et bois. Livraison, enlèvement et traitement inclus en Île-de-France.',
      intro: 'Pour l’élagage, le débroussaillage, le jardinage et le bois de chantier : branchages, tontes, souches, palettes.',
      yes: ['Branchages, tailles de haies', 'Tontes, feuilles, déchets verts', 'Palettes et bois brut', 'Souches (selon taille)'],
      no: ['Bois traité dangereux (traverses…)', 'Terre et gravats', 'Plastiques, sacs, pots', 'Déchets ménagers'],
      warn: 'Une benne bois/végétaux mélangée à d’autres déchets peut être déclassée et facturée au tarif correspondant.' },
  };
  for (const [k, w] of Object.entries(wasteInfo)) {
    const p = prices[k];
    out.push({
      path: w.path, crumbs: [['/location-de-benne/', 'Location de benne'], [w.path, w.h1]],
      title: w.title, description: w.desc, heroImg: w.img, heroAlt: `Benne VAECO pour ${p.label.toLowerCase()}`,
      eyebrow: `Dès ${p.from} € HT`, h1: w.h1, intro: w.intro, heroCta: heroCta('Demander un devis gratuit'),
      body: `
<section class="section"><div class="wrap">
  <div class="section-head"><h2>Ce que vous pouvez mettre dans la benne</h2></div>
  <div class="grid g2">
    <div class="card">${icon('shield')}<h3>Accepté</h3><ul class="checks">${w.yes.map(x => `<li>${x}</li>`).join('')}</ul></div>
    <div class="card">${icon('bin')}<h3>À ne pas mettre</h3><ul>${w.no.map(x => `<li>${x}</li>`).join('')}</ul></div>
  </div>
  <p class="note-inline" style-x><strong>Bon à savoir :</strong> ${w.warn}</p>
</div></section>
<section class="section alt"><div class="wrap">
  <div class="section-head"><h2>Tarifs ${p.label}</h2></div>
  <div class="table-wrap"><table class="data"><thead><tr><th scope="col">Volume</th><th scope="col">Prix HT</th><th scope="col">Inclus</th></tr></thead><tbody>
  ${Object.entries(p.sizes).map(([s, v]) => `<tr><td>Benne ${s} m³</td><td><strong>${v.toLocaleString('fr-FR')} €</strong></td><td>Livraison, enlèvement, traitement, 7 jours</td></tr>`).join('')}
  </tbody></table></div>
</div></section>
<section class="section"><div class="wrap"><div class="section-head"><h2>Votre prix en direct</h2></div>${configurator("Val-d'Oise", k)}</div></section>
${ctaBand()}`,
    });
  }

  /* ---------- Ampirole ---------- */
  out.push({
    path: '/camion-ampirole-bras-de-grue/', priority: 0.8, crumbs: [['/camion-ampirole-bras-de-grue/', 'Ampirole bras de grue']],
    title: 'Location camion ampirole bras de grue avec chauffeur | VAECO',
    description: 'Louez un camion ampirole bras de grue avec chauffeur pour vos travaux et le transport de bennes ampirole, à Paris et en Île-de-France. Devis gratuit.',
    heroImg: 'camion-ampirole-bras-de-grue-vaeco', heroAlt: 'Camion ampirole Mercedes VAECO avec son bras de levage', eyebrow: 'Avec chauffeur',
    h1: 'Location de camion ampirole bras de grue avec chauffeur',
    intro: 'Une solution rapide et fiable pour les particuliers et les entreprises : un camion ampirole et son chauffeur pour vos travaux et le transport de bennes ampirole.',
    heroCta: heroCta('Réserver un camion ampirole', '/contact/?service=Ampirole+Bras+De+Grue#devis'),
    body: `
<section class="section"><div class="wrap split">
  <div>
    <h2>Pourquoi un camion ampirole ?</h2>
    <p>L’ampirole (ou ampliroll) est un camion équipé d’un bras de levage qui charge, transporte et dépose les bennes sans engin supplémentaire. Avec un chauffeur VAECO, vous n’avez rien à gérer : il manœuvre, dépose et reprend la benne.</p>
    <ul class="checks"><li>Camion loué avec son chauffeur</li><li>Dépose et reprise de bennes ampirole</li><li>Transport de matériaux pour vos travaux</li><li>Pour entreprises et particuliers</li></ul>
  </div>
  <div class="frame">${photo('benne-gravats-livraison-chantier', 'Bras de levage d’un camion VAECO saisissant une benne devant un chantier', { sizes: '(max-width:900px) 100vw, 45vw' })}</div>
</div></section>
<section class="section alt"><div class="wrap">
  <div class="section-head"><h2>Les avantages VAECO</h2></div>
  <div class="grid g3">
    <div class="card lift">${icon('clock')}<h3>Rapidité</h3><p>Réservation simple et intervention rapide sur votre chantier.</p></div>
    <div class="card lift">${icon('pin')}<h3>Proximité</h3><p>Depuis notre dépôt de Feucherolles (78), nous intervenons dans les Yvelines, les Hauts-de-Seine, le Val-d’Oise et à Paris.</p></div>
    <div class="card lift">${icon('euro')}<h3>Prix sur devis</h3><p>Un tarif clair selon la durée, la distance et la mission.</p></div>
  </div>
</div></section>
${ctaBand('Besoin d’un ampirole ?', 'Décrivez votre chantier, nous vous rappelons avec un prix.')}`,
  });

  /* ---------- Transport routier ---------- */
  out.push({
    path: '/transport-routier/', priority: 0.8, crumbs: [['/transport-routier/', 'Transport routier']],
    title: 'Transport routier de marchandises et matériaux BTP | VAECO',
    description: 'Transport routier de marchandises et de matériaux, en France et à l’international, pour entreprises et particuliers. Tarifs compétitifs, livraison rapide.',
    heroImg: 'camion-benne-amovible-vaeco', heroAlt: 'Camion VAECO et sa remorque sur la route', eyebrow: 'France et international',
    h1: 'Transport routier de marchandises et de matériaux',
    intro: 'Une solution fiable et pratique pour transporter vos marchandises à l’échelle nationale et internationale, avec des tarifs compétitifs et une livraison rapide.',
    heroCta: heroCta('Demander un devis transport', '/contact/?service=Transport+Routier#devis'),
    body: `
<section class="section"><div class="wrap">
  <div class="section-head"><h2>Ce que nous transportons</h2></div>
  <div class="grid g3">
    <div class="card lift">${icon('truck')}<h3>Matériaux de chantier</h3><p>Transport des matériaux de construction jusqu’à vos chantiers.</p></div>
    <div class="card lift">${icon('bin')}<h3>Bennes et déchets</h3><p>Transport de bennes pleines vers les centres de traitement adaptés.</p></div>
    <div class="card lift">${icon('shield')}<h3>Marchandises</h3><p>Pour les entreprises et les particuliers, en France et à l’international.</p></div>
  </div>
</div></section>
<section class="section alt"><div class="wrap split">
  <div class="frame">${photo('camion-porte-benne-chantier', 'Camion VAECO stationné sur un chantier par beau temps', { sizes: '(max-width:900px) 100vw, 45vw' })}</div>
  <div><h2>Un transporteur qui connaît le BTP</h2><p>VAECO met ses camions à la disposition des professionnels du BTP pour le transport des matériaux et l’évacuation des déchets de chantier.</p><ul class="checks"><li>Tarifs compétitifs</li><li>Livraison rapide</li><li>Pour entreprises et particuliers</li></ul></div>
</div></section>
${ctaBand('Un transport à organiser ?', 'Indiquez le départ, l’arrivée et la marchandise : nous vous envoyons un prix.')}`,
  });

  /* ---------- Tarifs ---------- */
  out.push({
    path: '/tarifs/', priority: 0.9, crumbs: [['/tarifs/', 'Tarifs']],
    title: 'Prix location benne 2026 : tarifs gravats, DIB, bois | VAECO',
    description: 'Tous nos prix de location de benne : gravats dès 300 € HT, bois dès 350 € HT, DIB dès 420 € HT. Livraison, enlèvement, traitement et 7 jours inclus.',
    eyebrow: 'Tarifs', h1: 'Prix de location de benne, tout compris', heroImg: 'camion-porte-benne-chantier', heroAlt: 'Camion porte-benne VAECO',
    intro: 'Les prix ci-dessous incluent la livraison, l’enlèvement, le traitement des déchets et 7 jours de location dans notre zone.',
    heroCta: heroCta('Demander un devis gratuit'),
    body: `
<section class="section"><div class="wrap">
  <div class="section-head"><h2>Grille tarifaire complète</h2></div>
  <div class="table-wrap"><table class="data"><thead><tr><th scope="col">Volume</th>${Object.values(prices).map(p => `<th scope="col">${p.label}</th>`).join('')}</tr></thead><tbody>
  ${[8, 10, 12, 15, 20, 30].map(s => `<tr><td>${s} m³</td>${Object.values(prices).map(p => `<td>${p.sizes[s] ? `<strong>${p.sizes[s].toLocaleString('fr-FR')} € HT</strong>` : '—'}</td>`).join('')}</tr>`).join('')}
  </tbody></table></div>
</div></section>
<section class="section alt"><div class="wrap"><div class="section-head"><h2>Configurateur de prix</h2></div>${configurator()}</div></section>
<section class="section"><div class="wrap">
  <div class="section-head"><h2>Options et suppléments</h2></div>
  <div class="grid g3">
    <div class="card">${icon('clock')}<h3>Semaine supplémentaire</h3><p><strong>${conditions.extraWeek}</strong>, à partir de la fin de la première semaine.</p></div>
    <div class="card">${icon('truck')}<h3>Passage à vide</h3><p><strong>${conditions.emptyTrip}</strong> en cas de non-utilisation ou de chargement incorrect.</p></div>
    <div class="card">${icon('pin')}<h3>Livraison hors zone</h3><p>Supplément calculé en fonction de la distance.</p></div>
  </div>
  <p><a class="link-arrow" href="/conditions-de-location/">Conditions générales de location</a></p>
</div></section>
${ctaBand()}`,
  });

  /* ---------- Zones ---------- */
  out.push({
    path: '/zones-d-intervention/', priority: 0.8, crumbs: [['/zones-d-intervention/', 'Zones d’intervention']],
    title: 'Zones d’intervention : location de benne en Île-de-France | VAECO',
    description: 'VAECO livre des bennes depuis Feucherolles (78) : Yvelines, Hauts-de-Seine, Val-d’Oise et Paris, et au-delà avec supplément selon la distance.',
    eyebrow: 'Île-de-France', h1: 'Nos zones d’intervention', heroImg: 'location-benne-rue-paris', heroAlt: 'Camion VAECO dans une rue de Paris',
    intro: 'Depuis notre dépôt de Feucherolles (78), nous livrons des bennes dans un rayon d’environ 30 km : Yvelines, Hauts-de-Seine, Val-d’Oise et Paris. Au-delà, livraison possible avec supplément.',
    heroCta: heroCta('Demander un devis gratuit'),
    body: `<section class="section"><div class="wrap"><div class="section-head"><h2>Choisissez votre département</h2></div>${zoneLinks}</div></section>${ctaBand()}`,
  });

  for (const z of zones) {
    const zFaq = [
      [`Combien coûte une benne ${z.prep} ?`, `<p>Les prix sont les mêmes que dans toute notre zone : dès 300 € HT pour une benne gravats de 8 m³, 350 € HT pour le bois et les végétaux, 420 € HT pour le DIB. Livraison, enlèvement, traitement et 7 jours de location inclus.</p>`],
      [`Quel délai de livraison ${z.prep} ?`, `<p>${z.in48h ? `Nous livrons en général sous 48 h ${z.prep}.` : 'Le délai dépend de votre commune et de nos disponibilités.'} Pour une date précise, appelez le ${site.phone}.</p>`],
      ...faqGeneral.slice(2, 4),
    ];
    out.push({
      path: `/${z.slug}/`, priority: 0.8, crumbs: [['/zones-d-intervention/', 'Zones'], [`/${z.slug}/`, z.name]],
      title: `Location de benne ${z.name} (${z.dep}) dès 300 € HT | VAECO`,
      description: `Location de benne ${z.prep} (${z.dep}) dès 300 € HT : gravats, DIB, bois, 8 à 30 m³. Livraison et traitement inclus. Devis gratuit au ${site.phone}.`,
      heroImg: z.img, heroAlt: `Benne VAECO livrée ${z.prep}`, eyebrow: `Département ${z.dep}`,
      h1: `Location de benne ${z.prep} (${z.dep})`, intro: z.lead, heroCta: heroCta('Demander un devis gratuit'),
      ld: faqLd(zFaq),
      body: `
<section class="section"><div class="wrap">
  <div class="section-head"><h2>Votre prix ${z.prep}</h2><p class="lead">Le département est déjà sélectionné : choisissez vos déchets et le volume.</p></div>
  ${configurator(z.name === 'Val-d’Oise' ? "Val-d'Oise" : z.name)}
</div></section>
<section class="section alt"><div class="wrap">
  <div class="section-head"><h2>Communes desservies ${z.prep}</h2><p>${z.communes.length > 10 ? 'Toutes les communes du département, dont :' : 'Toutes les communes du département, notamment :'}</p></div>
  <ul class="communes">${z.communes.map(c => `<li>${c}</li>`).join('')}</ul>
  ${z.note ? `<p class="lead" style-x>${z.note}</p>` : ''}
</div></section>
<section class="section"><div class="wrap">
  <div class="section-head"><h2>Tarifs de location ${z.prep}</h2></div>
  ${priceCards()}
</div></section>
<section class="section"><div class="wrap">
  <div class="section-head"><h2>Questions fréquentes ${z.prep}</h2></div>
  ${faqBlock(zFaq)}
</div></section>
${ctaBand(`Une benne ${z.prep} ?`)}`,
    });
  }

  /* ---------- À propos ---------- */
  out.push({
    path: '/a-propos/', crumbs: [['/a-propos/', 'À propos']],
    title: 'À propos de VAECO : location de bennes dans les Yvelines (78)',
    description: 'VAECO, entreprise de transport spécialisée dans la location de bennes pour le BTP dans les Yvelines (78) : plus de 5 ans d’expérience, des milliers de clients.',
    heroImg: 'camion-benne-amovible-vaeco', heroAlt: 'Camion VAECO avec ses bennes', eyebrow: 'Qui sommes-nous',
    h1: 'VAECO, spécialiste de la benne pour le BTP',
    intro: 'Une entreprise de transport, siège à Argenteuil et dépôt à Feucherolles (78), qui met à la disposition des professionnels et des particuliers des bennes et des camions adaptés à chaque chantier.',
    heroCta: heroCta('Demander un devis gratuit'),
    body: `
<section class="section"><div class="wrap split">
  <div>
    <h2>Notre histoire</h2>
    <p>Pour vos chantiers de construction, de rénovation ou de démolition, choisissez parmi nos bennes pour le transport des matériaux et l’évacuation des déchets. Notre parc est composé des principaux modèles utilisés sur les chantiers BTP : bennes basculantes, hydrauliques et amovibles.</p>
    <p>Nous offrons des tarifs abordables et une assistance technique pour vous aider à choisir et à gérer la bonne benne. Lancé il y a plus de 5 ans, notre service a déjà satisfait des milliers de clients.</p>
  </div>
  <div class="frame">${photo('camion-ampirole-bras-de-grue-vaeco', 'Camion ampirole VAECO sur une route de campagne', { sizes: '(max-width:900px) 100vw, 45vw' })}</div>
</div></section>
<section class="section alt"><div class="wrap">
  <div class="section-head"><h2>Nos valeurs</h2><p class="lead">Les principes qui guident notre entreprise.</p></div>
  <div class="grid g3">
    <div class="card lift">${icon('shield')}<h3>Simplicité</h3><p>Une expérience fluide, pour rendre la location de camions et de bennes accessible et sans effort.</p></div>
    <div class="card lift">${icon('clock')}<h3>Rapidité</h3><p>Un service conçu pour être rapide : vous réservez votre benne en quelques clics.</p></div>
    <div class="card lift">${icon('pin')}<h3>Proximité</h3><p>Une disponibilité locale pour répondre vite à nos clients, où qu’ils se trouvent en Île-de-France.</p></div>
  </div>
</div></section>
${ctaBand()}`,
  });

  /* ---------- Conditions de location ---------- */
  out.push({
    path: '/conditions-de-location/', crumbs: [['/tarifs/', 'Tarifs'], ['/conditions-de-location/', 'Conditions de location']],
    title: 'Conditions générales de location de bennes | VAECO',
    description: 'Durée incluse, semaine supplémentaire, passage à vide, déclassement, surcharge, traitement des déchets : les conditions de location de bennes VAECO.',
    eyebrow: 'Conditions', h1: 'Conditions générales de location de bennes', hero: undefined,
    intro: 'Les règles qui s’appliquent à chaque location, pour un prix sans surprise.',
    heroCta: heroCta('Demander un devis gratuit'),
    body: `
<section class="section"><div class="wrap prose">
  <h2>Conditions de location</h2>
  <ul><li><strong>Durée incluse :</strong> la location comprend une durée maximale d’une semaine (7 jours).</li>
  <li><strong>Semaine supplémentaire :</strong> ${conditions.extraWeek}, à partir de la fin de la première semaine.</li>
  <li><strong>Passage à vide :</strong> en cas de non-utilisation ou de chargement incorrect, le passage à vide est facturé ${conditions.emptyTrip}.</li></ul>
  <h2>Règlement et conditions spécifiques</h2>
  <ul><li><strong>Gravats non propres ou mélangés :</strong> toute benne contenant des gravats non conformes (déchets mélangés avec des gravats, plâtre…) est déclassée en DIB et facturée en conséquence.</li>
  <li><strong>Bennes surchargées :</strong> en cas de surcharge (poids ou dépassement des bords), la benne est déclassée en volume supérieur et facturée au tarif correspondant.</li>
  <li><strong>Traitement des déchets :</strong> les tarifs incluent le traitement spécifique des déchets selon leur type.</li></ul>
  <h2>Inclus dans les tarifs</h2>
  <ul><li><strong>Livraison et enlèvement :</strong> inclus dans le tarif, dans la zone définie.</li>
  <li><strong>Traitement des déchets :</strong> conformément à leur nature (gravats, bois, DIB…).</li></ul>
  <h2>Suppléments et options</h2>
  <ul><li><strong>Livraison hors zone :</strong> supplément calculé en fonction de la distance.</li></ul>
</div></section>
${ctaBand()}`,
  });

  /* ---------- FAQ ---------- */
  out.push({
    path: '/faq/', crumbs: [['/faq/', 'FAQ']], ld: faqLd(faqGeneral),
    title: 'FAQ location de benne : prix, autorisation, délais | VAECO',
    description: 'Types de bennes, prix, déroulé d’une location, autorisation de voirie, déchets mélangés, hors zone : toutes les réponses sur la location de benne.',
    eyebrow: 'FAQ', h1: 'Questions fréquentes sur la location de benne',
    intro: 'Tout ce qu’il faut savoir avant de louer une benne avec VAECO.', heroCta: heroCta('Demander un devis gratuit'),
    body: `<section class="section"><div class="wrap prose">${faqBlock(faqGeneral)}</div></section>${ctaBand('Une autre question ?', 'Appelez-nous : un conseiller vous répond et vous aide à choisir votre benne.')}`,
  });

  /* ---------- Guides ---------- */
  const guides = [
    { slug: 'choisir-sa-benne', h1: 'Comment choisir le volume de sa benne ?', title: 'Quel volume de benne choisir : 8, 10 ou 30 m³ ? | Guide VAECO',
      desc: 'Benne 8, 10, 12 ou 30 m³ : comment choisir le bon volume et le bon type de benne selon vos déchets et votre chantier, sans payer de déclassement.',
      body: `<h2>1. Commencez par le type de déchets</h2><p>Le type de déchets compte plus que le volume : il détermine la benne et le prix. Des gravats propres vont en benne <a href="/benne-gravats-terre/">gravats / terre</a>, des déchets verts en benne <a href="/benne-bois-vegetaux/">bois / végétaux</a>, un mélange de déchets non dangereux en benne <a href="/benne-dib/">DIB</a>.</p>
      <h2>2. Estimez le volume</h2><ul><li><strong>8 m³</strong> : le format le plus courant, adapté à la majorité des petits chantiers de rénovation et de jardin.</li><li><strong>10 à 12 m³</strong> : rénovation plus lourde, démolition partielle, terrassement.</li><li><strong>15 à 30 m³ (DIB)</strong> : vidage de local, démolition, gros chantier.</li></ul>
      <h2>3. Attention au poids</h2><p>Les gravats et la terre sont très lourds : une petite benne remplie de gravats peut atteindre la charge maximale du camion avant d’être pleine. Une benne surchargée (poids ou dépassement des bords) est facturée au volume supérieur.</p>
      <h2>4. En cas de doute, appelez</h2><p>Décrivez votre chantier au ${site.phone} : nous vous conseillons le bon format, gratuitement.</p>` },
    { slug: 'autorisation-voirie-benne', h1: 'Autorisation de voirie pour une benne : le guide', title: 'Autorisation de voirie pour poser une benne : démarches | VAECO',
      desc: 'Poser une benne sur la voie publique demande une autorisation de la mairie (permis de stationnement). Démarches, délais et pièces à fournir.',
      body: `<h2>Quand faut-il une autorisation ?</h2><ul><li><strong>Voie publique</strong> (rue, trottoir, place de stationnement) : oui, une autorisation de voirie, aussi appelée permis de stationnement, est obligatoire.</li><li><strong>Terrain privé</strong> (cour, jardin, parking privé) : aucune autorisation si la benne ne gêne pas la circulation publique.</li></ul>
      <h2>À qui la demander ?</h2><p>À la mairie de la commune où la benne sera posée (à Paris, auprès des services de voirie de la Ville). Chaque commune a son propre formulaire et ses propres tarifs de redevance.</p>
      <h2>Les informations à fournir</h2><ul><li>Les dimensions exactes de la benne ;</li><li>La durée d’occupation (dates de dépôt et de retrait) ;</li><li>L’emplacement et un plan de signalisation.</li></ul>
      <h2>Quel délai ?</h2><p>Comptez généralement 7 à 10 jours ouvrés : faites la demande dès que vos dates sont fixées.</p>
      <h2>Nous vous aidons</h2><p>Nous vous fournissons les dimensions exactes de la benne et les dates de dépôt et de retrait pour préparer votre dossier.</p>` },
    { slug: 'tri-dechets-chantier', h1: 'Bien trier ses déchets de chantier', title: 'Tri des déchets de chantier : gravats, DIB, bois | Guide VAECO',
      desc: 'Gravats, DIB, bois, déchets dangereux : comment trier les déchets de votre chantier pour payer le juste prix et respecter la réglementation.',
      body: `<h2>Pourquoi trier ?</h2><p>Chaque type de déchets suit sa propre filière de traitement. Une benne bien triée coûte moins cher : une benne gravats propre est facturée au tarif gravats, la même benne mélangée est déclassée en DIB.</p>
      <h2>Les trois grandes familles</h2><ul><li><strong>Inertes (gravats, terre)</strong> : béton, briques, tuiles, pierres, terre. Pas de plâtre.</li><li><strong>Bois et végétaux</strong> : branchages, déchets verts, palettes, bois brut.</li><li><strong>DIB</strong> : déchets non dangereux en mélange (plâtre, plastiques, cartons, isolants non dangereux…).</li></ul>
      <h2>Et les déchets dangereux ?</h2><p>Amiante, peintures, solvants, huiles, batteries : ils ne vont dans aucune benne classique et relèvent de filières spécialisées. Demandez-nous conseil avant de les évacuer.</p>
      <h2>Organiser le tri sur le chantier</h2><p>Sur un chantier qui produit beaucoup de gravats et de déchets mélangés, deux bennes séparées reviennent souvent moins cher qu’une seule benne DIB.</p>` },
  ];
  out.push({
    path: '/guides/', crumbs: [['/guides/', 'Guides']],
    title: 'Guides pratiques location de benne et déchets de chantier | VAECO',
    description: 'Choisir le volume de sa benne, obtenir une autorisation de voirie, trier ses déchets de chantier : nos guides pratiques.',
    eyebrow: 'Guides', h1: 'Guides pratiques', intro: 'Nos conseils pour louer la bonne benne et gérer vos déchets de chantier.',
    heroCta: heroCta('Demander un devis gratuit'),
    body: `<section class="section"><div class="wrap"><div class="section-head"><h2>Tous nos guides</h2></div><div class="grid g3">${guides.map(g => `<a class="card" href="/guides/${g.slug}/">${icon('bin')}<h3>${g.h1}</h3><p class="muted">${g.desc}</p><span class="link-arrow">Lire le guide</span></a>`).join('')}</div></div></section>${ctaBand()}`,
  });
  for (const g of guides) out.push({
    path: `/guides/${g.slug}/`, crumbs: [['/guides/', 'Guides'], [`/guides/${g.slug}/`, g.h1]],
    title: g.title, description: g.desc, eyebrow: 'Guide', h1: g.h1, intro: g.desc, heroCta: heroCta('Demander un devis gratuit'),
    ld: { '@context': 'https://schema.org', '@type': 'Article', headline: g.h1, author: { '@type': 'Organization', name: 'VAECO' }, publisher: { '@id': site.url + '/#entreprise' }, datePublished: '2026-12-16', image: site.url + '/assets/og-vaeco.jpg' },
    body: `<section class="section"><div class="wrap prose">${g.body}</div></section>${ctaBand()}`,
  });

  /* ---------- Contact ---------- */
  const deps = ['Paris', 'Hauts-de-Seine', 'Seine-Saint-Denis', "Val-d'Oise", 'Yvelines', 'Val-de-Marne', 'Seine-et-Marne', 'Autre'];
  out.push({
    path: '/contact/', priority: 0.9, crumbs: [['/contact/', 'Contact']],
    title: 'Contact et devis gratuit location de benne | VAECO Argenteuil',
    description: 'Demandez votre devis gratuit de location de benne, de camion ampirole ou de transport : 06 42 95 94 94, contact@vaeco.fr, 131 avenue Jean Jaurès, Argenteuil.',
    eyebrow: 'Contact', h1: 'Demandez votre devis gratuit', intro: 'Nous sommes là pour vous aider. Remplissez le formulaire ou appelez-nous : réponse rapide.',
    heroCta: '',
    body: `
<section class="section" id="devis"><div class="wrap split">
  <div>
    <h2>Votre demande</h2>
    <form class="form" action="/contact.php" method="post" data-validate novalidate>
      <p class="form-status" id="form-status" role="alert"></p>
      <div class="row">
        <div class="field"><label for="nom">Nom et prénom <span class="req" aria-hidden="true">*</span></label><input id="nom" name="nom" autocomplete="name" required maxlength="120" aria-describedby="err-nom"><p class="err" id="err-nom"></p></div>
        <div class="field"><label for="telephone">Téléphone <span class="req" aria-hidden="true">*</span></label><input id="telephone" name="telephone" type="tel" autocomplete="tel" inputmode="tel" required maxlength="30" aria-describedby="err-telephone"><p class="err" id="err-telephone"></p></div>
      </div>
      <div class="field"><label for="email">E-mail <span class="muted">(facultatif)</span></label><input id="email" name="email" type="email" autocomplete="email" maxlength="160" aria-describedby="err-email"><p class="err" id="err-email"></p></div>
      <div class="row">
        <div class="field"><label for="service">Service <span class="req" aria-hidden="true">*</span></label><select id="service" name="service" required aria-describedby="err-service"><option value="">Sélectionner le service</option><option>Location De Benne</option><option>Ampirole Bras De Grue</option><option>Transport Routier</option></select><p class="err" id="err-service"></p></div>
        <div class="field"><label for="dep">Département du chantier</label><select id="dep" name="dep"><option value="">Sélectionner</option>${deps.map(d => `<option>${d}</option>`).join('')}</select></div>
      </div>
      <div class="field"><label for="message">Informations complémentaires</label><textarea id="message" name="message" maxlength="3000" placeholder="Adresse du chantier, type de déchets, volume, dates souhaitées…" aria-describedby="err-message"></textarea><p class="err" id="err-message"></p></div>
      <div class="hp" aria-hidden="true"><label for="site_web">Ne pas remplir ce champ</label><input id="site_web" name="site_web" tabindex="-1" autocomplete="off"></div>
      <input type="hidden" name="ts" value="">
      <div class="field"><label class="consent"><input type="checkbox" name="rgpd" value="1" required aria-describedby="err-rgpd"><span>J’accepte que VAECO utilise ces informations pour répondre à ma demande de devis. Voir notre <a href="/politique-de-confidentialite/">politique de confidentialité</a>.</span></label><p class="err" id="err-rgpd"></p></div>
      <p class="muted">* Champs obligatoires.</p>
      <div><button class="btn btn-primary" type="submit">Envoyer ma demande</button></div>
    </form>
  </div>
  <div>
    <h2>Nos coordonnées</h2>
    <ul class="contact-list">
      <li>${icon('phone')}<div><strong>Téléphone</strong><br><a href="tel:${site.phoneIntl}">${site.phone}</a></div></li>
      <li>${icon('mail')}<div><strong>E-mail</strong><br><a href="mailto:${site.email}">${site.email}</a></div></li>
      <li>${icon('pin')}<div><strong>Siège social</strong><br>131 Avenue Jean Jaurès, 95100 Argenteuil<br>Dépôt : Feucherolles (78)</div></li>
    </ul>
    <div class="map-box" data-map="https://www.google.com/maps?q=131+Avenue+Jean+Jaur%C3%A8s+95100+Argenteuil&amp;output=embed">
      <div><p>La carte Google Maps dépose des cookies Google : elle ne s’affiche qu’avec votre accord.</p><button type="button" class="btn btn-ghost" data-map-accept>Afficher la carte</button>
      <p><a href="https://www.google.com/maps/search/?api=1&amp;query=131+Avenue+Jean+Jaur%C3%A8s+95100+Argenteuil" rel="noopener" target="_blank">Ouvrir l’itinéraire dans Google Maps</a></p></div>
    </div>
  </div>
</div></section>`,
  });

  out.push({
    path: '/merci/', noindex: true, title: 'Demande envoyée | VAECO', description: 'Votre demande de devis a bien été envoyée.',
    eyebrow: 'Merci', h1: 'Votre demande est bien envoyée', intro: `Nous vous rappelons rapidement. Pour une urgence, appelez le ${site.phone}.`,
    heroCta: `<div class="hero-actions"><a class="btn btn-primary" href="/">Retour à l’accueil</a></div>`, body: '',
  });

  /* ---------- Pages légales ---------- */
  const todo = t => `<mark>[À compléter : ${t}]</mark>`;
  const legal = (path, h1, title, description, html) => out.push({ path, crumbs: [[path, h1]], title, description, eyebrow: 'Informations légales', h1, intro: `Dernière mise à jour : 16 décembre 2026.`, heroCta: heroCta('Demander un devis gratuit'), body: `<section class="section"><div class="wrap prose">${html}</div></section>`, priority: 0.3 });

  legal('/mentions-legales/', 'Mentions légales', 'Mentions légales | VAECO', 'Mentions légales du site vaeco.fr : éditeur, hébergeur, propriété intellectuelle.', `
  <h2>Éditeur du site</h2>
  <p>VAECO, ${todo('forme juridique (SAS, SARL, EI…) et capital social')}<br>
  Siège : 131 Avenue Jean Jaurès, 95100 Argenteuil<br>
  SIREN / SIRET : ${todo('numéro SIRET')} — RCS ${todo('ville du RCS')}<br>
  N° TVA intracommunautaire : ${todo('numéro de TVA')}<br>
  Téléphone : ${site.phone} — E-mail : <a href="mailto:${site.email}">${site.email}</a><br>
  Directeur de la publication : ${todo('nom du dirigeant')}</p>
  <h2>Hébergement</h2>
  <p>${todo('nom, adresse et téléphone de l’hébergeur')}</p>
  <h2>Propriété intellectuelle</h2>
  <p>L’ensemble des contenus de ce site (textes, photographies, logo) est la propriété de VAECO, sauf mention contraire. Toute reproduction sans autorisation écrite est interdite.</p>
  <h2>Données personnelles et cookies</h2>
  <p>Voir notre <a href="/politique-de-confidentialite/">politique de confidentialité</a> et notre <a href="/cookies/">politique de cookies</a>.</p>
  <h2>Médiation de la consommation</h2>
  <p>Conformément au Code de la consommation, le client particulier peut recourir gratuitement à un médiateur : ${todo('nom et site du médiateur de la consommation')}.</p>`);

  legal('/politique-de-confidentialite/', 'Politique de confidentialité (RGPD)', 'Politique de confidentialité et RGPD | VAECO', 'Comment VAECO collecte, utilise et protège vos données personnelles, et comment exercer vos droits (RGPD).', `
  <div class="toc"><strong>Sommaire</strong><ul><li><a href="#responsable">Responsable du traitement</a></li><li><a href="#donnees">Données collectées</a></li><li><a href="#finalites">Finalités et bases légales</a></li><li><a href="#duree">Durées de conservation</a></li><li><a href="#destinataires">Destinataires</a></li><li><a href="#droits">Vos droits</a></li><li><a href="#securite">Sécurité</a></li></ul></div>
  <h2 id="responsable">Responsable du traitement</h2>
  <p>VAECO, 131 Avenue Jean Jaurès, 95100 Argenteuil — <a href="mailto:${site.email}">${site.email}</a>.</p>
  <h2 id="donnees">Données collectées</h2>
  <ul><li><strong>Formulaire de devis :</strong> nom et prénom, téléphone, e-mail (facultatif), service souhaité, département, message.</li><li><strong>Appels et e-mails :</strong> les informations que vous nous communiquez.</li><li><strong>Mesure d’audience :</strong> statistiques agrégées et anonymes (pages vues, provenance, type d’appareil), sans cookie ni adresse IP conservée.</li><li><strong>Sécurité :</strong> une empreinte chiffrée et temporaire de l’adresse IP pour limiter les envois abusifs du formulaire (supprimée sous 2 heures).</li></ul>
  <h2 id="finalites">Finalités et bases légales</h2>
  <table class="data"><thead><tr><th scope="col">Finalité</th><th scope="col">Base légale</th></tr></thead><tbody>
  <tr><td>Répondre à votre demande de devis et vous recontacter</td><td>Mesures précontractuelles (art. 6.1.b RGPD) et consentement</td></tr>
  <tr><td>Exécuter la location et facturer</td><td>Exécution du contrat (art. 6.1.b) et obligation légale (art. 6.1.c)</td></tr>
  <tr><td>Protéger le formulaire contre le spam</td><td>Intérêt légitime (art. 6.1.f)</td></tr>
  <tr><td>Mesurer l’audience du site de façon anonyme</td><td>Intérêt légitime (art. 6.1.f), désactivable</td></tr>
  <tr><td>Afficher la carte Google Maps</td><td>Consentement (art. 6.1.a)</td></tr>
  </tbody></table>
  <h2 id="duree">Durées de conservation</h2>
  <ul><li>Demandes de devis sans suite : 3 ans à compter du dernier contact.</li><li>Données clients : durée de la relation commerciale, puis 3 ans.</li><li>Factures et pièces comptables : 10 ans (obligation légale).</li><li>Vos choix de cookies : 6 mois.</li></ul>
  <h2 id="destinataires">Destinataires</h2>
  <p>Vos données sont destinées uniquement à VAECO. Elles ne sont jamais vendues. Nos prestataires techniques y accèdent dans la limite de leur mission : l’hébergeur du site (${todo('nom de l’hébergeur')}), la messagerie e-mail, Plausible Analytics (Union européenne, données anonymes) et, si vous l’acceptez, Google (carte).</p>
  <h2 id="droits">Vos droits</h2>
  <p>Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité de vos données, et du droit de retirer votre consentement à tout moment. Écrivez à <a href="mailto:${site.email}">${site.email}</a> ou au 131 Avenue Jean Jaurès, 95100 Argenteuil. Nous répondons sous un mois.</p>
  <p>Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir la CNIL (<a href="https://www.cnil.fr/fr/plaintes" rel="noopener">cnil.fr</a>).</p>
  <h2 id="securite">Sécurité</h2>
  <p>Le site est servi uniquement en HTTPS. Le formulaire est vérifié côté serveur, aucune clé d’accès n’est présente dans le code du site, et l’accès aux données est limité aux personnes qui en ont besoin.</p>`);

  legal('/cgu/', 'Conditions générales d’utilisation', 'Conditions générales d’utilisation (CGU) | VAECO', 'Conditions générales d’utilisation du site vaeco.fr : accès, tarifs indicatifs, configurateur de prix, propriété intellectuelle et responsabilité.', `
  <h2>1. Objet</h2><p>Les présentes conditions encadrent l’utilisation du site vaeco.fr, édité par VAECO. En naviguant sur le site, vous les acceptez.</p>
  <h2>2. Accès au site</h2><p>Le site est accessible gratuitement, 24 h/24, sauf interruption pour maintenance ou cas de force majeure. VAECO ne peut être tenue responsable d’une indisponibilité.</p>
  <h2>3. Informations et tarifs</h2><p>Les prix affichés sont indiqués hors taxes (HT), à titre indicatif, pour la zone de livraison définie. Seul le devis accepté engage VAECO et le client. Les conditions de la location sont détaillées dans nos <a href="/conditions-de-location/">conditions générales de location</a>.</p>
  <h2>4. Configurateur de prix</h2><p>Le configurateur donne une estimation fondée sur nos tarifs publics. Il ne vaut pas devis : le prix final tient compte de l’adresse, du type réel de déchets et des options.</p>
  <h2>5. Formulaire de contact</h2><p>Vous vous engagez à fournir des informations exactes et à ne pas utiliser le formulaire à des fins de prospection, de spam ou de façon abusive.</p>
  <h2>6. Propriété intellectuelle</h2><p>Les textes, photographies, logo et éléments graphiques sont protégés. Toute reproduction ou réutilisation sans accord écrit de VAECO est interdite.</p>
  <h2>7. Liens externes</h2><p>Le site peut contenir des liens vers d’autres sites (Google Maps, WhatsApp, CNIL). VAECO n’est pas responsable de leur contenu.</p>
  <h2>8. Responsabilité</h2><p>VAECO s’efforce de fournir des informations exactes et à jour mais ne peut garantir l’absence d’erreur. Les guides pratiques sont donnés à titre informatif : renseignez-vous auprès de votre mairie pour les démarches administratives.</p>
  <h2>9. Données personnelles</h2><p>Voir notre <a href="/politique-de-confidentialite/">politique de confidentialité</a>.</p>
  <h2>10. Droit applicable</h2><p>Les présentes CGU sont soumises au droit français. Tout litige relève des tribunaux compétents, après tentative de résolution amiable.</p>`);

  legal('/cookies/', 'Politique de cookies', 'Politique de cookies | VAECO', 'Les cookies et traceurs utilisés sur vaeco.fr et comment gérer vos choix.', `
  <p>Ce site n’utilise <strong>aucun cookie publicitaire ni de suivi</strong>. Vous pouvez modifier vos choix à tout moment : <button type="button" class="btn btn-ghost" data-open-consent>Gérer mes cookies</button></p>
  <table class="data"><thead><tr><th scope="col">Nom</th><th scope="col">Finalité</th><th scope="col">Durée</th><th scope="col">Consentement</th></tr></thead><tbody>
  <tr><td>vaeco-consent (stockage local)</td><td>Mémoriser vos choix</td><td>6 mois</td><td>Non requis (nécessaire)</td></tr>
  <tr><td>Plausible Analytics</td><td>Statistiques de visite anonymes, sans cookie</td><td>Aucun stockage</td><td>Non requis, désactivable</td></tr>
  <tr><td>Google Maps (contact)</td><td>Afficher la carte d’accès</td><td>Selon Google</td><td>Oui, chargée seulement après accord</td></tr>
  </tbody></table>
  <p>Le refus est aussi simple que l’acceptation : le bouton « Tout refuser » est affiché au même niveau que « Tout accepter ».</p>`);

  out.push({
    path: '/plan-du-site/', crumbs: [['/plan-du-site/', 'Plan du site']], priority: 0.3,
    title: 'Plan du site | VAECO', description: 'Toutes les pages du site VAECO : services, tarifs, zones de livraison, guides et informations légales.',
    eyebrow: 'Navigation', h1: 'Plan du site', heroCta: heroCta('Demander un devis gratuit'), intro: 'Toutes les pages du site.',
    body: '__SITEMAP__',
  });
  const sm = out.find(p => p.path === '/plan-du-site/');
  sm.body = `<section class="section"><div class="wrap prose"><ul>${out.filter(p => !p.noindex).map(p => `<li><a href="${p.path}">${p.h1 || 'Accueil'}</a></li>`).join('')}</ul></div></section>`;


  out.push({
    path: '/404', file: '404.html', noindex: true, title: 'Page introuvable | VAECO', description: 'Cette page n’existe pas ou a été déplacée.',
    hero: false,
    body: `<section class="section notfound"><div class="wrap" data-enter>
      <p class="big" aria-hidden="true">404</p>
      <h1>Cette page a été enlevée avec la benne</h1>
      <p class="lead">La page que vous cherchez n’existe pas ou a été déplacée. Voici où aller :</p>
      <div class="hero-actions">${quoteBtn('Retour à l’accueil', '/')}<a class="link-arrow" href="/tarifs/">Voir les tarifs</a><a class="link-arrow" href="/contact/">Nous contacter</a></div>
    </div></section>`,
  });

  return out.map(p => ({ ...p, body: (p.body || '').replace(/ style-x/g, '') }));
}
