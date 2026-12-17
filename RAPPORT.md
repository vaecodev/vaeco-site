# VAECO : nouveau site, rapport avant mise en production

Dossier à mettre en ligne : `dist/` (tout son contenu, y compris `.htaccess`, à la racine du domaine).
Pour régénérer les pages après une modification : `node src/build.mjs` (textes dans `src/pages.mjs`, prix et communes dans `src/data.mjs`).
Pour régénérer les images : `python src/images.py`.

## Ce qui a été fait (31 pages)

| Pages | Détail |
|---|---|
| Accueil | Photo réelle, prix dès le premier écran, configurateur de prix, tarifs, étapes, zones, FAQ |
| Services (3) | Location de benne, camion ampirole bras de grue, transport routier |
| Bennes (3) | Gravats/terre, DIB, bois/végétaux : ce qui est accepté ou non, grille de prix |
| Tarifs + conditions | Grille complète 8 à 30 m³, suppléments, conditions générales de location |
| Zones (8) | Page générale + 7 départements (75, 92, 93, 95, 78, 94, 77), communes, FAQ locale |
| Guides (4) | Choisir son volume, autorisation de voirie, tri des déchets, sommaire |
| À propos, FAQ, Contact, Merci | Formulaire de devis validé, coordonnées, carte |
| Légal (5) | Mentions légales, Confidentialité (RGPD), CGU, Cookies, Plan du site |
| 404 | Page personnalisée |

**Ce qui le rend unique :** un configurateur de prix (type de déchets + volume + département → prix tout compris en direct), qui préremplit le devis ou envoie la demande par WhatsApp.

## Votre liste, point par point

