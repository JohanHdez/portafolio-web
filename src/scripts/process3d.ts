// "De tu idea a producto": una escena 3D que avanza con el scroll, en 5 pasos.
// Las mismas 13 piezas cambian de forma en cada paso:
//   0 Descubrimiento  notas sueltas flotando
//   1 Arquitectura    canales → orquestador → agentes → datos, con conexiones y etiquetas
//   2 Prueba          los datos fluyen por las conexiones y los agentes se encienden
//   3 Producto        las piezas se vuelven la interfaz de una app en una laptop
//   4 Producción      las tarjetas se levantan como métricas y un pulso marca "en vivo"
// El paso llega como número continuo (0..4) desde process.ts; aquí solo se dibuja.
// El fondo lo pone el CSS (el canvas es transparente), así el color cambia con la página.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export interface ProcessLabels {
  channels: string[];
  orchestrator: string;
  data: string[];
}

interface Options {
  getStage: () => number;
  labels: ProcessLabels;
  reducedMotion?: boolean;
}

type V3 = [number, number, number];
interface Pose {
  p: V3;
  r: V3;
  s: V3;
  c: string;
  /** 1 = esta pieza se enciende en la prueba de concepto (agentes y orquestador). */
  glow?: number;
}

const N = 13;
const FOV = 30;
const HALF_W = 2.6; // medio ancho y medio alto de lo que siempre debe verse
const HALF_H = 1.7;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
/** 0 fuera del tramo; sube entre a0→a1, se queda en 1 y baja entre b0→b1. */
const band = (s: number, a0: number, a1: number, b0: number, b1: number) =>
  Math.min(smooth(clamp01((s - a0) / (a1 - a0))), 1 - smooth(clamp01((s - b0) / (b1 - b0))));

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ——— Las cinco formas ———

const NOTE = ['#f2d675', '#f4a7b9', '#9fe0b8', '#a7c7f4', '#f6c08a'];
const CH = '#8fb8f2'; // canales
const OR = '#f0c75e'; // orquestador
const AG = '#7fd39b'; // agentes
const DA = '#f2a66b'; // datos

function ideaLayout(): Pose[] {
  const r = rng(11);
  return Array.from({ length: N }, (_, i) => {
    const a = (i / N) * Math.PI * 2 + r() * 0.5;
    const rad = 0.55 + r() * 1.25;
    return {
      p: [Math.cos(a) * rad * 1.18, Math.sin(a) * rad * 0.72, (r() - 0.5) * 1.6],
      r: [(r() - 0.5) * 0.7, (r() - 0.5) * 0.9, (r() - 0.5) * 0.9],
      s: [0.6, 0.6, 0.045],
      c: NOTE[i % NOTE.length],
    };
  });
}

// Índices: 0-3 canales, 4 orquestador, 5-8 agentes (en anillo alrededor), 9-12 datos (debajo de cada agente).
const RING: [number, number][] = [
  [-1.05, 0.85],
  [1.05, 0.85],
  [1.05, -0.85],
  [-1.05, -0.85],
];
function archLayout(): Pose[] {
  const out: Pose[] = [];
  for (const x of [-1.8, -0.6, 0.6, 1.8]) out.push({ p: [x, 1.25, 0], r: [0, 0, 0], s: [0.62, 0.3, 0.3], c: CH });
  out.push({ p: [0, 0.05, 0], r: [0, Math.PI / 4, 0], s: [0.62, 0.62, 0.62], c: OR, glow: 1 });
  for (const [x, z] of RING) out.push({ p: [x, 0.05, z], r: [0, 0, 0], s: [0.42, 0.42, 0.42], c: AG, glow: 1 });
  for (const [x, z] of RING) out.push({ p: [x * 1.12, -1.2, z * 1.12], r: [0, 0, 0], s: [0.52, 0.26, 0.4], c: DA });
  return out;
}
const EDGES: [number, number][] = [
  [0, 4], [1, 4], [2, 4], [3, 4],
  [4, 5], [4, 6], [4, 7], [4, 8],
  [5, 9], [6, 10], [7, 11], [8, 12],
];

