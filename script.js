(() => {
  const toggle = document.getElementById('languageToggle');
  const menuButton = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  let language = 'en';

  function setLanguage(next) {
    language = next;
    document.documentElement.lang = next;
    document.querySelectorAll('[data-en][data-fr]').forEach((element) => {
      element.innerHTML = element.dataset[next];
    });
    toggle.textContent = next === 'en' ? 'FR' : 'EN';
    toggle.setAttribute('aria-label', next === 'en' ? 'Passer en français' : 'Switch to English');
  }

  toggle.addEventListener('click', () => setLanguage(language === 'en' ? 'fr' : 'en'));
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.querySelector('.sr-only').textContent = isOpen ? 'Close navigation' : 'Open navigation';
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.querySelector('.sr-only').textContent = 'Open navigation';
  }));
  document.getElementById('year').textContent = new Date().getFullYear();
})();
