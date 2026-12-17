# Site VAECO

Site vitrine statique de VAECO (location de bennes, camion ampirole, transport, Île-de-France).

- `src/` : sources (textes et prix dans `data.mjs`, pages dans `pages.mjs`).
- `dist/` : site prêt à mettre en ligne (HTML, `.htaccess`, `contact.php`).

Régénérer : `python src/images.py` (images, si les photos changent) puis `node src/build.mjs` (pages + contrôle automatique).

Avant la mise en ligne, voir `RAPPORT.md`.
