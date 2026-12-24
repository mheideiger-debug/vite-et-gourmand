// Pastille "Voir" : remplace le curseur uniquement au survol des cartes de menus.
// Uniquement avec une souris (pas sur écran tactile).
if (window.matchMedia('(pointer: fine)').matches) {
  const pastille = document.createElement('div');
  pastille.className = 'curseur-pastille';
  pastille.setAttribute('aria-hidden', 'true');
  document.body.append(pastille);
  document.documentElement.classList.add('curseur-actif');

  const reduireAnimations = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const retard = reduireAnimations ? 1 : 0.25; // part de la distance rattrapée à chaque image
  let sourisX = 0;
  let sourisY = 0;
  let pastilleX = 0;
  let pastilleY = 0;
  let surUneZone = false;

  window.addEventListener('mousemove', (e) => {
    sourisX = e.clientX;
    sourisY = e.clientY;
    const zone = e.target.closest('[data-curseur]');
    if (zone && !surUneZone) {   // on entre sur une carte : la pastille part de la souris
      pastilleX = sourisX;
      pastilleY = sourisY;
      pastille.textContent = zone.dataset.curseur;
    }
    surUneZone = Boolean(zone);
    document.documentElement.classList.toggle('curseur--voir', surUneZone);
  });

  function suivre() {
    pastilleX += (sourisX - pastilleX) * retard;
    pastilleY += (sourisY - pastilleY) * retard;
    pastille.style.transform = `translate(${pastilleX}px, ${pastilleY}px)`;
    requestAnimationFrame(suivre);
  }
  suivre();
}
