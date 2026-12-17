export const profile = {
  name: 'Pragyan Shah',
  initials: 'PS',
  role: 'Full-Stack Web & Embedded Developer',
  availability: 'Open to Web / Full-Stack Development Internships',
  location: 'Palanpur, Gujarat, India',
  institution: 'Government Polytechnic, Palanpur (GTU)',
  phone: '+91 7016767368',
  phoneHref: 'tel:+917016767368',
  email: 'pragyanshah3343@gmail.com',
  github: 'https://github.com/pragyanshah',
  linkedin: 'https://www.linkedin.com/in/red-crimson-9aab74419',
  portfolioUrl: 'https://pragyan-portfolio-6ray.vercel.app/',
  resumeUrl: '/Pragyan_Shah_Resume.pdf',
  summary:
    'Diploma (IT) student at Government Polytechnic, Palanpur, who builds and deploys complete web applications — from the database and secure login to live hosting. Built 3 projects, including an online store for a real electronics shop, and was part of a Top 10 team at BizThon 2026. Hands-on with React, Node.js, PostgreSQL and AI tools. Looking for a web / full-stack development internship.',
  metrics: [
    { label: 'Shipped Builds', value: '3 Projects' },
    { label: 'Diploma CPI', value: '7.79 / 10.0' },
    { label: 'Hackathon', value: 'BizThon Top 10' },
    { label: 'Training', value: 'BharatCares & IBM' },
  ],
};

export const projects = [
  {
    id: 'rocketforge-3d',
    index: '01',
    category: 'Interactive 3D · Full-Stack',
    scope: 'Solo Project',
    title: 'RocketForge 3D',
    subtitle: 'Interactive 3D Rocket Design App',
    summary:
      'Web app to design 3D rockets from 7 component types, 12 materials, and 25 motors—or load presets like Falcon 9 and Saturn V—with live Center of Gravity, Center of Pressure, and stability readings.',
    stack: ['React', 'Three.js', 'Vite', 'Node.js', 'Express', 'JavaScript', 'CSS'],
    github: 'https://github.com/pragyanshah/RocketForge-3D',
    liveDemo: 'https://rocket-forge-3-d.vercel.app/',
    architecture: [
      '7 Component Types · 12 Materials · 25 Motors',
      'Three.js 360° Viewport, X-Ray & Exploded View',
      'Code-Generated Engine Audio & 4K PNG Export',
      'JWT + bcrypt Login, XP Ranks & Orbit Tracker',
    ],
    highlights: [
      'Built a web app to design 3D rockets from 7 component types, 12 materials and 25 motors, with presets such as Falcon 9 and Saturn V and live Center of Gravity, Center of Pressure and stability readings.',
      'Added 3D viewing tools: 360° rotation, 5 camera angles, exploded-view slider, X-ray and wireframe modes, engine test-fire animation with code-generated sound, and 4K PNG export.',
      'Implemented secure login (JWT, bcrypt) with one-click demo login, plus a learning section with XP and ranks and a launch-to-orbit altitude tracker.',
    ],
  },
  {
    id: 'rajshree-electronics',
    index: '02',
    category: 'Full-Stack · E-Commerce',
    scope: 'Real Electronics Shop',
    title: 'Rajshree Electronics',
    subtitle: 'Online Store, Mehsana',
    summary:
      'Full-stack store built and deployed for a real electronics shop, featuring product search, price/brand/rating filters, browser-saved cart, WhatsApp order links, and a protected owner admin panel.',
    stack: ['JavaScript', 'HTML', 'CSS', 'Node.js', 'Express', 'PostgreSQL', 'Cloudinary'],
    github: 'https://github.com/pragyanshah/rajshree-web-',
    liveDemo: 'https://zavyron.in/',
    architecture: [
      'Storefront Search, Filters & Browser Cart',
      'WhatsApp Direct Order Links',
      'Admin Panel + CSV Bulk Import & Cloudinary',
      'Express API · Neon PostgreSQL · Rate Limiting',
    ],
    highlights: [
      'Built and deployed a full-stack store for a real electronics shop, with product search, filters by price, brand and rating, a browser-saved cart and WhatsApp order links.',
      'Made an admin panel with secure login where the owner can add, edit and delete products, upload images, bulk-import products from CSV and change the password.',
      'Stored products in PostgreSQL and built the REST API with Express; protected the admin area with bcrypt hashing, session login and rate limiting.',
    ],
  },
  {
    id: 'smart-attendance-system',
    index: '03',
    category: 'Embedded IoT · Hardware',
    scope: 'Solo Project',
    title: 'Smart Attendance System',
    subtitle: 'ESP32 Fingerprint Attendance',
    summary:
      'Hardware-backed biometric attendance terminal wiring an R307S optical fingerprint sensor to an ESP32 over UART, serving an offline Wi-Fi or hotspot web dashboard directly from the board.',
    stack: ['C/C++ (Arduino)', 'ESP32', 'R307S Sensor', 'UART', 'HTML', 'CSS', 'JavaScript', 'Apps Script'],
    github: 'https://github.com/pragyanshah/SMART-ATTENDANCE-SYSTEM',
    liveDemo: null,
    architecture: [
      'R307S Fingerprint Sensor over UART',
      'ESP32 C/C++ Firmware + LittleFS Flash',
      'Zero-Cloud Wi-Fi / Hotspot Web Dashboard',
      'Excel-Ready CSV Export & Google Sheets Sync',
    ],
    highlights: [
      'Connected an R307S fingerprint sensor to an ESP32 over UART and tested enrollment and matching on real hardware.',
      'Wrote the firmware and a web dashboard that runs on the ESP32 over Wi-Fi or its own hotspot with no cloud: teachers enroll students, filter the roster, mark attendance by hand and see live scan alerts.',
      'Stored data in the board’s flash memory (LittleFS), with Excel-ready CSV export and optional logging to Google Sheets through Apps Script.',
    ],
  },
];

