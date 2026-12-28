/** Apariciones, contadores, parallax, zoom con scroll y transición entre páginas. */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const all = <T extends HTMLElement>(selector: string) => [...document.querySelectorAll<T>(selector)];

/* Apariciones */
const observer = new IntersectionObserver((entries) => {
  for (const { isIntersecting, boundingClientRect, target } of entries) {
    // También los que quedaron arriba (por ejemplo, al entrar con #ancla)
    if (!isIntersecting && boundingClientRect.top > 0) continue;
    target.classList.add('in');
    if (target instanceof HTMLElement && target.dataset.count) countUp(target);
    observer.unobserve(target);
  }
}, { rootMargin: '0px 0px -8% 0px' });
all('.rv, .mask, [data-reveal], [data-count]').forEach((el) => observer.observe(el));

function countUp(el: HTMLElement) {
  const end = Number(el.dataset.count);
  if (reduce) return;
  const start = performance.now();
  const step = (now: number) => {
    const progress = Math.min(1, (now - start) / 1800);
    el.textContent = String(Math.round(end * (1 - (1 - progress) ** 4)));
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* Parallax y zoom ligados al scroll. `--z` va de 0 (asoma por abajo) a 1 (ya está en pantalla). */
const parallax = all('[data-px]');
const zooms = all('[data-zoom]');
let queued = false;
function paint() {
  queued = false;
  for (const el of parallax) {
    const r = el.parentElement!.getBoundingClientRect();
    if (r.bottom < -200 || r.top > innerHeight + 200) continue;
    el.style.transform = `translate3d(0,${(r.top + r.height / 2 - innerHeight / 2) * -Number(el.dataset.px)}px,0)`;
  }
  for (const el of zooms) {
    const { top } = el.parentElement!.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, (innerHeight - top) / (innerHeight * 0.9)));
    el.style.setProperty('--z', progress.toFixed(3));
  }
}
function queue() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(paint);
}
if (!reduce) {
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  addEventListener('load', queue);
  paint();
}

/* Transición entre páginas */
const curtain = document.querySelector<HTMLElement>('.pt');
if (curtain && !reduce) {
  if (sessionStorage.getItem('kt-transition')) {
    sessionStorage.removeItem('kt-transition');
    curtain.classList.add('leave');
  }
  document.addEventListener('click', (e) => {
    const link = (e.target as HTMLElement).closest('a');
    if (!link || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || link.target === '_blank') return;
    const url = new URL(link.href, location.href);
    const sameView = url.pathname === location.pathname && url.search === location.search;
    if (url.origin !== location.origin || !url.pathname.endsWith('/') || sameView) return;
    e.preventDefault();
    sessionStorage.setItem('kt-transition', '1');
    curtain.classList.remove('leave');
    curtain.classList.add('go');
    setTimeout(() => { location.href = url.href; }, 420);
  });
  addEventListener('pageshow', (e) => { if (e.persisted) curtain.classList.remove('go'); });
}

export {};
