export type Lang = 'es' | 'en';
type T = { es: string; en: string };
type TL = { es: string[]; en: string[] };

export const profile = {
  name: 'Johan Hernández',
  email: 'hernandezprogramer@gmail.com',
  github: 'https://github.com/JohanHdez',
  linkedin: 'https://www.linkedin.com/in/johan-ai-solutions-architect',
  kmaleon: 'https://kmaleon.co',
  cv: { es: '/johan-hernandez-hoja-de-vida.pdf', en: '/johan-hernandez-cv.pdf' },
  location: 'Medellín, Colombia',
};

export const ui = {
  es: {
    metaTitle: 'Johan Hernández — AI Engineer · Forward Deployed Engineer',
    metaDescription:
      'AI Engineer y Forward Deployed Engineer en Medellín. Trabajo junto al cliente para llevar sistemas de IA del prompt a producción: pipelines LLM, agentes de voz y sistemas multi-agente. Fundador de Kmaleon.',
    nav: { work: 'Casos', content: 'Contenido', how: 'Cómo trabajo', experience: 'Trayectoria', contact: 'Contacto', cv: 'CV' },
    hero: {
      status: 'disponible para proyectos',
      hello: 'Hola, soy',
      line1: 'Llevo la IA',
      line2: 'del prompt',
      line3: 'a producción.',
      lead: 'La mayoría de AI engineers entrega APIs, prototipos o notebooks. Yo entrego producto completo: una interfaz que la gente usa, desplegada, monitoreada y con métricas reales.',
      ctaWork: 'Ver mis casos',
      ctaCv: 'Descargar CV',
      nowLabel: 'Ahora mismo',
      nowTitle: 'Construyendo Kmaleon',
      nowText: 'Búsqueda de empleo con IA para 17 países de LATAM. Soy el único ingeniero; el resto del equipo son agentes de Claude Code.',
      nowLink: 'Ver kmaleon.co',
      avatarAlt: 'Mi avatar en 3D, con gorra y audífonos, que sigue tu cursor',
      statsLabel: 'En números',
      cheerCv: '¡Gracias!',
      cheerHello: '¡Hola!',
    },
    numbers: [
      { value: '8+', label: 'años de ingeniería de software' },
      { value: '1.5+', label: 'años con LLMs en producción' },
      { value: '7', label: 'productos publicados que puedes abrir' },
      { value: '4', label: 'apps de salud entregadas en 5 meses' },
    ],
    process: {
      kicker: 'De tu idea a producto',
      title: 'Así llevo tu idea a algo que la gente usa',
      hint: 'Baja para ver cada paso',
      steps: [
        { n: '01', t: 'Descubrimiento', h: 'Me siento con tu equipo', d: 'Antes de escribir código entiendo tu proceso: quién hace qué, dónde se pierde el tiempo y qué decisiones quieres que la IA tome o prepare.' },
        { n: '02', t: 'Arquitectura', h: 'Diseño la solución', d: 'Convierto el proceso en una arquitectura clara: qué hace cada agente, de qué sistemas toma los datos y dónde decide una persona.' },
        { n: '03', t: 'Prueba de concepto', h: 'La ves funcionar con tus datos', d: 'Una prueba con tus datos reales, presentada a quien decide. Si la idea no sirve, lo sabemos antes de invertir en grande.' },
        { n: '04', t: 'Producto', h: 'Con una interfaz que la gente usa', d: 'No te entrego un notebook ni una API suelta: te entrego la aplicación completa, pensada para quien la va a usar todos los días.' },
        { n: '05', t: 'Producción', h: 'Desplegada, medida y adoptada', d: 'La dejo funcionando en tu entorno, con monitoreo y métricas, y acompaño a tu equipo mientras la adopta.' },
      ],
      nodes: { channels: ['WhatsApp', 'Web', 'Voz', 'Email'], orchestrator: 'Orquestador', data: ['CRM', 'ERP', 'Docs', 'Datos'] },
    },
    how: {
      kicker: 'Quién lo construye',
      title: 'Lo construyo con un equipo de agentes de IA. Las decisiones irreversibles las tomo yo.',
      text: 'Cada agente tiene un rol, su propio contexto curado (CLAUDE.md) y un protocolo que no se salta. El equipo crece cada vez que los modelos mejoran y se coordina por GitHub Issues: así entrego como un equipo, sin dejar de responder por cada línea que llega a producción.',
      more: 'los que vengan',
      me: 'Yo',
      meRole: 'apruebo lo irreversible',
      steps: [
        { n: '01', t: 'Investigar', d: 'El agente lee el código y el contexto antes de proponer nada.' },
        { n: '02', t: 'Reportar', d: 'Explica qué encontró, qué haría y qué podría romperse.' },
        { n: '03', t: 'Aprobar', d: 'Yo decido. Human-in-the-loop en todo lo que no se puede deshacer.' },
        { n: '04', t: 'Implementar', d: 'Código, code review y deploy, con evidencia de que funciona.' },
      ],
      footnote: 'El mismo patrón lo llevé a ARS Primera: un orquestador que coordina cuatro repositorios en producción.',
    },
    work: {
      kicker: 'Casos',
      title: 'Cosas que construí y están vivas',
      role: 'Mi rol',
      built: 'Qué construí',
      visit: 'Visitar',
      code: 'Código',
      store: 'Chrome Web Store',
      app: 'Probar la app',
      gallery: 'Más capturas',
      privateCode: 'Código privado del cliente',
      hint: 'Pasa el cursor por una tarjeta (o tócala) para ver capturas, y haz clic para ver el caso completo.',
      more: 'Ver el caso completo',
      next: 'Siguiente caso',
      demo: 'Probar aquí',
    },
    embed: {
      note: 'Es la app real, en vivo.',
      open: 'Abrir en otra pestaña',
      close: 'Cerrar',
      loading: 'Cargando…',
    },
    cards: {
      label: 'proyecto',
      previous: 'Captura anterior',
      next: 'Captura siguiente',
      showScene: 'Ver captura {i} de {n}',
      cta: { play: 'Jugar', visit: 'Visitar', store: 'Instalar', app: 'Probar', code: 'Código', apk: 'APK', case: 'Ver caso', demo: 'Probar aquí' },
    },
    content: {
      kicker: 'Contenido',
      title: 'También creo contenido, con un estudio de IA que armé',
      text: 'Arranqué Parceritos IA en octubre de 2026 con humor hecho con IA, y creció rápido. Después lo pasé a divulgación (sucesos del día, ciencia y comportamiento humano, siempre explicando el porqué), que en YouTube se llama Anatomía del Porqué. Cada video sale de un sistema de agentes que diseñé, y lo mido como un producto: el de Starship me trajo 2.222 seguidores en un solo día.',
      steps: [
        { t: 'Una mesa de agentes decide.', d: 'Siete especialistas de marketing proponen, debaten y votan el tema y el ángulo.' },
        { t: 'El gancho se audita.', d: 'Un panel de audiencias simuladas lo prueba antes de producir nada.' },
        { t: 'Se produce en código.', d: 'Remotion y escenas 3D, con fotos y videos reales y la fuente en pantalla.' },
        { t: 'Se mide.', d: 'Las métricas reales de cada video vuelven a la mesa y deciden el siguiente.' },
      ],
      youtube: 'Anatomía del Porqué en YouTube',
      instagram: '@parceritosia en Instagram',
      note: 'Cifras de Instagram, diciembre de 2026.',
    },
    more: {
      apk: 'Descargar APK',
      play: 'Jugar en el navegador',
      visit: 'Visitar',
      requestCode: 'Pedir acceso al código',
      requestSubject: 'Solicitud de acceso al código de',
      code: 'Código',
    },
    request: {
      greeting: 'Hola Johan,',
      want: 'Me gustaría ver el código de',
      repo: 'Repositorio',
      fill: 'Mis datos (para darme acceso):',
      fields: ['Nombre:', 'Empresa o proyecto:', 'Usuario de GitHub:', 'Para qué lo quiero ver:'],
      thanks: '¡Gracias!',
    },
    clients: {
      kicker: 'Para clientes',
      title: 'Automatizaciones que ya trabajan solas',
    },
    experience: { kicker: 'Trayectoria', title: 'De frontend a arquitecto de IA', education: 'Formación' },
    contact: {
      kicker: 'Contacto',
      title: '¿Tienes un proceso que debería hacerse solo?',
      text: 'Cuéntame qué quieres automatizar o qué producto quieres sacar. Te respondo con cómo lo resolvería.',
      subject: 'Hola Johan, quiero hablar de un proyecto',
    },
    dialog: {
      kicker: 'Escríbeme',
      text: 'Elige cómo prefieres enviarlo. El asunto y el mensaje ya van escritos.',
      gmail: 'Abrir en Gmail',
      app: 'App de correo',
      copy: 'Copiar correo',
      copied: '¡Copiado!',
      close: 'Cerrar',
    },
    footer: 'Diseñado y construido en Medellín.',
    langSwitch: 'EN',
    localTime: 'en Medellín',
  },
  en: {
    metaTitle: 'Johan Hernández — AI Engineer · Forward Deployed Engineer',
    metaDescription:
      'AI Engineer and Forward Deployed Engineer based in Medellín. I work alongside clients to take AI systems from prompt to production: LLM pipelines, voice agents and multi-agent systems. Founder of Kmaleon.',
    nav: { work: 'Work', content: 'Content', how: 'How I work', experience: 'Experience', contact: 'Contact', cv: 'CV' },
    hero: {
      status: 'open to projects',
      hello: "Hi, I'm",
      line1: 'I take AI',
      line2: 'from prompt',
      line3: 'to production.',
      lead: 'Most AI engineers ship APIs, prototypes or notebooks. I ship the whole product: an interface people actually use, deployed, monitored and with real metrics.',
      ctaWork: 'See my work',
      ctaCv: 'Download CV',
      nowLabel: 'Right now',
      nowTitle: 'Building Kmaleon',
      nowText: "AI job search for 17 Latin American countries. I'm the only engineer; the rest of the team is Claude Code agents.",
      nowLink: 'Visit kmaleon.co',
      avatarAlt: 'My 3D avatar, with a cap and headset, following your cursor',
      statsLabel: 'By the numbers',
      cheerCv: 'Thanks!',
      cheerHello: 'Hi there!',
    },
    numbers: [
      { value: '8+', label: 'years of software engineering' },
      { value: '1.5+', label: 'years shipping LLMs to production' },
      { value: '7', label: 'shipped products you can open' },
      { value: '4', label: 'health apps delivered in 5 months' },
    ],
    process: {
      kicker: 'From your idea to a product',
      title: 'How I take your idea to something people use',
      hint: 'Scroll to see each step',
      steps: [
        { n: '01', t: 'Discovery', h: 'I sit down with your team', d: 'Before writing code I learn your process: who does what, where time gets lost and which decisions you want AI to make or prepare.' },
        { n: '02', t: 'Architecture', h: 'I design the solution', d: 'I turn the process into a clear architecture: what each agent does, which systems it pulls data from and where a person decides.' },
        { n: '03', t: 'Proof of concept', h: 'You see it work with your data', d: 'A proof of concept on your real data, presented to the people who decide. If the idea doesn’t hold, we find out before investing big.' },
        { n: '04', t: 'Product', h: 'With an interface people use', d: 'You don’t get a notebook or a bare API: you get the complete application, designed for whoever uses it every day.' },
        { n: '05', t: 'Production', h: 'Deployed, measured and adopted', d: 'I leave it running in your environment, with monitoring and metrics, and support your team while they adopt it.' },
      ],
      nodes: { channels: ['WhatsApp', 'Web', 'Voice', 'Email'], orchestrator: 'Orchestrator', data: ['CRM', 'ERP', 'Docs', 'Data'] },
    },
    how: {
      kicker: 'Who builds it',
      title: 'I build it with a team of AI agents. I make the irreversible calls.',
      text: 'Each agent has a role, its own curated context (CLAUDE.md) and a protocol it never skips. The team grows every time the models get better and coordinates through GitHub Issues, so I deliver like a team while staying accountable for every line that reaches production.',
      more: 'more to come',
      me: 'Me',
      meRole: 'I approve the irreversible',
      steps: [
        { n: '01', t: 'Investigate', d: 'The agent reads the code and context before proposing anything.' },
        { n: '02', t: 'Report', d: 'It explains what it found, what it would do and what could break.' },
        { n: '03', t: 'Approve', d: 'I decide. Human-in-the-loop for everything that can’t be undone.' },
        { n: '04', t: 'Implement', d: 'Code, code review and deploy, with evidence that it works.' },
      ],
      footnote: 'I brought the same pattern to ARS Primera: an orchestrator coordinating four repositories in production.',
    },
    work: {
      kicker: 'Work',
      title: 'Things I built that are live',
      role: 'My role',
      built: 'What I built',
      visit: 'Visit',
      code: 'Code',
      store: 'Chrome Web Store',
      app: 'Try the app',
      gallery: 'More screenshots',
      privateCode: 'Private client code',
      hint: 'Hover over a card (or tap it) to see screenshots, and click it for the full case.',
      more: 'See the full case',
      next: 'Next case',
      demo: 'Try it here',
    },
    embed: {
      note: 'This is the real app, live.',
      open: 'Open in a new tab',
      close: 'Close',
      loading: 'Loading…',
    },
    cards: {
      label: 'project',
      previous: 'Previous screenshot',
      next: 'Next screenshot',
      showScene: 'Show screenshot {i} of {n}',
      cta: { play: 'Play', visit: 'Visit', store: 'Install', app: 'Try it', code: 'Code', apk: 'APK', case: 'See case', demo: 'Try it here' },
    },
    content: {
      kicker: 'Content',
      title: 'I also create content, with an AI studio I built',
      text: 'I started Parceritos IA in October 2026 with AI-made comedy, and it grew fast. Then I turned it into an explainer channel (the day’s news, science and human behavior, always explaining the why), called Anatomía del Porqué on YouTube. Every video comes out of an agent system I designed, and I measure it like a product: the Starship one brought 2,222 new followers in a single day.',
      steps: [
        { t: 'A table of agents decides.', d: 'Seven marketing specialists propose, debate and vote on the topic and the angle.' },
        { t: 'The hook gets audited.', d: 'A panel of simulated audiences tests it before anything is produced.' },
        { t: 'It is produced in code.', d: 'Remotion and 3D scenes, with real photos and footage and the source on screen.' },
        { t: 'It gets measured.', d: 'Each video’s real metrics go back to the table and decide the next one.' },
      ],
      youtube: 'Anatomía del Porqué on YouTube',
      instagram: '@parceritosia on Instagram',
      note: 'Instagram figures, December 2026.',
    },
    more: {
      apk: 'Download APK',
      play: 'Play in the browser',
      visit: 'Visit',
      requestCode: 'Request code access',
      requestSubject: 'Code access request for',
      code: 'Code',
    },
    request: {
      greeting: 'Hi Johan,',
      want: "I'd like to see the code of",
      repo: 'Repository',
      fill: 'My details (so you can grant access):',
      fields: ['Name:', 'Company or project:', 'GitHub username:', 'Why I want to see it:'],
      thanks: 'Thanks!',
    },
    clients: {
      kicker: 'For clients',
      title: 'Automations that already run on their own',
    },
    experience: { kicker: 'Experience', title: 'From frontend to AI architect', education: 'Education' },
    contact: {
      kicker: 'Contact',
      title: 'Got a process that should run by itself?',
      text: "Tell me what you want to automate or the product you want to ship. I'll reply with how I'd solve it.",
      subject: "Hi Johan, I'd like to talk about a project",
    },
    dialog: {
      kicker: 'Email me',
      text: 'Pick how you want to send it. The subject and message are already filled in.',
      gmail: 'Open in Gmail',
      app: 'Mail app',
      copy: 'Copy email',
      copied: 'Copied!',
      close: 'Close',
    },
    footer: 'Designed and built in Medellín.',
    langSwitch: 'ES',
    localTime: 'in Medellín',
  },
} as const;

