/** Banner de inicio: tres videos que se cargan solo cuando les toca. */
const DURATION = 7000;
const banner = document.querySelector<HTMLElement>('[data-banner]');

if (banner) {
  const slides = [...banner.querySelectorAll<HTMLElement>('.slide')];
  const copies = [...banner.querySelectorAll<HTMLElement>('[data-slide-copy]')];
  const bars = [...banner.querySelectorAll<HTMLButtonElement>('.b-bars button')];
  const counter = banner.querySelector<HTMLElement>('[data-count-now]')!;
  const pause = banner.querySelector<HTMLButtonElement>('[data-pause]')!;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = connection?.saveData ?? false;
  let current = 0;
  let timer = 0;
  let stopped = still;
  let away = false; // el banner no está en pantalla

  const videoOf = (i: number) => slides[i].querySelector('video')!;
  const prepare = (i: number) => { const v = videoOf(i); if (!v.poster) v.poster = v.dataset.poster!; };
  const play = (i: number) => {
    if (still || saveData || away) return;
    const video = videoOf(i);
    if (!video.src) video.src = video.dataset.src!;
    void video.play().catch(() => {});
  };

  function schedule() {
    clearTimeout(timer);
    banner!.classList.toggle('paused', stopped || away);
    if (!stopped && !away) timer = window.setTimeout(() => show(current + 1), DURATION);
  }

  function show(index: number) {
    const next = (index + slides.length) % slides.length;
    if (next === current) return;
    videoOf(current).pause();
    copies[current].classList.remove('in');
    const previous = current;
    current = next;
    prepare(next);
    if (!stopped) play(next);
    slides.forEach((s, i) => s.classList.toggle('on', i === next));
    bars.forEach((b, i) => {
      b.classList.toggle('on', i === next);
      b.classList.toggle('done', i < next);
      if (i === next) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    counter.textContent = `0${next + 1}`;
    setTimeout(() => {
      copies[previous].hidden = previous !== current;
      copies.forEach((c, i) => { c.hidden = i !== current; });
      requestAnimationFrame(() => requestAnimationFrame(() => copies[current].classList.add('in')));
    }, still ? 0 : 420);
    schedule();
  }

  bars.forEach((bar, i) => { bar.style.setProperty('--dur', `${DURATION}ms`); bar.addEventListener('click', () => show(i)); });
  pause.setAttribute('aria-pressed', String(stopped));
  pause.addEventListener('click', () => {
    stopped = !stopped;
    pause.setAttribute('aria-pressed', String(stopped));
    if (stopped) videoOf(current).pause(); else play(current);
    schedule();
  });
  // No cambia de mensaje mientras se lee o se llena el formulario
  const hold = () => { clearTimeout(timer); banner.classList.add('paused'); };
  banner.addEventListener('mouseenter', hold);
  banner.addEventListener('mouseleave', () => { if (!banner.contains(document.activeElement)) schedule(); });
  banner.addEventListener('focusin', hold);
  banner.addEventListener('focusout', (e) => { if (!banner.contains(e.relatedTarget as Node)) schedule(); });

  // Fuera de pantalla no se decodifica video ni corre el carrusel
  new IntersectionObserver(([entry]) => {
    if (away === !entry.isIntersecting) return;
    away = !entry.isIntersecting;
    if (away) videoOf(current).pause(); else if (!stopped) play(current);
    schedule();
  }).observe(banner);

  let startX = 0;
  banner.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  banner.addEventListener('touchend', (e) => {
    const delta = e.changedTouches[0].clientX - startX;
    if (Math.abs(delta) > 50) show(current + (delta < 0 ? 1 : -1));
  });

  requestAnimationFrame(() => setTimeout(() => copies[0].classList.add('in'), document.documentElement.classList.contains('first-visit') ? 700 : 60));
  addEventListener('load', () => play(0), { once: true });
  if (document.readyState === 'complete') play(0);
  schedule();
}

export {};
