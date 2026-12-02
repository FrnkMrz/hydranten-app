// Entry for the docs (/help/): styles plus small improvements on top of the static HTML.
// Without JavaScript everything stays readable; only the numbers in the screenshots and the menu toggle are missing.
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import './help.css';

/** Menu button on narrow screens. */
function initMenu() {
  const btn = document.getElementById('menu-btn');
  const panel = document.getElementById('menu-panel');
  if (!btn || !panel) return;
  const setOpen = (open) => {
    panel.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  };
  btn.addEventListener('click', () => setOpen(panel.hidden));
  panel.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) { setOpen(false); btn.focus(); }
  });
}

/** Language picker: close on a tap outside or on Escape. */
function initLanguagePicker() {
  const picker = document.querySelector('.lang-picker');
  if (!picker) return;
  document.addEventListener('click', (e) => { if (picker.open && !picker.contains(e.target)) picker.open = false; });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && picker.open) { picker.open = false; picker.querySelector('summary').focus(); }
  });
}

/** Places the numbered markers from data-x/data-y (percent). Through the CSSOM, because the CSP allows no style attributes. */
export function placeSpots(root = document) {
  for (const spot of root.querySelectorAll('.spot[data-x]')) {
    const x = Number(spot.dataset.x);
    const y = Number(spot.dataset.y);
    if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
    spot.style.left = `${Math.min(96, Math.max(4, x))}%`;
    spot.style.top = `${Math.min(97, Math.max(3, y))}%`;
    spot.classList.add('is-placed');
  }
}

/** "At a glance": an entry in the list and its number in the picture belong together. */
export function initExplorer(panel) {
  const items = [...panel.querySelectorAll('.legend button')];
  const spots = [...panel.querySelectorAll('.spot')];
  const select = (index) => {
    items.forEach((b, k) => b.setAttribute('aria-pressed', String(k === index)));
    spots.forEach((s, k) => s.classList.toggle('active', k === index));
  };
  items.forEach((b, i) => {
    b.addEventListener('click', () => select(i));
    b.addEventListener('mouseenter', () => select(i));
    b.addEventListener('focus', () => select(i));
  });
  select(0);
}

/** Table of contents: closed on phones (it sits above the text there), current section marked while reading. */
function initToc() {
  const toc = document.querySelector('.toc');
  if (!toc) return;
  if (window.matchMedia('(max-width: 900px)').matches) toc.open = false;
  toc.addEventListener('click', (e) => {
    if (e.target.closest('a') && window.matchMedia('(max-width: 900px)').matches) toc.open = false;
  });

  const links = [...toc.querySelectorAll('a[href^="#"]')];
  if (!links.length || !('IntersectionObserver' in window)) return;
  const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const visible = new Set();
  const update = () => {
    const first = [...byId.keys()].find((id) => visible.has(id));
    if (!first) return;
    for (const [id, a] of byId) {
      if (id === first) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
  };
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id));
    update();
  }, { rootMargin: '-80px 0px -60% 0px' });
  for (const id of byId.keys()) {
    const h = document.getElementById(id);
    if (h) io.observe(h);
  }
}

initMenu();
initLanguagePicker();
placeSpots();
initToc();
document.querySelectorAll('[data-explorer]').forEach(initExplorer);
