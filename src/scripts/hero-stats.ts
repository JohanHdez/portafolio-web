// Cifras del hero pegadas a lo que flota alrededor del avatar 3D.
// Cada <li data-pin="code|arch|tag|cube" data-side="left|below|below-left"> se ubica junto al punto
// de su elemento (que avatar3d.ts proyecta a la pantalla en cada cuadro) y una línea fina los une.
// Si el 3D no carga, se quedan como una fila de cuatro (solo CSS). En pantallas de 920px o menos
// esta lista no se muestra: las cifras van debajo del texto del hero (.hero-numbers en Home.astro).

export type AnchorName = 'code' | 'arch' | 'tag' | 'cube';
export type Anchors = Record<AnchorName, { x: number; y: number }>;

const GAP = 22; // distancia entre el punto y la tarjeta
const EDGE = 18; // margen con los bordes del escenario (el avatar va pegado al borde izquierdo)

export function initHeroStats(stage: HTMLElement) {
  const root = stage.querySelector<HTMLElement>('.hero-stats');
  if (!root) return null;
  const items = [...root.querySelectorAll<HTMLElement>('li[data-pin]')];
  const groups = [...root.querySelectorAll<SVGGElement>('.hero-stats-lines g')];
  const wide = matchMedia('(min-width: 921px)');

  // Escondidas hasta que el 3D diga dónde va cada una; si no llega, se muestran en fila.
  root.classList.add('is-pending');
  const reveal = () => root.classList.remove('is-pending');
  const fallback = window.setTimeout(reveal, 8000);

  let w = 0;
  let h = 0;
  let sizes: { w: number; h: number }[] = [];
  const measure = () => {
    w = root.clientWidth;
    h = root.clientHeight;
    sizes = items.map((li) => ({ w: li.offsetWidth, h: li.offsetHeight }));
  };
  const ro = new ResizeObserver(() => root.classList.contains('is-anchored') && measure());
  ro.observe(root);
  document.fonts?.ready.then(() => root.classList.contains('is-anchored') && measure());

  const last: string[] = [];
  const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

  return {
    update(a: Anchors) {
      if (!wide.matches) {
        if (root.classList.contains('is-anchored')) {
          root.classList.remove('is-anchored');
          items.forEach((li) => (li.style.transform = ''));
          last.length = 0;
        }
        reveal();
        return;
      }
      if (!root.classList.contains('is-anchored')) {
        root.classList.add('is-anchored');
        measure();
        window.clearTimeout(fallback);
        reveal();
      }
      items.forEach((li, i) => {
        const p = a[li.dataset.pin as AnchorName];
        const s = sizes[i];
        if (!p || !s) return;
        let x: number;
        let y: number;
        switch (li.dataset.side) {
          case 'left':
            x = p.x - GAP - s.w;
            y = p.y - s.h / 2;
            break;
          case 'below-left':
            x = p.x + 12 - s.w;
            y = p.y + GAP;
            break;
          default: // below
            x = p.x - s.w / 2;
            y = p.y + GAP;
        }
        x = clamp(x, EDGE, w - s.w - EDGE);
        y = clamp(y, EDGE, h - s.h - EDGE);
        // La línea va del punto al borde más cercano de la tarjeta.
        const ex = clamp(p.x, x, x + s.w);
        const ey = clamp(p.y, y, y + s.h);
        const key = `${x.toFixed(1)},${y.toFixed(1)},${p.x.toFixed(1)},${p.y.toFixed(1)}`;
        if (last[i] === key) return;
        last[i] = key;
        li.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        const g = groups[i];
        if (!g) return;
        const line = g.querySelector('line')!;
        const dot = g.querySelector('circle')!;
        line.setAttribute('x1', p.x.toFixed(1));
        line.setAttribute('y1', p.y.toFixed(1));
        line.setAttribute('x2', ex.toFixed(1));
        line.setAttribute('y2', ey.toFixed(1));
        dot.setAttribute('cx', p.x.toFixed(1));
        dot.setAttribute('cy', p.y.toFixed(1));
      });
    },
    fail() {
      window.clearTimeout(fallback);
      reveal();
    },
  };
}
