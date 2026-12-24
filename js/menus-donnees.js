// Données des 6 menus. Plus tard, elles viendront de la base de données
// (le back renverra ce même format en JSON, récupéré avec fetch).
const MENUS = [
  {
    id: 'noel', titre: 'Menu de Noël', theme: 'Noël', regime: 'Classique',
    prix: 45, minimum: 8, stock: 12,
    description: 'Un repas de fête généreux, cuisiné avec des produits du Sud-Ouest.',
    plats: [
      { type: 'Entrée', nom: 'Foie gras maison, chutney de figues', allergenes: ['gluten'] },
      { type: 'Plat', nom: 'Chapon aux marrons, gratin dauphinois', allergenes: ['lait'] },
      { type: 'Dessert', nom: 'Bûche chocolat-praliné', allergenes: ['gluten', 'œufs', 'lait', 'fruits à coque'] }
    ],
    conditions: 'À commander au moins 7 jours avant la prestation. Matériel prêté à restituer sous 10 jours ouvrés.',
    images: [
      { src: 'menu-noel-principal', alt: 'Table de Noël dressée avec le menu complet' },
      { src: 'menu-noel-viande', alt: 'Chapon rôti aux marrons' },
      { src: 'menu-noel-dessert', alt: 'Bûche de Noël maison' }
    ]
  },
  {
    id: 'paques', titre: 'Menu de Pâques', theme: 'Pâques', regime: 'Classique',
    prix: 40, minimum: 6, stock: 8,
    description: 'Les saveurs du printemps : agneau fondant, premières asperges et chocolat.',
    plats: [
      { type: 'Entrée', nom: 'Œuf parfait, asperges vertes, sauce mousseline', allergenes: ['œufs', 'lait'] },
      { type: 'Plat', nom: 'Agneau de sept heures, légumes printaniers', allergenes: ['céleri'] },
      { type: 'Dessert', nom: 'Nid au chocolat et œufs pralinés', allergenes: ['lait', 'œufs', 'fruits à coque', 'soja'] }
    ],
    conditions: 'À commander au moins 5 jours avant la prestation.',
    images: [
      { src: 'menu-paques-menus', alt: 'Plats du menu de Pâques' },
      { src: 'menu-paques-accueil', alt: 'Assiette de printemps du menu de Pâques' }
    ]
  },
  {
    id: 'evenement', titre: 'Menu Événement', theme: 'Événement', regime: 'Classique',
    prix: 45, minimum: 10, stock: 6,
    description: 'Pour vos mariages, anniversaires et réceptions : un buffet complet, du cocktail au dessert.',
    plats: [
      { type: 'Entrée', nom: 'Pièces cocktail (12 par personne)', allergenes: ['gluten', 'poisson', 'lait'] },
      { type: 'Plat', nom: 'Suprême de volaille, écrasé de pommes de terre', allergenes: ['lait'] },
      { type: 'Dessert', nom: 'Pièce montée choux-caramel', allergenes: ['gluten', 'œufs', 'lait'] }
    ],
    conditions: 'À commander au moins 14 jours avant la prestation. Matériel de service prêté à restituer sous 10 jours ouvrés.',
    images: [
      { src: 'menu-evenements-menus', alt: 'Buffet de pièces cocktail' },
      { src: 'menu-evenement-accueil', alt: 'Table de réception dressée' }
    ]
  },
  {
    id: 'classique', titre: 'Menu Classique', theme: 'Classique', regime: 'Classique',
    prix: 35, minimum: 4, stock: 20,
    description: 'Le goût du Sud-Ouest au quotidien, pour un déjeuner de famille ou entre amis.',
    plats: [
      { type: 'Entrée', nom: 'Salade du marché, vinaigrette au miel', allergenes: ['moutarde'] },
      { type: 'Plat', nom: 'Magret de canard, pommes sarladaises', allergenes: [] },
      { type: 'Dessert', nom: 'Canelés et crème anglaise', allergenes: ['gluten', 'œufs', 'lait'] }
    ],
    conditions: 'À commander au moins 3 jours avant la prestation.',
    images: [{ src: 'menu-classique-menus', alt: 'Assiette du menu Classique' }]
  },
  {
    id: 'vegetarien', titre: 'Menu Végétarien', theme: 'Classique', regime: 'Végétarien',
    prix: 32, minimum: 4, stock: 15,
    description: 'Un menu sans viande ni poisson, de saison et gourmand.',
    plats: [
      { type: 'Entrée', nom: 'Velouté de potimarron', allergenes: ['lait'] },
      { type: 'Plat', nom: 'Risotto aux cèpes', allergenes: ['lait'] },
      { type: 'Dessert', nom: 'Tarte fine aux pommes', allergenes: ['gluten', 'lait'] }
    ],
    conditions: 'À commander au moins 3 jours avant la prestation.',
    images: [{ src: 'menu-vegetarien-menus', alt: 'Assiette du menu Végétarien' }]
  },
  {
    id: 'vegan', titre: 'Menu Vegan', theme: 'Classique', regime: 'Vegan',
    prix: 32, minimum: 4, stock: 15,
    description: 'Cent pour cent végétal, sans produit d’origine animale.',
    plats: [
      { type: 'Entrée', nom: 'Houmous maison et crudités', allergenes: ['sésame'] },
      { type: 'Plat', nom: 'Curry de légumes, riz basmati', allergenes: [] },
      { type: 'Dessert', nom: 'Crumble aux fruits rouges', allergenes: ['gluten'] }
    ],
    conditions: 'À commander au moins 3 jours avant la prestation.',
    images: [{ src: 'menu-vegan-menus', alt: 'Burger vegan du menu Vegan' }]
  }
];