export const agents = [
  { es: 'Director', en: 'Director' },
  { es: 'Arquitecto', en: 'Architect' },
  { es: 'Frontend', en: 'Frontend' },
  { es: 'Backend', en: 'Backend' },
  { es: 'Database', en: 'Database' },
  { es: 'DevOps', en: 'DevOps' },
];

export interface Shot {
  src: string;
  alt: T;
  url?: string; // texto en la barra del navegador
  kind?: 'browser' | 'phone' | 'panel';
}

export interface CaseLink {
  label: 'visit' | 'code' | 'store' | 'app' | 'play' | 'apk';
  href: string;
}

/** La tarjeta del caso en la cuadrícula de proyectos (src/components/ProjectCards.astro). */
export interface CaseCard {
  /** Tres cifras cortas: la etiqueta tiene que caber en una columna estrecha. */
  stats: { value: string; label: T }[];
  /** Botón de la tarjeta: uno de los enlaces del caso, 'case' para bajar a su detalle o 'demo' para abrir `embed`. */
  cta: CaseLink['label'] | 'case' | 'demo';
  /** Portada (la primera) y orden del carrusel. Si falta: capturas y galería, en ese orden. */
  scenes?: { src: string; position?: string }[];
  /** Portada clara o cargada: oscurece más la parte de arriba para que el título se lea. */
  dim?: boolean;
}

