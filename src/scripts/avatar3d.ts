// Avatar 3D del hero: un busto estilo "clay" de Blender (gorra al revés, audífonos con micrófono y hoodie)
// rodeado de lo que hago: código, un diagrama de arquitectura y un cubo de alambre.
// Todo se construye con primitivas de Three.js: no hay modelos que descargar.
// La cabeza, los ojos y el torso siguen el cursor; sin cursor (celular o un rato quieto) mira alrededor solo.
// Con el evento 'avatar:cheer' en el escenario se pone feliz: ojos ^ ^, salto, confeti y un globo de texto
// (detail.text). Home.astro lo dispara al descargar el CV y al tocar el avatar.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

/** Colores del avatar. Cámbialos aquí para parecerte más (piel, ropa, gorra). */
export const LOOK = {
  skin: '#c98d68',
  skinShade: '#b57a58',
  hoodie: '#2a2b2f',
  tee: '#efebe2',
  cap: '#2f7a4c',
  capDark: '#1d4f33',
  headset: '#17181b',
  cushion: '#2b2c31',
  hair: '#24170f',
  eyes: '#111111',
  mouth: '#4a1b1d',
  teeth: '#fbf8f1',
  accent: '#7fd39b',
};

type V3 = [number, number, number];

export type AnchorName = 'code' | 'arch' | 'tag' | 'cube';

export interface AvatarOptions {
  /** Sin animaciones de reposo (respeta prefers-reduced-motion por defecto). */
  reducedMotion?: boolean;
  /** Llamado después del primer cuadro dibujado. */
  onReady?: () => void;
  /**
   * En cada cuadro: dónde queda en pantalla (px dentro del escenario) un punto de cada cosa que flota:
   * esquina inferior izquierda del panel de código, centro inferior del diagrama, lado izquierdo de la
   * etiqueta </> y debajo del cubo. Sirve para pegar HTML al 3D (las cifras del hero).
   */
  onAnchors?: (points: Record<AnchorName, { x: number; y: number }>) => void;
}

