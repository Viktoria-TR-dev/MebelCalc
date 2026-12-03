(() => {
  const modal = document.getElementById('estimate-modal');
  const openButton = document.querySelector('[data-open-estimate]');
  const closeButtons = document.querySelectorAll('[data-close-estimate]');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  let previousFocus = null;

  function openModal() {
    if (!modal) return;
    previousFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('no-scroll');
    modal.querySelector('.modal-close')?.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove('no-scroll');
    previousFocus?.focus();
  }

  openButton?.addEventListener('click', openModal);
  closeButtons.forEach(button => button.addEventListener('click', closeModal));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  menuToggle?.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    nav?.classList.toggle('is-open', !isOpen);
  });

  nav?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  document.querySelectorAll('[data-furniture]').forEach(card => {
    card.addEventListener('click', () => {
      const type = card.dataset.furniture;
      try { sessionStorage.setItem('mebelcalc-furniture-type', type); } catch (_) {}
    });
  });
})();