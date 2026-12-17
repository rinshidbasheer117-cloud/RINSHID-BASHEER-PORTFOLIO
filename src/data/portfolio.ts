export type PageId = 'overview' | 'work' | 'visuals' | 'about' | 'contact';

export type ProjectCategory =
  | 'Kinetic Interfaces'
  | 'Cycling Systems'
  | 'Visual Direction';
export type ProjectVisualMode =
  | 'telemetry-mockup'
  | 'inventory-mockup'
  | 'focus-flow-mockup'
  | 'cycleworks-mockup'
  | 'screenshot-gallery'
  | 'visual-art-diptych'
  | 'github-repo';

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

export interface GithubRepoMeta {
  repoName: string;
  fullName: string;
  language: string | null;
  defaultBranch: string;
  stars: number;
  sizeKb: number;
  updatedAt: string;
  pushedAt: string;
  topics: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year?: string;
  role: string;
  summary: string;
  challenge: string;
  craft: string;
  outcome: string;
  tools: string[];
  visualMode: ProjectVisualMode;
  cardActionLabel?: string;
  repositoryUrl?: string;
  liveUrl?: string;
  source?: 'curated' | 'github';
  githubMeta?: GithubRepoMeta;
  screenshots?: {
    src: string;
    alt: string;
    label: string;
    objectPosition?: string;
    width?: number;
    height?: number;
  }[];
  screenshotGroupLabel?: string;
  screenshotGroupAriaLabel?: string;
  artworks?: { src: string; alt: string; label: string; objectPosition?: string }[];
  contextPhoto?: { src: string; alt: string; label: string };
  accentColor: string;
  interactiveDemo?: 'telemetry' | 'inventory';
}

export type GalleryCutoutVariant =
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right';

export interface GalleryItem {
  id: string;
  title: string;
  series: GallerySeries;
  location: string;
  year: string;
  caption: string;
  image: string;
  imageAlt?: string;
  aspect: 'portrait' | 'square' | 'tall';
  width: number;
  height: number;
  cutout: GalleryCutoutVariant;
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
  bwHeadshot: '/assets/aistudio/contact-portrait.jpg',

  // Startup brand
  arcIndustriesLogo: '/assets/branding/arc-industries-logo.svg',

  // Portfolio collaboration CTA
  collaborationPortrait: '/assets/portfolio/collaboration-portrait.webp',

  // Visual archive additions
  visualUrbanStairRide: '/assets/portfolio/urban-stair-ride.webp',
  visualPalmLightRide: '/assets/portfolio/palm-light-ride.webp',
  visualAmberLensPortrait: '/assets/portfolio/amber-lens-portrait.jpg',
  visualNavyCorridorPortrait: '/assets/portfolio/navy-corridor-portrait.webp',
  visualBrightRoomTailoring: '/assets/portfolio/bright-room-tailoring.webp',
  visualOrangeMtbDesert: '/assets/portfolio/orange-mtb-desert.webp',

  // Visual Edits & Poster Art (2)
  particleCyclist: '/assets/aistudio/file_0000000062188243a920acc6d5b52862_8996bc93.png',
  starTrailBike: '/assets/aistudio/file_0000000023a08246b2305dda9eb84320_81494fe0.png',

  // Selected repository UI captures (example ride data)
  arcBikeStudioOverview: '/assets/projects/arc-bike-studio-2.0-overview.png',
  arcBikeStudioPowerZones: '/assets/projects/arc-bike-studio-2.0-power-zones.png',
  arcBikeStudioAiOverview: '/assets/projects/arc-bike-studio-ai-overview.png',
  arcBikeStudioAiPowerZones: '/assets/projects/arc-bike-studio-ai-power-zones.png',
  arcBikeStudioSettings: '/assets/projects/arc-bike-studio-2.0-settings.png',
  workflowBuilderExample: '/assets/projects/workflow-builder-example-flow.png',
  instagramJabalJais: '/assets/instagram/jabal-jais-ride.jpg',
  instagramNewKit: '/assets/instagram/new-kit.jpg',
} as const;