// Interfaz en la pantalla de la laptop (el plano de la pantalla está en z = 0, centrado en y = 0.08).
const TILE = 0.05;
function productLayout(): Pose[] {
  const cards: V3[] = [];
  for (const y of [-0.02, -0.6]) for (const x of [-0.56, 0.32, 1.2]) cards.push([x, y, 0.06]);
  const P: Pose[] = new Array(N);
  P[0] = { p: [0, 0.98, 0.06], r: [0, 0, 0], s: [3.3, 0.18, TILE], c: '#16150f' }; // barra superior
  P[1] = { p: [-1.36, -0.04, 0.05], r: [0, 0, 0], s: [0.56, 1.74, 0.03], c: '#e3dccd' }; // menú lateral
  P[2] = { p: [0.32, 0.58, 0.06], r: [0, 0, 0], s: [2.6, 0.46, TILE], c: '#2f7a4c' }; // portada
  cards.forEach((p, i) => (P[3 + i] = { p, r: [0, 0, 0], s: [0.8, 0.48, TILE], c: '#ffffff' }));
  P[9] = { p: [1.5, -0.86, 0.12], r: [0, 0, 0], s: [0.2, 0.2, 0.08], c: '#e8c66a' }; // botón flotante
  P[10] = { p: [-1.36, 0.62, 0.09], r: [0, 0, 0], s: [0.4, 0.11, 0.04], c: '#2f7a4c' };
  P[11] = { p: [-1.36, 0.42, 0.09], r: [0, 0, 0], s: [0.4, 0.11, 0.04], c: '#c9c1af' };
  P[12] = { p: [-1.36, 0.22, 0.09], r: [0, 0, 0], s: [0.4, 0.11, 0.04], c: '#c9c1af' };
  return P;
}

// Producción: las tarjetas bajan de la pantalla y se paran sobre la laptop como un gráfico de barras;
// el botón flotante sube a la barra superior como el punto "en vivo".
const BARS = [0.34, 0.56, 0.44, 0.8, 0.66, 1.0];
const BAR_X = [-1.25, -0.75, -0.25, 0.25, 0.75, 1.25];
const BAR_C = ['#b8ead0', '#9fe0b8', '#7fd39b', '#5fbf85', '#3f8f5a', '#e8c66a'];
const BASE_TOP = -1.11;
const LIVE: V3 = [1.42, 0.98, 0.1];
function productionLayout(): Pose[] {
  const P = productLayout();
  BARS.forEach((h, i) => (P[3 + i] = { p: [BAR_X[i], BASE_TOP + h / 2, 0.74], r: [0, 0, 0], s: [0.34, h, 0.34], c: BAR_C[i] }));
  P[2] = { ...P[2], c: '#16150f' };
  P[9] = { p: LIVE, r: [0, 0, 0], s: [0.13, 0.13, 0.08], c: '#7fd39b' };
  return P;
}

const LAYOUTS: Pose[][] = [ideaLayout(), archLayout(), archLayout(), productLayout(), productionLayout()];

// Giro, altura y tamaño del conjunto en cada paso.
const GROUP = [
  { rx: 0.04, ry: 0, y: 0, s: 1 },
  { rx: 0.42, ry: -0.5, y: 0.02, s: 0.98 },
  { rx: 0.3, ry: 0.42, y: 0.02, s: 0.98 },
  { rx: 0.1, ry: -0.3, y: 0.18, s: 0.86 },
  { rx: 0.36, ry: -0.46, y: 0.26, s: 0.84 },
];

