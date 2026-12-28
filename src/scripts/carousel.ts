const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((root) => {
  const track = root.querySelector<HTMLElement>('[data-track]')!;
  const slides = [...track.children] as HTMLElement[];
  const count = root.querySelector<HTMLElement>('[data-current]')!;
  const bar = root.querySelector<HTMLElement>('[data-bar]')!;
  let current = 0;
  let queued = false;

  const offset = (slide: HTMLElement) => slide.offsetLeft - slides[0].offsetLeft;
  const goTo = (index: number) => {
    const target = slides[(index + slides.length) % slides.length];
    track.scrollTo({ left: offset(target), behavior: reduce ? 'auto' : 'smooth' });
  };
  const update = () => {
    queued = false;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    current = atEnd ? slides.length - 1 : slides.reduce((best, s, i) => (Math.abs(offset(s) - track.scrollLeft) < Math.abs(offset(slides[best]) - track.scrollLeft) ? i : best), 0);
    count.textContent = String(current + 1).padStart(2, '0');
    bar.style.setProperty('--i', String(current));
  };

  track.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  root.querySelector('[data-prev]')!.addEventListener('click', () => goTo(current - 1));
  root.querySelector('[data-next]')!.addEventListener('click', () => goTo(current + 1));
});

export {};