/** Monta el avatar dentro de `stage` (ocupa todo su tamaño). Devuelve una función para desmontarlo. */
export function mountAvatar(stage: HTMLElement, opts: AvatarOptions = {}): () => void {
  const reduced = opts.reducedMotion ?? matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return () => {}; // sin WebGL: se queda la imagen fija
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping; // colores fieles, sin el lavado de ACES
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  stage.appendChild(canvas);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.55;

  // Encuadre: siempre cabe una caja de 2·HALF_W × 2·HALF_H alrededor de TARGET (como object-fit: contain).
  // La imagen fija (public/avatar/avatar-3d.webp) se renderizó con proporción HALF_W / HALF_H.
  const FOV = 26, HALF_W = 1.36, HALF_H = 1.56;
  const TARGET = new THREE.Vector3(0, 1.22, 0);
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 50);
  const tanHalf = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
  const frameCamera = (aspect: number) => {
    const dist = Math.max(HALF_H / tanHalf, HALF_W / (tanHalf * aspect));
    camera.aspect = aspect;
    camera.position.set(TARGET.x, TARGET.y + 0.08 * (dist / 6.6), TARGET.z + dist);
    camera.lookAt(TARGET);
    camera.updateProjectionMatrix();
  };
  frameCamera(HALF_W / HALF_H);

  // ——— Luces: principal cálida arriba a la izquierda (como el spotlight del hero), contraluces y relleno
  const key = new THREE.DirectionalLight('#fff1e2', 2.6);
  key.position.set(-2.4, 4.4, 4.6);
  key.target.position.set(0, 1.3, 0);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -1.7, right: 1.7, top: 1.9, bottom: -1.2, near: 1, far: 14 });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.radius = 4;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  scene.add(key, key.target);
  const rimL = new THREE.DirectionalLight('#ffffff', 2.2);
  rimL.position.set(-3.5, 3.2, -3.5);
  const rimR = new THREE.DirectionalLight(LOOK.accent, 2.6);
  rimR.position.set(3.6, 1.6, -2.8);
  const fill = new THREE.DirectionalLight('#c9d6ff', 0.55);
  fill.position.set(3, 1.2, 4);
  scene.add(rimL, rimR, fill);

  // ——— Materiales
  const phys = (color: string, o: THREE.MeshPhysicalMaterialParameters = {}) =>
    new THREE.MeshPhysicalMaterial({ color, roughness: 0.6, ...o });
  const M = {
    skin: phys(LOOK.skin, { roughness: 0.52, sheen: 0.35, sheenColor: new THREE.Color('#ffd2b8'), sheenRoughness: 0.5 }),
    skinShade: phys(LOOK.skinShade, { roughness: 0.55 }),
    hoodie: phys(LOOK.hoodie, { roughness: 0.88, sheen: 0.6, sheenColor: new THREE.Color('#5c5f66'), sheenRoughness: 0.5 }),
    tee: phys(LOOK.tee, { roughness: 0.85 }),
    cap: phys(LOOK.cap, { roughness: 0.75, sheen: 0.5, sheenColor: new THREE.Color('#6fcf97'), sheenRoughness: 0.6, side: THREE.DoubleSide }),
    capDark: phys(LOOK.capDark, { roughness: 0.8 }),
    headset: phys(LOOK.headset, { roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.25 }),
    cushion: phys(LOOK.cushion, { roughness: 0.95 }),
    hair: phys(LOOK.hair, { roughness: 0.95 }),
    eyes: phys(LOOK.eyes, { roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 }),
    glint: new THREE.MeshBasicMaterial({ color: '#ffffff' }),
    mouth: phys(LOOK.mouth, { roughness: 0.7 }),
    teeth: phys(LOOK.teeth, { roughness: 0.3 }),
    metal: phys('#a7adb3', { metalness: 0.7, roughness: 0.3 }),
  };

  const add = (parent: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, pos: V3 = [0, 0, 0]) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(...pos);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  // ——— Cuerpo: hoodie, cuello, capucha y cordones
  const body = new THREE.Group();
  scene.add(body);

  const profile = new THREE.SplineCurve(
    ([[0.17, 1.0], [0.33, 0.965], [0.56, 0.905], [0.78, 0.81], [0.9, 0.67], [0.965, 0.46], [0.985, 0.2], [0.99, -0.2], [0.99, -0.95]] as const)
      .map(([r, y]) => new THREE.Vector2(r, y)),
  ).getPoints(64).reverse(); // de abajo hacia arriba: normales hacia afuera
  const torsoDepth = 0.6;
  const torsoGeo = new THREE.LatheGeometry(profile, 128).scale(1, 1, torsoDepth);
  add(body, torsoGeo, M.hoodie);
  // Radio del torso a una altura dada (para pegar los cordones al pecho).
  const radiusAt = (y: number) => {
    for (let i = 1; i < profile.length; i++) {
      const a = profile[i - 1], b = profile[i];
      if ((a.y - y) * (b.y - y) <= 0) return a.x + ((y - a.y) / (b.y - a.y || 1)) * (b.x - a.x);
    }
    return 0.99;
  };
  const chestZ = (x: number, y: number) => torsoDepth * Math.sqrt(Math.max(radiusAt(y) ** 2 - x * x, 0));

  add(body, new THREE.CylinderGeometry(0.15, 0.17, 0.4, 40), M.skinShade, [0, 1.1, 0]);
  const hood = add(body, new THREE.TorusGeometry(0.27, 0.105, 24, 80).rotateX(Math.PI / 2).scale(1, 1, 0.86), M.hoodie, [0, 0.985, -0.02]);
  hood.rotation.x = 0.2;
  add(body, new THREE.SphereGeometry(0.4, 40, 24).scale(1, 0.62, 0.55), M.hoodie, [0, 1.03, -0.3]);
  const collar = add(body, new THREE.TorusGeometry(0.168, 0.022, 12, 56).rotateX(Math.PI / 2), M.tee, [0, 1.005, 0.01]);
  collar.rotation.x = 0.2;
  for (const s of [-1, 1]) {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 10; i++) {
      const y = 0.93 - i * 0.046;
      const x = s * (0.105 + i * 0.002);
      pts.push(new THREE.Vector3(x, y, chestZ(x, y) + 0.022));
    }
    add(body, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.013, 8), M.tee);
    const end = pts[pts.length - 1];
    add(body, new THREE.CylinderGeometry(0.019, 0.019, 0.06, 14), M.metal, [end.x, end.y - 0.025, end.z + 0.004]);
  }

  // ——— Cabeza (gira desde el cuello)
  const neck = new THREE.Group();
  neck.position.set(0, 1.12, 0);
  neck.rotation.order = 'YXZ';
  body.add(neck);
  const face = new THREE.Group(); // origen = centro de la cabeza
  face.position.set(0, 0.45, 0.02);
  neck.add(face);

  const headGeo = new THREE.SphereGeometry(0.5, 112, 72);
  {
    const p = headGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), z = p.getZ(i) * 0.96;
      const y = p.getY(i) * 1.12;
      if (y < 0) {
        const k = 1 - 0.16 * Math.pow(-y / 0.56, 1.6); // mandíbula más angosta
        x *= k;
        z *= k;
      }
      p.setXYZ(i, x, y, z);
    }
    headGeo.computeVertexNormals();
  }
  add(face, headGeo, M.skin);
  // Profundidad de la cara en (x, y), para apoyar ojos, cejas, nariz y boca sobre la superficie.
  const faceZ = (x: number, y: number) => {
    const k = y < 0 ? 1 - 0.16 * Math.pow(-y / 0.56, 1.6) : 1;
    const t = 1 - (x * x) / (0.25 * k * k) - (y * y) / (0.56 * 0.56);
    return t > 0 ? 0.48 * k * Math.sqrt(t) : 0;
  };

  // Ojos: un grupo por ojo (se mueve con la mirada) con el ojo abierto (parpadea) y el ojo feliz ^ ^
  const eyeGeo = new THREE.SphereGeometry(1, 32, 24);
  const glintGeo = new THREE.SphereGeometry(1, 12, 8);
  const happyGeo = new THREE.TorusGeometry(0.044, 0.014, 10, 28, Math.PI);
  const eyes: THREE.Group[] = [];
  const balls: THREE.Group[] = [];
  const happyEyes: THREE.Mesh[] = [];
  for (const s of [-1, 1]) {
    const g = new THREE.Group();
    const x = s * 0.165, y = 0.03;
    g.position.set(x, y, faceZ(x, y) - 0.012);
    const ball = new THREE.Group();
    g.add(ball);
    const e = add(ball, eyeGeo, M.eyes);
    e.scale.set(0.05, 0.068, 0.03);
    const gl = add(ball, glintGeo, M.glint, [0.017, 0.026, 0.026]);
    gl.scale.setScalar(0.012);
    gl.castShadow = false;
    const arc = add(g, happyGeo, M.eyes, [0, -0.012, 0.022]);
    arc.visible = false;
    face.add(g);
    eyes.push(g);
    balls.push(ball);
    happyEyes.push(arc);
  }
  const eyeBase = eyes.map((e) => e.position.clone());

  // Cachetes rosados (solo cuando está feliz): un degradado suave apoyado sobre la cara
  const blushMat = new THREE.MeshBasicMaterial({ map: blushTexture(), transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  const blushGeo = new THREE.PlaneGeometry(0.17, 0.11);
  for (const s of [-1, 1]) {
    const x = s * 0.27, y = -0.1, z = faceZ(x, y);
    const k = 1 - 0.16 * Math.pow(0.1 / 0.56, 1.6);
    const n = new THREE.Vector3(x / (0.25 * k * k), y / (0.56 * 0.56), z / (0.48 * k) ** 2).normalize();
    const b = new THREE.Mesh(blushGeo, blushMat);
    b.position.set(x, y, z).addScaledVector(n, 0.008);
    b.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
    face.add(b);
  }

  // Cejas
  const browGeo = new THREE.CapsuleGeometry(0.017, 0.085, 6, 12).rotateZ(Math.PI / 2);
  const brows = [-1, 1].map((s) => {
    const x = s * 0.17, y = 0.15;
    const b = add(face, browGeo, M.hair, [x, y, faceZ(x, y) + 0.004]);
    b.rotation.z = -s * 0.12;
    b.rotation.y = s * 0.3;
    return b;
  });
  const browBaseY = brows[0].position.y;

  // Nariz
  const nose = add(face, new THREE.SphereGeometry(0.05, 24, 16), M.skinShade, [0, -0.075, faceZ(0, -0.075) - 0.004]);
  nose.scale.set(0.85, 1, 0.9);

  // Boca abierta sonriendo (forma de D), curvada para seguir la cara
  const bend = (geo: THREE.BufferGeometry, k: number) => {
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) - k * p.getX(i) ** 2);
    geo.computeVertexNormals();
    return geo;
  };
  const mouthShape = new THREE.Shape();
  mouthShape.moveTo(0.1, 0);
  mouthShape.absellipse(0, 0, 0.1, 0.072, 0, Math.PI, true);
  const mouthGeo = bend(
    new THREE.ExtrudeGeometry(mouthShape, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 4, curveSegments: 32 }),
    1.6,
  );
  const mouth = new THREE.Group();
  mouth.position.set(0, -0.215, faceZ(0, -0.215) - 0.046);
  mouth.rotation.x = 0.36;
  face.add(mouth);
  add(mouth, mouthGeo, M.mouth);
  add(mouth, bend(new RoundedBoxGeometry(0.15, 0.03, 0.02, 2, 0.008), 1.6), M.teeth, [0, -0.02, 0.046]);

  // Gorra al revés
  const cap = new THREE.Group();
  cap.position.set(0, 0.11, -0.01);
  cap.rotation.x = -0.2;
  face.add(cap);
  const CR = 0.535, CY = 0.92, CZ = 1.04;
  add(cap, new THREE.SphereGeometry(CR, 112, 48, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, CY, CZ), M.cap);
  add(cap, new THREE.TorusGeometry(CR, 0.02, 12, 140).rotateX(Math.PI / 2).scale(1, 1, CZ), M.capDark);
  add(cap, new THREE.SphereGeometry(0.042, 20, 12).scale(1, 0.55, 1), M.cap, [0, CR * CY + 0.004, 0]);
  for (let i = 0; i < 4; i++) {
    const phi = Math.PI / 4 + (i * Math.PI) / 2;
    const pts: THREE.Vector3[] = [];
    for (let j = 0; j <= 24; j++) {
      const th = (j / 24) * (Math.PI / 2);
      const r = CR * 1.004;
      pts.push(new THREE.Vector3(r * Math.sin(th) * Math.cos(phi), r * CY * Math.cos(th), r * CZ * Math.sin(th) * Math.sin(phi)));
    }
    add(cap, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.0055, 6), M.capDark);
  }
  // Abertura del broche (queda al frente porque la gorra está al revés)
  const front = CR * CZ;
  add(cap, new THREE.CircleGeometry(0.1, 40, 0, Math.PI), M.hair, [0, 0, front - 0.006]);
  add(cap, new THREE.TorusGeometry(0.1, 0.022, 12, 40, Math.PI), M.cap, [0, 0, front - 0.004]);
  add(cap, new RoundedBoxGeometry(0.21, 0.032, 0.022, 2, 0.008), M.capDark, [0, 0.014, front - 0.002]);
  // Visera hacia atrás: el borde interior sigue el aro de la gorra
  {
    const w = 0.33, L = 0.34, R = CR * CZ;
    const yIn = (x: number) => -R + Math.sqrt(R * R - x * x);
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 24; i++) {
      const x = -w + (i / 24) * 2 * w;
      pts.push(new THREE.Vector2(x, yIn(x)));
    }
    for (let i = 1; i < 32; i++) {
      const t = (i / 32) * Math.PI;
      pts.push(new THREE.Vector2(w * Math.cos(t), yIn(w) + L * Math.sin(t)));
    }
    const geo = new THREE.ExtrudeGeometry(new THREE.Shape(pts), {
      depth: 0.018, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 3, curveSegments: 24,
    }).rotateX(-Math.PI / 2);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) - 0.55 * p.getX(i) ** 2);
    geo.computeVertexNormals();
    const brim = add(cap, geo, M.cap, [0, -0.012, -R + 0.012]);
    brim.rotation.x = 0.1;
  }

  // Audífonos con micrófono
  const headset = new THREE.Group();
  headset.position.set(0, -0.03, -0.02);
  headset.rotation.x = -0.12;
  face.add(headset);
  add(headset, new THREE.TorusGeometry(0.64, 0.034, 16, 120, Math.PI).scale(1, 1.03, 1), M.headset);
  const roundedCylinder = (r: number, h: number, b: number, seg = 56) => {
    const pts: THREE.Vector2[] = [new THREE.Vector2(0, -h / 2)];
    for (let i = 0; i <= 8; i++) {
      const a = -Math.PI / 2 + (i / 8) * (Math.PI / 2);
      pts.push(new THREE.Vector2(r - b + Math.cos(a) * b, -h / 2 + b + Math.sin(a) * b));
    }
    for (let i = 0; i <= 8; i++) {
      const a = (i / 8) * (Math.PI / 2);
      pts.push(new THREE.Vector2(r - b + Math.cos(a) * b, h / 2 - b + Math.sin(a) * b));
    }
    pts.push(new THREE.Vector2(0, h / 2));
    return new THREE.LatheGeometry(pts, seg).rotateZ(Math.PI / 2);
  };
  for (const s of [-1, 1]) {
    add(headset, new THREE.TorusGeometry(0.15, 0.052, 18, 56).rotateY(Math.PI / 2), M.cushion, [s * 0.5, 0, 0.01]);
    add(headset, roundedCylinder(0.185, 0.13, 0.045), M.headset, [s * 0.585, 0, 0.01]);
    add(headset, roundedCylinder(0.13, 0.03, 0.012), M.cap, [s * 0.66, 0, 0.01]);
  }
  {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.6, -0.08, 0.07),
      new THREE.Vector3(-0.55, -0.22, 0.22),
      new THREE.Vector3(-0.42, -0.31, 0.34),
      new THREE.Vector3(-0.25, -0.32, 0.4),
    ]);
    add(headset, new THREE.TubeGeometry(curve, 48, 0.016, 10), M.headset);
    const tip = add(headset, new THREE.CapsuleGeometry(0.034, 0.05, 6, 14), M.cushion, curve.getPoint(1).toArray() as V3);
    tip.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), curve.getTangent(1));
  }

  // ——— Lo que flota alrededor: código, diagrama de arquitectura, cubo y partículas
  const floaters = new THREE.Group();
  scene.add(floaters);
  const bobbers: { obj: THREE.Object3D; base: THREE.Vector3; phase: number }[] = [];
  const panel = (tex: THREE.Texture, w: number, h: number, pos: V3, rotY: number) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }),
    );
    m.position.set(...pos);
    m.rotation.y = rotY;
    floaters.add(m);
    bobbers.push({ obj: m, base: m.position.clone(), phase: Math.random() * 6 });
    return m;
  };
  const textures: THREE.Texture[] = [];
  const codePanel = panel(blankTexture(textures), 0.94, 0.65, [-0.9, 2.2, -0.85], 0.38);
  const archPanel = panel(blankTexture(textures), 0.82, 0.59, [0.9, 1.66, -0.75], -0.42);
  const tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: blankTexture(textures), transparent: true, depthWrite: false, toneMapped: false }));
  tag.scale.set(0.44, 0.22, 1);
  tag.position.set(0.8, 2.44, 0.15);
  floaters.add(tag);
  bobbers.push({ obj: tag, base: tag.position.clone(), phase: 1.3 });
  // Los textos usan JetBrains Mono: se dibujan cuando la fuente está lista.
  const paintTextures = () => {
    drawCode(codePanel.material.map as THREE.CanvasTexture);
    drawArchitecture(archPanel.material.map as THREE.CanvasTexture);
    drawTag(tag.material.map as THREE.CanvasTexture);
  };
  paintTextures();
  document.fonts?.ready.then(paintTextures).catch(() => {});

  const cube = new THREE.Group();
  cube.position.set(-0.98, 0.8, 0.3);
  const cubeGeo = new THREE.BoxGeometry(0.3, 0.3, 0.3);
  cube.add(new THREE.LineSegments(new THREE.EdgesGeometry(cubeGeo), new THREE.LineBasicMaterial({ color: LOOK.accent, transparent: true, opacity: 0.9 })));
  cube.add(new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), phys(LOOK.accent, { roughness: 0.25, clearcoat: 1, emissive: new THREE.Color(LOOK.accent), emissiveIntensity: 0.25 })));
  floaters.add(cube);
  bobbers.push({ obj: cube, base: cube.position.clone(), phase: 2.6 });

  // Puntos de anclaje para el HTML que acompaña al 3D (ver onAnchors).
  const anchorV = new THREE.Vector3();
  const anchors: Record<AnchorName, { x: number; y: number }> = { code: { x: 0, y: 0 }, arch: { x: 0, y: 0 }, tag: { x: 0, y: 0 }, cube: { x: 0, y: 0 } };
  let viewW = 1;
  let viewH = 1;
  const projectAnchor = (v: THREE.Vector3, out: { x: number; y: number }) => {
    v.project(camera);
    out.x = ((v.x + 1) / 2) * viewW;
    out.y = ((1 - v.y) / 2) * viewH;
  };

  const PARTICLES = 90;
  const pPos = new Float32Array(PARTICLES * 3);
  for (let i = 0; i < PARTICLES; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 2.9;
    pPos[i * 3 + 1] = -0.3 + Math.random() * 3.1;
    pPos[i * 3 + 2] = -1 + Math.random() * 1.6;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const particles = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({ color: LOOK.accent, size: 0.022, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  floaters.add(particles);

  // ——— Celebración: confeti y globo de texto
  const CONFETTI = 80;
  const confetti = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(0.04, 0.07),
    new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, toneMapped: false }),
    CONFETTI,
  );
  confetti.frustumCulled = false;
  confetti.visible = false;
  const confettiColors = [LOOK.accent, '#e7d27a', '#f3efe6', '#f0a36b', LOOK.cap].map((c) => new THREE.Color(c));
  for (let i = 0; i < CONFETTI; i++) confetti.setColorAt(i, confettiColors[i % confettiColors.length]);
  const cPos = new Float32Array(CONFETTI * 3), cVel = new Float32Array(CONFETTI * 3);
  const cRot = new Float32Array(CONFETTI * 3), cSpin = new Float32Array(CONFETTI * 3);
  const dummy = new THREE.Object3D();
  scene.add(confetti);
  const spawnConfetti = () => {
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    for (let i = 0; i < CONFETTI; i++) {
      cPos.set([rnd(-0.35, 0.35), rnd(2.2, 2.32), rnd(0.35, 0.6)], i * 3);
      cVel.set([rnd(-1.7, 1.7), rnd(1.4, 2.8), rnd(-0.1, 0.9)], i * 3);
      cRot.set([rnd(0, 6), rnd(0, 6), rnd(0, 6)], i * 3);
      cSpin.set([rnd(-9, 9), rnd(-9, 9), rnd(-9, 9)], i * 3);
    }
    confetti.visible = true;
  };

  const bubbleTex = blankTexture(textures);
  const bubble = new THREE.Sprite(new THREE.SpriteMaterial({ map: bubbleTex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false }));
  bubble.center.set(0.12, 0); // la punta del globo, abajo a la izquierda, apunta a la cabeza
  bubble.position.set(0.36, 2.08, 0.6);
  bubble.renderOrder = 10;
  bubble.visible = false;
  scene.add(bubble);
  drawBubble(bubbleTex, '');

  const CHEER_MS = 1900;
  let cheerStart = -1e9;
  const onCheer = (e: Event) => {
    const text = (e as CustomEvent<{ text?: string }>).detail?.text || '¡Gracias!';
    drawBubble(bubbleTex, text);
    cheerStart = performance.now();
    if (!reduced) spawnConfetti();
  };
  stage.addEventListener('avatar:cheer', onCheer);

  // ——— Seguir el cursor
  const pointer = { x: 0, y: 0, last: -1e9 };
  const onPointer = (e: PointerEvent) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.last = performance.now();
  };
  window.addEventListener('pointermove', onPointer, { passive: true });
  window.addEventListener('pointerdown', onPointer, { passive: true });

  const headWorld = new THREE.Vector3(0, 1.59, 0.02);
  const projected = new THREE.Vector3();
  const look = { yaw: 0, pitch: 0, brow: 0 };
  let nextBlink = performance.now() + 1800;
  let blinkStart = -1;
  let lastT = performance.now();
  let first = true;

  const frame = (now: number) => {
    const dt = Math.min((now - lastT) / 1000, 1 / 20);
    lastT = now;
    const t = now / 1000;

    // ¿Dónde está la cabeza en pantalla? El ángulo sale de la distancia del cursor a ese punto.
    const r = canvas.getBoundingClientRect();
    projected.copy(headWorld).project(camera);
    const hx = r.left + ((projected.x + 1) / 2) * r.width;
    const hy = r.top + ((1 - projected.y) / 2) * r.height;
    let yawT: number, pitchT: number, near = 0;
    const idle = now - pointer.last > 6000;
    if (idle) {
      yawT = reduced ? 0 : 0.32 * Math.sin(t * 0.45);
      pitchT = reduced ? 0.04 : 0.05 + 0.07 * Math.sin(t * 0.6);
    } else {
      const dx = (pointer.x - hx) / (window.innerWidth * 0.5);
      const dy = (pointer.y - hy) / (window.innerHeight * 0.5);
      yawT = 0.72 * Math.tanh(dx * 1.5);
      pitchT = 0.4 * Math.tanh(dy * 1.4);
      near = Math.hypot(pointer.x - hx, pointer.y - hy) < Math.max(140, r.width * 0.22) ? 1 : 0;
    }
    // Celebración: `happy` sube rápido, se sostiene y baja al final
    const ms = now - cheerStart;
    const c = ms / CHEER_MS;
    const cheering = c >= 0 && c < 1;
    const happy = cheering ? smooth(c / 0.07) * (1 - smooth((c - 0.8) / 0.2)) : 0;
    if (cheering) {
      yawT *= 1 - happy; // mira al frente
      pitchT += (-0.1 - pitchT) * happy;
    }

    const k = 1 - Math.exp(-dt * (cheering ? 9 : idle ? 2.5 : 7));
    look.yaw += (yawT - look.yaw) * k;
    look.pitch += (pitchT - look.pitch) * k;
    look.brow += (near - look.brow) * (1 - Math.exp(-dt * 8));

    // Dos saltitos con estiramiento en el aire y aplastamiento al tomar impulso y al caer
    let jump = 0, stretch = 0, roll = 0;
    if (cheering && !reduced) {
      const hop = (a: number, b: number, h: number) => {
        const u = (ms - a) / (b - a);
        return u > 0 && u < 1 ? h * Math.sin(Math.PI * u) : 0;
      };
      const squash = (at: number, w: number, amt: number) => {
        const u = Math.abs(ms - at) / w;
        return u < 1 ? amt * (1 - u * u) : 0;
      };
      jump = hop(90, 520, 0.22) + hop(590, 830, 0.08);
      stretch = jump * 0.22 - squash(45, 60, 0.045) - squash(550, 60, 0.05) - squash(860, 70, 0.03);
      roll = 0.13 * Math.sin((ms / 1000) * Math.PI * 4) * happy;
    }

    body.rotation.y = look.yaw * 0.24;
    body.rotation.x = look.pitch * 0.05;
    body.position.y = (reduced ? 0 : Math.sin(t * 1.7) * 0.01) + jump;
    body.scale.set(1 - stretch * 0.5, 1 + stretch, 1 - stretch * 0.5);
    neck.rotation.set(look.pitch, look.yaw * 0.76, -look.yaw * 0.08 + roll);
    eyes.forEach((e, i) => {
      e.position.set(eyeBase[i].x + look.yaw * 0.03, eyeBase[i].y - look.pitch * 0.028, eyeBase[i].z);
    });
    brows.forEach((b) => { b.position.y = browBaseY + Math.max(look.brow, happy) * 0.026 + happy * 0.012; });
    const grin = look.brow * 0.12;
    mouth.scale.set(1 + grin + happy * 0.22, 1 + grin + happy * 0.5, 1);
    blushMat.opacity = happy * 0.8;
    happyEyes.forEach((h) => {
      h.visible = happy > 0.02;
      h.scale.setScalar(Math.max(happy, 0.001));
    });

    // Parpadeo
    if (blinkStart < 0 && now > nextBlink) blinkStart = now;
    let lid = 1;
    if (blinkStart >= 0) {
      const u = (now - blinkStart) / 150;
      if (u >= 1) {
        blinkStart = -1;
        nextBlink = now + 2200 + Math.random() * 3200;
      } else lid = 1 - Math.sin(Math.PI * u) * 0.92;
    }
    balls.forEach((b) => {
      b.scale.y = Math.max(lid * (1 - happy), 0.001);
      b.visible = happy < 0.98;
    });

    // Globo: aparece con rebote y se va al final
    let bs = 0;
    if (cheering) bs = (reduced ? 1 : backOut(Math.min(Math.max((ms - 60) / 320, 0), 1))) * (1 - smooth((c - 0.84) / 0.16));
    bubble.visible = bs > 0.01;
    bubble.scale.set(0.62 * bs, 0.279 * bs, 1);

    // Confeti con gravedad; se encoge al final
    if (confetti.visible) {
      const age = ms / 1000;
      if (age > 2.3) confetti.visible = false;
      else {
        const shrink = 1 - smooth((age - 1.7) / 0.6);
        for (let i = 0; i < CONFETTI; i++) {
          const j = i * 3;
          cVel[j + 1] -= 4.2 * dt;
          for (let a = 0; a < 3; a++) {
            cVel[j + a] *= 1 - 0.7 * dt;
            cPos[j + a] += cVel[j + a] * dt;
            cRot[j + a] += cSpin[j + a] * dt;
          }
          dummy.position.set(cPos[j], cPos[j + 1], cPos[j + 2]);
          dummy.rotation.set(cRot[j], cRot[j + 1], cRot[j + 2]);
          dummy.scale.setScalar(shrink);
          dummy.updateMatrix();
          confetti.setMatrixAt(i, dummy.matrix);
        }
        confetti.instanceMatrix.needsUpdate = true;
      }
    }

    // Respiración y lo que flota
    if (!reduced) {
      bobbers.forEach((b) => { b.obj.position.y = b.base.y + Math.sin(t * 0.9 + b.phase) * 0.04; });
      cube.rotation.x += dt * (0.35 + happy * 6);
      cube.rotation.y += dt * (0.5 + happy * 6);
      for (let i = 0; i < PARTICLES; i++) {
        let y = pPos[i * 3 + 1] + dt * 0.06;
        if (y > 2.8) y = -0.3;
        pPos[i * 3 + 1] = y;
      }
      pGeo.attributes.position.needsUpdate = true;
    }
    floaters.position.set(-look.yaw * 0.12, look.pitch * 0.08, 0);

    renderer.render(scene, camera);
    if (opts.onAnchors) {
      projectAnchor(codePanel.localToWorld(anchorV.set(-0.47, -0.325, 0)), anchors.code);
      projectAnchor(archPanel.localToWorld(anchorV.set(0, -0.295, 0)), anchors.arch);
      projectAnchor(floaters.localToWorld(anchorV.set(tag.position.x - 0.23, tag.position.y, tag.position.z)), anchors.tag);
      projectAnchor(floaters.localToWorld(anchorV.set(cube.position.x, cube.position.y - 0.23, cube.position.z)), anchors.cube);
      opts.onAnchors(anchors);
    }
    if (first) {
      first = false;
      opts.onReady?.();
    }
  };

  // Tamaño: el canvas llena el escenario; el campo de visión vertical es fijo (la imagen fija encaja igual).
  const resize = () => {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    viewW = w;
    viewH = h;
    frameCamera(w / h);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(stage);

  // Solo se dibuja mientras se ve.
  const io = new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting ? frame : null);
    lastT = performance.now();
  });
  io.observe(stage);

  return () => {
    io.disconnect();
    ro.disconnect();
    renderer.setAnimationLoop(null);
    window.removeEventListener('pointermove', onPointer);
    window.removeEventListener('pointerdown', onPointer);
    stage.removeEventListener('avatar:cheer', onCheer);
    blushMat.map?.dispose();
    scene.traverse((o) => {
      if (o instanceof THREE.Mesh || o instanceof THREE.Points || o instanceof THREE.LineSegments || o instanceof THREE.Sprite || o instanceof THREE.InstancedMesh) {
        o.geometry.dispose();
        (Array.isArray(o.material) ? o.material : [o.material]).forEach((m: THREE.Material) => m.dispose());
      }
    });
    textures.forEach((tx) => tx.dispose());
    envTex.dispose();
    pmrem.dispose();
    renderer.dispose();
    canvas.remove();
  };
}

