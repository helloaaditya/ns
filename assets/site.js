const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('header nav');
const drop = document.querySelector('.dropdown');
const dt = document.querySelector('.drop-toggle');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
function setDrop(open) {
  drop.classList.toggle('open', open);
  dt.setAttribute('aria-expanded', String(open));
}
function closeMenus() { setMenu(false); setDrop(false); }

menu.addEventListener('click', () => {
  const open = !nav.classList.contains('open');
  setMenu(open);
  if (!open) setDrop(false);
});
dt.addEventListener('click', () => setDrop(!drop.classList.contains('open')));

// Close when clicking outside, or after choosing a link
document.addEventListener('click', ev => {
  if (!drop.contains(ev.target)) setDrop(false);
  if (!nav.contains(ev.target) && !menu.contains(ev.target)) setMenu(false);
});
nav.addEventListener('click', ev => { if (ev.target.closest('a')) closeMenus(); });
document.addEventListener('keydown', ev => { if (ev.key === 'Escape') closeMenus(); });

// Reset when the screen changes between mobile and desktop
window.matchMedia('(min-width: 901px)').addEventListener('change', closeMenus);