export interface CaseEmbed {
  url: string;
  /** Parámetro con el que la app recibe el idioma de la página (?lang=en). */
  langParam?: string;
  /** Otros parámetros fijos (p. ej. la vista con la que abre). */
  params?: Record<string, string>;
  /** Texto del botón; si falta, "Probar aquí". */
  cta?: T;
  /** Guía corta sobre la app: etiqueta y pasos. */
  guide?: { tag: T; steps: TL };
}

export interface CaseStudy {
  slug: string;
  name: string;
  year: string;
  badge?: T;
  title: T;
  summary: T;
  role: T;
  built: TL;
  metrics: { value: string; label: T }[];
  stack: string[];
  shots: Shot[];
  /** Más capturas, en una tira debajo de las principales (se abren en grande). */
  gallery?: Shot[];
  links: CaseLink[];
  card: CaseCard;
  /** Demo en vivo: la app real dentro del portafolio, en una ventana (iframe) que se carga al abrirla. */
  embed?: CaseEmbed;
  privateCode?: boolean;
  /** Repos privados: botón que abre un correo pidiendo acceso, con el nombre y el enlace del repo. */
  requestAccess?: { name: string; repo: string }[];
  /** Otro proyecto que va con este (p. ej. la versión original): aparece al final de su detalle. */
  companion?: CaseCompanion;
  accent: string;
}

export interface CaseCompanion {
  label: T;
  name: string;
  text: T;
  tags: string[];
  image: string;
  imageAlt: T;
  links: CaseLink[];
  requestAccess?: { name: string; repo: string };
}

