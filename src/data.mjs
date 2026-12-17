// Toutes les informations viennent de vaeco.fr (relevé du 16/12/2026). Ne rien inventer ici.
export const site = {
  url: 'https://vaeco.fr',
  phone: '06 42 95 94 94',
  phoneIntl: '+33642959494',
  email: 'contact@vaeco.fr',
};

// Prix HT, livraison + enlèvement + traitement inclus, 7 jours de location inclus.
// Gravats 10 m³ : 350 € HT, confirmé par le client le 16/12/2026 (l'ancien site affichait parfois 360 €).
// Gravats 12 m³ et DIB 12–30 m³ : présents seulement dans la FAQ / page Seine-Saint-Denis → à confirmer.
export const prices = {
  gravats: { label: 'Terre / Gravats', from: 300, sizes: { 8: 300, 10: 350, 12: 420 } },
  dib: { label: 'DIB (Déchets Industriels Banals)', from: 420, sizes: { 8: 420, 10: 500, 12: 550, 15: 650, 20: 800, 30: 1200 } },
  bois: { label: 'Bois / Végétaux', from: 350, sizes: { 8: 350, 10: 400 } },
};

export const conditions = {
  included: '7 jours (1 semaine) de location',
  extraWeek: '50 € HT par semaine supplémentaire',
  emptyTrip: '150 € HT',
};

