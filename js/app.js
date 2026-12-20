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

// ----- Dark mode saved with localStorage (Week 13) -----
const darkBtn = document.getElementById('darkBtn');
const applyDark = (on) => {
  document.body.classList.toggle('dark', on);
  if (darkBtn) darkBtn.textContent = on ? 'Light' : 'Dark';
};
let savedDark = false;
try {
  savedDark = localStorage.getItem('spendwiseDark') === 'true';
} catch (err) {
  savedDark = false;
}
applyDark(savedDark);
if (darkBtn) {
  darkBtn.addEventListener('click', () => {
    const on = !document.body.classList.contains('dark');
    applyDark(on);
    try {
      localStorage.setItem('spendwiseDark', String(on));
    } catch (err) {
      console.warn('Could not save theme', err);
    }
  });
}