export function mountProcess(host: HTMLElement, opts: Options): () => void {
  const reduced = !!opts.reducedMotion;
  let alive = true;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.85;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x3a3a40, 0.55));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(3, 5, 6);
  scene.add(key);

  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 60);
  const frame = (aspect: number) => {
    const tanHalf = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    const dist = Math.max(HALF_H / tanHalf, HALF_W / (tanHalf * aspect));
    camera.aspect = aspect;
    camera.position.set(0, 0.35, dist);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  };

  const group = new THREE.Group();
  scene.add(group);

  // ——— Piezas ———
  const disposables: { dispose(): void }[] = [envTex, pmrem];
  const boxGeo = new RoundedBoxGeometry(1, 1, 1, 4, 0.12);
  disposables.push(boxGeo);
  const colors = LAYOUTS.map((L) => L.map((q) => new THREE.Color(q.c)));
  const pieces = Array.from({ length: N }, (_, i) => {
    const mat = new THREE.MeshPhysicalMaterial({
      color: colors[0][i].clone(),
      roughness: 0.5,
      clearcoat: 0.35,
      clearcoatRoughness: 0.45,
      sheen: 0.25,
      sheenColor: new THREE.Color('#ffffff'),
      sheenRoughness: 0.8,
      emissive: new THREE.Color('#000000'),
    });
    disposables.push(mat);
    const m = new THREE.Mesh(boxGeo, mat);
    group.add(m);
    return m;
  });
  // Orden de llegada (para que se acomoden en cascada, no todas a la vez).
  const r = rng(3);
  const order = Array.from({ length: N }, () => r());

  // ——— Conexiones (cilindros finos entre piezas) ———
  const edgeGeo = new THREE.CylinderGeometry(0.014, 0.014, 1, 6, 1);
  const edgeMat = new THREE.MeshBasicMaterial({ color: '#e3efe6', transparent: true, opacity: 0, depthWrite: false });
  disposables.push(edgeGeo, edgeMat);
  const edges = EDGES.map(() => {
    const m = new THREE.Mesh(edgeGeo, edgeMat);
    group.add(m);
    return m;
  });

  // ——— Datos que fluyen (prueba de concepto) ———
  const DOTS = 36;
  const dotGeo = new THREE.SphereGeometry(0.042, 12, 8);
  const dotMat = new THREE.MeshBasicMaterial({ color: '#d6ffe4', transparent: true, opacity: 0.95, depthWrite: false });
  disposables.push(dotGeo, dotMat);
  const dots = new THREE.InstancedMesh(dotGeo, dotMat, DOTS);
  dots.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  group.add(dots);
  const dotPhase = Array.from({ length: DOTS }, (_, i) => ({ edge: i % EDGES.length, phase: (i * 0.618) % 1 }));

  // ——— Laptop (aparece en Producto) ———
  const device = new THREE.Group();
  const deviceMats = [
    new THREE.MeshPhysicalMaterial({ color: '#1d1e22', roughness: 0.35, metalness: 0.2, clearcoat: 0.6, transparent: true }),
    new THREE.MeshStandardMaterial({ color: '#f7f4ec', roughness: 0.9, transparent: true }),
    new THREE.MeshPhysicalMaterial({ color: '#2a2b2f', roughness: 0.4, metalness: 0.25, clearcoat: 0.5, transparent: true }),
  ];
  const bezelGeo = new RoundedBoxGeometry(3.66, 2.38, 0.1, 4, 0.06);
  const screenGeo = new THREE.PlaneGeometry(3.44, 2.16);
  const baseGeo = new RoundedBoxGeometry(3.9, 0.08, 1.6, 3, 0.035);
  disposables.push(...deviceMats, bezelGeo, screenGeo, baseGeo);
  const bezel = new THREE.Mesh(bezelGeo, deviceMats[0]);
  bezel.position.set(0, 0.08, -0.07);
  const screen = new THREE.Mesh(screenGeo, deviceMats[1]);
  screen.position.set(0, 0.08, -0.015);
  const base = new THREE.Mesh(baseGeo, deviceMats[2]);
  base.position.set(0, -1.15, 0.78);
  device.add(bezel, screen, base);
  group.add(device);

  // ——— Pulso "en vivo" (Producción) ———
  const ringGeo = new THREE.TorusGeometry(0.16, 0.012, 8, 40);
  const ringMat = new THREE.MeshBasicMaterial({ color: '#7fd39b', transparent: true, opacity: 0, depthWrite: false });
  disposables.push(ringGeo, ringMat);
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.position.set(LIVE[0], LIVE[1], LIVE[2] + 0.05);
  ring.scale.setScalar(0.6);
  group.add(ring);

  // ——— Etiquetas de la arquitectura ———
  const font = getComputedStyle(document.documentElement).getPropertyValue('--mono').trim() || 'ui-monospace, monospace';
  const labelDefs: { piece: number; text: string; dy: number }[] = [
    ...opts.labels.channels.slice(0, 4).map((text, i) => ({ piece: i, text, dy: 0.34 })),
    { piece: 4, text: opts.labels.orchestrator, dy: 0.62 },
    ...opts.labels.data.slice(0, 4).map((text, i) => ({ piece: 9 + i, text, dy: -0.32 })),
  ];
  const labels = labelDefs.map((d) => {
    const mat = new THREE.SpriteMaterial({ transparent: true, opacity: 0, depthTest: false, depthWrite: false });
    disposables.push(mat);
    const sp = new THREE.Sprite(mat);
    sp.renderOrder = 10;
    group.add(sp);
    return { ...d, sp, mat };
  });
  const drawLabels = () => {
    for (const l of labels) {
      const { tex, aspect } = labelTexture(l.text, font);
      l.mat.map?.dispose();
      l.mat.map = tex;
      l.mat.needsUpdate = true;
      l.sp.scale.set(0.19 * aspect, 0.19, 1);
    }
  };
  drawLabels();
  document.fonts?.ready.then(() => alive && drawLabels());

  // ——— Cursor: un poco de paralaje ———
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onPointer = (e: PointerEvent) => {
    pointer.tx = (e.clientX / innerWidth) * 2 - 1;
    pointer.ty = (e.clientY / innerHeight) * 2 - 1;
  };
  if (!reduced) addEventListener('pointermove', onPointer, { passive: true });

  // ——— Tamaño ———
  const resize = () => {
    const w = host.clientWidth || 1;
    const h = host.clientHeight || 1;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    frame(w / h);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  // ——— Cuadro a cuadro ———
  let last = performance.now();
  let time = 0;
  const tmpA = new THREE.Vector3();
  const tmpB = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const sc = new THREE.Vector3();
  let shown = opts.getStage();
  let running = false;
  let raf = 0;

  const render = () => {
    const now = performance.now();
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += dt;
    shown += (opts.getStage() - shown) * (1 - Math.exp(-dt * (reduced ? 14 : 7)));
    const s = shown;
    const k = Math.min(3, Math.floor(s));
    const f = s - k;
    const A = LAYOUTS[k];
    const B = LAYOUTS[k + 1];

    // Piezas
    const floatW = reduced ? 0 : 1 - smooth(clamp01(s * 1.2));
    const glowW = band(s, 1.5, 1.95, 2.4, 2.85);
    for (let i = 0; i < N; i++) {
      const t = easeInOut(clamp01((f - 0.18 - order[i] * 0.22) / 0.5));
      const a = A[i];
      const b = B[i];
      const m = pieces[i];
      m.position.set(lerp(a.p[0], b.p[0], t), lerp(a.p[1], b.p[1], t), lerp(a.p[2], b.p[2], t));
      m.rotation.set(lerp(a.r[0], b.r[0], t), lerp(a.r[1], b.r[1], t), lerp(a.r[2], b.r[2], t));
      m.scale.set(lerp(a.s[0], b.s[0], t), lerp(a.s[1], b.s[1], t), lerp(a.s[2], b.s[2], t));
      if (floatW > 0) {
        m.position.y += Math.sin(time * 0.9 + i * 1.7) * 0.08 * floatW;
        m.rotation.z += Math.sin(time * 0.55 + i) * 0.06 * floatW;
      }
      const mat = m.material as THREE.MeshPhysicalMaterial;
      mat.color.lerpColors(colors[k][i], colors[k + 1][i], t);
      const g = (LAYOUTS[1][i].glow ?? 0) * glowW;
      mat.emissive.copy(mat.color);
      mat.emissiveIntensity = g * (reduced ? 0.45 : 0.32 + 0.28 * Math.sin(time * 3 + i * 1.3));
    }

    // Conjunto
    const tg = easeInOut(clamp01((f - 0.2) / 0.62));
    const ga = GROUP[k];
    const gb = GROUP[k + 1];
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;
    const drift = reduced ? 0 : Math.sin(time * 0.25) * 0.05;
    group.rotation.set(lerp(ga.rx, gb.rx, tg) + pointer.y * 0.06, lerp(ga.ry, gb.ry, tg) + pointer.x * 0.12 + drift, 0);
    group.position.y = lerp(ga.y, gb.y, tg);
    group.scale.setScalar(lerp(ga.s, gb.s, tg));

    // Conexiones
    const edgeW = band(s, 0.55, 1.0, 2.4, 2.85);
    edgeMat.opacity = edgeW * 0.55;
    for (let e = 0; e < EDGES.length; e++) {
      const m = edges[e];
      m.visible = edgeW > 0.01;
      if (!m.visible) continue;
      tmpA.copy(pieces[EDGES[e][0]].position);
      tmpB.copy(pieces[EDGES[e][1]].position);
      const len = tmpA.distanceTo(tmpB);
      m.position.copy(tmpA).add(tmpB).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(up, tmpB.sub(tmpA).normalize());
      m.scale.set(0.5 + edgeW * 0.5, len, 0.5 + edgeW * 0.5);
    }

    // Datos que fluyen
    const dotW = reduced ? 0 : band(s, 1.55, 1.95, 2.35, 2.75);
    dots.visible = dotW > 0.01;
    if (dots.visible) {
      for (let d = 0; d < DOTS; d++) {
        const { edge, phase } = dotPhase[d];
        const u = (time * 0.42 + phase) % 1;
        tmpA.copy(pieces[EDGES[edge][0]].position).lerp(pieces[EDGES[edge][1]].position, u);
        sc.setScalar(dotW * Math.sin(u * Math.PI));
        m4.compose(tmpA, q.identity(), sc);
        dots.setMatrixAt(d, m4);
      }
      dots.instanceMatrix.needsUpdate = true;
    }

    // Etiquetas
    const labelW = band(s, 0.6, 1.0, 2.3, 2.7);
    for (const l of labels) {
      l.mat.opacity = labelW;
      l.sp.visible = labelW > 0.01;
      const p = pieces[l.piece].position;
      l.sp.position.set(p.x, p.y + l.dy, p.z);
    }

    // Laptop
    const devW = smooth(clamp01((s - 2.45) / 0.5));
    device.visible = devW > 0.01;
    device.scale.setScalar(0.72 + 0.28 * devW);
    for (const mt of deviceMats) mt.opacity = devW;

    // Pulso en vivo
    const ringW = reduced ? 0 : band(s, 3.45, 3.85, 9, 10);
    ring.visible = ringW > 0.01;
    if (ring.visible) {
      const u = (time * 0.6) % 1;
      ring.scale.setScalar(0.5 + u * 1.6);
      ringMat.opacity = ringW * (1 - u) * 0.9;
    }

    renderer.render(scene, camera);
    raf = requestAnimationFrame(render);
  };

  const start = () => {
    if (running || !alive) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(render);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
  };
  // Solo dibuja mientras la sección está en pantalla.
  const io = new IntersectionObserver((entries) => (entries.some((e) => e.isIntersecting) ? start() : stop()));
  io.observe(host);
  const onVisibility = () => (document.hidden ? stop() : start());
  document.addEventListener('visibilitychange', onVisibility);

  return () => {
    alive = false;
    stop();
    io.disconnect();
    ro.disconnect();
    removeEventListener('pointermove', onPointer);
    document.removeEventListener('visibilitychange', onVisibility);
    for (const l of labels) l.mat.map?.dispose();
    for (const d of disposables) d.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}

/** Etiqueta tipo píldora (texto claro sobre fondo oscuro translúcido) para un Sprite. */
function labelTexture(text: string, font: string) {
  const c = document.createElement('canvas');
  const ctx = c.getContext('2d')!;
  const fs = 44;
  ctx.font = `600 ${fs}px ${font}`;
  const w = Math.ceil(ctx.measureText(text).width) + 52;
  const h = 78;
  c.width = w;
  c.height = h;
  ctx.font = `600 ${fs}px ${font}`;
  ctx.fillStyle = 'rgba(10, 12, 14, 0.72)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(1.5, 1.5, w - 3, h - 3, h / 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#f3efe6';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, w / 2, h / 2 + 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return { tex, aspect: w / h };
}