export const cases: CaseStudy[] = [
  {
    slug: 'fallen-legends-3d',
    name: 'Fallen Legends',
    year: '2026',
    badge: { es: 'En 3D, y el original en 2D', en: 'In 3D, plus the 2D original' },
    accent: '#b45309',
    card: {
      cta: 'play',
      stats: [
        { value: '7', label: { es: 'Leyendas', en: 'Legends' } },
        { value: '21', label: { es: 'Habilidades', en: 'Abilities' } },
        { value: '2', label: { es: 'Juegos', en: 'Games' } },
      ],
      scenes: [
        { src: '/projects/fl3d-horda.webp' },
        { src: '/projects/fl3d-4v4.webp' },
        { src: '/projects/fallen-legends-2d.webp' },
        { src: '/projects/fl3d-menu.webp' },
        { src: '/projects/fallen-legends-3d.webp' },
      ],
    },
    title: {
      es: 'Un ARPG en 3D con bots que juegan como personas, que corre hasta en un celular',
      en: 'A 3D action RPG with bots that play like people, running even on a phone',
    },
    summary: {
      es: 'Mi juego de rol de acción en tercera persona, hecho en Godot. Eliges una de siete leyendas y peleas contra hordas de criaturas o contra equipos de bots, solo o con compañeros. Lo exporto a WebAssembly para jugarlo sin instalar nada y a APK para Android, y estoy construyendo el modo en línea con servidor propio.',
      en: 'My third-person action RPG, built in Godot. You pick one of seven legends and fight hordes of creatures or teams of bots, alone or with teammates. I export it to WebAssembly so it plays with nothing to install, and to an APK for Android, and I am building an online mode with its own server.',
    },
    role: { es: 'Autor: diseño, código, IA de los bots y publicación', en: 'Author: design, code, bot AI and release' },
    built: {
      es: [
        'Modo Horda: 10 oleadas de cinco especies y un jefe desde la oleada 5; si cae todo el equipo se acaba, y un compañero agachado a tu lado te levanta',
        'Combates de 1v1 a 4v4 contra bots al mejor de 3 rondas, con un gas que va cerrando el mapa',
        'Bots que se esconden en la hierba alta, esquivan trampas y se reaniman entre ellos; el balance lo mido con torneos entre bots y semillas fijas',
        'Siete leyendas con 21 habilidades, ciclo de día y noche, controles táctiles y una calidad ligera para la web que en una Intel HD 620 pasó de 5 a 15 FPS',
        'Puerta de calidad automática: pruebas puras, partidas de humo, sondas de partida y prueba de la sala en línea con servidor y clientes sin pantalla',
      ],
      en: [
        'Horde mode: 10 waves of five species and a boss from wave 5; if the whole team falls it is over, and a teammate crouching next to you revives you',
        '1v1 to 4v4 fights against bots, best of 3 rounds, with gas that closes in on the map',
        'Bots that hide in tall grass, dodge traps and revive each other; I measure balance with bot tournaments and fixed seeds',
        'Seven legends with 21 abilities, a day/night cycle, touch controls and a lite web quality that took an Intel HD 620 from 5 to 15 FPS',
        'Automated quality gate: pure tests, smoke matches, match probes and an online-room test with a headless server and clients',
      ],
    },
    metrics: [
      { value: '7', label: { es: 'leyendas jugables', en: 'playable legends' } },
      { value: '21', label: { es: 'habilidades', en: 'abilities' } },
      { value: '10', label: { es: 'oleadas en el modo Horda', en: 'waves in Horde mode' } },
    ],
    stack: ['Godot 4', 'GDScript', 'Game AI', 'WebAssembly', 'Android', 'WebSockets', 'Railway'],
    shots: [
      { src: '/projects/fl3d-horda.webp', url: 'fallen-legends-3d · horda', kind: 'browser', alt: { es: 'Fallen Legends 3D: un equipo de cuatro leyendas contra la horda en el bosque, con el Tormentero lanzando rayos', en: 'Fallen Legends 3D: a team of four legends fighting the horde in the forest, with the Stormcaller casting lightning' } },
      { src: '/projects/fl3d-4v4.webp', url: 'fallen-legends-3d · 4 contra 4', kind: 'browser', alt: { es: 'Fallen Legends 3D: ronda 2 de un 4 contra 4, el equipo azul avanza por el bosque', en: 'Fallen Legends 3D: round 2 of a 4 vs 4, the blue team pushes through the forest' } },
    ],
    gallery: [
      { src: '/projects/fl3d-menu.webp', kind: 'browser', alt: { es: 'Menú de inicio: modos Horda y 1v1 a 4v4, tamaño del equipo y elección de leyenda', en: 'Start menu: Horde and 1v1 to 4v4 modes, team size and legend picker' } },
      { src: '/projects/fallen-legends-3d.webp', kind: 'browser', alt: { es: 'Fallen Legends 3D: combate contra la horda en el bosque', en: 'Fallen Legends 3D: fighting the horde in the forest' } },
    ],
    links: [
      { label: 'play', href: 'https://fallen-legends-3d.up.railway.app' },
      { label: 'apk', href: 'https://drive.google.com/file/d/11vD-vsULm-V3ioa2qACETLnN7IefMEFf/view' },
    ],
    requestAccess: [{ name: 'Fallen Legends 3D', repo: 'https://github.com/JohanHdez/fallen-legends-3d' }],
    companion: {
      label: { es: 'El original, que también se juega', en: 'The original, also playable' },
      name: 'Fallen Legends 2D',
      text: {
        es: 'El original en 2D isométrico y multijugador: Horda zombi, mazmorras con jefes y arenas PvP, con tienda y progreso guardado en su servidor. Se juega en el navegador.',
        en: 'The isometric, multiplayer 2D original: zombie Horde, dungeons with bosses and PvP arenas, with a shop and progress saved on its server. It plays in the browser.',
      },
      tags: ['Godot 4', '2D isometric', 'Multiplayer', 'WebAssembly', 'Android'],
      image: '/projects/fallen-legends-2d.webp',
      imageAlt: { es: 'Fallen Legends 2D: mazmorra isométrica con enemigos', en: 'Fallen Legends 2D: isometric dungeon with enemies' },
      links: [
        { label: 'play', href: 'https://fallen-legends-2d.up.railway.app' },
        { label: 'apk', href: 'https://drive.google.com/file/d/15DNWNpVLzrVBKJGhTV7UvVOtxdNjtxXF/view' },
      ],
      requestAccess: { name: 'Fallen Legends 2D', repo: 'https://github.com/JohanHdez/Fallen-Legends' },
    },
  },
  {
    slug: 'vinyl',
    name: 'Vinyl Player',
    year: '2026',
    badge: { es: 'Lleva una semana funcionando en un gimnasio', en: 'Running at a gym for a week now' },
    accent: '#c2410c',
    embed: {
      url: 'https://johan-hdez-musica.up.railway.app',
      langParam: 'lang',
      params: { view: 'salas' },
      cta: { es: 'Probar las Salas', en: 'Try the Rooms' },
      guide: {
        tag: { es: 'Salas en vivo', en: 'Live rooms' },
        steps: {
          es: ['Crea una sala', 'Únete desde otro dispositivo con su QR', 'Pide una canción allá y mírala llegar aquí'],
          en: ['Create a room', 'Join from another device with its QR code', 'Request a song there and watch it land here'],
        },
      },
    },
    card: {
      cta: 'demo',
      stats: [
        { value: '7', label: { es: 'Días en un gym', en: 'Days at a gym' } },
        { value: '120', label: { es: 'Pruebas', en: 'Tests' } },
        { value: '0', label: { es: 'Instalaciones', en: 'Installs' } },
      ],
      scenes: [
        { src: '/projects/vinyl-chat-phone.webp', position: '50% 38%' },
        { src: '/projects/vinyl-player.webp', position: '3% 50%' },
        { src: '/projects/vinyl-sala.webp' },
        { src: '/projects/vinyl-cola-phone.webp', position: '50% 30%' },
        { src: '/projects/vinyl-personas-phone.webp', position: '50% 40%' },
      ],
    },
    title: {
      es: 'La música del gimnasio la eligen todos desde su celular',
      en: 'Everyone at the gym picks the music from their phone',
    },
    summary: {
      es: 'Un tocadiscos en el navegador con salas en tiempo real. La música suena en un solo parlante y cada persona entra con un QR, sin instalar nada: pide canciones, vota cuál sigue y conversa. Lleva una semana funcionando en un gimnasio real: el primer día sonó cuatro horas seguidas sin problemas y a la gente le gustó; con lo que pidieron ahí agregué co-anfitriones y salas que sobreviven a los reinicios.',
      en: 'A turntable in the browser with real-time rooms. Music plays on a single speaker and everyone joins with a QR code, nothing to install: they request songs, vote on what plays next and chat. It has been running at a real gym for a week: on day one it played four hours straight with no issues and people loved it; from what they asked for there I added co-hosts and rooms that survive restarts.',
    },
    role: { es: 'Autor', en: 'Author' },
    built: {
      es: [
        'Salas tipo Messenger: entran con QR o código, piden, votan y chatean; la canción más votada suena primero',
        'Roles: el anfitrión nombra co-anfitriones que manejan la música desde su celular, le pasa el mando a otra persona o saca a alguien de la sala',
        'Salas y chat que sobreviven a reinicios y despliegues (volumen en Railway), y vuelta automática si se cae la conexión',
        'Sigue sonando con la pantalla apagada: controles en la pantalla de bloqueo y reanudación si el navegador la pausa',
        'Radio automática para que la música nunca pare, explorar como YouTube Music y compartir por WhatsApp con vista previa',
      ],
      en: [
        'Messenger-style rooms: people join by QR or code, request, vote and chat; the most-voted song plays next',
        'Roles: the host names co-hosts who control the music from their phones, hands control to someone else, or removes people from the room',
        'Rooms and chat that survive restarts and deploys (a Railway volume), with automatic rejoin when the connection drops',
        'Keeps playing with the screen off: lock-screen controls and resume when the browser pauses it',
        'Auto radio so the music never stops, YouTube Music-style explore and WhatsApp sharing with link previews',
      ],
    },
    metrics: [
      { value: '7', label: { es: 'días funcionando en un gimnasio real', en: 'days running at a real gym' } },
      { value: '120', label: { es: 'pruebas automáticas', en: 'automated tests' } },
      { value: '0', label: { es: 'apps que instalar', en: 'apps to install' } },
    ],
    stack: ['Angular 21', 'Signals', 'Express 5', 'Socket.IO', 'Media Session API', 'Vitest', 'GitHub Actions', 'Docker'],
    shots: [
      { src: '/projects/vinyl-sala.webp', url: 'johan-hdez-musica · sala', kind: 'browser', alt: { es: 'Sala de Vinyl Player: chat con una canción compartida, reacciones y la cola compartida', en: 'Vinyl Player room: chat with a shared song, reactions and the shared queue' } },
      { src: '/projects/vinyl-chat-phone.webp', kind: 'phone', alt: { es: 'Sala del gimnasio en el celular: chat con una canción pedida para el cardio y sus votos', en: 'Gym room on a phone: chat with a song requested for cardio and its votes' } },
    ],
    gallery: [
      { src: '/projects/vinyl-personas-phone.webp', kind: 'phone', alt: { es: 'Participantes de la sala: Laura es co-host y el anfitrión puede quitarle el rol, pasarle el mando o sacarla', en: 'Room participants: Laura is a co-host and the host can remove the role, hand over control or remove her' } },
      { src: '/projects/vinyl-cola-phone.webp', kind: 'phone', alt: { es: 'Cola de la sala ordenada por votos', en: 'Room queue sorted by votes' } },
      { src: '/projects/vinyl-player.webp', kind: 'browser', alt: { es: 'Vinyl Player: tocadiscos, cola con canciones de la radio y sugerencias', en: 'Vinyl Player: turntable, queue with radio songs and suggestions' } },
    ],
    links: [
      { label: 'visit', href: 'https://johan-hdez-musica.up.railway.app' },
      { label: 'code', href: 'https://github.com/JohanHdez/vinyl-player' },
    ],
  },
  {
    slug: 'kmaleon',
    name: 'Kmaleon',
    year: '2025 —',
    badge: { es: 'Mi startup · prelanzamiento', en: 'My startup · pre-launch' },
    accent: '#2f7a4c',
    card: {
      cta: 'visit',
      stats: [
        { value: '17', label: { es: 'Países', en: 'Countries' } },
        { value: '5', label: { es: 'Fuentes', en: 'Job sources' } },
        { value: '2', label: { es: 'Motores de IA', en: 'AI engines' } },
      ],
      scenes: [
        { src: '/projects/kmaleon-mobile.webp', position: '50% 40%' },
        { src: '/projects/kmaleon.webp' },
        { src: '/projects/kmaleon-ats-check.webp', position: '50% 0%' },
        { src: '/projects/kmaleon-planes.webp', position: '50% 10%' },
        { src: '/projects/kmaleon-cv.webp', position: '50% 0%' },
      ],
    },
    title: {
      es: 'Búsqueda de empleo con IA, pensada para Latinoamérica',
      en: 'AI job search built for Latin America',
    },
    summary: {
      es: 'SaaS B2C de búsqueda de empleo para 17 países. Reúne vacantes de 5 fuentes, las puntúa contra tu perfil, adapta tu CV a cada una con su reporte ATS, te muestra qué pide el mercado y qué te falta aprender, y te prepara las postulaciones. Planes Free, Pro y Business cobrados con Mercado Pago. Lo diseñé, lo construí y lo opero yo solo, con un equipo de agentes de IA.',
      en: 'B2C job search SaaS for 17 countries. It gathers jobs from 5 sources, scores them against your profile, tailors your CV to each one with its ATS report, shows what the market wants and what you still need to learn, and drafts your applications. Free, Pro and Business plans billed through Mercado Pago. I designed, built and run it alone, with a team of AI agents.',
    },
    role: { es: 'Fundador y único ingeniero', en: 'Founder and sole engineer' },
    built: {
      es: [
        'Escáner ATS gratuito, sin cuenta: pegas la vacante y subes tu CV, y en segundos ves qué tan compatible eres y qué te falta (el archivo se procesa en memoria y no se guarda)',
        'CV adaptado a cada vacante sin inventar experiencia, con un reporte ATS que se genera en segundo plano (BullMQ) sin frenar la respuesta',
        'Inteligencia de mercado: demanda de skills agregada de las vacantes (MongoDB + caché en Redis), brecha entre tus skills y el mercado, riesgo de cada skill frente a la IA y la automatización, puntaje de encaje y ruta de aprendizaje con tu progreso',
        'Postulaciones asistidas: borradores de correo con IA que tú revisas y envías, historial con estados y exportación a CSV',
        'Matriz de IA configurable desde el admin: por función y por plan elige Claude o Gemini, con respaldo automático si uno falla y tablero de costos por modelo',
        'Producción real: NestJS + MongoDB Atlas + BullMQ/Redis en Railway, React 19 en Vercel, en español e inglés, con logs por correlation ID',
      ],
      en: [
        'Free ATS scanner, no account needed: paste the job and upload your CV, and in seconds you see how well you match and what is missing (the file is processed in memory and never stored)',
        'CV tailored to each job without inventing experience, with an ATS report generated in the background (BullMQ) so the response never waits',
        'Market intelligence: skill demand aggregated from job postings (MongoDB + Redis cache), the gap between your skills and the market, each skill’s risk from AI and automation, a market-fit score and a learning path that tracks your progress',
        'Assisted applications: AI email drafts you review and send, a history with statuses and CSV export',
        'AI matrix configurable from the admin panel: per feature and per plan it picks Claude or Gemini, with automatic fallback and a per-model cost dashboard',
        'Real production: NestJS + MongoDB Atlas + BullMQ/Redis on Railway, React 19 on Vercel, in Spanish and English, with correlation-ID logging',
      ],
    },
    metrics: [
      { value: '17', label: { es: 'países', en: 'countries' } },
      { value: '5', label: { es: 'fuentes de vacantes', en: 'job sources' } },
      { value: '2', label: { es: 'proveedores de IA con respaldo', en: 'AI providers with fallback' } },
    ],
    stack: ['Anthropic Claude', 'Google Gemini', 'NestJS', 'MongoDB Atlas', 'BullMQ + Redis', 'React 19', 'Mercado Pago', 'Railway', 'Vercel'],
    shots: [
      { src: '/projects/kmaleon.webp', url: 'kmaleon.co', kind: 'browser', alt: { es: 'Portada de Kmaleon: búsqueda de empleo pensada para Latinoamérica', en: 'Kmaleon homepage: job search built for Latin America' } },
      { src: '/projects/kmaleon-ats-check.webp', url: 'kmaleon.co · escáner ATS', kind: 'browser', alt: { es: 'Escáner ATS gratuito de Kmaleon: descripción de la vacante y tu CV en PDF o DOCX', en: 'Kmaleon free ATS scanner: job description and your CV as PDF or DOCX' } },
    ],
    gallery: [
      { src: '/projects/kmaleon-planes.webp', kind: 'browser', alt: { es: 'Planes de Kmaleon: Free, Pro y Business con inteligencia de mercado, brecha de skills y ruta de aprendizaje', en: 'Kmaleon plans: Free, Pro and Business with market intelligence, skill gap and learning path' } },
      { src: '/projects/kmaleon-cv.webp', kind: 'browser', alt: { es: 'Kmaleon: adapta tu CV a cada empleo para pasar los filtros ATS', en: 'Kmaleon: tailor your CV to each job to get past ATS filters' } },
      { src: '/projects/kmaleon-mobile.webp', kind: 'phone', alt: { es: 'Kmaleon en el celular', en: 'Kmaleon on a phone' } },
    ],
    links: [{ label: 'visit', href: 'https://kmaleon.co' }],
  },
  {
    slug: 'pbm',
    name: 'FarmaSalud PBM',
    year: '2026',
    badge: { es: 'En producción', en: 'In production' },
    accent: '#1d6fb8',
    card: {
      cta: 'case',
      stats: [
        { value: '4', label: { es: 'Proyectos', en: 'Projects' } },
        { value: '4', label: { es: 'Repos', en: 'Repos' } },
        { value: '33', label: { es: 'Componentes', en: 'Components' } },
      ],
      scenes: [
        { src: '/projects/pbm-login.webp', position: '5% 50%' },
        { src: '/projects/pbm-autorizaciones.webp', position: '50% 0%' },
        { src: '/projects/pbm-dispensacion.webp', position: '50% 0%' },
        { src: '/projects/pbm-resumen.webp', position: '50% 0%' },
        { src: '/projects/pbm-usuarios.webp', position: '50% 0%' },
      ],
    },
    privateCode: true,
    title: {
      es: 'Arquitectura agéntica para el ecosistema de farmacias de ARS Primera',
      en: 'Agentic architecture for ARS Primera’s pharmacy ecosystem',
    },
    summary: {
      es: 'Plataforma de gestión farmacéutica de una aseguradora de salud en República Dominicana: autorizaciones, consumo de afiliados y prestadores. Codiseñé la arquitectura agéntica que coordina sus cuatro repositorios: 4 aplicaciones entregadas en 5 meses.',
      en: 'Pharmacy benefit management platform for a health insurer in the Dominican Republic: authorizations, member consumption and providers. I co-designed the agentic architecture that coordinates its four repositories: 4 apps delivered in 5 months.',
    },
    role: { es: 'Lead Software Engineer en Octopus Consulting', en: 'Lead Software Engineer at Octopus Consulting' },
    built: {
      es: [
        'Orquestador con Claude Code y agentes especializados que reciben cada historia de usuario, la verifican contra el código, la envían al repo correcto y auditan el drift entre repos',
        'Portales de Farmacias, Gestión Médica y Gestión de Programas en React 19 con BFF .NET 10 (Clean Architecture + DDD)',
        'Design System compartido de 33 familias de componentes',
        'Corrección de incidentes de producción en autorizaciones y consumo de afiliados',
      ],
      en: [
        'Claude Code orchestrator with specialized agents that take each user story, verify it against the code, route it to the right repo and audit cross-repo drift',
        'Pharmacies, Medical Management and Program Management portals in React 19 with .NET 10 BFFs (Clean Architecture + DDD)',
        'Shared Design System with 33 component families',
        'Production incident fixes in authorizations and member consumption',
      ],
    },
    metrics: [
      { value: '4', label: { es: 'proyectos entregados', en: 'projects delivered' } },
      { value: '4', label: { es: 'repos orquestados', en: 'repos orchestrated' } },
      { value: '33', label: { es: 'familias de componentes', en: 'component families' } },
    ],
    stack: ['Claude Code', 'React 19', '.NET 10', 'TypeScript', 'Tailwind 4', 'Azure DevOps'],
    shots: [
      { src: '/projects/pbm-autorizaciones.webp', url: 'farmasalud · autorizaciones', kind: 'browser', alt: { es: 'Listado de autorizaciones con búsqueda por número y fechas, estados y reverso (datos de ejemplo)', en: 'Authorizations list with search by number and dates, statuses and reversal (sample data)' } },
      { src: '/projects/pbm-dispensacion.webp', url: 'farmasalud · dispensación', kind: 'browser', alt: { es: 'Flujo de dispensación en 4 pasos: afiliado, receta, autorización y entrega, con medicamentos y su cobertura (datos de ejemplo)', en: 'Four-step dispensing flow: member, prescription, authorization and delivery, with medicines and coverage (sample data)' } },
    ],
    gallery: [
      { src: '/projects/pbm-usuarios.webp', kind: 'browser', alt: { es: 'Gestión de usuarios con filtros por estado, cédula y código PSS (datos de ejemplo)', en: 'User management with filters by status, ID and PSS code (sample data)' } },
      { src: '/projects/pbm-login.webp', kind: 'browser', alt: { es: 'Inicio de sesión del portal AutoMedic de ARS Primera', en: 'ARS Primera AutoMedic portal sign-in' } },
      { src: '/projects/pbm-resumen.webp', kind: 'browser', alt: { es: 'Panel de operación diaria del Design System de FarmaSalud (datos de ejemplo)', en: 'FarmaSalud Design System daily operations dashboard (sample data)' } },
    ],
    links: [],
  },
  {
    slug: 'english-coach',
    name: 'English Coach',
    year: '2026',
    badge: { es: 'En la Chrome Web Store · 5.0 ★', en: 'On the Chrome Web Store · 5.0 ★' },
    accent: '#5b5bd6',
    card: {
      cta: 'store',
      stats: [
        { value: '5.0★', label: { es: 'Chrome Store', en: 'Chrome Store' } },
        { value: '0', label: { es: 'Audio enviado', en: 'Audio uploaded' } },
        { value: 'Whisper', label: { es: 'Local', en: 'On device' } },
      ],
      scenes: [{ src: '/projects/english-coach-panel.webp', position: '50% 15%' }],
      dim: true,
    },
    title: {
      es: 'Un coach de inglés que escucha tus reuniones, sin mandar tu audio a nadie',
      en: 'An English coach that listens to your meetings without sending your audio anywhere',
    },
    summary: {
      es: 'Lo hice porque lo necesitaba: hablo inglés en reuniones de trabajo y quería saber qué decía mal. La extensión graba por separado tu voz y la del otro, transcribe con Whisper dentro del navegador y un LLM te sugiere respuestas y te deja un informe. Tiene también versión PWA para reuniones presenciales.',
      en: 'I built it because I needed it: I speak English in work meetings and wanted to know what I got wrong. The extension records your voice and the other person’s separately, transcribes with Whisper inside the browser, and an LLM suggests answers and leaves you a report. There is also a PWA for in-person meetings.',
    },
    role: { es: 'Autor', en: 'Author' },
    built: {
      es: [
        'Whisper corriendo en el navegador (transformers.js + ONNX): el audio no sale del equipo',
        'Coach con LLM (Groq gratis o Claude) que propone respuestas, frases y un informe de la sesión',
        'PWA que distingue tu voz de la del interlocutor por huella de voz, con un solo micrófono',
        'Sin build ni dependencias, con pruebas unitarias y e2e',
      ],
      en: [
        'Whisper running in the browser (transformers.js + ONNX): audio never leaves the machine',
        'LLM coach (free Groq or Claude) that suggests answers, phrases and a session report',
        'PWA that tells your voice from the other speaker by voice print, with one microphone',
        'No build, no dependencies, with unit and e2e tests',
      ],
    },
    metrics: [
      { value: '5.0★', label: { es: 'en la Chrome Web Store', en: 'on the Chrome Web Store' } },
      { value: '0', label: { es: 'audio enviado a servidores', en: 'audio sent to servers' } },
    ],
    stack: ['Chrome MV3', 'Whisper', 'ONNX Runtime', 'LLM', 'PWA', 'Web Audio'],
    shots: [
      { src: '/projects/english-coach-panel.webp', kind: 'panel', alt: { es: 'Panel lateral de English Coach con frases y controles', en: 'English Coach side panel with phrases and controls' } },
    ],
    links: [
      { label: 'store', href: 'https://chromewebstore.google.com/detail/english-coach-%E2%80%94-transcrip/oghhgmcnchilddbnigfnklehimieimhm' },
      { label: 'app', href: 'https://english-coach.up.railway.app' },
      { label: 'code', href: 'https://github.com/JohanHdez/english-coach' },
    ],
    requestAccess: [{ name: 'English Coach (PWA)', repo: 'https://github.com/JohanHdez/English-coah-app' }],
  },
  {
    slug: 'chapa',
    name: 'Chapa Monedero',
    year: '2026',
    badge: { es: 'Vendiendo en CO y MX', en: 'Selling in CO and MX' },
    accent: '#1f6feb',
    card: {
      cta: 'visit',
      stats: [
        { value: '2', label: { es: 'Países', en: 'Countries' } },
        { value: '2', label: { es: 'Monedas', en: 'Currencies' } },
        { value: '6', label: { es: 'Medios de pago', en: 'Payment methods' } },
      ],
      scenes: [{ src: '/projects/chapa-monedero.webp', position: '80% 50%' }],
      dim: true,
    },
    title: {
      es: 'E-commerce para un fabricante: dos países, dos monedas, un solo código',
      en: 'E-commerce for a manufacturer: two countries, two currencies, one codebase',
    },
    summary: {
      es: 'Landing y checkout para ARCAS, que fabrica una cerradura mecánica de monedas para baños públicos. Cada país tiene su dominio, su moneda y su cuenta de Mercado Pago, con los medios de pago que la gente usa allá.',
      en: 'Landing and checkout for ARCAS, which makes a mechanical coin lock for public restrooms. Each country has its own domain, currency and Mercado Pago account, with the payment methods people actually use there.',
    },
    role: { es: 'Desarrollo de punta a punta', en: 'End-to-end development' },
    built: {
      es: [
        'Checkout con tarjeta, OXXO, SPEI, PSE, Nequi y Bancolombia',
        'Webhooks de pago cuyas reglas de seguridad se verifican con hooks de Claude Code',
        'Subagentes, comandos y skills propios dentro del repositorio',
      ],
      en: [
        'Checkout with card, OXXO, SPEI, PSE, Nequi and Bancolombia',
        'Payment webhooks whose security rules are enforced by Claude Code hooks',
        'Custom subagents, commands and skills inside the repo',
      ],
    },
    metrics: [
      { value: '2', label: { es: 'países', en: 'countries' } },
      { value: '6', label: { es: 'medios de pago locales', en: 'local payment methods' } },
    ],
    stack: ['Next.js 14', 'TypeScript', 'Mercado Pago', 'Claude Code', 'Vercel'],
    shots: [
      { src: '/projects/chapa-monedero.webp', url: 'chapamonedero.vercel.app/co', kind: 'browser', alt: { es: 'Landing de Chapa Monedero para Colombia', en: 'Chapa Monedero landing for Colombia' } },
    ],
    links: [
      { label: 'visit', href: 'https://chapamonedero.vercel.app' },
      { label: 'code', href: 'https://github.com/JohanHdez/chapamonedero' },
    ],
  },
];

