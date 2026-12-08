export const PROFILE = {
  fullName: 'Bludylan Cyrus A. Pizarra',
  displayName: 'Bludylan Cyrus Pizarra',
  handle: '@BluPizarra',
  role: 'BS Information Technology Undergraduate',
  institution: 'Asia Pacific College',
  school: 'School of Computing and Information Technologies',
  campus: 'Magallanes, Makati City',
  location: 'Taguig City, Metro Manila, Philippines',
  gpa: '3.79',
  expectedGraduation: '2029',
  highSchool: 'Taguig Science High School (Senior High School, With Honors)',
  email: 'bludylanp@gmail.com',
  phone: '+63 993 383 5265',
  githubUrl: 'https://github.com/BluPizarra',
  linkedinUrl: 'https://www.linkedin.com/in/bludylan-cyrus-pizarra-a48434378',
  resumeFile: 'Bludylan_Cyrus_Pizarra_Resume.pdf',
  tagline:
    'Building web applications, relational database schemas, graph routing utilities, and 74xx TTL embedded hardware projects.',
  bio: 'Second-year BS Information Technology student at Asia Pacific College focusing on frontend architecture, relational database design, user interface systems, and embedded hardware logic.',
  languages: ['English (Fluent)', 'Filipino (Native)'],
  serviceHeadline: 'Frontend Engineering, Database Modeling & Embedded Systems',
  serviceSubheadline:
    'Building accessible React web interfaces, normalized MySQL architectures, Python graph tools, and 74xx digital hardware systems.',
};

export const SERVICES_OFFERED = [
  {
    id: 'svc-frontend',
    title: 'Web & React Interface Development',
    scope: 'React 19 · Vite · Tailwind CSS · Sass',
    description:
      'Responsive single-page applications, modular component architectures, interactive modals, and client-side API integration.',
  },
  {
    id: 'svc-ux',
    title: 'UI/UX Prototyping & Accessibility Audits',
    scope: 'Figma · WCAG AA · Responsive Design',
    description:
      'User-centered layout prototyping, keyboard navigation flows, focus management, and cross-breakpoint verification.',
  },
  {
    id: 'svc-database',
    title: 'Relational Databases & Algorithm Tools',
    scope: 'MySQL (3NF) · Python · Java OOP',
    description:
      'Normalized relational schema design, Entity-Relationship modeling, graph shortest-path planners, and CLI utilities.',
  },
  {
    id: 'svc-embedded',
    title: 'Embedded Prototyping & Digital Logic',
    scope: 'Arduino Uno · C++ · 74xx TTL Logic',
    description:
      'Karnaugh-minimized combinational logic sequencers, PWM motor and LED control, and I2C sensor monitoring.',
  },
];

export const STACK_CATEGORIES = [
  {
    id: 'frontend',
    label: 'Frontend & UI',
    summary: 'Component-driven interfaces, accessible markup, and responsive styling.',
    items: [
      { name: 'React 19', role: 'SPA Architecture & Hooks' },
      { name: 'Vite', role: 'Build & Dev Bundling' },
      { name: 'JavaScript (ES6+)', role: 'Client Logic & DOM APIs' },
      { name: 'Tailwind CSS', role: 'Utility Layout & Design Tokens' },
      { name: 'Sass / SCSS', role: 'Modular Stylesheets' },
      { name: 'Bootstrap 5.3', role: 'Grid & Component Prototyping' },
      { name: 'HTML5 & CSS3', role: 'Semantic Document Structure' },
    ],
  },
  {
    id: 'backend-data',
    label: 'Languages & Data',
    summary: 'Relational modeling, object-oriented programming, and graph algorithms.',
    items: [
      { name: 'MySQL', role: '3NF Schema Design & Queries' },
      { name: 'Python', role: 'CLI Tools & Graph Routing' },
      { name: 'Java', role: 'Object-Oriented Applications' },
      { name: 'Node.js', role: 'Tooling & Script Runtime' },
    ],
  },
  {
    id: 'hardware',
    label: 'Embedded & Logic',
    summary: 'Microcontroller prototyping and combinational digital logic circuits.',
    items: [
      { name: 'Arduino Uno (C++)', role: 'PWM, ADC & Sensor Polling' },
      { name: '74xx TTL Logic Gates', role: 'Karnaugh-Minimized Circuits' },
      { name: 'Tinkercad Circuits', role: 'Schematic & Timing Verification' },
    ],
  },
  {
    id: 'tooling',
    label: 'Workflow & OS',
    summary: 'Version control, shell scripting, and interface prototyping.',
    items: [
      { name: 'Git & GitHub', role: 'Branching, PRs & GitHub Pages' },
      { name: 'Linux & Bash', role: 'Shell Automation & Environment' },
      { name: 'PowerShell', role: 'Windows CLI Scripting' },
      { name: 'Figma', role: 'Wireframes & Visual Specs' },
    ],
  },
];

export const SKILL_GROUPS = [
  {
    id: 'engineering',
    title: 'Web & Software Engineering',
    description:
      'Building responsive React single-page applications, modular JavaScript utilities, and object-oriented Java and Python programs.',
    skills: [
      'Component Architecture',
      'Client-Side Routing',
      'State & Hook Patterns',
      'REST API Integration',
      'Object-Oriented Design',
      'Form Validation',
    ],
  },
  {
    id: 'ux-a11y',
    title: 'UI/UX & Accessibility',
    description:
      'Applying WCAG AA contrast verification, keyboard focus management, semantic landmarks, and responsive mobile-first layouts.',
    skills: [
      'WCAG AA Contrast Audits',
      'Keyboard Navigation & Focus Traps',
      'Responsive Breakpoints',
      'Design Token Systems',
      'User Flow Wireframing',
      'Interactive Prototyping',
    ],
  },
  {
    id: 'data-algorithms',
    title: 'Databases & Quantitative Analysis',
    description:
      'Normalizing relational tables to Third Normal Form, modeling shortest paths with Dijkstra, and running linear regression analyses.',
    skills: [
      'Relational Normalization (3NF)',
      'Entity-Relationship Modeling',
      "Dijkstra's Shortest Path",
      'Adjacency-List Graphs',
      'Linear Regression & Hypothesis Testing',
      'Descriptive Statistics',
    ],
  },
  {
    id: 'embedded-systems',
    title: 'Hardware & Digital Systems',
    description:
      'Designing combinational logic sequences with Karnaugh maps and interfacing analog sensors, I2C LCDs, and H-bridge motor drivers.',
    skills: [
      'Karnaugh Map Minimization',
      'PWM Motor & LED Control',
      'I2C Display Interfacing',
      'Analog Sensor Calibration',
      'Shell & CLI Tooling',
      'Cross-Platform Scripting',
    ],
  },
];
