// Enseigne : les textes se décalent légèrement avec la souris (effet de profondeur).
const enseigne = document.querySelector('.enseigne');

if (enseigne && window.matchMedia('(pointer: fine)').matches) {
  enseigne.addEventListener('mousemove', (e) => {
    const cadre = enseigne.getBoundingClientRect();
    // position de la souris ramenée entre -1 (gauche / haut) et 1 (droite / bas)
    const dx = ((e.clientX - cadre.left) / cadre.width) * 2 - 1;
    const dy = ((e.clientY - cadre.top) / cadre.height) * 2 - 1;
    enseigne.style.setProperty('--dx', dx.toFixed(3));
    enseigne.style.setProperty('--dy', dy.toFixed(3));
  });
  enseigne.addEventListener('mouseleave', () => {
    enseigne.style.setProperty('--dx', 0);
    enseigne.style.setProperty('--dy', 0);
  });
}