/** Divulgación en redes (sección "Contenido"). Todo es de Instagram (@parceritosia), verificado con Windsor.ai el
 *  5-dic-2026. La cuenta publicó por primera vez el 1-oct-2026 y tenía 40.104 seguidores el 23-nov (41.723 el 5-dic).
 *  14 M: dato de Johan para 30 días; los Reels publicados entre el 1 y el 30 de octubre suman 16,1 M de vistas.
 *  Ojo: los seguidores y las vistas de octubre vienen de los Reels de humor; el video de divulgación con más vistas
 *  es el de Starship (244.204 el 5-dic). */
export const content = {
  youtube: 'https://www.youtube.com/results?search_query=%22Anatom%C3%ADa+del+Porqu%C3%A9%22',
  instagram: 'https://www.instagram.com/parceritosia/',
  stats: [
    { value: { es: '40 mil', en: '40K' }, label: { es: 'seguidores en menos de dos meses', en: 'followers in under two months' } },
    { value: { es: '14 M', en: '14M' }, label: { es: 'vistas en 30 días, con humor hecho con IA', en: 'views in 30 days, with AI comedy' } },
    { value: { es: '244 mil', en: '244K' }, label: { es: 'vistas de un solo video de divulgación', en: 'views on a single explainer' } },
  ],
  // Portadas reales de cada Reel. La del medio se ve más alta: ahí va la de más vistas.
  videos: [
    {
      src: '/content/armero.webp',
      href: 'https://www.instagram.com/reel/DfstHfSiU-7/',
      title: { es: 'Armero: no fue la lava', en: 'Armero: it was not the lava' },
      tag: { es: 'Relieve real en 3D', en: 'Real terrain in 3D' },
      alt: { es: 'Fotograma del video sobre Armero: el relieve del Nevado del Ruiz en 3D con el texto "Armero 1985, no fue la lava"', en: 'Frame from the Armero video: the Nevado del Ruiz terrain in 3D with the text "Armero 1985, it was not the lava"' },
    },
    {
      src: '/content/starship.webp',
      href: 'https://www.instagram.com/reel/Dfv2DM5NF-U/',
      title: { es: 'Starship: por qué el cohete se negó a aterrizar', en: 'Starship: why the booster refused to land' },
      tag: { es: '244 mil vistas', en: '244K views' },
      alt: { es: 'Portada del video sobre Starship: el propulsor cae hacia la torre de lanzamiento, con la etiqueta "Starship, ayer, 13 de noviembre"', en: 'Cover of the Starship video: the booster coming down toward the launch tower, labeled "Starship, yesterday, November 13"' },
    },
    {
      src: '/content/voyager.webp',
      href: 'https://www.instagram.com/parceritosia/reel/Df5I5rXCVDC/',
      title: { es: 'La Voyager 1, a un día luz', en: 'Voyager 1, one light-day away' },
      tag: { es: 'Modelo 3D de la NASA', en: 'NASA 3D model' },
      alt: { es: 'Portada del video sobre la Voyager 1: su trayectoria desde la Tierra, a 25.900 millones de km y 24 horas luz', en: 'Cover of the Voyager 1 video: its path from Earth, 25.9 billion km and 24 light-hours away' },
    },
  ],
};

