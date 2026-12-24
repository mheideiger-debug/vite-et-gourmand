// Page détail : affiche le menu demandé dans l'adresse (menu-detail.html?menu=paques).
// Sans paramètre, ou sans JavaScript, la page garde le Menu de Noël écrit dans le HTML.
// (nom "menuChoisi" : la variable "menu" existe déjà dans filtres.js, et les scripts partagent le même espace)
const identifiant = new URLSearchParams(window.location.search).get('menu');
const menuChoisi = MENUS.find((m) => m.id === identifiant);

// petite fonction pour créer un élément avec du texte (textContent : jamais d'HTML injecté)
function creer(balise, texte, classe) {
  const element = document.createElement(balise);
  if (texte) element.textContent = texte;
  if (classe) element.className = classe;
  return element;
}

if (identifiant && !menuChoisi) {
  document.querySelector('.detail').replaceChildren(
    creer('h1', 'Menu introuvable', 'page-titre'),
    creer('p', 'Ce menu n’existe pas ou n’est plus proposé.')
  );
  const retour = creer('a', 'Voir tous les menus', 'bouton bouton--plein');
  retour.href = 'menus.html';
  document.querySelector('.detail').append(retour);
} else if (menuChoisi) {
  document.title = `${menuChoisi.titre} – Vite & Gourmand`;
  document.querySelector('#fil-ariane-menu').textContent = menuChoisi.titre;

  // galerie
  const galerie = document.querySelector('.galerie');
  galerie.replaceChildren(...menuChoisi.images.map((image, i) => {
    const img = document.createElement('img');
    img.src = `img/${image.src}.webp`;
    img.alt = image.alt;
    if (i > 0) img.loading = 'lazy';
    return img;
  }));

  // présentation
  document.querySelector('#badge-menu').textContent = menuChoisi.regime;
  document.querySelector('#titre-menu').textContent = menuChoisi.titre;
  document.querySelector('#description-menu').textContent = menuChoisi.description;

  // composition : un plat = un <div> avec <dt> (type) et <dd> (nom + allergènes)
  document.querySelector('.composition').replaceChildren(...menuChoisi.plats.map((plat) => {
    const ligne = document.createElement('div');
    const dd = creer('dd', plat.nom);
    const allergenes = plat.allergenes.length > 0
      ? `Allergènes : ${plat.allergenes.join(', ')}`
      : 'Aucun des 14 allergènes majeurs';
    dd.append(creer('span', allergenes, 'allergenes'));
    ligne.append(creer('dt', plat.type), dd);
    return ligne;
  }));

  // panneau de commande
  document.querySelector('#prix-menu').textContent = `${menuChoisi.prix} € `;
  document.querySelector('#prix-menu').append(creer('span', '/ personne'));
  document.querySelector('.commande__infos').replaceChildren(
    creer('li', `Thème : ${menuChoisi.theme}`),
    creer('li', `Minimum : ${menuChoisi.minimum} personnes`),
    creer('li', `Stock restant : ${menuChoisi.stock} commandes`)
  );
  document.querySelector('#conditions-menu').textContent = menuChoisi.conditions;
}
