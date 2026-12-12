export type PageId = 'overview' | 'work' | 'visuals' | 'about' | 'contact';

export type ProjectCategory = 'Interactive Apps' | 'Visual Edits';
export type ProjectVisualMode =
  | 'telemetry-mockup'
  | 'inventory-mockup'
  | 'visual-art-diptych';

export type GallerySeries = 'Cycling Scenes' | 'Portraits' | 'Visual Edits';

export interface DisciplineItem {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  summary: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  sceneCredit: string;
  focusStat: string;
  focusLabel: string;
  accentWash: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  role: string;
  summary: string;
  challenge: string;
  craft: string;
  outcome: string;
  tools: string[];
  visualMode: ProjectVisualMode;
  artworks?: { src: string; alt: string; label: string; objectPosition?: string }[];
  accentColor: string;
  interactiveDemo?: 'telemetry' | 'inventory';
}

export interface GalleryItem {
  id: string;
  title: string;
  series: GallerySeries;
  location: string;
  year: string;
  caption: string;
  image: string;
  aspect: 'portrait' | 'square' | 'tall';
  objectPosition?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const ASSETS = {
  // Cycling Scenes (5)
  studioBikeHero: '/assets/aistudio/Firefly_de4e4726.png',
  desertMistWalk: '/assets/aistudio/ri_ns_h_id_1797047969270_871f20f2.jpg',
  factorDesert: '/assets/aistudio/Screenshot_20261212-075632_5fe52c0b.png',
  downtownPov: '/assets/aistudio/Screenshot_20261212-075754_33b0ba98.png',
  skylineVisor: '/assets/aistudio/file_000000005adc820886edbb553d2401af_7809968b.png',

  // Studio & Lifestyle Portraits (5)
  goldRimPortrait: '/assets/aistudio/file_0000000018688243bc1188883a2ba3be_dd6207eb.png',
  noirShadesSuit: '/assets/aistudio/file_00000000842481f4987ce3b93afb7ba1_05d7e357.png',
  bronzeElevator: '/assets/aistudio/file_00000000cb648211ae6938c3d0078a4c_79c31652.png',
  bwChestRig: '/assets/aistudio/Screenshot_20261212-075543_33bffbc0.png',
  bwHeadshot: '/assets/aistudio/0545034604_1eb9a394.jpg',

  // Visual Edits & Poster Art (2)
  particleCyclist: '/assets/aistudio/file_0000000062188243a920acc6d5b52862_8996bc93.png',
  starTrailBike: '/assets/aistudio/file_0000000023a08246b2305dda9eb84320_3e13b1cf.png',
} as const;

export const PROFILE = {
  name: 'Rinshid Basheer',
  handle: '@ri_ns_h_id',
  instagramUrl: 'https://instagram.com/ri_ns_h_id',
  email: 'rinshidbasheer.117@gmail.com',
  location: 'Dubai, UAE',
  coordinates: '25.2048° N · 55.2708° E',
  roleLine: 'Creative Builder · Visual Designer · Cyclist',
  heroHeadline: 'Creative builder, visual designer, and cyclist crafting kinetic digital work.',
  heroLead:
    'I am Rinshid Basheer in Dubai—building road-cycling software tools, visual edits, and responsive web interfaces from the ground up while sharing the process openly on Instagram.',
};

export const HERO_METRICS = [
  { value: '25.20° N', label: 'Based in Dubai, UAE' },
  { value: '03', label: 'Core Portfolio Builds' },
  { value: '12', label: 'Scanned Visual Frames' },
  { value: '100%', label: 'Independent & Hands-On' },
];

export const DISCIPLINES: DisciplineItem[] = [
  {
    id: 'telemetry-motion',
    index: '01',
    title: 'Telemetry & Motion UI',
    shortLabel: 'Telemetry UI',
    summary:
      'Designing road-cycling interfaces that feel alive—combining particle visual effects, responsive motion buttons, and clear tabular metrics built for speed.',
    deliverables: [
      'Interactive particle-stream canvas visuals',
      'Spring-driven motion controls & tactile feedback',
      'High-contrast dark-mode cycling dashboards',
    ],
    image: ASSETS.particleCyclist,
    imageAlt: 'Monochrome particle-cloud cyclist poster with glowing orange sparks',
    sceneCredit: 'Visual Edit · Particle Cyclist Poster',
    focusStat: '60 fps',
    focusLabel: 'Compositor-first motion budget',
    accentWash: 'rgba(255, 53, 13, 0.24)',
  },
  {
    id: 'cycling-culture',
    index: '02',
    title: 'Cycling & Fleet Systems',
    shortLabel: 'Cycling Systems',
    summary:
      'Rooted in real Dubai road rides—turning hands-on bike experience into clean inventory tables, procurement-to-listing date validation, and honest margin workflows.',
    deliverables: [
      'Purchase → service → inspection → listing date rules',
      'Automated 50% asking markup & refurb cost guardrails',
      'Clean status tracking across active bike inventory',
    ],
    image: ASSETS.factorDesert,
    imageAlt: 'Rinshid beside orange desert dunes leaning over a Factor carbon road bike',
    sceneCredit: 'Cycling Scene · Dubai Desert Edge',
    focusStat: '+50%',
    focusLabel: 'Structured asking-price rule',
    accentWash: 'rgba(217, 119, 6, 0.22)',
  },
  {
    id: 'visual-edits',
    index: '03',
    title: 'Visual Direction & Photo Edits',
    shortLabel: 'Visual Edits',
    summary:
      'Exploring atmospheric long-exposure composites, point-cloud poster typography, and floating internal card color studies that stay true to each subject.',
    deliverables: [
      'Nocturnal star-trail & particle poster art',
      'Entity-true dark editorial art direction',
      'Ambient floating color choreography in UI cards',
    ],
    image: ASSETS.starTrailBike,
    imageAlt: 'Long-exposure star-trail composite seated on a black carbon road bike',
    sceneCredit: 'Visual Edit · Orbital Long-Exposure Composite',
    focusStat: '02',
    focusLabel: 'Featured visual concept series',
    accentWash: 'rgba(59, 130, 246, 0.22)',
  },
  {
    id: 'field-capture',
    index: '04',
    title: 'Field & POV Capture',
    shortLabel: 'Field Capture',
    summary:
      'Documenting early-morning rides through Downtown Dubai and desert tracks using chest-mount rigs and tight 8-second to 30-second edits shared first on Instagram.',
    deliverables: [
      'Chest-rig road POV capture in Dubai',
      'Short-form pacing scripts & human copy',
      'Linux desktop, Android & cloud web shipping',
    ],
    image: ASSETS.downtownPov,
    imageAlt: 'Rinshid adjusting a chest-mount camera in Downtown Dubai with Burj Khalifa behind',
    sceneCredit: 'Cycling Scene · Downtown Dubai POV Prep',
    focusStat: '8s / 30s',
    focusLabel: 'Short-form narrative pacing',
    accentWash: 'rgba(239, 68, 68, 0.24)',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'velopulse-telemetry',
    index: '01',
    title: 'VeloPulse — Bike-Ride Telemetry App',
    subtitle: 'Interactive bicycle telemetry UI, particle motion & tactile controls',
    category: 'Interactive Apps',
    year: '2026',
    role: 'Product Concept, UI & Motion',
    summary:
      'A road-cycling telemetry app—strictly bicycle-focused, never motorbike clichés—combining animated particle streams, realistic visual depth, and a responsive motion control button.',
    challenge:
      'Conventional ride trackers crowd the screen with static gauges. The aim was to make speed, cadence, and wattage feel physical and kinetic while staying immediately legible in dark mode.',
    craft:
      'Built a live HTML5 canvas ember-and-particle flow paired with tabular telemetry readouts (`km/h`, `rpm`, `watts`), spring-driven pause/sprint motion controls, and smooth compositor-only animation.',
    outcome:
      'An interactive cycling telemetry prototype that translates real riding energy into a focused digital instrument.',
    tools: ['React', 'TypeScript', 'HTML5 Canvas', 'Motion Springs', 'Tabular UI'],
    visualMode: 'telemetry-mockup',
    accentColor: '#FF350D',
    interactiveDemo: 'telemetry',
  },
  {
    id: 'cycle-ledger',
    index: '02',
    title: 'CycleLedger — Bike Listings Inventory System',
    subtitle: 'Chronological workflow & margin rules for curated bicycles',
    category: 'Interactive Apps',
    year: '2026',
    role: 'Data Modeling & Interface Design',
    summary:
      'A structured bike-listings inventory table enforcing strict lifecycle sequencing: service date after purchase, inspection after service, and both completed before listing.',
    challenge:
      'Tracking pre-owned road bikes across purchase, workshop servicing, safety inspection, and final listing breaks down quickly without automated pricing and date validation.',
    craft:
      'Engineered clean status filtering (`service`, `inspection`, `listing`, `available`, `sold`), enforced refurbishment costs lower than purchase cost, set asking price automatically at 50% above procurement, and kept unsold sale fields cleanly empty.',
    outcome:
      'A reliable, transparent operational table built to support curated bike listings without spreadsheet errors.',
    tools: ['TypeScript', 'Workflow Validation', 'Tabular Data UI', 'Pricing Logic'],
    visualMode: 'inventory-mockup',
    accentColor: '#EA580C',
    interactiveDemo: 'inventory',
  },
  {
    id: 'visual-edits-poster-art',
    index: '03',
    title: 'Visual Edits & Poster Art',
    subtitle: 'Particle-cloud cycling poster & nocturnal star-trail composite',
    category: 'Visual Edits',
    year: '2026',
    role: 'Visual Direction & Compositing',
    summary:
      'Two experimental visual art pieces blending cycling silhouettes with typographic poster structure, particle dispersion, and swirling nocturnal long-exposure light trails.',
    challenge:
      'Pushing raw cycling photography beyond standard social filters into graphic poster pieces that carry atmosphere, motion, and clear visual hierarchy.',
    craft:
      'Created the monochrome point-cloud poster (`HUMAN x MACHINE x DISTANCE` stamped with Dubai coordinates `25.2048° N 55.2708° E` and ember accents) alongside an orbital blue-and-gold star-trail composite.',
    outcome:
      'Two signature creative direction studies anchoring the visual tone across my portfolio and Instagram experiments.',
    tools: ['Visual Compositing', 'Poster Typography', 'Color Grading', 'Art Direction'],
    visualMode: 'visual-art-diptych',
    artworks: [
      {
        src: ASSETS.particleCyclist,
        alt: 'Monochrome particle-cloud cyclist poster with orange embers and Dubai coordinates',
        label: 'Study 01 · Human × Machine × Distance Poster',
        objectPosition: 'center center',
      },
      {
        src: ASSETS.starTrailBike,
        alt: 'Swirling nocturnal star-trail composite seated on black carbon road bike',
        label: 'Study 02 · Orbital Star-Trail Composite',
        objectPosition: 'center 25%',
      },
    ],
    accentColor: '#3B82F6',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  // Cycling Scenes (5)
  {
    id: 'g-studio-beam',
    title: 'Diagonal Light Study',
    series: 'Cycling Scenes',
    location: 'Studio · Dubai',
    year: '2026',
    caption: 'Seated on the black carbon road bike in crimson-sleeved kit under a sharp diagonal studio beam.',
    image: ASSETS.studioBikeHero,
    aspect: 'portrait',
    objectPosition: 'center 24%',
  },
  {
    id: 'g-desert-fog',
    title: 'Dawn Fog on the Track',
    series: 'Cycling Scenes',
    location: 'UAE Desert Track',
    year: '2026',
    caption: 'Walking out into heavy morning mist along the yellow-lined desert cycling road in UAE Cycle kit.',
    image: ASSETS.desertMistWalk,
    aspect: 'portrait',
    objectPosition: 'center 20%',
  },
  {
    id: 'g-factor-dunes',
    title: 'Sandline Pause',
    series: 'Cycling Scenes',
    location: 'Dubai Desert Edge',
    year: '2026',
    caption: 'Leaning over the grey-and-black Factor road bike beside terracotta dunes before rolling out.',
    image: ASSETS.factorDesert,
    aspect: 'portrait',
    objectPosition: 'center 28%',
  },
  {
    id: 'g-downtown-rig',
    title: 'Downtown Dubai POV Prep',
    series: 'Cycling Scenes',
    location: 'Downtown Dubai',
    year: '2026',
    caption: 'Locking in the chest-mount action camera outside Barry’s with the Burj Khalifa rising behind.',
    image: ASSETS.downtownPov,
    aspect: 'portrait',
    objectPosition: 'center 24%',
  },
  {
    id: 'g-skyline-visor',
    title: 'Skyline in the Visor',
    series: 'Cycling Scenes',
    location: 'Dubai',
    year: '2026',
    caption: 'Daylight close-up in matte helmet and blue mirrored cycling glasses reflecting Dubai skyscrapers.',
    image: ASSETS.skylineVisor,
    aspect: 'portrait',
    objectPosition: 'center 22%',
  },

  // Studio & Lifestyle Portraits (5)
  {
    id: 'g-gold-rim',
    title: 'Golden Rim Portrait',
    series: 'Portraits',
    location: 'Studio',
    year: '2026',
    caption: 'High-contrast monochrome portrait outlined by warm amber rim light against pure black.',
    image: ASSETS.goldRimPortrait,
    aspect: 'portrait',
    objectPosition: 'center 20%',
  },
  {
    id: 'g-noir-suit',
    title: 'Noir Silhouette',
    series: 'Portraits',
    location: 'Studio',
    year: '2026',
    caption: 'Backlit monochrome editorial portrait wearing an all-black tailored suit and dark shield sunglasses.',
    image: ASSETS.noirShadesSuit,
    aspect: 'portrait',
    objectPosition: 'center 18%',
  },
  {
    id: 'g-bronze-lift',
    title: 'Floor Twelve — Warm Bronze',
    series: 'Portraits',
    location: 'Dubai',
    year: '2026',
    caption: 'Full-length architectural portrait in navy blazer and grey trousers framed by bronze elevator lighting.',
    image: ASSETS.bronzeElevator,
    aspect: 'tall',
    objectPosition: 'center 20%',
  },
  {
    id: 'g-bw-harness',
    title: 'Pre-Roll Chest Rig',
    series: 'Portraits',
    location: 'Field Portrait',
    year: '2026',
    caption: 'Monochrome athletic close-up adjusting the chest camera harness with mirrored cycling shield optics.',
    image: ASSETS.bwChestRig,
    aspect: 'portrait',
    objectPosition: 'center 20%',
  },
  {
    id: 'g-monochrome-head',
    title: 'Direct Studio Headshot',
    series: 'Portraits',
    location: 'Studio',
    year: '2026',
    caption: 'Crisp black-and-white studio portrait in a dark suit, white dress shirt, and tie.',
    image: ASSETS.bwHeadshot,
    aspect: 'square',
    objectPosition: 'center 20%',
  },

  // Visual Edits & Poster Art (2)
  {
    id: 'g-particle-ride',
    title: 'Human × Machine × Distance',
    series: 'Visual Edits',
    location: '25.2048° N · 55.2708° E',
    year: '2026',
    caption: 'Monochrome particle-cloud cyclist poster with glowing orange sparks and Dubai GPS typography.',
    image: ASSETS.particleCyclist,
    aspect: 'tall',
    objectPosition: 'center center',
  },
  {
    id: 'g-star-trails',
    title: 'Orbital Star-Trail Composite',
    series: 'Visual Edits',
    location: 'Visual Experiment',
    year: '2026',
    caption: 'Creative long-exposure composite wrapping swirling blue-and-gold star trails around the road bike.',
    image: ASSETS.starTrailBike,
    aspect: 'portrait',
    objectPosition: 'center 26%',
  },
];

export const PRINCIPLES = [
  {
    index: '01',
    title: 'Honest Positioning',
    body: 'I am building my independent creative practice from zero—no inflated agency claims, just real prototypes, transparent progress, and work shared openly on Instagram first.',
  },
  {
    index: '02',
    title: 'Entity-True Visuals',
    body: 'Every visual belongs strictly to its subject: real UI mockups represent software builds, actual edits represent visual art, and personal scenes tell my story as a builder and cyclist.',
  },
  {
    index: '03',
    title: 'Physical Motion & Speed',
    body: 'Whether riding a road bike at dawn or building a web interface, responsiveness is everything. Interfaces should react on the first touch with spring physics and zero clutter.',
  },
  {
    index: '04',
    title: 'Step-by-Step Rigor',
    body: 'From Linux desktop workflows and Android firmware recovery to clean inventory date rules, durable work comes from verifying one clear step at a time.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What kind of projects are you focused on right now?',
    answer:
      'I am focused on bike-ride telemetry UI concepts, structured cycling inventory systems, experimental visual edits, and responsive dark-mode websites as I grow my independent practice.',
  },
  {
    id: 'faq-2',
    question: 'How do you approach visual design and motion?',
    answer:
      'I build mobile-first clarity and expand desktop views with deliberate typography, dark-mode contrast, subtle floating internal color washes inside cards, and spring-driven page transitions.',
  },
  {
    id: 'faq-3',
    question: 'What is your everyday technical environment?',
    answer:
      'I work daily on a Linux desktop with React, TypeScript, Tailwind CSS, and Motion, using GitHub for source control, Firecrawl for structured research, and Vercel, Cloudflare, or Render for shipping, alongside Android Studio, ADB, and Heimdall.',
  },
  {
    id: 'faq-4',
    question: 'Where do you share new visual studies and rides first?',
    answer:
      'Instagram (@ri_ns_h_id) is where I test visual edits, short-form ideas, and Dubai cycling captures first before refining the best concepts into full web builds.',
  },
];

export const STACK_GROUPS = [
  {
    category: 'Interface & Motion',
    items: ['React', 'TypeScript', 'Tailwind CSS', 'Motion Springs', 'HTML5 Canvas'],
  },
  {
    category: 'Infrastructure & Research',
    items: ['Linux Desktop', 'GitHub', 'Vercel', 'Cloudflare', 'Render', 'Firecrawl'],
  },
  {
    category: 'Mobile & Device Tooling',
    items: ['Android Studio', 'ADB', 'Heimdall', 'LineageOS / Stock Recovery'],
  },
  {
    category: 'Visual & Content',
    items: ['Visual Compositing', 'Poster Typography', 'POV Cycling Rig', 'Short-Form Scripts'],
  },
];
