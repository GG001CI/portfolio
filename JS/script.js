document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 0. APPARITIONS AU SCROLL
  // ==========================================
  const elementsReveles = document.querySelectorAll(
    'section h2, .a-propos-texte, .stat, .projet-carte, .competences-categorie, .cv-carte, .formulaire-contact, .contact-liens'
  );

  if ('IntersectionObserver' in window) {
    elementsReveles.forEach((element) => element.classList.add('reveal-ready'));

    const observateur = new IntersectionObserver((entrees) => {
      entrees.forEach((entree) => {
        if (entree.isIntersecting) {
          entree.target.classList.add('visible');
          observateur.unobserve(entree.target);
        }
      });
    }, { threshold: 0.12 });

    elementsReveles.forEach((element) => observateur.observe(element));
  }

  // ==========================================
  // 1. MENU MOBILE
  // ==========================================
  const boutonMenu = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.nav-menu');

  if (boutonMenu && menu) {
    const afficherMenu = (estOuvert) => {
      menu.classList.toggle('open', estOuvert);
      boutonMenu.classList.toggle('active', estOuvert);
      boutonMenu.setAttribute('aria-expanded', String(estOuvert));
      boutonMenu.setAttribute(
        'aria-label',
        estOuvert ? 'Fermer le menu' : 'Ouvrir le menu'
      );
    };

    boutonMenu.addEventListener('click', () => {
      const estOuvert = boutonMenu.getAttribute('aria-expanded') === 'true';
      afficherMenu(!estOuvert);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        afficherMenu(false);
        boutonMenu.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) afficherMenu(false);
    });
  }

  // ==========================================
  // 2. LIEN ACTIF AU SCROLL
  // ==========================================
  const sections = document.querySelectorAll('section[id]');
  const liensNav = document.querySelectorAll('.nav-menu a');

  function mettreAJourLienActif() {
    const positionScroll = window.scrollY;
    const decalage = 120;

    sections.forEach((section) => {
      const haut = section.offsetTop - decalage;
      const bas = haut + section.offsetHeight;
      const id = section.getAttribute('id');
      const lien = document.querySelector(`.nav-menu a[href="#${id}"]`);

      if (!lien) return;

      if (positionScroll >= haut && positionScroll < bas) {
        lien.classList.add('active');
        lien.setAttribute('aria-current', 'page');
      } else {
        lien.classList.remove('active');
        lien.removeAttribute('aria-current');
      }
    });
  }

  window.addEventListener('scroll', mettreAJourLienActif);
  mettreAJourLienActif();

  // ==========================================
  // 3. SMOOTH SCROLL AVEC OFFSET (header fixe)
  // ==========================================
  document.querySelectorAll('.nav-menu a[href^="#"]').forEach((lien) => {
    lien.addEventListener('click', (e) => {
      e.preventDefault();
      const cibleId = lien.getAttribute('href');
      const section = document.querySelector(cibleId);
      const header = document.querySelector('header');

      if (section && header) {
        const position = section.offsetTop - header.offsetHeight - 16;
        window.scrollTo({
          top: position,
          behavior: 'smooth'
        });
      }

      // Fermer le menu mobile après clic
      if (menu.classList.contains('open')) {
        menu.classList.remove('open');
        boutonMenu.classList.remove('active');
        boutonMenu.setAttribute('aria-expanded', 'false');
      }
    });
  });
    // ==========================================
  // 4. FEEDBACK FORMULAIRE (Formspree)
  // ==========================================
  const form = document.querySelector('.formulaire-contact');
  const feedback = document.getElementById('feedback-formulaire');

  if (form && feedback) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const boutonEnvoi = form.querySelector('button[type="submit"]');
      feedback.textContent = '⏳ Envoi en cours...';
      feedback.classList.add('visible');
      boutonEnvoi.disabled = true;

      try {
        const reponse = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });

        if (!reponse.ok) throw new Error('Erreur d’envoi');

        form.reset();
        feedback.textContent = '✅ Message envoyé avec succès.';
      } catch (error) {
        feedback.textContent =
          '❌ Impossible d’envoyer le message. Utilisez "Email direct".';
      } finally {
        boutonEnvoi.disabled = false;
      }
    });
  }

});