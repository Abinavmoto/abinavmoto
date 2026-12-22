const face = document.querySelector('.face img');
const fallback = () => face.parentNode.classList.add('missing');
face.addEventListener('error', fallback);
if (face.complete && !face.naturalWidth) fallback();

const nav = document.querySelector('nav');
const menu = document.createElement('button');
menu.className = 'menu';
menu.setAttribute('aria-label','Navigation menu');
menu.setAttribute('aria-expanded','false');
menu.innerHTML = '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 8h18M3 16h18"/></svg>';
nav.append(menu);
function toggleMenu(open) {
  nav.dataset.open = String(open);
  menu.setAttribute('aria-expanded', String(open));
  menu.querySelector('path').setAttribute('d', open ? 'M5 5l14 14M19 5 5 19' : 'M3 8h18M3 16h18');
}
menu.addEventListener('click', () => {
  toggleMenu(nav.dataset.open !== 'true');
  if (nav.dataset.open === 'true') nav.querySelector('a').focus({preventScroll:true});
});
document.addEventListener('click', event => {
  if (nav.dataset.open === 'true' && !menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.dataset.open === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});
nav.addEventListener('focusout', e => {
  if (e.relatedTarget && !nav.contains(e.relatedTarget)) toggleMenu(false);
});
window.matchMedia('(max-width:585px)').addEventListener('change', () => toggleMenu(false));

const shift = document.querySelector('.shift');
const buttons = shift.querySelectorAll('button');
buttons.forEach(button => button.addEventListener('click', () => {
  buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
  const parts = button.dataset.mode === 'parts';
  shift.classList.toggle('parts', parts);
  const hours = shift.querySelectorAll(parts ? '.hours i:not(.wait)' : '.hours i').length;
  shift.querySelector('output').textContent = hours + (parts ? ' hours making parts' : ' hours with power on');
}));
