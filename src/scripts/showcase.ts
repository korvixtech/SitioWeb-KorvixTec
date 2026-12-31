/** Paneles de sistemas: uno abierto a la vez, por cursor, clic o teclado. */
const hasMouse = matchMedia('(hover: hover) and (pointer: fine)').matches;

document.querySelectorAll<HTMLElement>('[data-showcase]').forEach((root) => {
  const items = [...root.querySelectorAll<HTMLElement>('.xp-item')];
  const tab = (item: HTMLElement) => item.querySelector<HTMLButtonElement>('.xp-tab')!;
  const open = (active: HTMLElement) => items.forEach((item) => {
    item.classList.toggle('on', item === active);
    tab(item).setAttribute('aria-expanded', String(item === active));
  });
  let timer = 0;

  for (const item of items) {
    tab(item).addEventListener('click', (e) => {
      open(item);
      if (e.detail === 0) item.querySelector<HTMLAnchorElement>('.xp-body a')!.focus();
    });
    if (!hasMouse) continue;
    item.addEventListener('mouseenter', () => { timer = window.setTimeout(() => open(item), 110); });
    item.addEventListener('mouseleave', () => clearTimeout(timer));
  }
});

export {};
