import portfolio1 from '../assets/portfolio1.png';
import portfolio2 from '../assets/portfolio2.png';
import portfolio3 from '../assets/portfolio3.png';
import profilePicture from '../assets/porfo.jpg';

import luxcrimeHero from '../assets/project-luxcrime.png';
import luxcrimeSub from '../assets/project-luxcrime-2.png';
import bohopannaHero from '../assets/project-bohopanna-banner.png';
import bohopannaSub from '../assets/project-bohopanna-banner2.png';
import bohopannaCatalog from '../assets/project-bohopanna.png';
import gentlyHero from '../assets/project-gently.jpg';
import gentlySub from '../assets/project-gently-2.jpg';
import hmnsHero from '../assets/project-hmns-banner.png';
import hmnsSub from '../assets/project-hmns-banner2.png';
import hmnsProduct from '../assets/project-hmns.png';

export const ProfileInfo = {
  name: 'Ahmad Fahlepi',
  shortName: 'Fahlepi',
  wordmark: 'FAHLEPI',
  roles: 'Web Developer',
  roleDetail: 'Web Developer (Shopify & Front-End)',
  headline: 'Building Digital Experiences Through Code & Creativity.',
  availability: 'Web Developer @ Boleh Dicoba Digital • Open for Projects',
  shortAvailability: 'Available for Collaboration',
  location: 'Bandung, Jawa Barat, Indonesia',
  address: 'Jalan Ahmad Yani, Bandung, Jawa Barat, Indonesia',
  education: 'S1 Information Systems (Ongoing) & D3 Computer Technology',
  email: 'ahmadpahlevi16@gmail.com',
  whatsapp: '083164391815',
  whatsappLink: 'https://wa.me/6283164391815',
  avatar: profilePicture,
  socials: {
    linkedin: 'https://www.linkedin.com/in/ahmad-fahlepi-4a82a428a/',
    github: 'https://github.com/lepleplep01',
    instagram: 'https://www.instagram.com/inilepi_/',
    facebook: 'https://www.facebook.com/ahmadpahlevi22/?locale=id_ID',
  },
  heroSummary:
    'Web Developer at Boleh Dicoba Digital (Bandung) building high-traffic Shopify e-commerce storefronts — including Luxcrime, Bohopanna, Gently, and HMNS — alongside responsive Front-End web applications in HTML, CSS, JavaScript, and React.js.',
  aboutParagraphs: [
    'I am Ahmad Fahlepi, a Web Developer based in Bandung, Jawa Barat, currently working full-time on-site at Boleh Dicoba Digital (BDD). My primary focus is front-end and Shopify e-commerce development — building and customizing storefronts for leading Indonesian brands including Luxcrime, Bohopanna, Gently, and HMNS.',
    'Before transitioning full-time into agency web engineering, I worked for 1 year and 7 months at TransTRACK as a GPS & Fleet Safety Technician, including on-site mining assignments supporting PT Sapta Indra Sejati (SIS) where I installed and commissioned DMS, ADAS, indoor, and outdoor safety cameras across heavy hauling and mining units.',
    'Holding an Associate Degree (D3) in Computer Technology from Telkom University and currently pursuing a Bachelor’s Degree in Information Systems at Universitas Terbuka, I bring strong analytical troubleshooting, clean front-end craftsmanship, and real-world engineering reliability to every project.',
  ],
  highlights: [
    {
      label: 'Current Role',
      value: 'Boleh Dicoba Digital',
      sub: 'Web Developer • Full-Time (Bandung)',
    },
    {
      label: 'Featured Brands',
      value: 'Luxcrime, HMNS, Gently',
      sub: '& Bohopanna Shopify Storefronts',
    },
    {
      label: 'Previous Field Exp.',
      value: 'TransTRACK (1 yr 7 mos)',
      sub: 'GPS, DMS & ADAS Mining Safety',
    },
  ],
};

export const EducationList = [
  {
    id: 'edu-1',
    period: 'Ongoing',
    degree: 'Bachelor of Information Systems (Sistem Informasi)',
    institution: 'Universitas Terbuka',
    status: 'Currently Enrolled',
  },
  {
    id: 'edu-2',
    period: 'Graduated 2024',
    degree: 'Associate Degree (D3) in Computer Technology (Teknologi Komputer)',
    institution: 'Telkom University',
    status: 'Bandung, Indonesia',
  },
];

export const SkillCategories = [
  {
    id: 'all',
    label: 'All Capabilities',
  },
  {
    id: 'shopify',
    label: 'Shopify Development',
  },
  {
    id: 'frontend',
    label: 'Front-End & Web',
  },
  {
    id: 'tools-it',
    label: 'GPS, DMS/ADAS & IT',
  },
];

