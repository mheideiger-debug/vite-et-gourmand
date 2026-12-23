// Filtres de la page "Nos menus" : onglets d'occasion + panneau "Affiner"
// Affiche/masque les cartes sans recharger la page.

// ZONE 1 — les éléments de la page (récupérés une seule fois)
const formulaire = document.querySelector('.filtres');
const cartes = document.querySelectorAll('.carte-menu');
const resultat = document.querySelector('.filtres__resultat');
const boutonAffiner = document.querySelector('.filtres__affiner');
const panneau = document.querySelector('#filtres-avances');
const nbFiltres = document.querySelector('.filtres__nb');

function filtrer() {
  // ZONE 2 — lecture des filtres
  const theme = document.querySelector('input[name="theme"]:checked').value; // l'onglet coché
  const regime = document.querySelector('#regime').value;
  const prixMin = document.querySelector('#prix-min').value;
  const prixMax = document.querySelector('#prix-max').value;
  const personnes = document.querySelector('#personnes').value;

  let nbVisibles = 0;

  // ZONE 3 — pour chaque carte : visible ou non ?
  cartes.forEach((carte) => {
    let visible = true;
    const prix = Number(carte.dataset.prix);

    if (theme !== '' && theme !== carte.dataset.theme) {
      visible = false;
    }
    if (regime !== '' && regime !== carte.dataset.regime) {
      visible = false;
    }
    if (prixMin !== '' && prix < Number(prixMin)) {
      visible = false;
    }
    if (prixMax !== '' && prix > Number(prixMax)) {
      visible = false;
    }
    // minimum du menu plus grand que le nombre demandé → on ne peut pas le commander
    if (personnes !== '' && Number(carte.dataset.personnes) > Number(personnes)) {
      visible = false;
    }

    carte.hidden = !visible;
    // une carte visible sur trois est "grande" : la 1re, la 4e, la 7e…
    carte.classList.toggle('carte-menu--grande', visible && nbVisibles % 3 === 0);
    if (visible) nbVisibles++;
  });

  // ZONE 4 — le compteur (annoncé aux lecteurs d'écran grâce à aria-live)
  if (nbVisibles === 0) {
    resultat.textContent = 'Aucun menu ne correspond à vos critères.';
  } else if (nbVisibles === 1) {
    resultat.textContent = '1 menu';
  } else {
    resultat.textContent = `${nbVisibles} menus`;
  }

  // Nombre de filtres avancés actifs, affiché dans le bouton : "Affiner (2)"
  const actifs = [regime, prixMin, prixMax, personnes].filter((valeur) => valeur !== '').length;
  nbFiltres.textContent = actifs > 0 ? `(${actifs})` : '';
}

// ZONE 5 — ouvrir / fermer le panneau "Affiner" (même principe que le burger)
boutonAffiner.addEventListener('click', () => {
  const ouvert = boutonAffiner.getAttribute('aria-expanded') === 'true';
  boutonAffiner.setAttribute('aria-expanded', String(!ouvert));
  panneau.hidden = ouvert; // s'il était ouvert, on le cache ; sinon on l'affiche
});

// ZONE 6 — relancer le filtre à chaque changement
formulaire.addEventListener('input', filtrer);
// "Tout effacer" vide les champs APRÈS l'événement reset : on attend un instant
formulaire.addEventListener('reset', () => setTimeout(filtrer, 0));
