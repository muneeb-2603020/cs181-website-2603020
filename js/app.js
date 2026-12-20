// SpendWise - main script (runs on every page; features check that their elements exist)

// ----- Mobile menu (Week 12: DOM + classList.toggle) -----
const menuBtn = document.getElementById('menuBtn');
const mainNav = document.getElementById('mainNav');
if (menuBtn && mainNav) {
  menuBtn.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });
}

