export const profile = {
  name: 'Pragyan Shah',
  chineseTitle: '普拉吉安 · 天工匠心',
  realmTitle: 'Full-Stack · 3D · Embedded Developer',
  location: 'Gujarat, India',
  institution: 'Government Polytechnic, Palanpur (GTU)',
  email: 'pragyanshah3343@gmail.com',
  github: 'https://github.com/pragyanshah',
  linkedin: 'https://www.linkedin.com/in/red-crimson-9aab74419',
  resumeUrl: '/Pragyan_Shah_Resume.pdf',
  summary:
    'Diploma student at Government Polytechnic, Palanpur, with hands-on experience in full-stack web development and embedded systems. Comfortable taking an idea from design to a live, working product, including the database, login security and hosting. Learns new tools quickly, enjoys solving practical problems, and cares about work that is clean and easy to use.',
  medallions: [
    { label: 'Discipline', value: 'Full-Stack & Embedded', seal: '道' },
    { label: 'Academic', value: 'Diploma IT · Sem 6', seal: '学' },
    { label: 'Standing', value: 'CPI 7.79 / 10.0', seal: '印' },
    { label: 'Honor', value: 'BizThon 2026 Top 10', seal: '赏' },
  ],
};

export const projects = [
  {
    id: 'rocketforge-3d',
    rank: 'Artifact I',
    cnNumeral: '壹',
    realmTag: '3D Illusion · 幻境星穹',
    title: 'RocketForge 3D',
    subtitle: 'Interactive 3D Rocket Design & Telemetry App',
    scope: 'Solo Project',
    summary:
      'An interactive 3D rocket engineering studio where builders assemble rockets from modular components, inspect live Center of Gravity and stability telemetry, trigger code-synthesized engine test fires, and track launch-to-orbit altitude.',
    stack: ['JavaScript', 'React', 'Three.js', 'Vite', 'Node.js', 'Express', 'JWT', 'bcrypt'],
    github: 'https://github.com/pragyanshah/RocketForge-3D',
    liveDemo: 'https://rocket-forge-3-d-git-main-pragyanshah3343-6123.vercel.app/',
    pipeline: [
      '7 Parts · 12 Materials · 25 Motors',
      'Three.js 360° & X-Ray Viewport',
      'CoG / CoP Stability Telemetry',
      'JWT + bcrypt Auth & 4K Export',
    ],
    highlights: [
      'Built a web app where users design 3D rockets from 7 component types, 12 materials and 25 motors, or load presets like Falcon 9 and Saturn V with live Center of Gravity, Center of Pressure and stability readings.',
      'Added 3D viewing tools: 360° rotation, 5 camera angles, an exploded-view slider, X-ray and wireframe modes, an engine test-fire animation with sound generated in code, and 4K PNG export.',
      'Built the login with JWT and bcrypt plus a one-click demo login, a learning section with XP and ranks, and a launch-to-orbit altitude tracker.',
    ],
  },
  {
    id: 'rajshree-electronics',
    rank: 'Artifact II',
    cnNumeral: '弐',
    realmTag: 'Web Alchemy · 商业灵枢',
    title: 'Rajshree Electronics',
    subtitle: 'Full-Stack Online Store & Admin Vault, Mehsana',
    scope: 'Live Storefront',
    summary:
      'A complete full-stack electronics storefront and protected owner admin portal deployed on Render with a Neon PostgreSQL database and Cloudinary media pipeline.',
    stack: ['JavaScript', 'HTML', 'CSS', 'Node.js', 'Express', 'PostgreSQL', 'Cloudinary'],
    github: 'https://github.com/pragyanshah/rajshree-web-',
    liveDemo: 'https://zavyron.in/',
    pipeline: [
      'Search, Price/Brand Filters & Cart',
      'WhatsApp Direct Order Links',
      'Express REST API + Rate Limiting',
      'Neon PostgreSQL & Cloudinary',
    ],
    highlights: [
      'Built and deployed a full-stack online store for an electronics shop, with product search, filters by price, brand and rating, a cart saved in the browser, and WhatsApp order links.',
      'Made an admin panel with secure login where the owner can add, edit and delete products, upload images, bulk-import products from CSV, and change the password.',
      'Stored products in PostgreSQL and built the REST API with Express, protecting the admin area with bcrypt password hashing, session login, and rate limiting.',
    ],
  },
  {
    id: 'smart-attendance-system',
    rank: 'Artifact III',
    cnNumeral: '参',
    realmTag: 'Hardware Forging · 玄铁造物',
    title: 'Smart Attendance System',
    subtitle: 'ESP32 Optical Fingerprint Terminal & Local Web Dashboard',
    scope: 'Solo Hardware + Firmware',
    summary:
      'An autonomous biometric attendance system running on real ESP32 hardware wired to an R307S fingerprint sensor over UART, serving an interactive web dashboard directly from the board without needing the cloud.',
    stack: ['C/C++ (Arduino)', 'ESP32', 'R307S Sensor', 'UART', 'LittleFS', 'HTML/CSS/JS', 'Apps Script'],
    github: 'https://github.com/pragyanshah/SMART-ATTENDANCE-SYSTEM',
    liveDemo: null,
    pipeline: [
      'R307S Sensor (UART Hardware)',
      'ESP32 C++ Firmware + LittleFS',
      'Local Wi-Fi / Hotspot Dashboard',
      'CSV Export & Google Sheets Sync',
    ],
    highlights: [
      'Connected an R307S fingerprint sensor to an ESP32 board over UART and tested fingerprint enrollment and matching on real hardware.',
      'Wrote firmware and a web dashboard that runs on the ESP32 over Wi-Fi or its own hotspot with no cloud needed—teachers can enroll students from the browser, filter the roster, mark attendance by hand, and see live scan alerts.',
      'Stored student and attendance data in the board’s flash memory (LittleFS), added Excel-ready CSV export, and built optional logging to Google Sheets through Apps Script.',
    ],
  },
];