// ——— Curvas ——————————————————————————————————————————————————————————————————

/** Smoothstep de 0 a 1 (fuera de [0, 1] se queda en los extremos). */
function smooth(x: number) {
  const t = x < 0 ? 0 : x > 1 ? 1 : x;
  return t * t * (3 - 2 * t);
}

/** Llega un poco más allá de 1 y vuelve: el "pop" del globo. */
function backOut(x: number) {
  const s = 1.9;
  const t = x - 1;
  return 1 + (s + 1) * t * t * t + s * t * t;
}

// ——— Texturas dibujadas en canvas ————————————————————————————————————————————

const MONO = '"JetBrains Mono", ui-monospace, monospace';

function blushTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255, 128, 112, 0.9)');
  grad.addColorStop(1, 'rgba(255, 128, 112, 0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Globo de texto: fondo papel, punta abajo a la izquierda (coincide con sprite.center). */
function drawBubble(tex: THREE.CanvasTexture, text: string) {
  const w = 512, h = 230;
  const g = ctxOf(tex, w, h);
  g.shadowColor = 'rgba(0, 0, 0, 0.35)';
  g.shadowBlur = 18;
  g.shadowOffsetY = 6;
  g.fillStyle = '#f3efe6';
  g.beginPath();
  g.roundRect(16, 10, w - 32, 158, 70);
  g.fill();
  g.beginPath();
  g.moveTo(54, 140);
  g.lineTo(61, 222);
  g.lineTo(128, 150);
  g.closePath();
  g.fill();
  g.shadowColor = 'transparent';
  let size = 76;
  g.font = `italic 400 ${size}px Fraunces, Georgia, serif`;
  while (g.measureText(text).width > w - 110 && size > 30) {
    size -= 4;
    g.font = `italic 400 ${size}px Fraunces, Georgia, serif`;
  }
  g.fillStyle = '#16150f';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, w / 2, 92);
  tex.needsUpdate = true;
}