export const PROFILE = {
  name: 'Rinshid Basheer',
  handle: '@ri_ns_h_id',
  instagramUrl: 'https://instagram.com/ri_ns_h_id',
  email: 'rinshidbasheer.117@gmail.com',
  location: 'Dubai, UAE',
  coordinates: '25.2048° N · 55.2708° E',
  roleLine: 'Creative Builder · Designer · Cyclist',
  heroHeadline: 'Crafting kinetic digital tools.',
  heroLead:
    'Rinshid Basheer — building cycling systems, visual edits, and fluid web interfaces in Dubai.',
};

export const HERO_METRICS = [
  { value: '25.20° N', label: 'Based in Dubai, UAE' },
  { value: '09', label: 'Selected Portfolio Projects' },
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
    id: 'arc-bike-studio-2',
    index: '01',
    title: 'ARC Bike Studio 2.0',
    subtitle: 'Cycling telemetry and ride analysis workspace',
    category: 'Kinetic Interfaces',
    role: 'Cycling Analytics Product Build',
    summary:
      'A cycling telemetry workspace bringing route context, power and zone analysis, climbs, heatmaps, and ride comparisons into one interface. The project README also describes an AI coach and training-plan flow.',
    challenge:
      'Make route context and performance analysis readable together instead of scattering ride details across separate views.',
    craft:
      'The project README documents route and elevation views, power zones, climbs, heatmaps, comparisons, AI coaching and planning, plus a 3D bike and drivetrain viewer.',
    outcome:
      'A cycling analysis workspace shaped around moving from route context into performance detail. The included app captures show example ride data.',
    tools: ['Ride Analysis', 'Route & Climb Views', 'Power Zones', 'AI Coaching'],
    visualMode: 'screenshot-gallery',
    screenshotGroupLabel: 'APP UI CAPTURES',
    screenshotGroupAriaLabel: 'ARC Bike Studio 2.0 app captures, including example ride data and privacy settings',
    screenshots: [
      {
        src: ASSETS.arcBikeStudioOverview,
        alt: 'ARC Bike Studio 2.0 overview dashboard with example ride data',
        label: 'Overview · example ride data',
        width: 731,
        height: 1024,
      },
      {
        src: ASSETS.arcBikeStudioPowerZones,
        alt: 'ARC Bike Studio 2.0 power and energy zones view with example ride data',
        label: 'Power & zones · example ride data',
        width: 1024,
        height: 720,
      },
      {
        src: ASSETS.arcBikeStudioSettings,
        alt: 'ARC Bike Studio 2.0 settings screen with privacy and data controls',
        label: 'Settings · privacy and data controls',
        width: 1024,
        height: 720,
      },
    ],
    contextPhoto: {
      src: ASSETS.instagramJabalJais,
      alt: 'Rinshid cycling in red-sleeved kit with a mountain ridge behind him',
      label: 'Ride context · Jabal Jais',
    },
    accentColor: '#B8F34A',
  },
  {
    id: 'arc-bike-studio-ai',
    index: '02',
    title: 'ARC Bike Studio.AI',
    subtitle: 'Ride analysis, coaching, and library views',
    category: 'Cycling Systems',
    role: 'Cycling Product Interface Build',
    summary:
      'A ride-analysis workspace spanning route and climb views, power zones, coaching and planning, ride-library comparison, and sharing. Some advanced features depend on optional server configuration.',
    challenge:
      'Give cyclists one visual flow from ride overview through analysis, coaching, and comparison.',
    craft:
      'The project README describes overview, route and climb analysis, power zones, coach and plan, library and compare, and a share studio.',
    outcome:
      'A separate ARC Bike Studio repository with its own visual system. The included static captures use example ride data.',
    tools: ['Ride Overview', 'Power Zones', 'Coach & Plan', 'Library & Compare'],
    visualMode: 'screenshot-gallery',
    screenshots: [
      {
        src: ASSETS.arcBikeStudioAiOverview,
        alt: 'ARC Bike Studio.AI overview dashboard with example ride data',
        label: 'Static overview · example ride data',
        width: 1020,
        height: 680,
      },
      {
        src: ASSETS.arcBikeStudioAiPowerZones,
        alt: 'ARC Bike Studio.AI power curve and zone distribution view',
        label: 'Power & zones · example ride data',
        width: 1020,
        height: 680,
      },
    ],
    accentColor: '#F23636',
  },
  {
    id: 'bike-fit-lab',
    index: '03',
    title: 'Bike-Fit Lab — Ride Analysis Tracker',
    subtitle: 'Ride-file parsing, metrics, and analysis views',
    category: 'Cycling Systems',
    role: 'Ride Analysis Prototype',
    summary:
      'A custom cycling ride-analysis tracker. Its parser supports FIT, GPX, TCX, CSV, and JSON files, while the project includes power, climb, heatmap, and AI-coach views.',
    challenge:
      'Turn raw ride records into clear route, effort, and climbing information without presenting example metrics as a live ride.',
    craft:
      'The parser models timestamps, GPS coordinates, elevation, speed, power, heart rate, cadence, and temperature. Related views cover power analysis, climbs, heatmaps, and an AI coach.',
    outcome:
      'A code-backed ride-analysis prototype. No app screenshot was present in the reviewed repository files, so the portfolio preview is a labeled mockup.',
    tools: ['FIT / GPX / TCX / CSV / JSON', 'Power Analysis', 'Climb Views', 'Ride Metrics'],
    visualMode: 'telemetry-mockup',
    accentColor: '#FF350D',
  },
  {
    id: 'focus-flow',
    index: '04',
    title: 'FocusBeat — Focus & Task App',
    subtitle: 'Phase 1 productivity concept with timed sessions',
    category: 'Kinetic Interfaces',
    role: 'Product Concept & Interface',
    summary:
      'A Phase 1 productivity app organized around prioritized tasks and steps, focus and break timers, progress, and browser-generated audio loops.',
    challenge:
      'Keep the next task and the current focus or break session visible without silently marking a task complete when the timer ends.',
    craft:
      'The project README and source describe prioritized task flows, timed sessions, progress, settings, and browser-generated music loops.',
    outcome:
      'An early productivity prototype. The portfolio preview is a labeled UI mockup, not an app screenshot.',
    tools: ['Task Prioritization', 'Focus / Break Timer', 'Progress', 'Browser Audio'],
    visualMode: 'focus-flow-mockup',
    repositoryUrl: 'https://github.com/rinshidbasheer117-cloud/focus-flow',
    accentColor: '#A855F7',
  },
  {
    id: 'cycleworks-operations',
    index: '05',
    title: 'CycleWorks — Bike Operations',
    subtitle: 'Bicycle workflow and team commission tracking',
    category: 'Cycling Systems',
    role: 'Operations Interface Build',
    summary:
      'The active interface presents a bike-operations workspace moving bicycle records through service, inspection, listing, available, and sold, alongside commissions and sales history.',
    challenge:
      'Keep bike records, workflow status, team commission allocations, and sales history together in one operations view.',
    craft:
      'The current app route and inventory view show bicycle records progressing through the five lifecycle stages with related team and sales information.',
    outcome:
      'A stage-based operations interface. Its preview is a labeled mockup because the reviewed repository contains no app screenshot.',
    tools: ['Bike Lifecycle', 'Inventory', 'Team Commissions', 'Sales History'],
    visualMode: 'cycleworks-mockup',
    repositoryUrl:
      'https://github.com/rinshidbasheer117-cloud/remix-of-sales-attribution-dashboard',
    accentColor: '#EA580C',
  },
  {
    id: 'velopulse-telemetry',
    index: '06',
    title: 'VeloPulse — Bike-Ride Telemetry App',
    subtitle: 'Interactive bicycle telemetry UI, particle motion & tactile controls',
    category: 'Kinetic Interfaces',
    year: '2026',
    role: 'Product Concept, UI & Motion',
    summary:
      'A road-cycling telemetry interface concept combining animated particle streams, tabular ride metrics, and responsive motion controls. The values in its preview are illustrative, not a live ride feed.',
    challenge:
      'Make speed, cadence, and wattage feel kinetic while keeping each readout easy to scan in dark mode.',
    craft:
      'Built a canvas particle flow with tabular `km/h`, `rpm`, and watt readouts, plus spring-driven pause and sprint controls.',
    outcome:
      'An interactive cycling telemetry prototype; its metrics and card preview are clearly labeled as illustrative mockup data.',
    tools: ['React', 'TypeScript', 'HTML5 Canvas', 'Motion Springs', 'Tabular UI'],
    visualMode: 'telemetry-mockup',
    contextPhoto: {
      src: ASSETS.instagramNewKit,
      alt: 'Rinshid wearing a black helmet and orange cycling jersey on a road',
      label: 'Rider context · New kit',
    },
    accentColor: '#FF350D',
    interactiveDemo: 'telemetry',
  },
  {
    id: 'cycle-ledger',
    index: '07',
    title: 'CycleLedger — Bike Listings Inventory System',
    subtitle: 'Chronological workflow & margin rules for curated bicycles',
    category: 'Cycling Systems',
    year: '2026',
    role: 'Data Modeling & Interface Design',
    summary:
      'An inventory interface concept for pre-owned bicycles, with purchase, service, inspection, listing, available, and sold stages. Card values are illustrative mockup data.',
    challenge:
      'Keep purchase, workshop servicing, safety inspection, and listing details in a clear sequence.',
    craft:
      'The concept demonstrates status filtering, date sequencing, refurbishment-cost checks, and a configurable asking-price rule.',
    outcome:
      'A structured operational-table concept; the interactive preview is illustrative and does not represent live inventory.',
    tools: ['TypeScript', 'Workflow Validation', 'Tabular Data UI', 'Pricing Logic'],
    visualMode: 'inventory-mockup',
    accentColor: '#EA580C',
    interactiveDemo: 'inventory',
  },
  {
    id: 'visual-edits-poster-art',
    index: '08',
    title: 'Visual Edits & Poster Art',
    subtitle: 'Particle-cloud cycling poster & nocturnal star-trail composite',
    category: 'Visual Direction',
    year: '2026',
    role: 'Visual Direction & Compositing',
    summary:
      'Two experimental visual art pieces blending cycling silhouettes with typographic poster structure, particle dispersion, and swirling nocturnal long-exposure light trails.',
    challenge:
      'Push cycling photography beyond standard social filters into graphic poster pieces with atmosphere, motion, and clear visual hierarchy.',
    craft:
      'Created the monochrome point-cloud poster (`HUMAN x MACHINE x DISTANCE` stamped with Dubai coordinates `25.2048° N 55.2708° E` and ember accents) alongside an orbital blue-and-gold star-trail composite.',
    outcome:
      'Two signature creative direction studies anchoring the visual tone across the portfolio and Instagram experiments.',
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

export const WORKFLOW_BUILDER_PROJECT: ProjectItem = {
  id: 'workflow-builder',
  index: '03',
  title: 'Workflow Builder',
  subtitle: 'Visual canvas · example workflow',
  category: 'Kinetic Interfaces',
  year: '2026',
  role: 'Workflow Builder Concept',
  summary:
    'A workflow-builder concept with a visual canvas for arranging webhook triggers, sentiment analysis, branches, and actions. The displayed flow is an example.',
  challenge:
    'Present a sample workflow canvas with its branches and next steps visible together.',
  craft:
    'This example image shows webhook intake, sentiment analysis, conditional branches, and downstream actions.',
  outcome:
    'A workflow-builder concept shown with a sanitized example-flow capture.',
  tools: ['Visual Canvas', 'Example Flow'],
  visualMode: 'screenshot-gallery',
  cardActionLabel: 'View Example Flow',
  screenshotGroupLabel: 'CONCEPT UI · EXAMPLE FLOW',
  screenshotGroupAriaLabel: 'Workflow Builder concept screenshot showing an example flow',
  screenshots: [
    {
      src: ASSETS.workflowBuilderExample,
      alt: 'Workflow Builder concept canvas showing example webhook, sentiment, branch, Slack, database, and email steps',
      label: 'Example flow',
      width: 1242,
      height: 1080,
    },
  ],
  source: 'curated',
  accentColor: '#A855F7',
};

export const GALLERY_ITEMS: GalleryItem[] = [
  // Cycling Scenes (9)
  {
    id: 'g-studio-beam',
    title: 'Diagonal Light Study',
    series: 'Cycling Scenes',
    location: 'Studio · Dubai',
    year: '2026',
    caption: 'Seated on the black carbon road bike in crimson-sleeved kit under a sharp diagonal studio beam.',
    image: ASSETS.studioBikeHero,
    aspect: 'portrait',
    width: 1632,
    height: 2048,
    cutout: 'top-right',
    objectPosition: 'center center',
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
    width: 1440,
    height: 1800,
    cutout: 'top-left',
    objectPosition: 'center center',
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
    width: 1084,
    height: 1439,
    cutout: 'top-right',
    objectPosition: 'center center',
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
    width: 1084,
    height: 1337,
    cutout: 'bottom-right',
    objectPosition: 'center center',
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
    width: 1086,
    height: 1448,
    cutout: 'bottom-left',
    objectPosition: 'center center',
  },
  {
    id: 'g-jabal-jais-mist',
    title: 'Jabal Jais, in the Mist',
    series: 'Cycling Scenes',
    location: 'Jabal Jais, UAE',
    year: '2026',
    caption: 'A mist-softened climb with orange sleeves and blue mirrored lenses.',
    image: ASSETS.instagramJabalJais,
    imageAlt: 'Road cyclist in orange sleeves and blue mirrored sunglasses on a misty mountain road',
    aspect: 'square',
    width: 640,
    height: 640,
    cutout: 'top-left',
    objectPosition: 'center center',
  },

  {
    id: 'g-concrete-stair-ride',
    title: 'Concrete Stair Ride',
    series: 'Cycling Scenes',
    location: 'Urban scene',
    year: '—',
    caption: 'A rider in a black helmet and red-sleeved kit on a mountain bike beside concrete stairs.',
    image: ASSETS.visualUrbanStairRide,
    imageAlt: 'Cyclist wearing a black helmet and red-sleeved kit riding a mountain bike beside concrete steps.',
    aspect: 'portrait',
    width: 1365,
    height: 1706,
    cutout: 'top-left',
    objectPosition: 'center center',
  },
  {
    id: 'g-palm-light-ride',
    title: 'Palm-Light Ride',
    series: 'Cycling Scenes',
    location: 'Ride POV',
    year: '—',
    caption: 'A close first-person cycling view framed by palms, greenery, and warm daylight.',
    image: ASSETS.visualPalmLightRide,
    imageAlt: 'Cyclist taking a close ride selfie with palm trees and greenery beside the road.',
    aspect: 'portrait',
    width: 1440,
    height: 1800,
    cutout: 'bottom-left',
    objectPosition: 'center center',
  },
  {
    id: 'g-orange-mtb-desert',
    title: 'Orange Rider, Pale Sky',
    series: 'Cycling Scenes',
    location: 'Desert scene',
    year: '—',
    caption: 'A rider on an orange mountain bike against an open pale sky and bright desert ground.',
    image: ASSETS.visualOrangeMtbDesert,
    imageAlt: 'Cyclist riding an orange mountain bike across bright desert ground beneath a pale sky, with a signature near the lower right.',
    aspect: 'portrait',
    width: 1440,
    height: 1800,
    cutout: 'top-right',
    objectPosition: 'center center',
  },

  // Studio & Lifestyle Portraits (9)
  {
    id: 'g-gold-rim',
    title: 'Golden Rim Portrait',
    series: 'Portraits',
    location: 'Studio',
    year: '2026',
    caption: 'High-contrast monochrome portrait outlined by warm amber rim light against pure black.',
    image: ASSETS.goldRimPortrait,
    aspect: 'tall',
    width: 1024,
    height: 1536,
    cutout: 'bottom-right',
    objectPosition: 'center center',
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
    width: 1122,
    height: 1402,
    cutout: 'bottom-left',
    objectPosition: 'center center',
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
    width: 1024,
    height: 1536,
    cutout: 'bottom-left',
    objectPosition: 'center center',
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
    width: 1084,
    height: 1354,
    cutout: 'top-right',
    objectPosition: 'center center',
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
    width: 1122,
    height: 1122,
    cutout: 'bottom-right',
    objectPosition: 'center center',
  },
  {
    id: 'g-new-kit',
    title: 'New Kit',
    series: 'Portraits',
    location: 'Dubai, UAE',
    year: '2026',
    caption: 'An orange-and-black kit portrait captured roadside in Dubai.',
    image: ASSETS.instagramNewKit,
    imageAlt: 'Cyclist wearing a black helmet and orange cycling jersey beside a road',
    aspect: 'square',
    width: 640,
    height: 640,
    cutout: 'top-right',
    objectPosition: 'center center',
  },

  {
    id: 'g-amber-lens-portrait',
    title: 'Amber Lens Portrait',
    series: 'Portraits',
    location: 'Indoor portrait',
    year: '—',
    caption: 'Seated portrait in black clothing with amber mirrored glasses in a warm interior.',
    image: ASSETS.visualAmberLensPortrait,
    imageAlt: 'Seated person in black clothing wearing amber mirrored glasses in a warmly lit interior.',
    aspect: 'portrait',
    width: 1440,
    height: 1800,
    cutout: 'top-left',
    objectPosition: 'center center',
  },
  {
    id: 'g-navy-corridor-portrait',
    title: 'Navy Suit Portrait',
    series: 'Portraits',
    location: 'Indoor portrait',
    year: '—',
    caption: 'Full-length mirror portrait in a navy suit and white shirt against a bright indoor backdrop.',
    image: ASSETS.visualNavyCorridorPortrait,
    imageAlt: 'Full-length mirror portrait of a person in a navy suit and white shirt indoors.',
    aspect: 'portrait',
    width: 1440,
    height: 1800,
    cutout: 'top-right',
    objectPosition: 'center center',
  },
  {
    id: 'g-bright-room-tailoring',
    title: 'Light-Room Tailoring',
    series: 'Portraits',
    location: 'Bright interior',
    year: '—',
    caption: 'Full-length portrait in a navy blazer and gray trousers against a bright neutral interior.',
    image: ASSETS.visualBrightRoomTailoring,
    imageAlt: 'Person wearing a navy blazer and gray trousers standing in a bright interior.',
    aspect: 'portrait',
    width: 1440,
    height: 1800,
    cutout: 'top-left',
    objectPosition: 'center center',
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
    width: 1024,
    height: 1536,
    cutout: 'top-left',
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
    width: 1122,
    height: 1402,
    cutout: 'bottom-right',
    objectPosition: 'center center',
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
      'I am focused on cycling ride-analysis tools, bike operations, a task-and-focus app concept, experimental visual edits, and responsive dark-mode interfaces.',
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
