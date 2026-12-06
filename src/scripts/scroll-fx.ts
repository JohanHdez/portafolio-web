// Efectos al hacer scroll, sin librerías:
//  · [data-oval="enter"]: la sección entra con el borde de arriba ovalado y se pone recta al llegar.
//  · [data-oval="exit"]: la sección se curva por abajo a medida que se va (el hero).
//  · [data-oval="both"]: las dos cosas (la historia "De tu idea a producto").
//  · Títulos, textos y filas de la trayectoria aparecen subiendo suave la primera vez que se ven.
// La forma la pone el CSS con --oval-top y --oval-bottom (0 = recta, 1 = ovalada); aquí solo se calculan.
// Con "reducir movimiento" no hay óvalos ni animaciones: todo se ve quieto y completo.

const REVEAL = [
  '.section .kicker',
  '.section .section-title',
  '.section .section-lead',
  '.timeline > li',
  '.content-sec .kicker',
  '.content-sec .section-title',
  '.content-sec .section-lead',
  '.content-stats',
  '.content-steps > li',
  '.reels > li',
  '.bottom-grid > div',
  '.how .kicker',
  '.how .section-title',
  '.how .section-lead',
  '.contact .kicker',
  '.contact h2',
  '.contact .lead',
].join(',');

const clamp = (v: number) => Math.min(1, Math.max(0, v));

export function initScrollFx(): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Aparición: solo lo que todavía está más abajo de la pantalla (lo visible al cargar no parpadea).
  const io = new IntersectionObserver(
    (entries) => {
      let n = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.style.transitionDelay = `${Math.min(n++, 4) * 70}ms`;
        el.classList.add('is-in');
        io.unobserve(el);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
  );
  for (const el of document.querySelectorAll<HTMLElement>(REVEAL)) {
    if (el.getBoundingClientRect().top < innerHeight) continue;
    el.classList.add('reveal');
    io.observe(el);
  }

  // Óvalos: se recalculan en el siguiente cuadro tras cada scroll, solo si el valor cambió.
  const ovals = [...document.querySelectorAll<HTMLElement>('[data-oval]')];
  if (!ovals.length) return;
  const last = new Map<string, string>();
  const set = (el: HTMLElement, i: number, name: string, v: number) => {
    const s = v.toFixed(3);
    if (last.get(name + i) === s) return;
    last.set(name + i, s);
    el.style.setProperty(name, s);
  };
  let raf = 0;
  const update = () => {
    raf = 0;
    const vh = innerHeight;
    ovals.forEach((el, i) => {
      const mode = el.dataset.oval;
      const r = el.getBoundingClientRect();
      // Entrada: ovalada cuando asoma por abajo; recta cuando su borde llega al 30% de la pantalla.
      if (mode === 'enter' || mode === 'both') set(el, i, '--oval-top', 1 - clamp((vh - r.top) / (vh * 0.7)));
      // Salida: recta mientras su final está en pantalla; se curva cuando su borde de abajo sube a la mitad.
      if (mode === 'exit' || mode === 'both') set(el, i, '--oval-bottom', clamp((vh - r.bottom) / (vh * 0.5)));
    });
  };
  const schedule = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  update();
}