export const zones = [
  { slug: 'location-de-benne-yvelines', name: 'Yvelines', short: 'Yvelines (78)', dep: '78', in48h: true, prep: 'dans les Yvelines', img: 'camion-ampirole-bras-de-grue-vaeco',
    lead: 'Notre dépôt est à Feucherolles : bennes pour gravats, terre, déchets verts, bois et DIB livrées en 48 h dans les Yvelines, avec des tarifs transparents.',
    communes: ['Feucherolles', 'Saint-Nom-la-Bretèche', 'Crespières', 'Chambourcy', 'Orgeval', 'Villepreux', 'Les Clayes-sous-Bois', 'Plaisir', 'Maule', 'Saint-Germain-en-Laye', 'Marly-le-Roi', 'Le Pecq', 'Poissy', 'Les Mureaux', 'Versailles', 'Le Chesnay-Rocquencourt', 'Chatou', 'Le Vésinet', 'Croissy-sur-Seine', 'Montesson', 'Sartrouville', 'Houilles', 'Maisons-Laffitte', 'Conflans-Sainte-Honorine', 'Mantes-la-Jolie'] },
  { slug: 'location-de-benne-hauts-de-seine-92000', name: 'Hauts-de-Seine', short: 'Hauts-de-Seine (92)', dep: '92', in48h: true, prep: 'dans les Hauts-de-Seine', img: 'benne-gravats-livraison-chantier',
    lead: 'Bennes pour gravats, terre, DIB, bois et végétaux livrées sous 48 h dans toutes les communes du 92.',
    communes: ['Boulogne-Billancourt', 'Nanterre', 'Courbevoie', 'Colombes', 'Asnières-sur-Seine', 'Rueil-Malmaison', 'Neuilly-sur-Seine', 'Issy-les-Moulineaux', 'Levallois-Perret', 'Clamart', 'Antony', 'Clichy', 'Suresnes', 'Meudon', 'Montrouge', 'Gennevilliers', 'Bagneux', 'Malakoff', 'Châtillon', 'Vanves', 'Fontenay-aux-Roses', 'Bourg-la-Reine', 'Châtenay-Malabry', 'La Garenne-Colombes', 'Le Plessis-Robinson', 'Puteaux', 'Saint-Cloud', 'Sèvres', 'Ville-d’Avray', 'Garches', 'Marnes-la-Coquette', 'Vaucresson', 'Chaville', 'Villeneuve-la-Garenne', 'Bois-Colombes'] },
  { slug: 'location-de-benne-val-d-oise-95000', name: 'Val-d’Oise', short: 'Val-d’Oise (95)', dep: '95', in48h: true, prep: 'dans le Val-d’Oise', img: 'camion-benne-amovible-vaeco',
    lead: 'Notre siège est à Argenteuil : bennes pour gravats, terre, déchets verts, bois et DIB livrées en 48 h dans tout le 95, de Cergy à Sarcelles.',
    communes: ['Argenteuil', 'Cergy', 'Sarcelles', 'Garges-lès-Gonesse', 'Franconville', 'Pontoise', 'Bezons', 'Herblay-sur-Seine', 'Taverny', 'Ermont', 'Saint-Ouen-l’Aumône', 'Cormeilles-en-Parisis', 'Gonesse', 'Montmorency', 'Deuil-la-Barre', 'Villiers-le-Bel', 'Soisy-sous-Montmorency', 'Enghien-les-Bains', 'Domont', 'Eaubonne', 'Saint-Gratien', 'Le Plessis-Bouchard', 'Montigny-lès-Cormeilles', 'Pierrelaye', 'Saint-Leu-la-Forêt', 'Osny', 'L’Isle-Adam', 'Persan', 'Beaumont-sur-Oise', 'Méry-sur-Oise', 'Valmondois', 'Auvers-sur-Oise', 'Bessancourt', 'Frépillon', 'Chauvry', 'Montmagny', 'Vauréal', 'Jouy-le-Moutier', 'Éragny', 'Neuville-sur-Oise', 'Menucourt', 'Puiseux-Pontoise', 'Courdimanche', 'Boisemont', 'Maurecourt', 'Andilly', 'Margency', 'Saint-Prix', 'Arnouville', 'Groslay', 'Sannois', 'La Frette-sur-Seine', 'Montlignon', 'Saint-Brice-sous-Forêt', 'Attainville', 'Bouffémont', 'Moisselles', 'Ézanville', 'Le Thillay', 'Villiers-Adam', 'Mériel', 'Nesles-la-Vallée', 'Butry-sur-Oise', 'Maffliers', 'Saint-Martin-du-Tertre', 'Viarmes', 'Asnières-sur-Oise', 'Noisy-sur-Oise', 'Presles', 'Nointel', 'Belloy-en-France', 'Châtenay-en-France', 'Mareil-en-France', 'Jagny-sous-Bois', 'Seugy', 'Lassy', 'Wy-dit-Joli-Village', 'Theuville', 'Bréançon', 'Charmont', 'Le Heaulme', 'Hédouville', 'Livilliers', 'Longuesse', 'Seraincourt', 'Us', 'Vienne-en-Arthies', 'Arronville', 'Berville', 'Frouville', 'Gadancourt', 'Hodent', 'Omerville', 'Saint-Clair-sur-Epte', 'Vigny', 'Avernes', 'Banthelu', 'Genainville', 'Gouzangrez', 'Guiry-en-Vexin', 'Hérouville-en-Vexin', 'Magny-en-Vexin', 'Montreuil-sur-Epte', 'Saint-Cyr-en-Arthies', 'Santeuil', 'Théméricourt', 'Vétheuil', 'Ambleville', 'Arthies', 'Bray-et-Lû', 'Chaussy', 'La Chapelle-en-Vexin', 'Cléry-en-Vexin', 'Condécourt', 'Courcelles-sur-Viosne', 'Ennery', 'Frémainville', 'Frémécourt', 'Grisy-les-Plâtres', 'Guernes', 'Haute-Isle', 'Le Perchay', 'Moussy', 'Nucourt', 'Ronquerolles', 'Sagy', 'Ableiges', 'Amenucourt', 'Villers-en-Arthies'] },
  { slug: 'location-de-benne-paris', name: 'Paris', short: 'Paris', dep: '75', in48h: true, prep: 'à Paris', img: 'location-benne-rue-paris',
    lead: 'Bennes à déchets, gravats, terre, tout-venant ou mélangés, livrées dans tous les arrondissements de Paris, avec une prise en charge complète.',
    note: 'À Paris, la benne est presque toujours posée sur la voie publique : pensez à l’autorisation de voirie auprès de la mairie, nous vous aidons à préparer le dossier.',
    communes: Array.from({ length: 20 }, (_, i) => `Paris ${i + 1}${i ? 'e' : 'er'}`) },
  { slug: 'location-de-benne-seine-saint-denis-93000', name: 'Seine-Saint-Denis', short: 'Seine-Saint-Denis (93)', dep: '93', in48h: true, prep: 'en Seine-Saint-Denis', img: 'camion-porte-benne-chantier',
    lead: 'Location de bennes pour professionnels et particuliers : gravats, terre, déchets verts, bois et DIB, livraison express en 48 h dans toutes les villes du 93.',
    communes: ['Saint-Denis', 'Aubervilliers', 'Drancy', 'Noisy-le-Grand', 'Montreuil', 'Bondy', 'Bobigny', 'Le Blanc-Mesnil', 'Pantin', 'Épinay-sur-Seine', 'La Courneuve', 'Livry-Gargan', 'Sevran', 'Villepinte', 'Les Lilas', 'Bagnolet', 'Romainville', 'Noisy-le-Sec', 'Le Pré-Saint-Gervais', 'Les Pavillons-sous-Bois', 'Aulnay-sous-Bois', 'Stains', 'Pierrefitte-sur-Seine', 'Villetaneuse', 'L’Île-Saint-Denis', 'Le Bourget', 'Dugny', 'Neuilly-sur-Marne', 'Neuilly-Plaisance', 'Gagny', 'Clichy-sous-Bois', 'Montfermeil', 'Coubron', 'Vaujours', 'Tremblay-en-France', 'Le Raincy', 'Rosny-sous-Bois', 'Saint-Ouen-sur-Seine'] },
  { slug: 'location-de-benne-val-de-marne-94000', name: 'Val-de-Marne', short: 'Val-de-Marne (94)', dep: '94', prep: 'dans le Val-de-Marne', img: 'benne-gravats-livraison-chantier',
    lead: 'Bennes pour déchets, gravats, terre, tout-venant ou mélangés dans toutes les communes du Val-de-Marne, de Créteil à Vitry-sur-Seine.',
    communes: ['Créteil', 'Alfortville', 'Arcueil', 'Bonneuil-sur-Marne', 'Boissy-Saint-Léger', 'Bry-sur-Marne', 'Cachan', 'Champigny-sur-Marne', 'Charenton-le-Pont', 'Chennevières-sur-Marne', 'Chevilly-Larue', 'Choisy-le-Roi', 'Fontenay-sous-Bois', 'Fresnes', 'Gentilly', 'Ivry-sur-Seine', 'Joinville-le-Pont', 'La Queue-en-Brie', 'Le Kremlin-Bicêtre', 'Le Perreux-sur-Marne', 'L’Haÿ-les-Roses', 'Limeil-Brévannes', 'Maisons-Alfort', 'Mandres-les-Roses', 'Marolles-en-Brie', 'Nogent-sur-Marne', 'Noiseau', 'Orly', 'Périgny', 'Rungis', 'Saint-Mandé', 'Saint-Maur-des-Fossés', 'Saint-Maurice', 'Sucy-en-Brie', 'Thiais', 'Valenton', 'Villecresnes', 'Villejuif', 'Villeneuve-le-Roi', 'Villeneuve-Saint-Georges', 'Villiers-sur-Marne', 'Vitry-sur-Seine'] },
  { slug: 'location-de-benne-seine-et-marne', name: 'Seine-et-Marne', short: 'Seine-et-Marne (77)', dep: '77', prep: 'en Seine-et-Marne', img: 'camion-porte-benne-chantier',
    lead: 'Bennes pour gravats, déchets verts, encombrants et DIB livrées dans les communes de Seine-et-Marne, de Meaux à Melun.',
    communes: ['Meaux', 'Melun', 'Chelles', 'Pontault-Combault', 'Savigny-le-Temple', 'Champs-sur-Marne'] },
];

