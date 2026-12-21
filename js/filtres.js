// Menu burger : ouvre/ferme la navigation sur mobile
const burger = document.querySelector('.burger');
const menu = document.querySelector('#menu-principal');

burger.addEventListener('click', () => {
  const ouvert = burger.getAttribute('aria-expanded') === 'true';
  burger.setAttribute('aria-expanded', String(!ouvert));          // informe les lecteurs d'écran
  burger.setAttribute('aria-label', ouvert ? 'Ouvrir le menu' : 'Fermer le menu');
  menu.classList.toggle('est-ouvert');                            // affiche ou cache le menu
});