export const clientWork = [
  {
    name: 'Planet Entertainment',
    title: { es: 'Agentes de voz que agendan citas', en: 'Voice agents that book appointments' },
    text: {
      es: 'Prueba de concepto de un sistema multi-agente de voz con Vapi, ElevenLabs y Twilio: conversación multi-turno, integración con CRM, follow-ups y paso a un humano cuando hace falta.',
      en: 'Proof of concept for a multi-agent voice system on Vapi, ElevenLabs and Twilio: multi-turn conversation, CRM integration, follow-ups and handoff to a human when needed.',
    },
    result: { es: '−70% proyectado en llamadas manuales', en: 'Projected −70% manual call handling' },
  },
  {
    name: 'WhatsApp ↔ Voz',
    title: { es: 'Microservicio de automatización reutilizable', en: 'Reusable automation microservice' },
    text: {
      es: 'Workflows en n8n con backend Node.js que recogen datos de CRM, validan con OTP y conectan WhatsApp con voz.',
      en: 'n8n workflows with a Node.js backend that collect CRM data, validate with OTP and bridge WhatsApp and voice.',
    },
    result: { es: 'Onboarding de clientes: de días a horas', en: 'Client onboarding: from days to hours' },
  },
  {
    name: 'Job Agent',
    title: { es: 'Agente autónomo de vacantes', en: 'Autonomous job agent' },
    text: {
      es: 'Sistema multi-agente en TypeScript que busca oportunidades, las califica semánticamente y genera reportes sin intervención manual. Fue la semilla de Kmaleon.',
      en: 'TypeScript multi-agent system that finds openings, scores them semantically and writes reports with no manual work. It was the seed of Kmaleon.',
    },
    result: { es: 'Cero pasos manuales', en: 'Zero manual steps' },
  },
];