export const SkillsList = [
  // Shopify
  {
    name: 'Shopify Theme Development',
    category: 'shopify',
    tag: 'Shopify',
    description: 'End-to-end custom theme development and storefront optimization for major DTC brands.',
    iconKey: 'shopify',
  },
  {
    name: 'Shopify Liquid',
    category: 'shopify',
    tag: 'Templating',
    description: 'Dynamic Liquid logic, loops, product/collection rendering, and custom schema blocks.',
    iconKey: 'liquid',
  },
  {
    name: 'Dawn Theme Architecture',
    category: 'shopify',
    tag: 'OS 2.0 Base',
    description: 'Customizing and extending Shopify’s Dawn Online Store 2.0 reference architecture.',
    iconKey: 'theme',
  },
  {
    name: 'Custom Sections, Snippets & Templates',
    category: 'shopify',
    tag: 'Modular UI',
    description: 'Reusable schema-driven sections, modular snippets, and custom JSON templates.',
    iconKey: 'sections',
  },
  {
    name: 'E-Commerce Storefront Flows',
    category: 'shopify',
    tag: 'Conversion',
    description: 'Integrating product pages, shade/variant pickers, collections, cart, and checkout flows.',
    iconKey: 'os2',
  },

  // Front-End & Web
  {
    name: 'HTML5 & CSS3',
    category: 'frontend',
    tag: 'Core Web',
    description: 'Semantic markup, modern CSS Grid/Flexbox, and cross-browser responsive layouts.',
    iconKey: 'html',
  },
  {
    name: 'JavaScript (ES6+)',
    category: 'frontend',
    tag: 'Language',
    description: 'Interactive storefront behavior, asynchronous logic, and DOM manipulation.',
    iconKey: 'js',
  },
  {
    name: 'React.js',
    category: 'frontend',
    tag: 'Front-End',
    description: 'Component-based web apps, Role-Based Access Control (SRBAC), CRUD & dashboards.',
    iconKey: 'react',
  },
  {
    name: 'Responsive Web Design',
    category: 'frontend',
    tag: 'Multi-Device',
    description: 'Pixel-accurate responsive layouts across desktop, tablet, and mobile viewports.',
    iconKey: 'tailwind',
  },
  {
    name: 'PHP, Laravel & MySQL',
    category: 'frontend',
    tag: 'Fullstack Base',
    description: 'MVC web reporting dashboards, relational data structures, and telemetry portals.',
    iconKey: 'laravel',
  },

  // Tools, GPS & Mining Safety Camera Systems
  {
    name: 'Git & Collaborative Workflow',
    category: 'tools-it',
    tag: 'Version Control',
    description: 'Source code management, feature branching, code reviews, and agency team collaboration.',
    iconKey: 'github',
  },
  {
    name: 'REST API Integration',
    category: 'tools-it',
    tag: 'Data Layer',
    description: 'Connecting front-end interfaces with backend endpoints for transactions & charts.',
    iconKey: 'api',
  },
  {
    name: 'DMS & ADAS Mining Safety Cameras',
    category: 'tools-it',
    tag: 'Mining Safety',
    description: 'Indoor/outdoor AI safety camera (DMS, ADAS, MDVR) setup on hauling & mining units.',
    iconKey: 'hardware',
  },
  {
    name: 'GPS Tracking & Fleet Telemetry',
    category: 'tools-it',
    tag: 'GPS Devices',
    description: 'Real-time tracking, geofencing, speed alerts, ignition detection, wiring & commissioning.',
    iconKey: 'network',
  },
];