export const masteryPillars = [
  {
    id: 'web-alchemy',
    cnTitle: '网页炼丹',
    title: 'Web Alchemy',
    subtitle: 'Backend, Security & Relational Data',
    realmLevel: 'Mastery · 90%',
    levelPercent: 90,
    accent: 'jade',
    description:
      'Designing REST APIs, database schemas, and hardened authentication flows from scratch.',
    skills: ['Node.js', 'Express', 'REST APIs', 'PostgreSQL', 'SQL', 'JWT Auth', 'Session & bcrypt', 'Rate Limiting'],
  },
  {
    id: '3d-illusion',
    cnTitle: '幻境造形',
    title: '3D Illusion',
    subtitle: 'Frontend Interfaces & Interactive 3D',
    realmLevel: 'Mastery · 88%',
    levelPercent: 88,
    accent: 'gold',
    description:
      'Crafting responsive user interfaces and real-time 3D WebGL experiences in the browser.',
    skills: ['React', 'Three.js', 'Vite', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'hardware-forging',
    cnTitle: '玄铁锻造',
    title: 'Hardware Forging',
    subtitle: 'Microcontrollers, Sensors & Firmware',
    realmLevel: 'Mastery · 85%',
    levelPercent: 85,
    accent: 'vermilion',
    description:
      'Bridging physical sensors and flash storage with lightweight local web dashboards.',
    skills: ['ESP32', 'C / C++ (Arduino)', 'R307S Fingerprint Sensor', 'UART Protocol', 'LittleFS Flash'],
  },
  {
    id: 'arcane-tools',
    cnTitle: '万法归宗',
    title: 'Languages, Cloud & AI Craft',
    subtitle: 'Core Languages, Deployment & AI Workflows',
    realmLevel: 'Mastery · 86%',
    levelPercent: 86,
    accent: 'jade',
    description:
      'Shipping production apps smoothly across cloud hosts and modern AI-assisted engineering tools.',
    skills: [
      'Python',
      'Git & GitHub',
      'Vercel',
      'Render',
      'Neon & Cloudinary',
      'Google Apps Script',
      'ChatGPT · Claude · Google Antigravity',
    ],
  },
];

export const education = {
  degree: 'Diploma in Information Technology',
  school: 'Government Polytechnic, Palanpur (GTU)',
  period: '2024 – 2027 (Expected)',
  cpi: 'CPI: 7.79 / 10.0',
  status: 'Currently in Semester 6 (through Semester 4; Semester 5 result pending)',
};

export const honorSeals = [
  {
    id: 'bizthon',
    sealChar: '十强',
    sealLabel: 'IMPERIAL SEAL · TOP 10',
    title: 'BizThon 2026 — Hackathon',
    organization: 'National Hackathon Selection',
    detail: 'Selected among the Top 10 participating teams for engineering execution and practical product delivery.',
    tone: 'vermilion',
  },
  {
    id: 'outskill',
    sealChar: '天工',
    sealLabel: 'JADE SEAL · CERTIFIED',
    title: 'Generative AI Mastermind',
    organization: 'Outskill — Certificate of Completion',
    detail: 'Completed intensive training in applied generative AI workflows for coding, debugging, and rapid prototyping.',
    tone: 'gold',
  },
];