function blankTexture(list: THREE.Texture[]) {
  const c = document.createElement('canvas');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  list.push(tex);
  return tex;
}

function ctxOf(tex: THREE.CanvasTexture, w: number, h: number) {
  const c = tex.image as HTMLCanvasElement;
  c.width = w;
  c.height = h;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, w, h);
  return g;
}

function glass(g: CanvasRenderingContext2D, w: number, h: number, fill: string) {
  g.beginPath();
  g.roundRect(3, 3, w - 6, h - 6, 30);
  g.fillStyle = fill;
  g.fill();
  g.lineWidth = 3;
  g.strokeStyle = 'rgba(127, 211, 155, 0.5)';
  g.stroke();
}

function drawCode(tex: THREE.CanvasTexture) {
  const w = 640, h = 444;
  const g = ctxOf(tex, w, h);
  glass(g, w, h, 'rgba(14, 20, 16, 0.82)');
  ['#ff5f57', '#febc2e', '#28c840'].forEach((col, i) => {
    g.beginPath();
    g.arc(42 + i * 28, 42, 9, 0, Math.PI * 2);
    g.fillStyle = col;
    g.fill();
  });
  g.font = `500 22px ${MONO}`;
  g.fillStyle = 'rgba(233, 239, 233, 0.5)';
  g.fillText('team.ts', 140, 50);
  const KW = '#e7d27a', ID = '#e9efe9', FN = '#7fd39b', ST = '#f0a36b', PU = '#8fa396', CM = '#6f8a78';
  const lines: [string, string][][] = [
    [['const ', KW], ['team', ID], [' = ', PU], ['agents', FN], ['([', PU]],
    [['  director', ID], [', ', PU], ['architect', ID], [',', PU]],
    [['  frontend', ID], [', ', PU], ['backend', ID], [',', PU]],
    [['  database', ID], [', ', PU], ['devops', ID], [',', PU]],
    [[']);', PU]],
    [['await ', KW], ['team', ID], ['.', PU], ['ship', FN], ['(', PU], ["'idea'", ST], [');', PU]],
    [['// ✓ prompt → production', CM]],
  ];
  g.font = `500 27px ${MONO}`;
  lines.forEach((line, i) => {
    let x = 40;
    const y = 112 + i * 46;
    for (const [text, color] of line) {
      g.fillStyle = color;
      g.fillText(text, x, y);
      x += g.measureText(text).width;
    }
  });
  tex.needsUpdate = true;
}