export const skillCategories = [
  {
    id: 'languages',
    title: 'Languages',
    items: ['Python', 'JavaScript', 'SQL', 'C++', 'HTML', 'CSS'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: ['React', 'Three.js', 'Vite'],
  },
  {
    id: 'backend',
    title: 'Backend & Database',
    items: ['Node.js', 'Express', 'REST APIs', 'JWT & Session Auth', 'PostgreSQL'],
  },
  {
    id: 'embedded',
    title: 'Embedded',
    items: ['ESP32', 'R307S Fingerprint Sensor', 'UART'],
  },
  {
    id: 'tools',
    title: 'Tools & Hosting',
    items: ['Git', 'GitHub', 'Vercel', 'Render', 'Google Apps Script', 'Android Studio'],
  },
  {
    id: 'ai',
    title: 'AI Tools',
    items: ['ChatGPT', 'Claude', 'Google Antigravity'],
  },
  {
    id: 'design',
    title: 'Design & Office',
    items: ['Canva', 'Figma', 'Wix', 'Google Workspace', 'Excel', 'PowerPoint', 'CapCut', 'VN Video Editor'],
  },
];

export const education = {
  degree: 'Diploma in Information Technology',
  institution: 'Government Polytechnic, Palanpur (GTU)',
  period: '2024 – 2027 (Expected)',
  cpi: '7.79 / 10.0',
  note: 'Currently in Semester 6 (through Semester 4; Semester 5 result pending)',
};

export const achievements = [
  {
    title: 'BizThon 2026 — Hackathon',
    issuer: 'Top 10 Participating Teams',
    description: 'Our team was selected among the Top 10 participating teams.',
    tag: 'Top 10 Team',
  },
  {
    title: 'Skill Based Training — AI Data Science & Agentic Systems',
    issuer: 'BharatCares & IBM (June 2026)',
    description: 'Completed skill-based training covering applied AI data science and agentic systems.',
    tag: 'IBM & BharatCares',
  },
  {
    title: 'Generative AI Mastermind',
    issuer: 'Outskill — Certificate of Completion',
    description: 'Certificate of Completion for applied generative AI workflows and productivity.',
    tag: 'Certified',
  },
];