| Point | État |
|---|---|
| Page RGPD | ✅ `/politique-de-confidentialite/` (finalités, bases légales, durées, droits, CNIL) |
| Page CGU | ✅ `/cgu/` |
| Sécurité des API | ✅ Aucune clé dans le code du site. L'adresse de réception des devis reste côté serveur (`contact.php`) |
| HTTPS forcé | ✅ `.htaccess` : HTTP→HTTPS et www→sans www (301), plus HSTS |
| Bannière cookies | ✅ « Tout refuser » au même niveau que « Tout accepter », choix modifiable dans le pied de page, conservé 6 mois |
| Meta title SEO | ✅ Un titre unique par page (≤ 65 caractères) + description (≤ 160) + adresse canonique |
| Image de partage (Open Graph) | ✅ `assets/og-vaeco.jpg` 1200×630, avec une vraie photo de camion |
| Favicon | ✅ Logo VAECO redessiné : `.ico`, 32 px, Apple 180 px, 192/512 px + manifest |
| Sitemap.xml et robots.txt | ✅ 29 pages dans le sitemap, robots.txt pointe dessus |
| Textes alternatifs (ALT) | ✅ Toutes les images (vérifié automatiquement) |
| Compression des images | ✅ 1,9 Mo de JPEG → WebP en 3 tailles ; le téléphone charge la petite version |
| Vitesse | ✅ Page d'accueil ≈ 350 Ko au total, 4 fichiers, police hébergée sur le site, images en chargement différé |
| Contraste et accessibilité | ✅ Bouton bleu un peu plus foncé (#0062C9 au lieu de #007CFB) pour être lisible (norme AA) ; lien d'évitement, focus visible, menu au clavier, titres dans l'ordre, cibles tactiles ≥ 44 px, animations coupées si l'utilisateur le demande |
| Responsive | ✅ Vérifié en 375, 768 et 1440 px : aucun débordement horizontal sur les 31 pages |
| Page 404 | ✅ `404.html` + `ErrorDocument` dans `.htaccess` |
| Liens cassés | ✅ 29 liens internes testés, 0 cassé. Anciennes adresses redirigées (301) : `/about-us/` → `/a-propos/`, `/location-de-benne-paris-2/` → `/location-de-benne-paris/`, anciens sitemaps et adresses WordPress. Les autres URL sont conservées à l'identique |
| Validation des formulaires | ✅ Dans le navigateur (message sous chaque champ) et côté serveur (mêmes règles) |
| Anti-spam | ✅ Champ piège invisible, délai minimum de 3 s, 5 envois max. par heure et par IP, liste blanche des valeurs, protection contre l'injection d'en-têtes e-mail |
| Analytics RGPD | ✅ Plausible (sans cookie, hébergé en UE), désactivable dans la bannière |
| Un seul CTA principal par page | ✅ Vérifié automatiquement : exactement un bouton principal sur chaque page |
| Design conservé | ✅ Mêmes couleurs (bleu marine #031246, bleu), même police (Albert Sans), mêmes photos et logo |

Données structurées Google ajoutées : `LocalBusiness` (adresse, téléphone, zones), `FAQPage` (accueil, FAQ, départements), `BreadcrumbList`, `Article` (guides).

## ⚠️ Ce qui nécessite votre intervention

1. **Mentions légales** : compléter les champs surlignés `[À compléter…]` : forme juridique et capital, SIRET, ville du RCS, n° de TVA, nom du dirigeant, hébergeur, médiateur de la consommation (obligatoire si vous louez à des particuliers). Ils apparaissent aussi dans la page Confidentialité (hébergeur). Je n'ai pas trouvé de SIREN public pour VAECO.
2. **Prix à confirmer** (votre site actuel se contredit) :
   - ~~Benne gravats 10 m³~~ : **350 € HT confirmé** (pensez à corriger 360 € sur l’ancien site s’il reste en ligne).
   - Gravats 12 m³ (420 €) et DIB 12 à 30 m³ (550 à 1 200 €) n'apparaissent que dans la FAQ et la page 93. Je les ai repris partout.
3. **Zones 77 et 94** : elles existent dans votre sitemap mais pas dans le formulaire actuel. Sont-elles dans la zone incluse ou en supplément « hors zone » ?
4. **Listes de communes corrigées** : j'ai retiré du Val-d'Oise des communes d'autres départements (Trie-Château, Trie-la-Ville, Amblainville, Reilly, Haramont, Parfondeval, Vaux-sur-Seine), ainsi que les doublons. Villetaneuse est passée en 93, Le Chesnay-Rocquencourt en 78. Les Yvelines et la Seine-et-Marne n'avaient pas de liste : j'ai mis les villes citées dans vos textes. À compléter si vous le souhaitez.
5. **Hébergement** : le site est statique avec un petit script PHP (PHP 7.4 ou plus, Apache). Si votre hébergeur actuel fait tourner WordPress, c'est compatible. Sauvegardez l'ancien site avant de remplacer les fichiers.
6. **E-mail du formulaire** : `contact.php` envoie depuis `site@vaeco.fr` vers `contact@vaeco.fr` (expéditeur réel forcé avec `-f` pour SPF). Vérifiez que l'hébergeur autorise `mail()` et que SPF/DKIM du domaine sont en place, sinon les devis risquent d'arriver en spam. **Faites une vraie demande de test après la mise en ligne** : je n'ai pas pu exécuter le PHP (pas de PHP sur ce PC).
7. **Plausible** : créer un compte sur plausible.io (payant, environ 9 €/mois) et y ajouter le domaine `vaeco.fr`. Sans compte, le script ne collecte rien mais ne gêne pas. Alternative gratuite : Matomo auto-hébergé (je peux l'adapter).
8. **Google Search Console** : ajouter le domaine, envoyer `https://vaeco.fr/sitemap.xml` et demander l'indexation de l'accueil. Créer ou mettre à jour la **fiche Google Business Profile** (même adresse et même téléphone) : c'est le premier levier pour apparaître sur « location benne + ville ».
9. **Avis clients** : le site affiche « Service 5 étoiles, basé sur des avis réels » comme l'ancien. Je n'ai pas ajouté d'étoiles dans les résultats Google (cela demande de vrais avis publiés). Un lien vers vos avis Google serait un plus.
10. **Photos** : il n'y a que 5 photos, réutilisées sur plusieurs pages. Des photos de bennes pleines, de chantiers et de l'équipe rendraient le site plus crédible et chaque page plus unique.
11. **Réseaux sociaux** : l'ancien site affichait « Suivez-nous » sans liens. Envoyez-moi vos pages et je les ajoute.
12. **Délai de 48 h** : votre ancien site l'annonçait pour Paris, 92, 93, 95 et 78, pas pour le 77 ni le 94. Ces deux pages disent « selon votre commune ». Si le 48 h vaut aussi là-bas, mettez `in48h: true` dans `src/data.mjs`.
13. **Hébergement derrière Cloudflare ou un proxy** : la règle HTTPS de `.htaccess` peut alors boucler. Dans ce cas, prévenez-moi et je l'adapte.

## Audit et revue de code (ponytail), corrigés

- **Menu mobile cassé** : il ne s'ouvrait que sur 40 px (effet de flou de l'en-tête). Corrigé, il occupe maintenant tout l'écran.
- **Police des boutons** ignorée (règle CSS invalide) : les boutons du formulaire et des cookies sont maintenant en gras, à la bonne taille.
- **En-tête mobile** : l'icône téléphone est maintenant à droite, près du menu.
- **Cache** : la version du CSS/JS est calculée automatiquement au build. Une mise à jour est donc toujours vue par les visiteurs. Les images sont en cache 30 jours au lieu d'un an.
- **Build** : il n'efface plus les fichiers ajoutés à la main dans `dist/` (fichier de vérification Google, etc.). Les photos d'origine sont copiées dans `src/photos/`, et le projet ne dépend plus d'un autre dossier.
- **Contrôle automatique** `src/check.mjs` lancé à chaque build : un seul H1, un seul bouton principal, titres, descriptions, ALT, liens et images. Le build échoue au moindre problème.
- **Formulaire** : le service est présélectionné depuis les pages Ampirole et Transport ; la saisie est conservée si le serveur refuse l'envoi ; le bouton n'est plus bloqué après un « Retour » ; la règle de l'e-mail est la même que côté serveur ; il n'y a plus de refus après 24 h page ouverte.
- **PHP** : compatible 7.4+, les erreurs ne s'affichent plus (elles cassaient la redirection), et le dossier `data/` est protégé même sans mod_rewrite.
- **Bannière cookies** : elle se ferme quand on accepte la carte. **Menu** : il se ferme si l'écran passe en grand (tablette tournée).
- **Contenu** : retrait des phrases absentes de votre ancien site (« chauffeur expérimenté », « sable, gravier », « interlocuteur unique », 48 h en 77 et 94).
- **FAQ** : marge en trop supprimée ; la 404 et la page Merci n'ont plus d'adresse canonique.

## Vérification finale effectuée

- 31 pages générées, code 200, un seul H1, un seul bouton principal, titres et descriptions uniques, aucun saut de niveau de titre, aucune image sans ALT, aucun style ou script en ligne (compatible avec la politique de sécurité CSP).
- 0 lien interne cassé.
- 0 débordement horizontal en 375 px sur les 31 pages (revérifié après corrections) ; menu mobile ouvert sur toute la hauteur ; fermeture du menu quand l'écran passe à 1280 px.
- Formulaire testé : envoi vide refusé, message sous chaque champ, focus sur le premier champ en erreur, téléphone invalide détecté.
- Cookies testés : refus enregistré, carte Google bloquée tant qu'elle n'est pas acceptée, chargée après accord.
- Retour au formulaire après refus serveur : saisie restaurée. Carte acceptée : bannière fermée.
- `node src/build.mjs` : « Contrôle OK », et le contrôle échoue bien sur une page volontairement fausse.
- Console du navigateur : aucune erreur.

**Non vérifié :** envoi réel d'e-mail (PHP), règles `.htaccess` (pas d'Apache en local), score Lighthouse officiel.