function drawArchitecture(tex: THREE.CanvasTexture) {
  const w = 600, h = 430;
  const g = ctxOf(tex, w, h);
  glass(g, w, h, 'rgba(10, 26, 20, 0.78)');
  // Cuadrícula de plano
  g.save();
  g.beginPath();
  g.roundRect(3, 3, w - 6, h - 6, 30);
  g.clip();
  g.strokeStyle = 'rgba(127, 211, 155, 0.1)';
  g.lineWidth = 1;
  for (let x = 0; x < w; x += 24) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let y = 0; y < h; y += 24) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.restore();
  g.font = `500 21px ${MONO}`;
  g.fillStyle = 'rgba(233, 239, 233, 0.5)';
  g.fillText('architecture', 34, 48);

  const box = (x: number, y: number, bw: number, label: string, hot = false) => {
    g.beginPath();
    g.roundRect(x, y, bw, 58, 12);
    g.fillStyle = hot ? 'rgba(127, 211, 155, 0.22)' : 'rgba(233, 239, 233, 0.06)';
    g.fill();
    g.lineWidth = 2.5;
    g.strokeStyle = hot ? '#7fd39b' : 'rgba(233, 239, 233, 0.55)';
    g.stroke();
    g.font = `600 24px ${MONO}`;
    g.fillStyle = hot ? '#bff0cf' : '#e9efe9';
    g.textAlign = 'center';
    g.fillText(label, x + bw / 2, y + 37);
    g.textAlign = 'left';
  };
  const arrow = (x1: number, y1: number, x2: number, y2: number) => {
    g.strokeStyle = 'rgba(127, 211, 155, 0.85)';
    g.fillStyle = 'rgba(127, 211, 155, 0.85)';
    g.lineWidth = 2.5;
    g.setLineDash([8, 7]);
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    g.setLineDash([]);
    const a = Math.atan2(y2 - y1, x2 - x1);
    g.beginPath();
    g.moveTo(x2, y2);
    g.lineTo(x2 - 14 * Math.cos(a - 0.45), y2 - 14 * Math.sin(a - 0.45));
    g.lineTo(x2 - 14 * Math.cos(a + 0.45), y2 - 14 * Math.sin(a + 0.45));
    g.closePath();
    g.fill();
  };
  box(40, 92, 130, 'UI');
  box(235, 92, 130, 'API');
  box(430, 92, 130, 'LLM', true);
  box(140, 262, 150, 'Queue');
  box(345, 262, 150, 'DB');
  arrow(172, 121, 231, 121);
  arrow(367, 121, 426, 121);
  arrow(280, 152, 225, 258);
  arrow(320, 152, 410, 258);
  g.font = `500 19px ${MONO}`;
  g.fillStyle = 'rgba(191, 240, 207, 0.75)';
  g.fillText('human-in-the-loop ✓', 34, 385);
  tex.needsUpdate = true;
}

function drawTag(tex: THREE.CanvasTexture) {
  const w = 256, h = 128;
  const g = ctxOf(tex, w, h);
  g.beginPath();
  g.roundRect(6, 6, w - 12, h - 12, 56);
  g.fillStyle = 'rgba(14, 20, 16, 0.85)';
  g.fill();
  g.lineWidth = 4;
  g.strokeStyle = '#7fd39b';
  g.stroke();
  g.font = `700 54px ${MONO}`;
  g.fillStyle = '#7fd39b';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('</>', w / 2, h / 2 + 2);
  tex.needsUpdate = true;
}