export const PortfolioList = [
  {
    id: 'luxcrime',
    number: '01',
    visualType: 'image',
    domainLabel: 'luxcrime.com',
    liveUrl: 'https://luxcrime.com',
    title: 'Luxcrime — Official Beauty & Cosmetics Storefront',
    subtitle: 'Boleh Dicoba Digital • Custom Shopify E-Commerce Storefront',
    category: 'Shopify Development • Beauty Brand',
    year: '2026',
    Image: luxcrimeHero,
    gallery: [luxcrimeHero, luxcrimeSub],
    skill: 'Shopify, Liquid, Dawn Theme, HTML5, CSS3, JavaScript, Git',
    technologies: ['Shopify', 'Liquid', 'Dawn Theme', 'JavaScript', 'HTML5 & CSS3', 'Git'],
    summary:
      'High-conversion Shopify e-commerce website for Luxcrime, one of Indonesia’s leading local beauty and cosmetics brands, featuring rich campaign banners, shade selectors, and fast mobile shopping flows.',
    contribution:
      'Developed and customized Shopify Dawn sections, snippets, and templates using Liquid, HTML, CSS, and JavaScript; implemented responsive campaign layouts and optimized product, collection, and cart interactions.',
    highlights: [
      'Built custom schema-driven Shopify sections and promotional hero modules tailored for beauty product launches.',
      'Optimized mobile-first product discovery, variant/shade browsing, and interactive cart drawer flows.',
      'Maintained clean source control with Git branching and performed ongoing UI debugging & storefront optimization.',
    ],
    previewMetrics: [
      { label: 'Client Brand', value: 'Luxcrime Cosmetics' },
      { label: 'Platform', value: 'Shopify OS 2.0 (Dawn)' },
      { label: 'Agency', value: 'Boleh Dicoba Digital' },
    ],
  },
  {
    id: 'hmns',
    number: '02',
    visualType: 'image',
    domainLabel: 'hmnsperfume.com',
    liveUrl: 'https://hmnsperfume.com',
    title: 'HMNS Perfume — Fragrance E-Commerce Experience',
    subtitle: 'Boleh Dicoba Digital • Editorial Shopify Storefront',
    category: 'Shopify Development • Fragrance DTC',
    year: '2026',
    Image: hmnsHero,
    gallery: [hmnsHero, hmnsSub, hmnsProduct],
    skill: 'Shopify, Liquid, Custom Sections, HTML5, CSS3, JavaScript, Git',
    technologies: ['Shopify', 'Liquid', 'Custom Sections', 'JavaScript', 'Responsive UI', 'Git'],
    summary:
      'Editorial direct-to-consumer (DTC) Shopify storefront for HMNS ("Made for Humans"), showcasing signature fragrance launches, storytelling sections, and seamless checkout experiences.',
    contribution:
      'Engineered custom Liquid sections and snippets, refined editorial product storytelling layouts across desktop and mobile, and integrated smooth collection-to-checkout e-commerce journeys.',
    highlights: [
      'Translated luxury editorial layouts into responsive Shopify Liquid sections and modular templates.',
      'Enhanced product detail pages (PDP), fragrance collection filtering, and cart/checkout user experience.',
      'Conducted cross-device QA, theme debugging, and storefront performance tuning with the BDD team.',
    ],
    previewMetrics: [
      { label: 'Client Brand', value: 'HMNS Perfume' },
      { label: 'Platform', value: 'Shopify Storefront' },
      { label: 'Agency', value: 'Boleh Dicoba Digital' },
    ],
  },
  {
    id: 'bohopanna',
    number: '03',
    visualType: 'image',
    domainLabel: 'bohopanna.com',
    liveUrl: 'https://bohopanna.com',
    title: 'Bohopanna — Kids & Baby Apparel Storefront',
    subtitle: 'Boleh Dicoba Digital • High-Catalog Shopify Theme Engineering',
    category: 'Shopify Development • Fashion & Kids Apparel',
    year: '2026',
    Image: bohopannaHero,
    gallery: [bohopannaHero, bohopannaSub, bohopannaCatalog],
    skill: 'Shopify, Liquid, Dawn Theme, HTML5, CSS3, JavaScript, Git',
    technologies: ['Shopify', 'Liquid', 'Dawn Theme', 'HTML5 & CSS3', 'JavaScript', 'Git'],
    summary:
      'Scalable Shopify storefront for Bohopanna, a popular Indonesian baby and kids apparel brand managing high-volume seasonal catalog drops, size variants, and rapid collection browsing.',
    contribution:
      'Customized Shopify theme templates, collection grids, and modular sections to support large apparel catalogs, size/color variant selection, and responsive mobile shopping.',
    highlights: [
      'Structured clean collection and catalog templates capable of handling frequent seasonal apparel drops.',
      'Integrated intuitive variant selection (sizes & colorways) connected smoothly to cart and checkout.',
      'Delivered responsive layouts across desktop, tablet, and smartphone devices.',
    ],
    previewMetrics: [
      { label: 'Client Brand', value: 'Bohopanna' },
      { label: 'Platform', value: 'Shopify OS 2.0' },
      { label: 'Agency', value: 'Boleh Dicoba Digital' },
    ],
  },
  {
    id: 'gently',
    number: '04',
    visualType: 'image',
    domainLabel: 'gently.co.id',
    liveUrl: 'https://gently.co.id',
    title: 'Gently — Baby & Mom Skincare Storefront',
    subtitle: 'Boleh Dicoba Digital • Custom Shopify Theme & Brand Sections',
    category: 'Shopify Development • Baby Care',
    year: '2026',
    Image: gentlyHero,
    gallery: [gentlyHero, gentlySub],
    skill: 'Shopify, Liquid, Dawn Theme, HTML5, CSS3, JavaScript, Git',
    technologies: ['Shopify', 'Liquid', 'Dawn Theme', 'Responsive CSS', 'JavaScript', 'Git'],
    summary:
      'Warm, trustworthy, and conversion-focused Shopify e-commerce website for Gently, highlighting dermatologist-tested baby skincare ingredients, product benefits, and effortless ordering.',
    contribution:
      'Built custom Shopify sections, responsive banner layouts (desktop & mobile adaptive), and product highlight snippets while ensuring smooth cart and checkout integration.',
    highlights: [
      'Implemented adaptive desktop and mobile hero banners alongside ingredient/benefit storytelling blocks.',
      'Customized Dawn-based product, collection, and cart templates aligned with Gently’s brand identity.',
      'Collaborated via Git workflow for iterative client updates, debugging, and storefront polish.',
    ],
    previewMetrics: [
      { label: 'Client Brand', value: 'Gently Indonesia' },
      { label: 'Platform', value: 'Shopify OS 2.0' },
      { label: 'Agency', value: 'Boleh Dicoba Digital' },
    ],
  },
  {
    id: 'react-srbac',
    number: '05',
    visualType: 'react-preview',
    domainLabel: 'srbac-dashboard.app/analytics',
    title: 'Enterprise Operations & SRBAC Dashboard',
    subtitle: 'React.js Front-End Application — Role-Based CRUD & Analytics',
    category: 'Front-End Engineering • React.js',
    year: '2025',
    Image: null,
    gallery: [],
    skill: 'React.js, JavaScript, REST API Integration, SRBAC, Charting UI, Git',
    technologies: ['React.js', 'REST API', 'SRBAC Auth', 'CRUD Modules', 'Data Charts', 'Git'],
    summary:
      'A structured React.js front-end web application featuring Role-Based Access Control (SRBAC), master data CRUD management, transactional workflows, and API-driven analytical reporting.',
    contribution:
      'Built the front-end architecture in React.js, implemented role-gated navigation and permissions (SRBAC), connected REST APIs for master/transaction modules, and rendered interactive system charts.',
    highlights: [
      'Implemented Role-Based Access Control (SRBAC) to secure routes, views, and operational actions per user role.',
      'Developed end-to-end CRUD master data modules and transactional input workflows.',
      'Integrated RESTful APIs and presented system reports & graphical charts for operational insights.',
    ],
    previewMetrics: [
      { label: 'Framework', value: 'React.js SPA' },
      { label: 'Security', value: 'SRBAC Permissions' },
      { label: 'Data Layer', value: 'REST API + Charts' },
    ],
    repoUrl: 'https://github.com/lepleplep01',
  },
  {
    id: 'bms-telemetry',
    number: '06',
    visualType: 'image',
    domainLabel: 'bms-telemetry.app/dashboard',
    title: 'Battery Management System (BMS) Reporting',
    subtitle: 'Telkom University Final Project — Real-Time Battery Telemetry & Charts',
    category: 'Fullstack Web App • IoT Telemetry',
    year: '2024',
    Image: portfolio2,
    gallery: [portfolio2, portfolio3, portfolio1],
    skill: 'Laravel, PHP, JavaScript, Bootstrap, HTML5, CSS3, MySQL',
    technologies: ['Laravel', 'PHP', 'JavaScript', 'Bootstrap', 'MySQL', 'Charting UI'],
    summary:
      'A web-based Battery Management System (BMS) monitoring platform engineered to track real-time battery pack Voltage, Current, State of Charge (SoC %), and historical sensor curves.',
    contribution:
      'Designed and built the complete Laravel MVC web application, including real-time telemetry KPI cards, multi-channel sensor area charts, and operator profile management.',
    highlights: [
      'Live telemetry dashboard displaying real-time Voltage (4V), Current (22,273mA), and State of Charge (90%).',
      'Synchronized time-series graphical reporting for Sensor Voltage, Current fluctuations, and SoC stability.',
      'Operator identity & profile management portal with Overview, Edit Profile, and Settings tabs.',
    ],
    repoUrl: 'https://github.com/lepleplep01',
  },
];

