// "De tu idea a producto": la sección se queda fija mientras se baja y avanza por 5 pasos.
// Aquí se calcula el paso según el scroll, se cambian el texto activo y el color de fondo,
// y se carga la escena 3D (process3d.ts) cuando la sección se acerca a la pantalla.
// Sin JavaScript la sección se ve como una lista normal de 5 pasos.

const STEPS = 5;
// Fondo de cada paso: café (idea), azul plano (arquitectura), violeta (prueba), papel (producto), verde (producción).
// El último (producción) es el mismo verde de "Quién lo construye" (.how en global.css), que va justo después.
const BG = ['#1b1712', '#0c1a2d', '#1c1432', '#efe9dc', '#14301f'];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const RGB = BG.map(hex);
const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const luminance = ([r, g, b]: number[]) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

export function initProcess(): void {
  const section = document.getElementById('process');
  const host = document.getElementById('process-stage');
  if (!section || !host) return;
  const steps = [...section.querySelectorAll<HTMLElement>('.process-steps > li')];
  const dots = [...section.querySelectorAll<HTMLElement>('.process-dots > i')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  section.classList.add('is-pinned');
  const state = { stage: 0 };
  let active = -1;
  let light: boolean | null = null;

  let raf = 0;
  const update = () => {
    raf = 0;
    const r = section.getBoundingClientRect();
    const vh = innerHeight;
    const p = clamp01(-r.top / Math.max(1, r.height - vh));
    // Un poco de pausa al principio y al final, para leer el primer y el último paso.
    const s = Math.min(STEPS - 1, Math.max(0, p * (STEPS - 0.6) - 0.2));
    state.stage = s;

    const k = Math.min(STEPS - 2, Math.floor(s));
    const t = smooth(clamp01((s - k - 0.25) / 0.6));
    const rgb = mix(RGB[k], RGB[k + 1], t);
    section.style.setProperty('--process-bg', `rgb(${rgb.join(',')})`);
    section.style.setProperty('--grid', (1 - Math.min(1, Math.abs(s - 1) * 1.6)).toFixed(3));
    const isLight = luminance(rgb) > 0.5;
    if (isLight !== light) {
      light = isLight;
      section.classList.toggle('is-light', isLight);
    }

    const now = s - k >= 0.55 ? k + 1 : k;
    if (now !== active) {
      active = now;
      section.dataset.step = String(now);
      steps.forEach((li, i) => li.classList.toggle('is-active', i === now));
      dots.forEach((d, i) => d.classList.toggle('is-on', i <= now));
    }
  };
  const schedule = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  update();

  // La escena 3D (con Three.js) se descarga cuando la sección está a menos de ~1 pantalla.
  let labels = { channels: [] as string[], orchestrator: '', data: [] as string[] };
  try {
    labels = JSON.parse(host.dataset.labels ?? '{}');
  } catch {
    /* sin etiquetas */
  }
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      import('./process3d')
        .then(({ mountProcess }) => {
          mountProcess(host, { getStage: () => state.stage, labels, reducedMotion: reduced });
          section.classList.add('is-3d');
        })
        .catch(() => section.classList.add('no-3d'));
    },
    { rootMargin: '900px 0px' },
  );
  io.observe(section);
}
