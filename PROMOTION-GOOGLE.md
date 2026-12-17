# VAECO : plan pour apparaître sur Google

Aujourd'hui, une recherche « VAECO location benne Argenteuil » ne renvoie rien sur VAECO.
Les clients cherchent « location benne + ville ». Sur ces recherches, Google montre d'abord la **carte avec 3 entreprises** (fiche Google Business Profile), puis les sites.
Les étapes sont classées par effet, de la plus forte à la plus faible. Les étapes 1 à 4 sont gratuites.

---

## Étape 0 : mettre le nouveau site en ligne (préalable)

vaeco.fr est encore l'ancien site. Promouvoir avant la mise en ligne enverrait Google sur l'ancien.
Copier le dossier `dist/` chez l'hébergeur (voir `RAPPORT.md`), puis faire une vraie demande de devis pour tester l'e-mail.

---

## Étape 1 : fiche Google Business Profile (le levier n°1)

Sur https://business.google.com, avec le compte Google de l'entreprise.

| Champ | À mettre |
|---|---|
| Nom | `VAECO` (rien de plus : ajouter des mots-clés au nom est interdit et peut suspendre la fiche) |
| Catégorie principale | **Service de location de bennes** |
| Catégories secondaires | Entreprise de transport routier · Service d'enlèvement des déchets · Service de location de grues |
| Type | Entreprise de services **avec zone desservie** (si les clients ne viennent pas au dépôt, masquer l'adresse) |
| Zone desservie | Yvelines · Hauts-de-Seine · Val-d'Oise · Paris (≈ 30 km autour du dépôt de Feucherolles) |
| Téléphone | 06 42 95 94 94 |
| Site web | https://vaeco.fr/ |
| Lien de réservation | https://vaeco.fr/contact/#devis |
| Horaires | **À vous de les donner** (je n'en ai inventé aucun) |

**Description (619 caractères, limite 750) :**

> VAECO loue des bennes avec livraison et enlèvement sur chantier ou chez les particuliers, depuis son dépôt de Feucherolles (78), dans un rayon d'environ 30 km. Bennes de 8 à 30 m³ pour gravats, terre, déchets industriels banals (DIB), bois et déchets verts. Benne gravats 8 m³ dès 300 € HT, 7 jours de location inclus. VAECO propose aussi la location de camion ampirole avec bras de grue et chauffeur, et le transport routier de matériaux pour le BTP. Interventions dans les Yvelines, les Hauts-de-Seine, le Val-d'Oise et à Paris. Siège social à Argenteuil (95). Devis gratuit en ligne ou par téléphone, réponse rapide.

**Services** (onglet Services, avec prix) :

- Location benne gravats et terre : 8 m³ 300 € HT, 10 m³ 350 € HT, 12 m³ 420 € HT
- Location benne DIB : de 8 m³ (420 € HT) à 30 m³ (1 200 € HT)
- Location benne bois et déchets verts : 8 m³ 350 € HT, 10 m³ 400 € HT
- Camion ampirole bras de grue avec chauffeur : sur devis
- Transport routier de matériaux : sur devis

**Photos** : ajouter les 5 photos du site (logo, camions, bennes), puis **une nouvelle photo par semaine** prise sur un chantier (benne posée, camion en livraison). Les fiches avec des photos récentes ressortent mieux.

**Validation** : Google envoie un code (par vidéo, téléphone ou courrier). Tant que la fiche n'est pas validée, elle n'apparaît pas.

### 4 premières publications (une par semaine, onglet « Ajouter une actualité »)

1. **Benne gravats dès 300 € HT** : Benne 8 m³ pour gravats et terre livrée sur votre chantier en Île-de-France, 7 jours inclus. Devis gratuit. → bouton « Réserver » vers https://vaeco.fr/benne-gravats-terre/
2. **Quelle taille de benne choisir ?** : 8, 10, 12 m³ ou plus ? Notre guide vous aide à choisir selon vos travaux. → https://vaeco.fr/guides/choisir-sa-benne/
3. **Camion ampirole avec chauffeur** : dépose et reprise de bennes, levage de matériaux avec bras de grue. → https://vaeco.fr/camion-ampirole-bras-de-grue/
4. **Benne sur la voie publique : l'autorisation** : quand et comment la demander à la mairie. → https://vaeco.fr/guides/autorisation-voirie-benne/

---

## Étape 2 : les avis clients (le levier n°2)

Le nombre d'avis et leur fraîcheur pèsent beaucoup sur la carte Google.
Une fois la fiche validée, copier le **lien « Demander des avis »** de la fiche et l'envoyer à chaque client après l'enlèvement de la benne :

> Bonjour, merci d'avoir choisi VAECO pour votre benne. Si vous êtes satisfait, un avis Google nous aide beaucoup : [lien]. Bonne fin de chantier !

À ne pas faire : acheter des avis, écrire de faux avis, ou offrir une remise contre un avis. Google l'interdit et peut supprimer la fiche.
Répondre à **chaque** avis, même court, et poliment aux avis négatifs.

---

## Étape 3 : Google Search Console (indexer le nouveau site)

Sur https://search.google.com/search-console :

1. Ajouter une propriété **Domaine** `vaeco.fr`, et la valider avec l'enregistrement TXT donné par Google, à ajouter dans la zone DNS chez le registrar.
2. Menu **Sitemaps** → envoyer `https://vaeco.fr/sitemap.xml`.
3. Menu **Inspection de l'URL** → « Demander une indexation » pour : l'accueil, `/location-de-benne/`, `/tarifs/`, et les 7 pages départements.
4. Après 2 à 4 semaines, regarder **Performances** : les recherches qui font venir des visites, et les pages en position 5 à 15, à renforcer.

Les anciennes adresses WordPress sont redirigées (301) par `.htaccess` : Google transfère leur ancienneté aux nouvelles pages.

---

## Étape 4 : mêmes coordonnées partout (citations)

Google compare le nom, l'adresse et le téléphone trouvés sur d'autres sites. Il faut les écrire **à l'identique** partout : `VAECO · 131 Avenue Jean Jaurès, 95100 Argenteuil · 06 42 95 94 94 · https://vaeco.fr`.

- Pages Jaunes (pro.pagesjaunes.fr)
- Bing Places (bingplaces.com), qui peut importer la fiche Google
- Apple Business Connect (businessconnect.apple.com), pour Plans sur iPhone
- Page Facebook et Instagram de l'entreprise
- Annuaires BTP gratuits (fédérations, chambre de métiers)

---

## Étape 5 (payante, en option) : Google Ads

Pour apparaître **dès demain** en haut des résultats, en attendant que le référencement naturel monte (2 à 6 mois).
Rien n'est lancé sans votre accord sur le budget. Point de départ raisonnable : **15 à 20 € par jour**, à ajuster après 2 semaines.

- **Campagne** : Réseau de recherche uniquement (décocher le Réseau Display). Objectif : appels et formulaires.
- **Zone** : rayon de 30 km autour de Feucherolles (78), option « Présence : personnes situées dans la zone ».
- **Suivi** : compter les clics sur le numéro de téléphone et l'arrivée sur la page `/merci/` (= devis envoyé).
- **Mots-clés** (en expression exacte ou expression) :
  `location benne`, `location benne gravats`, `benne gravats`, `location benne 10m3`, `location benne paris`, `location benne val d'oise`, `location benne hauts de seine`, `location benne 93`, `location benne dib`, `location camion ampirole`, `camion bras de grue avec chauffeur`
- **Mots-clés à exclure** : `gratuit`, `emploi`, `recrutement`, `occasion`, `achat`, `vendre`, `jouet`, `big bag`, `déchetterie horaires`
- **Annonce** (titres de 30 caractères max., descriptions de 90 max., déjà vérifiés) :
  - Titres : `Location de Benne en IDF` · `Benne Gravats dès 300 € HT` · `Livraison sur Votre Chantier` · `Devis Gratuit et Rapide` · `Bennes de 8 à 30 m³` · `Dépôt à Feucherolles (78)` · `Camion Ampirole avec Grue`
  - Descriptions : `Bennes pour gravats, terre, DIB, bois et végétaux. 7 jours de location inclus.` · `Paris, 92, 93, 95, 78, 94 et 77. Demandez votre devis en ligne ou appelez-nous.`
  - Extension d'appel : 06 42 95 94 94. Liens annexes : Tarifs · Benne gravats · Benne DIB · Zones d'intervention.

---

## Ce que je peux faire pour vous

Je ne peux ni me connecter à vos comptes Google, ni valider une fiche, ni dépenser de budget publicitaire.
Une fois connecté dans le navigateur de l'application, je peux en revanche remplir avec vous la fiche Business Profile, la Search Console ou la campagne Ads : je saisis les champs et vous validez chaque envoi.