export const ExperienceList = [
  {
    id: 'exp-bdd',
    period: 'May 2026 — Present',
    role: 'Web Developer',
    company: 'Boleh Dicoba Digital (PT Boleh Dicoba Digital)',
    type: 'Full-Time • On-Site',
    location: 'Bandung, Jawa Barat, Indonesia',
    description:
      'Front-end & Shopify Web Developer building, customizing, and optimizing high-traffic e-commerce storefronts for prominent Indonesian DTC brands including Luxcrime, Bohopanna, Gently, and HMNS.',
    responsibilities: [
      'Deliver front-end and custom Shopify theme development for major brand storefronts including Luxcrime, Bohopanna, Gently, and HMNS.',
      'Develop and customize modular Dawn-based sections, snippets, and JSON templates using Liquid, HTML, CSS, JavaScript, and React.',
      'Implement responsive, pixel-accurate storefront interfaces across desktop, tablet, and mobile devices.',
      'Integrate core e-commerce features across product pages, collections, cart drawers, and checkout flows.',
      'Manage source code via Git branching workflows, collaborate with cross-functional teams, and perform continuous theme debugging & optimization.',
    ],
    technologies: [
      'Shopify',
      'Liquid',
      'Dawn Theme',
      'HTML5 & CSS3',
      'JavaScript',
      'React',
      'Git',
    ],
  },
  {
    id: 'exp-transtrack',
    period: 'Nov 2024 — May 2026',
    role: 'Technician (GPS & Mining Safety Camera Specialist)',
    company: 'TransTRACK (PT Transtrack Indonesia)',
    type: 'Full-Time • 1 yr 7 mos • On-Site & Mining Jobsite',
    location: 'Bandung, Jawa Barat & Site Assignment at PT Sapta Indra Sejati (SIS)',
    description:
      'Worked as a GPS Tracking & Fleet Safety Technician handling end-to-end vehicle telemetry installations, including dedicated on-site mining assignments supporting PT Sapta Indra Sejati (SIS) as a Safety Camera Technician for heavy hauling and mining units.',
    responsibilities: [
      'Assigned on-site to mining operations supporting PT Sapta Indra Sejati (SIS) as Safety Camera Technician across heavy hauling and mining fleet units.',
      'Installed, calibrated, and commissioned AI Safety Camera systems — including DMS (Driver Monitoring System), ADAS (Advanced Driver Assistance Systems), indoor cabin cameras, and outdoor rugged cameras (Howen MDVR) for fatigue and collision/distraction monitoring.',
      'Installed and configured vehicle GPS tracking devices, MDVR storage, power systems, and industrial-grade automotive wiring.',
      'Configured fleet tracking telemetry features: real-time GPS tracking, geofencing, speed alerts, ignition detection, and history playback.',
      'Executed field testing, commissioning, hardware/software troubleshooting, and collaborated with the IT team for device data validation and user monitoring support.',
    ],
    technologies: [
      'GPS Devices & Tracking',
      'DMS & ADAS Safety Cameras',
      'Indoor & Outdoor MDVR (Howen)',
      'Hauling & Mining Units',
      'Commissioning & Troubleshooting',
      'Fleet Telemetry',
    ],
  },
  {
    id: 'exp-bms',
    period: '2023 — 2024',
    role: 'Laravel Web Developer',
    company: 'Final Course Project — Telkom University',
    type: 'Academic Engineering Project',
    location: 'Bandung, Jawa Barat, Indonesia',
    description:
      'Engineered a web-based Battery Management System (BMS) Reporting platform to monitor, log, and visualize real-time battery health parameters through an interactive web dashboard.',
    responsibilities: [
      'Built responsive dashboard views monitoring battery Voltage, Current, and State of Charge (SoC).',
      'Implemented multi-channel sensor trend charts and operator profile management modules.',
      'Structured relational MySQL tables and MVC routing using PHP, Laravel, and Bootstrap.',
    ],
    technologies: ['Laravel', 'PHP', 'JavaScript', 'Bootstrap', 'MySQL'],
  },
  {
    id: 'exp-quadra',
    period: '2023 — 2024',
    role: 'Internship Staff Accounting',
    company: 'LLC Quadra Karya Santosa',
    type: 'Corporate Internship',
    location: 'Indonesia',
    description:
      'Supported daily financial transaction recording, ledger verification, and structured administrative reporting workflows.',
    responsibilities: [
      'Recorded daily financial transactions and maintained organized administrative documentation.',
      'Assisted in compiling periodic financial reports with high attention to data accuracy.',
    ],
    technologies: ['Transaction Recording', 'Financial Reporting', 'Administration'],
  },
];
