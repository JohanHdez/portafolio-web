// Videos de "Contenido" en el celular: un carrusel que pasa solo, con el video del centro completo
// y los de los lados más pequeños y tenues. Se detiene mientras lo tocas (y unos segundos después),
// cuando no está a la vista y con "reducir movimiento". En pantallas anchas no hace nada: ahí son tres
// columnas. Las rayas de abajo (.reel-dots) marcan cuál se ve y llevan a cada uno.

const DELAY = 3400; // tiempo que se queda cada video (la raya activa se llena en ese tiempo)
const HOLD = 6000; // pausa después de que la persona lo toca

export function initReels(list: HTMLElement | null, dots: HTMLElement | null) {
  if (!list) return;
  const items = [...list.children] as HTMLElement[];
  const buttons = dots ? [...dots.querySelectorAll<HTMLButtonElement>('button')] : [];
  if (items.length < 2) return;
  const narrow = matchMedia('(max-width: 560px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  let idx = 0;
  let visible = false;
  let held = false;
  let timer = 0;
  let holdTimer = 0;
  let raf = 0;

  const centerOf = (el: HTMLElement) => el.offsetLeft + el.offsetWidth / 2;

  const go = (i: number) => {
    const el = items[(i + items.length) % items.length];
    list.scrollTo({ left: centerOf(el) - list.clientWidth / 2, behavior: reduced.matches ? 'auto' : 'smooth' });
  };

  const canPlay = () => narrow.matches && visible && !held && !reduced.matches && !document.hidden;

  const schedule = () => {
    clearTimeout(timer);
    timer = 0;
    const on = canPlay();
    dots?.classList.toggle('is-playing', on);
    if (on) timer = window.setTimeout(() => go(idx + 1), DELAY);
  };

  // Tamaño y brillo de cada video según lo lejos que esté del centro; y cuál es el actual.
  const paint = () => {
    raf = 0;
    if (!narrow.matches) return;
    const mid = list.scrollLeft + list.clientWidth / 2;
    let best = 0;
    let bestD = Infinity;
    items.forEach((el, i) => {
      const off = Math.abs(centerOf(el) - mid);
      el.style.setProperty('--d', Math.min(1, off / el.offsetWidth).toFixed(3));
      if (off < bestD) {
        bestD = off;
        best = i;
      }
    });
    if (best !== idx) {
      idx = best;
      buttons.forEach((b, i) => (i === idx ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
      schedule();
    }
  };
  list.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(paint); }, { passive: true });

  const hold = () => {
    held = true;
    schedule();
    clearTimeout(holdTimer);
    holdTimer = window.setTimeout(() => {
      held = false;
      schedule();
    }, HOLD);
  };
  for (const ev of ['pointerdown', 'wheel', 'keydown', 'focusin'] as const) list.addEventListener(ev, hold, { passive: true });
  buttons.forEach((b, i) =>
    b.addEventListener('click', () => {
      hold();
      go(i);
    }),
  );

  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    },
    { threshold: 0.6 },
  ).observe(list);

  const reset = () => {
    if (!narrow.matches) items.forEach((el) => el.style.removeProperty('--d'));
    else paint();
    schedule();
  };
  narrow.addEventListener('change', reset);
  reduced.addEventListener('change', schedule);
  document.addEventListener('visibilitychange', schedule);
  reset();
}
