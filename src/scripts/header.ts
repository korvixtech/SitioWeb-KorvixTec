/** Barra de navegación: desplegables, menú móvil y estado al hacer scroll. */
const header = document.querySelector<HTMLElement>('[data-header]')!;
const mobile = document.querySelector<HTMLElement>('#mnav')!;
const burger = header.querySelector<HTMLButtonElement>('.burger')!;
const scrim = document.querySelector<HTMLElement>('[data-scrim]')!;
const drops = [...header.querySelectorAll<HTMLElement>('.has-drop')];
const hasMouse = matchMedia('(pointer: fine)').matches;
let lastY = 0;
let queued = false;

const isOpen = () => mobile.classList.contains('open') || drops.some((d) => d.classList.contains('open'));

function onScroll() {
  queued = false;
  const open = isOpen();
  const hide = scrollY > lastY && scrollY > 500 && !open;
  header.classList.toggle('solid', scrollY > 30 || open || header.dataset.header === 'solid');
  header.classList.toggle('hide', hide);
  document.body.classList.toggle('hdr-shown', !hide);
  lastY = scrollY;
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });

function setDrop(active: HTMLElement | null) {
  for (const drop of drops) {
    drop.classList.toggle('open', drop === active);
    drop.querySelector('button')!.setAttribute('aria-expanded', String(drop === active));
  }
  scrim.classList.toggle('on', !!active);
  onScroll();
}

for (const drop of drops) {
  const button = drop.querySelector('button')!;
  let timer = 0;
  if (hasMouse) {
    drop.addEventListener('mouseenter', () => { clearTimeout(timer); setDrop(drop); });
    drop.addEventListener('mouseleave', () => { timer = window.setTimeout(() => { if (drop.classList.contains('open')) setDrop(null); }, 180); });
  }
  button.addEventListener('click', (e) => {
    const byMouse = hasMouse && e.detail > 0; // el ratón ya lo abrió al entrar
    setDrop(byMouse || !drop.classList.contains('open') ? drop : null);
  });
  drop.addEventListener('focusout', (e) => { if (e.relatedTarget && !drop.contains(e.relatedTarget as Node)) setDrop(null); });
}
scrim.addEventListener('click', () => setDrop(null));

/** Cambia entre el menú principal y los paneles de Servicios y Soluciones. */
function showView(name: string) {
  const views = [...mobile.querySelectorAll<HTMLElement>('[data-view]')];
  views.forEach((v) => v.classList.toggle('on', v.dataset.view === name));
  const active = views.find((v) => v.dataset.view === name)!;
  active.scrollTop = 0;
  return active;
}

function setMobile(open: boolean) {
  burger.setAttribute('aria-expanded', String(open));
  mobile.classList.toggle('open', open);
  header.classList.toggle('menu-open', open);
  if (open) showView('main');
  document.documentElement.classList.toggle('no-scroll', open);
  onScroll();
}
burger.addEventListener('click', () => setMobile(burger.getAttribute('aria-expanded') !== 'true'));
mobile.querySelectorAll<HTMLButtonElement>('[data-open]').forEach((button) => button.addEventListener('click', () => {
  const from = mobile.querySelector<HTMLElement>('.m-view.on')!.dataset.view!;
  const target = button.dataset.open!;
  const view = showView(target);
  view.querySelector<HTMLElement>(target === 'main' ? `[data-open="${from}"]` : '.m-back')!.focus({ preventScroll: true });
}));
mobile.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) setMobile(false); });
matchMedia('(min-width: 1101px)').addEventListener('change', (e) => { if (e.matches) setMobile(false); });

addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const open = drops.find((d) => d.classList.contains('open'));
  if (open) { setDrop(null); open.querySelector('button')!.focus(); }
  if (mobile.classList.contains('open')) { setMobile(false); burger.focus(); }
});
onScroll();

export {};