export const faqGeneral = [
  ['Quels types de bennes proposez-vous ?',
    '<p>Trois familles, selon vos déchets :</p><ul><li><strong>Gravats / Terre</strong> (8, 10 et 12 m³) pour chantier, rénovation ou terrassement ;</li><li><strong>DIB</strong>, Déchets Industriels Banals (8 à 30 m³), pour les déchets non dangereux de chantier ou d’activité professionnelle ;</li><li><strong>Bois / Végétaux</strong> (8 et 10 m³) pour branchages, déchets verts, palettes…</li></ul>'],
  ['Combien coûte la location d’une benne ?',
    '<p>À partir de 300 € HT pour une benne gravats de 8 m³, 350 € HT pour le bois et les végétaux, 420 € HT pour le DIB. Les prix comprennent la livraison, l’enlèvement, le traitement des déchets et 7 jours de location. <a href="/tarifs/">Voir tous les tarifs</a>.</p>'],
  ['Comment se passe une location ?',
    '<ol><li><strong>Devis gratuit</strong> : indiquez l’adresse, le type de déchets et le volume.</li><li><strong>Validation</strong> : vous acceptez le prix et les dates de dépôt et de retrait.</li><li><strong>Livraison</strong> : la benne est déposée sur site, en bord de voirie ou dans une zone privée.</li><li><strong>Remplissage</strong> : 7 jours inclus ; ne dépassez pas la limite haute.</li><li><strong>Enlèvement</strong> : reprise à la date convenue, puis facture finale.</li></ol>'],
  ['Faut-il une autorisation pour poser une benne sur la voie publique ?',
    '<p>Oui : sur la voie publique, il faut une autorisation de voirie (permis de stationnement) délivrée par la mairie, avec les dimensions, la durée et le plan de signalisation. Sur un terrain privé, aucune autorisation si la benne ne gêne pas la circulation. Nous vous aidons à préparer le dossier ; comptez généralement 7 à 10 jours ouvrés. <a href="/guides/autorisation-voirie-benne/">Lire le guide</a>.</p>'],
  ['Que se passe-t-il si je garde la benne plus d’une semaine ?',
    '<p>Chaque semaine supplémentaire est facturée 50 € HT, à partir de la fin de la première semaine.</p>'],
  ['Que se passe-t-il si la benne contient des déchets mélangés ?',
    '<p>Une benne gravats qui contient des déchets non conformes (déchets mélangés aux gravats, plâtre…) est déclassée en DIB et facturée au tarif DIB. Une benne surchargée (poids ou dépassement des bords) est facturée au volume supérieur.</p>'],
  ['Livrez-vous en dehors de votre zone ?',
    '<p>Oui : la livraison hors zone fait l’objet d’un supplément calculé selon la distance. Appelez-nous au 06 42 95 94 94 pour un prix précis.</p>'],
  ['Qu’est-ce qu’un passage à vide ?',
    '<p>Si le camion se déplace mais ne peut pas enlever la benne (benne non utilisée ou chargée de façon incorrecte), le passage à vide est facturé 150 € HT.</p>'],
];