export interface ExperienceItem {
  period: T;
  role: T;
  org: T;
  text?: T;
  /** Logros clave, como en el CV. Un enlace se escribe [texto](https://…). */
  points?: TL;
}

// En el orden y con los datos del CV (public/johan-hernandez-hoja-de-vida.pdf y johan-hernandez-cv.pdf).
export const experience: ExperienceItem[] = [
  {
    period: { es: 'May — Oct 2026', en: 'May — Oct 2026' },
    role: { es: 'Lead Software Engineer', en: 'Lead Software Engineer' },
    org: { es: 'Octopus Consulting · cliente ARS Primera', en: 'Octopus Consulting · client ARS Primera' },
    text: {
      es: 'Aseguradora de salud en República Dominicana. Codiseñé e implementé la arquitectura agéntica de 4 aplicaciones de gestión de beneficios farmacéuticos (PBM), entregadas en 5 meses.',
      en: 'Health insurer in the Dominican Republic. Co-designed and deployed the agentic architecture for 4 pharmacy benefit management (PBM) applications, delivered in 5 months.',
    },
    points: {
      es: [
        'Frontend en React y capa Backend for Frontend (BFF) en C#/.NET para autorización de medicamentos, reportes y procesos de farmacia',
        'Motor de reglas configurable para medicamentos y actores: gestión médica, farmacias y programas para pacientes diabéticos y gestantes',
        'Sistema de diseño de interfaz compartido por las aplicaciones, creado y documentado por mí',
        'Revisión de pull requests, documentación técnica y de entrega a QA en Azure DevOps, y trabajo directo con los equipos de negocio y técnicos del cliente',
      ],
      en: [
        'React frontends and a C#/.NET Backend for Frontend (BFF) layer for medication authorization, reporting and pharmacy workflows',
        'Configurable rules engine for medications and stakeholders: medical management, pharmacies and programs for diabetic and pregnant patients',
        'Built and documented the shared UI design system used across the applications',
        'Led pull request reviews, QA handoff and technical documentation in Azure DevOps, working directly with the client’s business and technical teams',
      ],
    },
  },
  {
    period: { es: 'May 2025 — hoy', en: 'May 2025 — now' },
    role: { es: 'Fundador y Arquitecto de Soluciones de IA', en: 'Founder & AI Solutions Architect' },
    org: { es: 'Kmaleon', en: 'Kmaleon' },
    text: {
      es: 'Plataforma SaaS de búsqueda de empleo con IA para profesionales de 17 países de Latinoamérica, en prelanzamiento.',
      en: 'AI-powered job search SaaS for professionals in 17 Latin American countries, pre-launch.',
    },
    points: {
      es: [
        'Pipeline con Anthropic Claude y Google Gemini: análisis de hojas de vida, puntaje ATS, compatibilidad perfil-vacante y hojas de vida por vacante',
        'Monorepo TypeScript: React + Vite, NestJS como monolito modular, MongoDB Atlas y BullMQ/Redis; vacantes de JSearch, RemoteOK, Remotive, The Muse y Computrabajo',
        'Desarrollo coordinado con un equipo de 6 agentes de Claude Code mediante GitHub Issues (director, arquitecto, frontend, backend y base de datos)',
        'CI/CD con GitHub Actions, despliegue en Railway y Cloudflare Pages, Google OAuth, pagos con Mercado Pago y pipelines de IA bilingües',
      ],
      en: [
        'LLM pipeline with Anthropic Claude and Google Gemini for CV parsing, ATS scoring, profile-to-job matching and tailored CV generation',
        'TypeScript monorepo: React + Vite, a NestJS modular monolith, MongoDB Atlas and BullMQ/Redis; listings from JSearch, RemoteOK, Remotive, The Muse and Computrabajo',
        'Development run with a team of 6 Claude Code agents coordinated through GitHub Issues (director, architect, frontend, backend and database)',
        'CI/CD with GitHub Actions, deploys on Railway and Cloudflare Pages, Google OAuth, Mercado Pago payments and bilingual AI pipelines',
      ],
    },
  },
  {
    period: { es: '2025', en: '2025' },
    role: { es: 'Ingeniero de IA freelance (prueba de concepto)', en: 'Freelance AI Engineer (proof of concept)' },
    org: { es: 'Planet Entertainment · Australia', en: 'Planet Entertainment · Australia' },
    text: {
      es: 'Prueba de concepto de un sistema de agentes de voz con IA (Vapi, ElevenLabs, Twilio) para automatizar el agendamiento y el seguimiento de llamadas, con una reducción proyectada del 70% en el manejo manual.',
      en: 'Proof of concept for a multi-agent voice AI system (Vapi, ElevenLabs, Twilio) to automate appointment scheduling and follow-up calls, with a projected 70% reduction in manual call handling.',
    },
    points: {
      es: [
        'Flujos en n8n que integran CRM, validación OTP y conexión WhatsApp-voz en un microservicio reutilizable',
        'Propuse y presenté la solución a la dirección de la empresa durante un trabajo freelance de 5 meses',
      ],
      en: [
        'n8n workflows integrating CRM, OTP validation and WhatsApp-to-voice bridging as a reusable microservice',
        'Proposed and presented the solution to the company’s leadership over a 5-month freelance engagement',
      ],
    },
  },
  {
    period: { es: 'Feb 2023 — Abr 2025', en: 'Feb 2023 — Apr 2025' },
    role: { es: 'Senior Frontend Engineer y Líder Técnico', en: 'Senior Frontend Engineer & Tech Lead' },
    org: { es: 'RapiCredit', en: 'RapiCredit' },
    text: {
      es: 'Modernización de la plataforma sobre un monorepo en Angular, con Web Components que embebían funcionalidades nuevas en las aplicaciones legacy y permitían migrarlas de forma gradual.',
      en: 'Platform modernization on an Angular monorepo, with Web Components that embedded new features into legacy applications and enabled gradual migration.',
    },
    points: {
      es: [
        'Frontend de [Pagos sin Sesión](https://cliente.rapicredit.com/payment/searchCredits): acceso con código OTP a un panel para consultar y pagar créditos; 2.º lugar en el concurso interno de innovación, por votación de los empleados',
        'Novación de créditos en 3–4 clics, que mejoró el recaudo de cartera y generó ingresos adicionales por intereses',
        'Rebranding de todas las aplicaciones del monorepo; arquitectura de varias aplicaciones, pipelines CI/CD y AWS S3 y CloudFront',
        'Revisión de pull requests, capacitación de squads en buenas prácticas y pruebas de concepto con proveedores externos',
      ],
      en: [
        'Frontend for [Sessionless Payments](https://cliente.rapicredit.com/payment/searchCredits): OTP access to a dashboard to view and pay loans; 2nd place in the internal innovation contest, voted by employees',
        'Loan novation in 3–4 clicks, which improved collections and generated additional interest revenue',
        'Rebranded every app in the monorepo; defined the architecture of several apps, CI/CD pipelines and AWS S3 and CloudFront',
        'Reviewed the team’s pull requests, trained squads on best practices and led proofs of concept with external vendors',
      ],
    },
  },
  {
    period: { es: 'Jul 2022 — Abr 2024', en: 'Jul 2022 — Apr 2024' },
    role: { es: 'Frontend Engineer', en: 'Frontend Engineer' },
    org: { es: 'KLYM', en: 'KLYM' },
    text: {
      es: 'Desarrollé y evolucioné el frontend de una plataforma propia de recaudo que integraba múltiples clientes y permitía a sus usuarios pagar su cartera pendiente.',
      en: 'Developed and extended the frontend of an in-house collections platform that integrated multiple clients and let their customers pay outstanding balances.',
    },
  },
  {
    period: { es: 'Ene — Abr 2022', en: 'Jan — Apr 2022' },
    role: { es: 'Arquitecto de Software', en: 'Software Architect' },
    org: { es: 'IGERENCIA · cliente Bancolombia', en: 'IGERENCIA · client Bancolombia' },
    text: {
      es: 'Lideré un equipo de desarrollo como arquitecto en una consultoría para Bancolombia sobre Mozart, su aplicativo de créditos de vivienda.',
      en: 'Led a development team as software architect on a consulting engagement for Bancolombia’s Mozart, a home-loan application.',
    },
    points: {
      es: [
        'Diagnóstico, junto con el product manager y el cliente, de los tiempos de respuesta y las dificultades técnicas del sistema',
        'Propuesta de mejoras de experiencia de usuario y de la arquitectura de un software nuevo, alineada con los lineamientos del banco',
        'Buenas prácticas de desarrollo, adopción de Scrum y gestión con Azure DevOps y Git',
      ],
      en: [
        'Diagnosed response-time issues and technical problems together with the product manager and the client',
        'Proposed user experience improvements and the architecture for a new system aligned with the bank’s standards',
        'Introduced development best practices and led Scrum adoption; managed Azure DevOps and Git',
      ],
    },
  },
  {
    period: { es: 'Oct 2020 — Ene 2022', en: 'Oct 2020 — Jan 2022' },
    role: { es: 'Desarrollador de Software', en: 'Software Developer' },
    org: { es: 'IAS Software · cliente Bancolombia', en: 'IAS Software · client Bancolombia' },
    text: {
      es: 'Frontend en Angular de Plink, la plataforma donde los comercios publican ofertas que aparecen dentro de la app Bancolombia para que los usuarios compren directamente. Fui líder de UI del equipo del cliente.',
      en: 'Angular frontend for Plink, where merchants publish offers that appear inside the Bancolombia app so users can buy directly. UI lead for the client team.',
    },
  },
  {
    period: { es: 'Jul 2019 — Sep 2020', en: 'Jul 2019 — Sep 2020' },
    role: { es: 'Software Engineer Lead', en: 'Software Engineer Lead' },
    org: { es: 'Capgemini · cliente Emtelco', en: 'Capgemini · client Emtelco' },
    text: {
      es: 'Lideré el equipo de desarrollo para el cliente: orientación técnica, revisión de pull requests, seguimiento del avance y selección del personal. Backend con Python y Django REST Framework y frontends con Vue.js (Quasar), bajo Scrum.',
      en: 'Led the development team for the client: technical guidance, pull request reviews, progress tracking and hiring. Python and Django REST Framework backends and Vue.js (Quasar) frontends, using Scrum.',
    },
  },
  {
    period: { es: 'Ago 2016 — Jul 2019', en: 'Aug 2016 — Jul 2019' },
    role: { es: 'Experiencia anterior', en: 'Earlier experience' },
    org: { es: 'iQ Outsourcing · Emtelco · Teleperformance · Unisys', en: 'iQ Outsourcing · Emtelco · Teleperformance · Unisys' },
    points: {
      es: [
        'Analista Desarrollador — iQ Outsourcing · sep 2018 – jul 2019 · C#, Angular, Azure DevOps',
        'Analista de Aplicaciones Junior — Emtelco · ago 2017 – sep 2018 · Python, Django REST Framework, Vue.js; capacitación de practicantes',
        'Técnico de Soporte — Teleperformance · abr – ago 2017 · desarrollé una aplicación interna para guiar a los técnicos',
        'Programador en Práctica — Unisys · ago 2016 – feb 2017',
      ],
      en: [
        'Analyst Developer — iQ Outsourcing · Sep 2018 – Jul 2019 · C#, Angular, Azure DevOps',
        'Junior Applications Analyst — Emtelco · Aug 2017 – Sep 2018 · Python, Django REST Framework, Vue.js; trained interns',
        'Technical Support — Teleperformance · Apr – Aug 2017 · built an internal app to guide support technicians',
        'Programming Intern — Unisys · Aug 2016 – Feb 2017',
      ],
    },
  },
];

