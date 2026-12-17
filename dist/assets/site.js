/* VAECO — menu, cookies (consentement), carte, configurateur, validation du formulaire. Aucune clé ni secret ici. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Menu mobile */
  const btn = $('.menu-btn'), nav = $('#nav');
  if (btn && nav) {
    const setMenu = open => {
      btn.setAttribute('aria-expanded', open);
      btn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
      nav.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    };
    btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
    addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); btn.focus(); } });
    matchMedia('(min-width: 1081px)').addEventListener('change', e => { if (e.matches) setMenu(false); });
  }

  /* Consentement cookies — stocké 6 mois (recommandation CNIL), refus aussi simple que l'acceptation */
  const KEY = 'vaeco-consent', SIX_MONTHS = 182 * 864e5;
  const read = () => { try { const c = JSON.parse(localStorage.getItem(KEY)); return c && Date.now() - c.t < SIX_MONTHS ? c : null; } catch { return null; } };
  const save = c => { localStorage.setItem(KEY, JSON.stringify({ ...c, t: Date.now() })); apply(); };
  const banner = $('#cookie');

  function apply() {
    const c = read() || {};
    // Mesure d'audience Plausible : sans cookie ni donnée personnelle, désactivable ici.
    if (c.stats !== false && !$('#plausible')) {
      const s = document.createElement('script');
      s.id = 'plausible'; s.defer = true; s.src = 'https://plausible.io/js/script.js';
      s.dataset.domain = 'vaeco.fr';
      document.head.append(s);
    }
    if (c.maps) $$('[data-map]').forEach(loadMap);
  }
  function loadMap(box) {
    if (box.classList.contains('loaded')) return;
    const f = document.createElement('iframe');
    f.src = box.dataset.map; f.title = 'Carte : VAECO, 131 avenue Jean Jaurès, Argenteuil';
    f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
    box.replaceChildren(f); box.classList.add('loaded');
  }
  function openBanner(showPrefs) {
    const c = read() || {};
    $('#c-maps').checked = !!c.maps;
    $('#c-stats').checked = c.stats !== false;
    $('.prefs', banner).hidden = !showPrefs;
    banner.hidden = false;
    $('h2', banner).focus();
  }
  if (banner) {
    banner.addEventListener('click', e => {
      const a = e.target.closest('[data-consent]')?.dataset.consent;
      if (!a) return;
      if (a === 'prefs') { $('.prefs', banner).hidden = false; return; }
      if (a === 'all') save({ maps: true, stats: true });
      if (a === 'none') save({ maps: false, stats: false });
      if (a === 'save') save({ maps: $('#c-maps').checked, stats: $('#c-stats').checked });
      banner.hidden = true;
    });
    $$('[data-open-consent]').forEach(b => b.addEventListener('click', () => openBanner(true)));
    if (!read()) banner.hidden = false;
  }
  $$('[data-map-accept]').forEach(b => b.addEventListener('click', () => { save({ ...(read() || { stats: true }), maps: true }); if (banner) banner.hidden = true; }));
  apply();

  /* Configurateur de benne : prix publics VAECO (HT, livraison, enlèvement et traitement inclus) */
  const conf = $('[data-configurator]');
  if (conf) {
    const PRICES = JSON.parse($('#prices').textContent);
    const update = () => {
      const type = $('input[name=type]:checked', conf).value;
      const sizes = PRICES[type].sizes;
      const sizeBox = $('[data-sizes]', conf);
      let size = $('input[name=size]:checked', conf)?.value;
      if (sizeBox.dataset.for !== type) {
        sizeBox.dataset.for = type;
        if (!sizes[size]) size = Object.keys(sizes)[0];
        sizeBox.replaceChildren(...Object.keys(sizes).map(v => {
          const l = document.createElement('label');
          l.innerHTML = `<input type="radio" name="size" value="${v}"${v === size ? ' checked' : ''}><span>${v} m³</span>`;
          return l;
        }));
      }
      size = $('input[name=size]:checked', conf).value;
      const dep = $('select[name=dep]', conf);
      $('[data-total]', conf).textContent = sizes[size].toLocaleString('fr-FR') + ' € HT';
      $('[data-label]', conf).textContent = `Benne ${PRICES[type].label} de ${size} m³`;
      const q = new URLSearchParams({ service: 'Location De Benne', dechet: PRICES[type].label, volume: size + ' m³', dep: dep.value });
      $('[data-quote]', conf).href = '/contact/?' + q + '#devis';
      const msg = `Bonjour VAECO, je souhaite un devis pour une benne ${PRICES[type].label} de ${size} m³ (${dep.value}).`;
      $('[data-wa]', conf).href = 'https://wa.me/33642959494?text=' + encodeURIComponent(msg);
    };
    conf.addEventListener('change', update);
    update();
  }

  /* Formulaire : préremplissage depuis le configurateur + validation sous chaque champ */
  const form = $('form[data-validate]');
  if (form) {
    const p = new URLSearchParams(location.search);
    for (const [k, v] of p) {
      const el = form.elements[k];
      if (el && el.tagName === 'SELECT' && [...el.options].some(o => o.value === v)) el.value = v;
    }
    if (p.get('dechet') && form.elements.message && !form.elements.message.value)
      form.elements.message.value = `Benne ${p.get('dechet')} de ${p.get('volume') || ''}. Adresse du chantier : `;
    form.elements.ts.value = Date.now();

    const rules = {
      nom: v => v.trim().length >= 2 || 'Indiquez votre nom et prénom.',
      telephone: v => /^(?:\+33\s?|0)[1-9](?:[\s.-]?\d{2}){4}$/.test(v.trim()) || 'Indiquez un numéro de téléphone français valide (ex. 06 12 34 56 78).',
      email: v => !v.trim() || /^[\x21-\x3f\x41-\x7e]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(v.trim()) || 'Cette adresse e-mail ne semble pas valide.',
      service: v => !!v || 'Choisissez un service.',
      message: v => v.length <= 3000 || 'Votre message est trop long (3 000 caractères maximum).',
      rgpd: (v, el) => el.checked || 'Votre accord est nécessaire pour que nous puissions vous recontacter.',
    };
    const check = name => {
      const el = form.elements[name]; if (!el) return true;
      const r = rules[name](el.value, el);
      const err = $('#err-' + name);
      el.setAttribute('aria-invalid', r !== true);
      if (err) err.textContent = r === true ? '' : r;
      return r === true;
    };
    Object.keys(rules).forEach(n => form.elements[n]?.addEventListener('blur', () => check(n)));
    const SAVED = 'vaeco-form', fields = ['nom', 'telephone', 'email', 'service', 'dep', 'message'];
    if (p.get('erreur')) {
      try { const v = JSON.parse(sessionStorage.getItem(SAVED)) || {}; fields.forEach(k => { if (v[k]) form.elements[k].value = v[k]; }); } catch {}
    }
    form.addEventListener('submit', e => {
      const bad = Object.keys(rules).filter(n => !check(n));
      if (bad.length) { e.preventDefault(); form.elements[bad[0]].focus(); return; }
      sessionStorage.setItem(SAVED, JSON.stringify(Object.fromEntries(fields.map(k => [k, form.elements[k].value]))));
      form.querySelector('[type=submit]').disabled = true;
    });
    addEventListener('pageshow', () => { form.querySelector('[type=submit]').disabled = false; });
  }
  if (location.pathname === '/merci/') sessionStorage.removeItem('vaeco-form');
  const st = new URLSearchParams(location.search).get('erreur');
  if (st && $('#form-status')) $('#form-status').textContent =
    st === 'spam' ? "Votre message n'a pas pu être envoyé. Merci de réessayer dans un instant ou de nous appeler au 06 42 95 94 94."
    : "Certains champs sont incomplets. Vérifiez le formulaire ou appelez-nous au 06 42 95 94 94.";
})();
