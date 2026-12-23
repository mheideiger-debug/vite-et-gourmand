// Inscription : vérifie les règles du mot de passe pendant la saisie
// (aide pour l'utilisateur : le serveur revérifiera tout, car le JS peut être contourné)
const formulaire = document.querySelector('#form-inscription');
const mdp = document.querySelector('#mdp');
const confirmation = document.querySelector('#mdp-confirmation');
const erreurConfirmation = document.querySelector('#erreur-confirmation');

// Une expression régulière par règle
const regles = {
  longueur: (valeur) => valeur.length >= 10,
  majuscule: (valeur) => /[A-Z]/.test(valeur),
  minuscule: (valeur) => /[a-z]/.test(valeur),
  chiffre: (valeur) => /[0-9]/.test(valeur),
  special: (valeur) => /[^A-Za-z0-9]/.test(valeur),
};

function verifierMotDePasse() {
  let toutEstBon = true;
  for (const [nom, test] of Object.entries(regles)) {
    const ligne = document.querySelector(`[data-regle="${nom}"]`);
    const ok = test(mdp.value);
    ligne.classList.toggle('est-valide', ok);   // coche visuelle
    if (!ok) toutEstBon = false;
  }
  return toutEstBon;
}

function verifierConfirmation() {
  const identiques = confirmation.value === mdp.value;
  erreurConfirmation.textContent = identiques || confirmation.value === ''
    ? ''
    : 'Les deux mots de passe ne sont pas identiques.';
  confirmation.setAttribute('aria-invalid', String(!identiques));
  return identiques;
}

if (formulaire) {
  mdp.addEventListener('input', () => { verifierMotDePasse(); verifierConfirmation(); });
  confirmation.addEventListener('input', verifierConfirmation);

  formulaire.addEventListener('submit', (evenement) => {
    const mdpOk = verifierMotDePasse();
    const confirmationOk = verifierConfirmation();
    // champs vides, e-mail mal écrit, case non cochée : contrôle natif du navigateur
    if (!formulaire.checkValidity() || !mdpOk || !confirmationOk) {
      evenement.preventDefault();               // on n'envoie pas
      formulaire.reportValidity();
      const premierChampFaux = formulaire.querySelector(':invalid, [aria-invalid="true"]');
      if (premierChampFaux) premierChampFaux.focus();   // on place le curseur sur l'erreur
    }
  });
}
