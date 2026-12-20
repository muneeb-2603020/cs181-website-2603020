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

// ----- BOM: footer year, live clock, back to top (Week 13) -----
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const clockEl = document.getElementById('clock');
const updateClock = () => {
  if (clockEl) clockEl.textContent = `Local time: ${new Date().toLocaleTimeString()}`;
};
updateClock();
setInterval(updateClock, 1000);

const backToTop = document.getElementById('backToTop');
if (backToTop) {
  window.addEventListener('scroll', () => {
    backToTop.hidden = window.scrollY <= 300;
  });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

