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

// ----- Categories page: fetch JSON, build cards, filter and search (Weeks 11-12) -----
const cardsEl = document.getElementById('cards');
if (cardsEl) {
  const filtersEl = document.getElementById('filters');
  const searchEl = document.getElementById('search');
  const statusEl = document.getElementById('status');
  let allItems = [];
  let activeCategory = 'All';

  const buildCard = (item) => {
    const card = document.createElement('article');
    card.className = 'card';

    const img = document.createElement('img');
    img.src = item.image;
    img.alt = item.alt;
    img.width = 72;
    img.height = 72;

    const title = document.createElement('h3');
    title.textContent = item.name;

    const tag = document.createElement('span');
    tag.className = 'tag';
    tag.textContent = item.category;

    const desc = document.createElement('p');
    desc.textContent = item.description;

    const amount = document.createElement('p');
    amount.className = 'amount';
    amount.textContent = `Suggested: PKR ${item.monthlyBudget.toLocaleString()} / month`;

    const tip = document.createElement('p');
    tip.textContent = `Tip: ${item.tip}`;

    card.append(img, title, tag, desc, amount, tip);
    return card;
  };

  const render = () => {
    const term = searchEl.value.trim().toLowerCase();
    const shown = allItems
      .filter((item) => activeCategory === 'All' || item.category === activeCategory)
      .filter((item) => `${item.name} ${item.description} ${item.tip}`.toLowerCase().includes(term));
    cardsEl.replaceChildren(...shown.map(buildCard));
    const total = shown.reduce((sum, item) => sum + item.monthlyBudget, 0);
    statusEl.textContent = shown.length === 0
      ? 'No categories match your search.'
      : `Showing ${shown.length} categories, total suggested budget PKR ${total.toLocaleString()}.`;
  };

  const buildFilters = () => {
    const categories = ['All', ...new Set(allItems.map((item) => item.category))];
    const buttons = categories.map((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = cat;
      btn.className = cat === activeCategory ? 'active' : '';
      btn.addEventListener('click', () => {
        activeCategory = cat;
        filtersEl.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === btn));
        render();
      });
      return btn;
    });
    filtersEl.replaceChildren(...buttons);
  };

  const loadItems = async () => {
    try {
      const response = await fetch('data/items.json');
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      allItems = await response.json();
      buildFilters();
      render();
    } catch (err) {
      statusEl.textContent = 'Sorry, the categories could not be loaded. Please try again later.';
      console.error(err);
    }
  };

  searchEl.addEventListener('input', render);
  loadItems();
}

