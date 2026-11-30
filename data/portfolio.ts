export interface EventItem {
  id: string;
  title: string;
  place: string;
  date: string;
  category: string;
  coverImage: string;
  photos: string[];
  description: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  url: string;
  homepage?: string;
  topics: string[];
  updatedAt: string;
  previewImage: string;
  details: string;
}

export interface JourneyMilestone {
  id: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tag: string;
}

export interface CompetitionItem {
  id: string;
  platform: 'Zindi' | 'Kaggle';
  title: string;
  rank: string;
  metric: string;
  domain: string;
  year: string;
  stack: string[];
  summary: string;
  url: string;
}

export type SkillCategory =
  | 'All'
  | 'Languages'
  | 'ML & Data'
  | 'Frontend & Motion'
  | 'Backend & Ops';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  level: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Israel Nicodemus',
    shortName: 'IZZYTECH254',
    handle: '@izzytech254',
    role: 'Software Engineer',
    degree: 'BSc Computer Science',
    location: 'Nairobi, Kenya',
    email: 'israelnicodemus10@gmail.com',
    availability: 'Open to engineering & ML roles · Nairobi / Remote',
    socials: [
      {
        label: 'GitHub',
        handle: 'github.com/izzytech254',
        url: 'https://github.com/izzytech254',
      },
      {
        label: 'Instagram',
        handle: 'instagram.com/izzytech254',
        url: 'https://instagram.com/izzytech254',
      },
      {
        label: 'X / Twitter',
        handle: 'x.com/izzytech254',
        url: 'https://x.com/izzytech254',
      },
    ],
  },

  backgroundVideo: {
    src: '/videos/anime-fight-bg.mp4',
    poster: '/images/anime-fight-poster.jpg',
    alt: 'Looping anime battle energy clash backdrop',
  },

  hero: {
    kicker: 'ソフトウェア開発 · Nairobi, Kenya · BSc Computer Science',
    headlineLines: ['Building', 'software', 'that matters.'],
    accentWord: 'matters.',
    subcopy:
      'Engineering full-stack web systems, training competitive machine learning pipelines on Zindi and Kaggle, and documenting builder communities across East Africa.',
    primaryCta: {
      label: 'Enter 3D Gallery',
      hoverLabel: 'Fly Through Events',
      href: '#gallery',
    },
    secondaryCta: {
      label: 'GitHub Repos',
      hoverLabel: '@izzytech254',
      href: '#projects',
    },
    collage: [
      {
        src: '/images/event-nairobi-summit.jpg',
        alt: 'Tech conference auditorium keynote in Nairobi',
        caption: 'Nairobi Tech Summit',
        speed: 1.2,
      },
      {
        src: '/images/event-zindi-datathon.jpg',
        alt: 'Data scientists collaborating at Zindi datathon',
        caption: 'Zindi Datathon · データ分析',
        speed: 0.75,
      },
      {
        src: '/images/event-pycon-talk.jpg',
        alt: 'Speaker presenting at developer conference stage',
        caption: 'Engineering Talk',
        speed: 1.45,
      },
      {
        src: '/images/anime-cityscape.jpg',
        alt: 'Anime architectural tech cityscape skyline at golden hour without characters',
        caption: 'サイバー都市 · Anime Skyline',
        speed: 0.9,
      },
      {
        src: '/images/journey-cs-campus.jpg',
        alt: 'Computer science research desk with code',
        caption: 'CS Systems Lab',
        speed: 1.1,
      },
      {
        src: '/images/journey-hackathon-build.jpg',
        alt: 'Engineers building prototypes during Nairobi hackathon',
        caption: 'Hackathon Sprint',
        speed: 0.85,
      },
    ],
  },

  about: {
    sectionLabel: '01 — 概要 · About',
    headingLines: [
      'Systems engineering meets',
      'applied machine learning.',
    ],
    paragraphs: [
      'I am Israel Nicodemus, a Software Engineer with a BSc in Computer Science based in Nairobi, Kenya. My work spans resilient full-stack products, interactive WebGL interfaces, and reproducible machine learning pipelines.',
      'Beyond shipping production code, I actively compete on Zindi and Kaggle to solve real-world predictive modeling challenges across geospatial data, fintech risk, and computer vision, while contributing to open-source communities and attending tech gatherings across the region.',
    ],
    highlightKeywords: [
      'Israel Nicodemus',
      'Software Engineer',
      'BSc in Computer Science',
      'Nairobi, Kenya',
      'machine learning',
      'Zindi',
      'Kaggle',
      'open-source',
    ],
  },

  marquees: {
    tickerText: 'CODE · DATA · MACHINE LEARNING · EVENTS · COMMUNITY ·',
    techStack: [
      'Python',
      'TypeScript',
      'React',
      'Next.js',
      'Node.js',
      'PyTorch',
      'Scikit-learn',
      'LightGBM',
      'Three.js',
      'GSAP',
      'PostgreSQL',
      'Docker',
      'Tailwind CSS',
    ],
  },

  stats: {
    sectionLabel: '02 — 実績 · Proof',
    headingLines: ['Measured in shipped', 'code and field hours.'],
    items: [
      { id: 'zindi', label: 'Zindi Competitions', value: 14, suffix: '+' },
      { id: 'kaggle', label: 'Kaggle Competitions', value: 9, suffix: '+' },
      { id: 'repos', label: 'GitHub Repositories', value: 28, suffix: '+' },
      { id: 'events', label: 'Events Attended', value: 12, suffix: '' },
    ],
  },

  /**
   * EVENTS DATA — Replace placeholder coverImage & photos[] paths with your
   * real Instagram photos placed inside /public/images/.
   */
  events: [
    {
      id: 'evt-nairobi-ai-summit',
      title: 'Nairobi AI & Systems Summit',
      place: 'Nairobi, Kenya',
      date: 'Oct 2026',
      category: 'Conference',
      coverImage: '/images/event-nairobi-summit.jpg',
      photos: [
        '/images/event-nairobi-summit.jpg',
        '/images/event-pycon-talk.jpg',
        '/images/event-builder-meetup.jpg',
      ],
      description:
        'Full-day engineering summit exploring edge inference, resilient cloud architectures, and East African developer ecosystems.',
    },
    {
      id: 'evt-zindi-umojahack',
      title: 'UmojaHack & Zindi Nairobi Datathon',
      place: 'Nairobi, Kenya',
      date: 'Aug 2026',
      category: 'Datathon',
      coverImage: '/images/event-zindi-datathon.jpg',
      photos: [
        '/images/event-zindi-datathon.jpg',
        '/images/journey-hackathon-build.jpg',
        '/images/journey-cs-campus.jpg',
      ],
      description:
        '24-hour machine learning sprint building tabular gradient-boosted ensembles and spatial feature pipelines with local data scientists.',
    },
    {
      id: 'evt-pycon-ke',
      title: 'PyCon Kenya Engineering Track',
      place: 'Nairobi, Kenya',
      date: 'Jul 2026',
      category: 'Conference',
      coverImage: '/images/event-pycon-talk.jpg',
      photos: [
        '/images/event-pycon-talk.jpg',
        '/images/event-nairobi-summit.jpg',
        '/images/event-zindi-datathon.jpg',
      ],
      description:
        'Technical talks on fast Python data pipelines, asynchronous APIs, and reproducible experiment tracking.',
    },
    {
      id: 'evt-midnight-build',
      title: 'East Africa Protocol Hackathon',
      place: 'Kigali, Rwanda',
      date: 'May 2026',
      category: 'Hackathon',
      coverImage: '/images/journey-hackathon-build.jpg',
      photos: [
        '/images/journey-hackathon-build.jpg',
        '/images/event-builder-meetup.jpg',
        '/images/journey-cs-campus.jpg',
      ],
      description:
        'Cross-border builder sprint focused on decentralized identity verification and low-bandwidth mobile tooling.',
    },
    {
      id: 'evt-nairobi-builders',
      title: 'Nairobi Builders & ML Circle',
      place: 'Westlands, Nairobi',
      date: 'Mar 2026',
      category: 'Meetup',
      coverImage: '/images/event-builder-meetup.jpg',
      photos: [
        '/images/event-builder-meetup.jpg',
        '/images/event-nairobi-summit.jpg',
      ],
      description:
        'Evening lightning demos and post-talk engineering conversations with founders, researchers, and Kaggle competitors.',
    },
    {
      id: 'evt-cs-research-symposium',
      title: 'CS Systems & Research Symposium',
      place: 'Nairobi, Kenya',
      date: 'Jan 2026',
      category: 'Symposium',
      coverImage: '/images/journey-cs-campus.jpg',
      photos: [
        '/images/journey-cs-campus.jpg',
        '/images/event-pycon-talk.jpg',
      ],
      description:
        'Applied computer science showcase covering distributed databases, compiler fundamentals, and predictive modeling.',
    },
    {
      id: 'evt-devtools-night',
      title: 'Open Source & DevTools Night',
      place: 'Kilimani, Nairobi',
      date: 'Nov 2025',
      category: 'Meetup',
      coverImage: '/images/event-nairobi-summit.jpg',
      photos: [
        '/images/event-nairobi-summit.jpg',
        '/images/event-builder-meetup.jpg',
      ],
      description:
        'Deep dives into TypeScript tooling, CI automation, and shipping high-frame-rate browser graphics.',
    },
    {
      id: 'evt-ml-bootcamp',
      title: 'Applied ML & Computer Vision Lab',
      place: 'Nairobi, Kenya',
      date: 'Sep 2025',
      category: 'Workshop',
      coverImage: '/images/event-zindi-datathon.jpg',
      photos: [
        '/images/event-zindi-datathon.jpg',
        '/images/journey-cs-campus.jpg',
      ],
      description:
        'Hands-on training session fine-tuning vision backbones and evaluating calibration under distribution shift.',
    },
    {
      id: 'evt-eth-safari',
      title: 'Kenya Builder Summit',
      place: 'Kilifi, Kenya',
      date: 'Aug 2025',
      category: 'Conference',
      coverImage: '/images/event-pycon-talk.jpg',
      photos: [
        '/images/event-pycon-talk.jpg',
        '/images/journey-hackathon-build.jpg',
      ],
      description:
        'Coastal engineering gathering bridging cryptography, open protocols, and regional developer adoption.',
    },
    {
      id: 'evt-data-jam',
      title: 'Civic Data Modeling Jam',
      place: 'Nairobi, Kenya',
      date: 'Jun 2025',
      category: 'Hackathon',
      coverImage: '/images/journey-hackathon-build.jpg',
      photos: [
        '/images/journey-hackathon-build.jpg',
        '/images/event-zindi-datathon.jpg',
      ],
      description:
        'Collaborative modeling sprint translating urban mobility datasets into clean public forecasting APIs.',
    },
    {
      id: 'evt-campus-showcase',
      title: 'BSc CS Capstone Exhibition',
      place: 'Nairobi, Kenya',
      date: 'Apr 2025',
      category: 'Symposium',
      coverImage: '/images/journey-cs-campus.jpg',
      photos: [
        '/images/journey-cs-campus.jpg',
        '/images/event-builder-meetup.jpg',
      ],
      description:
        'Presenting final-year software engineering architecture and machine learning research evaluation.',
    },
    {
      id: 'evt-founders-coffee',
      title: 'Nairobi Systems Coffee & Code',
      place: 'Nairobi, Kenya',
      date: 'Feb 2025',
      category: 'Meetup',
      coverImage: '/images/event-builder-meetup.jpg',
      photos: [
        '/images/event-builder-meetup.jpg',
        '/images/event-nairobi-summit.jpg',
      ],
      description:
        'Morning architecture critiques, code reviews, and technical pairings with engineers across Nairobi.',
    },
  ] satisfies EventItem[],

  fallbackProjects: [
    {
      id: 'proj-zindi-pipeline',
      name: 'tabular-ml-forge',
      description:
        'Modular feature-engineering and cross-validation starter kit built for rapid iteration in Zindi and Kaggle competitions.',
      language: 'Python',
      stars: 24,
      forks: 6,
      url: 'https://github.com/izzytech254',
      topics: ['machine-learning', 'lightgbm', 'zindi', 'kaggle'],
      updatedAt: '2026-10-12',
      previewImage: '/images/event-zindi-datathon.jpg',
      details:
        'Automates stratified k-fold splitting, out-of-fold target encoding, Optuna hyperparameter sweeps, and submission verification checks.',
    },
    {
      id: 'proj-nairobi-pulse',
      name: 'nairobi-transit-telemetry',
      description:
        'Real-time geospatial route aggregator and demand forecasting dashboard built with Next.js, TypeScript, and PostGIS.',
      language: 'TypeScript',
      stars: 19,
      forks: 4,
      url: 'https://github.com/izzytech254',
      topics: ['typescript', 'nextjs', 'geospatial', 'postgis'],
      updatedAt: '2026-09-05',
      previewImage: '/images/event-nairobi-summit.jpg',
      details:
        'Ingests streaming coordinate pings, computes corridor congestion windows, and serves low-latency vector tiles.',
    },
    {
      id: 'proj-vision-inspector',
      name: 'agri-vision-classifier',
      description:
        'Lightweight PyTorch ConvNeXt inference service for crop disease triage on constrained mobile hardware.',
      language: 'Python',
      stars: 16,
      forks: 3,
      url: 'https://github.com/izzytech254',
      topics: ['pytorch', 'computer-vision', 'onnx'],
      updatedAt: '2026-07-21',
      previewImage: '/images/journey-cs-campus.jpg',
      details:
        'Quantizes trained weights to ONNX Runtime for sub-80ms edge predictions with calibrated confidence thresholds.',
    },
    {
      id: 'proj-kinetic-canvas',
      name: 'webgl-spatial-archive',
      description:
        '60fps Three.js and GSAP spatial media engine exploring scroll-driven camera choreography in the browser.',
      language: 'TypeScript',
      stars: 14,
      forks: 2,
      url: 'https://github.com/izzytech254',
      topics: ['threejs', 'react-three-fiber', 'gsap', 'webgl'],
      updatedAt: '2026-06-18',
      previewImage: '/images/journey-hackathon-build.jpg',
      details:
        'Implements GPU-friendly texture streaming, damped pointer parallax, and graceful 2D mobile fallbacks.',
    },
    {
      id: 'proj-api-sentinel',
      name: 'edge-rate-limiter',
      description:
        'Distributed sliding-window rate limiter and request telemetry middleware for Node.js and Redis backends.',
      language: 'TypeScript',
      stars: 11,
      forks: 2,
      url: 'https://github.com/izzytech254',
      topics: ['nodejs', 'redis', 'distributed-systems'],
      updatedAt: '2026-04-09',
      previewImage: '/images/event-pycon-talk.jpg',
      details:
        'Uses atomic Lua scripts in Redis to guarantee consistent burst control across horizontally scaled API workers.',
    },
    {
      id: 'proj-cli-bench',
      name: 'benchmark-runner-cli',
      description:
        'Zero-dependency terminal profiler for comparing Python & Node.js data-parsing throughput and memory ceilings.',
      language: 'Python',
      stars: 9,
      forks: 1,
      url: 'https://github.com/izzytech254',
      topics: ['cli', 'performance', 'benchmarking'],
      updatedAt: '2026-02-14',
      previewImage: '/images/event-builder-meetup.jpg',
      details:
        'Outputs reproducible JSON/Markdown latency percentiles (p50, p95, p99) directly into CI pull-request checks.',
    },
  ] satisfies ProjectItem[],

  journey: {
    sectionLabel: '05 — 経歴 · Journey',
    headingLines: ['From foundations to', 'shipped systems.'],
    milestones: [
      {
        id: 'ms-bsc',
        period: '2021 — 2025',
        title: 'BSc Computer Science',
        subtitle: 'Foundations & Algorithms · Nairobi, Kenya',
        description:
          'Completed core coursework in algorithms, operating systems, computer networks, and machine learning while building campus developer tools.',
        image: '/images/journey-cs-campus.jpg',
        tag: 'Education',
      },
      {
        id: 'ms-first-builds',
        period: '2023',
        title: 'Full-Stack Web Systems',
        subtitle: 'React, Node.js & Production APIs',
        description:
          'Started shipping real-world web applications and backend APIs, focusing on clean TypeScript architecture, database modeling, and responsive UI.',
        image: '/images/journey-hackathon-build.jpg',
        tag: 'Engineering',
      },
      {
        id: 'ms-zindi',
        period: '2024',
        title: 'Zindi Africa Competitions',
        subtitle: 'Applied ML Across African Datasets',
        description:
          'Entered competitive machine learning on Zindi, tackling financial inclusion scoring, air-quality forecasting, and crop yield modeling.',
        image: '/images/event-zindi-datathon.jpg',
        tag: 'Machine Learning',
      },
      {
        id: 'ms-kaggle',
        period: '2025',
        title: 'Kaggle Benchmarks & Ensembles',
        subtitle: 'Tabular, NLP & Vision Pipelines',
        description:
          'Expanded into global Kaggle tracks—refining gradient-boosted tree ensembles, cross-validation discipline, and error analysis.',
        image: '/images/event-pycon-talk.jpg',
        tag: 'Competitions',
      },
      {
        id: 'ms-community',
        period: '2025 — Present',
        title: 'Tech Events & Builder Community',
        subtitle: 'Nairobi · East Africa Summits',
        description:
          'Actively participating in hackathons, Python conferences, and builder circles—connecting research ideas with real engineering teams.',
        image: '/images/event-nairobi-summit.jpg',
        tag: 'Community',
      },
    ] satisfies JourneyMilestone[],
  },

  competitions: {
    sectionLabel: '06 — 競技 · Competitions',
    headingLines: ['Zindi & Kaggle', 'modeling tracks.'],
    items: [
      {
        id: 'comp-zindi-air',
        platform: 'Zindi',
        title: 'Urban Air Quality Forecasting Challenge',
        rank: 'Top 8%',
        metric: 'RMSE 14.22',
        domain: 'Time-Series · Geospatial',
        year: '2026',
        stack: ['LightGBM', 'CatBoost', 'Lag Features', 'Spatial Clustering'],
        summary:
          'Engineered multi-horizon meteorological lag interactions and sensor-drift calibration across East African monitoring stations.',
        url: 'https://zindi.africa',
      },
      {
        id: 'comp-kaggle-tabular',
        platform: 'Kaggle',
        title: 'Credit Risk & Default Calibration Track',
        rank: 'Top 10%',
        metric: 'ROC-AUC 0.894',
        domain: 'Tabular · FinTech',
        year: '2026',
        stack: ['XGBoost', 'Out-of-Fold Stacking', 'Optuna'],
        summary:
          'Built leak-free 10-fold stratified ensembles combining gradient boosted trees with regularized neural tabular heads.',
        url: 'https://www.kaggle.com',
      },
      {
        id: 'comp-zindi-agri',
        platform: 'Zindi',
        title: 'Smallholder Crop Yield Prediction',
        rank: 'Top 12%',
        metric: 'MAE 0.318',
        domain: 'Satellite Imagery · Tabular',
        year: '2025',
        stack: ['PyTorch', 'NDVI Bands', 'Random Forest'],
        summary:
          'Fused multi-spectral Sentinel-2 vegetation indices with rainfall anomalies to forecast seasonal harvest outputs.',
        url: 'https://zindi.africa',
      },
      {
        id: 'comp-kaggle-cv',
        platform: 'Kaggle',
        title: 'Plant Pathology Vision Classification',
        rank: 'Top 14%',
        metric: 'Macro F1 0.912',
        domain: 'Computer Vision',
        year: '2025',
        stack: ['PyTorch', 'ConvNeXt-Small', 'MixUp', 'TTA'],
        summary:
          'Applied progressive resizing, cosine annealing, and test-time augmentation to stabilize predictions under field lighting variance.',
        url: 'https://www.kaggle.com',
      },
      {
        id: 'comp-zindi-energy',
        platform: 'Zindi',
        title: 'Off-Grid Solar Load Prediction',
        rank: 'Top 15%',
        metric: 'RMSE 0.087',
        domain: 'Energy · Forecasting',
        year: '2025',
        stack: ['Python', 'CatBoost', 'Cyclical Encodings'],
        summary:
          'Modeled household microgrid demand spikes using Fourier time encodings and weather-station interpolation.',
        url: 'https://zindi.africa',
      },
    ] satisfies CompetitionItem[],
  },

  skills: {
    sectionLabel: '07 — 技術 · Capabilities',
    headingLines: ['Interactive stack', 'and core tooling.'],
    items: [
      { id: 'sk-python', name: 'Python', category: 'Languages', level: 'Primary' },
      { id: 'sk-ts', name: 'TypeScript', category: 'Languages', level: 'Primary' },
      { id: 'sk-js', name: 'JavaScript', category: 'Languages', level: 'Primary' },
      { id: 'sk-sql', name: 'SQL', category: 'Languages', level: 'Proficient' },
      { id: 'sk-pytorch', name: 'PyTorch', category: 'ML & Data', level: 'Core' },
      { id: 'sk-lgbm', name: 'LightGBM', category: 'ML & Data', level: 'Core' },
      { id: 'sk-sklearn', name: 'Scikit-learn', category: 'ML & Data', level: 'Core' },
      { id: 'sk-pandas', name: 'Pandas / Polars', category: 'ML & Data', level: 'Core' },
      { id: 'sk-cv', name: 'Computer Vision', category: 'ML & Data', level: 'Applied' },
      { id: 'sk-react', name: 'React / Next.js', category: 'Frontend & Motion', level: 'Primary' },
      { id: 'sk-three', name: 'Three.js / R3F', category: 'Frontend & Motion', level: 'Interactive' },
      { id: 'sk-gsap', name: 'GSAP & ScrollTrigger', category: 'Frontend & Motion', level: 'Motion' },
      { id: 'sk-fm', name: 'Framer Motion', category: 'Frontend & Motion', level: 'Motion' },
      { id: 'sk-tailwind', name: 'Tailwind CSS', category: 'Frontend & Motion', level: 'Primary' },
      { id: 'sk-node', name: 'Node.js', category: 'Backend & Ops', level: 'Primary' },
      { id: 'sk-pg', name: 'PostgreSQL', category: 'Backend & Ops', level: 'Core' },
      { id: 'sk-docker', name: 'Docker', category: 'Backend & Ops', level: 'Core' },
      { id: 'sk-git', name: 'Git / GitHub CI', category: 'Backend & Ops', level: 'Core' },
    ] satisfies SkillItem[],
  },

  faqs: {
    sectionLabel: '08 — 質問 · FAQ',
    headingLines: ['Common questions', 'before we collaborate.'],
    items: [
      {
        id: 'faq-roles',
        question: 'What roles or collaborations are you open to right now?',
        answer:
          'I am open to Software Engineering, Full-Stack Product Engineering, and Applied Machine Learning roles in Nairobi or remote globally, as well as focused hackathon or research collaborations.',
      },
      {
        id: 'faq-stack',
        question: 'What is your day-to-day engineering and ML stack?',
        answer:
          'On the product side I work primarily in TypeScript, React/Next.js, Node.js, PostgreSQL, and motion libraries (GSAP, Three.js, Framer Motion). For machine learning and Zindi/Kaggle tracks I build in Python with PyTorch, LightGBM, CatBoost, and Scikit-learn.',
      },
      {
        id: 'faq-competitions',
        question: 'How has competing on Zindi and Kaggle shaped your engineering?',
        answer:
          'Competitive ML forces rigorous validation discipline—detecting data leakage early, building reproducible feature pipelines, optimizing runtime memory, and benchmarking every change against measurable holdout metrics.',
      },
      {
        id: 'faq-events',
        question: 'Where do the photos in the 3D fly-through archive come from?',
        answer:
          'They showcase tech conferences, datathons, hackathons, and developer meetups I attend and document on Instagram (@izzytech254). All image paths live in a single data file so new events can be dropped straight into /public/images.',
      },
    ] satisfies FaqItem[],
  },

  contact: {
    sectionLabel: '09 — お問い合わせ · Contact',
    headline: "Let's work together",
    subcopy:
      'Building a product, shipping an interactive web experience, or tackling a tough machine learning problem? Reach out anytime.',
    ctaLabel: 'Send an Email',
    setupImage: '/images/anime-coding-desk.jpg',
    setupAlt:
      'Twilight anime dual-monitor software engineering desk overlooking futuristic skyline',
    setupCaption: '深夜の開発環境 · NIGHT CODING SETUP',
    footerWordmark: 'ISRAEL NICODEMUS',
  },
};
