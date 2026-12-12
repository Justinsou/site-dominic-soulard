{
  // Menu mobile
  const bouton = document.querySelector('.menu-bouton');
  const nav = document.getElementById('nav');
  if (bouton && nav) {
    bouton.addEventListener('click', () => {
      const ouvert = bouton.getAttribute('aria-expanded') === 'true';
      bouton.setAttribute('aria-expanded', String(!ouvert));
      nav.classList.toggle('ouvert', !ouvert);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('ouvert')) {
        bouton.setAttribute('aria-expanded', 'false');
        nav.classList.remove('ouvert');
        bouton.focus();
      }
    });
  }

  // Filet sous l'en-tête quand on défile
  const entete = document.querySelector('.entete');
  const surDefilement = () => entete && entete.classList.toggle('defile', window.scrollY > 8);
  window.addEventListener('scroll', surDefilement, { passive: true });
  surDefilement();

  // Barre d'appel : cachée tant que le bouton d'appel principal est à l'écran
  const barre = document.querySelector('.barre-appel');
  const repere = document.querySelector('[data-appel-principal]');
  if (barre && repere && 'IntersectionObserver' in window) {
    const observateur = new IntersectionObserver(([entree]) => {
      barre.classList.toggle('cachee', entree.isIntersecting);
      barre.setAttribute('aria-hidden', entree.isIntersecting ? 'true' : 'false');
    });
    observateur.observe(repere);
  } else if (barre) {
    // Pages sans bouton d'appel principal : la barre apparaît après le haut de page
    const surBarre = () => {
      const montrer = window.scrollY > 320;
      barre.classList.toggle('cachee', !montrer);
      barre.setAttribute('aria-hidden', montrer ? 'false' : 'true');
    };
    window.addEventListener('scroll', surBarre, { passive: true });
    surBarre();
  }

  // Année du pied de page
  const annee = document.getElementById('annee');
  if (annee) annee.textContent = new Date().getFullYear();
}
