// Filtres de la page "Nos menus"

const formulaire = document.querySelector('.filtres');
const cartes = document.querySelectorAll('.carte-menu');
const resultat = document.querySelector('.filtres__resultat');

function filtrer() {
  const prixMax = document.querySelector('#prix-max').value;
  const prixMin = document.querySelector('#prix-min').value;
  const theme = document.querySelector('#theme').value;
  const regime = document.querySelector('#regime').value;
  const personnes = document.querySelector('#personnes').value;

  let nbVisibles = 0;

  cartes.forEach((carte) => {
    // Pour une carte
    let visible = true;
    const prix = Number(carte.dataset.prix);

    if (prixMax !== '' && prix > Number(prixMax)) {
      visible = false;
    }
    if (prixMin !== '' && prix < Number(prixMin)) {
      visible = false;
    }
    if (theme !== '' && theme !== carte.dataset.theme) {
      visible = false;
    }
    if (regime !== '' && regime !== carte.dataset.regime) {
      visible = false;
    }
    // minimum du menu plus grand que le nombre demandé → on ne peut pas le commander
    if (personnes !== '' && Number(carte.dataset.personnes) > Number(personnes)) {
      visible = false;
    }

        carte.hidden = !visible;
    // une carte visible sur trois est "grande" ave le modelo : la 1re, la 4e, la 7e…
    carte.classList.toggle('carte-menu--grande', visible && nbVisibles % 3 === 0);
    if (visible) nbVisibles++;   
  }); 

// Le compteur de menus visibles 
  resultat.textContent = `${nbVisibles} menu(s) trouvé(s)`;
} 


formulaire.addEventListener('input', filtrer);
formulaire.addEventListener('reset', () => setTimeout(filtrer, 0));