export const education = [
  { es: 'Ingeniería de Software — Politécnico Grancolombiano, 2020', en: 'B.S. in Software Engineering — Politécnico Grancolombiano, 2020' },
  { es: 'Tecnólogo en Análisis y Desarrollo de Sistemas de Información — SENA, 2017', en: 'Information Systems Analysis & Development Technologist — SENA, 2017' },
  { es: 'Arquitectura de Software: de desarrollador a arquitecto', en: 'Software Architecture: From Developer to Architect' },
  { es: 'Scrum Foundation Professional Certificate — CertiProf, 2020', en: 'Scrum Foundation Professional Certificate — CertiProf, 2020' },
  { es: 'Claude Certified Developer – Foundations (Anthropic), en preparación', en: 'Claude Certified Developer – Foundations (Anthropic), in preparation' },
  { es: 'Inglés intermedio alto (B2), con un año de inmersión en Australia', en: 'Upper-intermediate English (B2), with a year of immersion in Australia' },
];

export const stack = [
  { group: { es: 'IA y LLMs', en: 'AI & LLMs' }, items: ['Anthropic Claude', 'OpenAI', 'Google Gemini', 'Claude Code', 'Multi-agent', 'Prompt engineering', 'Semantic matching'] },
  { group: { es: 'Voz', en: 'Voice' }, items: ['Vapi', 'ElevenLabs', 'Twilio', 'WhatsApp Cloud API', 'Whisper'] },
  { group: { es: 'Backend y datos', en: 'Backend & data' }, items: ['TypeScript', 'NestJS', 'Node.js', 'C# / .NET', 'Python', 'MongoDB', 'PostgreSQL', 'BullMQ + Redis', 'n8n'] },
  { group: { es: 'Infra', en: 'Infra' }, items: ['Docker', 'Azure DevOps', 'GitHub Actions', 'AWS', 'Railway', 'Cloudflare'] },
  { group: { es: 'Producto', en: 'Product' }, items: ['React', 'Angular', 'Next.js', 'Tailwind'] },
];
