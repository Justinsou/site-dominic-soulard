{
  const calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
    const observateurAppel = new IntersectionObserver(([entree]) => {
      barre.classList.toggle('cachee', entree.isIntersecting);
      barre.setAttribute('aria-hidden', entree.isIntersecting ? 'true' : 'false');
    });
    observateurAppel.observe(repere);
  } else if (barre) {
    const surBarre = () => {
      const montrer = window.scrollY > 320;
      barre.classList.toggle('cachee', !montrer);
      barre.setAttribute('aria-hidden', montrer ? 'false' : 'true');
    };
    window.addEventListener('scroll', surBarre, { passive: true });
    surBarre();
  }

  // Ondes sur la photo de la goutte (animation 9)
  const zoneOndes = document.querySelector('.ondes');
  if (zoneOndes && !calme) {
    const onde = (x, y) => {
      const o = document.createElement('span');
      o.className = 'onde';
      o.style.left = x + 'px';
      o.style.top = y + 'px';
      zoneOndes.appendChild(o);
      setTimeout(() => o.remove(), 2700);
    };
    zoneOndes.addEventListener('pointerdown', (e) => {
      const r = zoneOndes.getBoundingClientRect();
      onde(e.clientX - r.left, e.clientY - r.top);
    });
    // Une onde part de la goutte toutes les 2,4 s, seulement quand la photo est visible
    let minuterie = null;
    const lancer = () => { if (!minuterie) minuterie = setInterval(() => onde(zoneOndes.clientWidth * 0.5, zoneOndes.clientHeight * 0.47), 2400); };
    const arreter = () => { clearInterval(minuterie); minuterie = null; };
    if ('IntersectionObserver' in window) {
      const observateurOndes = new IntersectionObserver(([entree]) => (entree.isIntersecting ? lancer() : arreter()));
      observateurOndes.observe(zoneOndes);
    } else {
      lancer();
    }
  }

  // Cartes en cascade à l'arrivée dans la section (effet 18)
  const groupes = document.querySelectorAll('.tarifs, .etapes');
  if (groupes.length && !calme && 'IntersectionObserver' in window) {
    const observateurCascade = new IntersectionObserver((entrees) => {
      entrees.forEach((entree) => {
        if (entree.isIntersecting) {
          entree.target.classList.add('vu');
          observateurCascade.unobserve(entree.target);
        }
      });
    }, { threshold: 0.2 });
    groupes.forEach((g) => {
      // On ne cache que ce qui est encore sous l'écran
      if (g.getBoundingClientRect().top > window.innerHeight) {
        g.classList.add('cascade-prete');
        observateurCascade.observe(g);
      }
    });
  }

  // Année du pied de page
  const annee = document.getElementById('annee');
  if (annee) annee.textContent = new Date().getFullYear();
}
