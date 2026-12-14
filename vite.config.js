import fs from 'node:fs';
import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const BASE_PATH = process.env.VERCEL ? '/' : '/Pizarra-Personal-Portfolio/';
const SITE_ORIGIN = 'https://blupizarra.github.io/Pizarra-Personal-Portfolio';

const ROUTE_SNAPSHOTS = [
  {
    slug: 'projects',
    title: 'Projects | Bludylan Cyrus Pizarra',
    description:
      'Software, web development, algorithm, and embedded hardware projects by Bludylan Cyrus Pizarra (@BluPizarra), synced with GitHub.',
    heading: 'Projects by Bludylan Cyrus Pizarra',
    summary:
      'Explore web applications (Shadecoded, Pizarra Personal Portfolio, Blu Travel & Nightlife Journal), Python Dijkstra route planners, Java OOP tools, and Arduino + 74xx digital logic circuits.',
  },
  {
    slug: 'research',
    title: 'Academic Research (7 PDFs) | Bludylan Cyrus Pizarra',
    description:
      'Seven academic research manuscripts by Bludylan Cyrus Pizarra spanning user design research, quantitative regression, projectile kinematics, hospital robotics, and environmental STEM.',
    heading: 'Research Papers by Bludylan Cyrus Pizarra',
    summary:
      'Full PDF manuscripts and findings including Shadecoded User Design Research, The Meta Trap (MLBB regression), Volleyball Trajectory Safety Modeling, CARE-Bot Hospital Escort Robot, MediGO Business Plan, Singkamas Wastewater Coagulant, and Sipag at Tiyaga.',
  },
  {
    slug: 'certifications',
    title: 'Certifications (34 Verified) | Bludylan Cyrus Pizarra',
    description:
      'Thirty-four verified technical certifications (all 30 LinkedIn credentials plus Microsoft Learn modules) earned by Bludylan Cyrus Pizarra across LinkedIn Learning, DataCamp, Microsoft Learn, Cisco, Oracle, IBM, Notion, Salesforce, and The Linux Foundation.',
    heading: 'Certifications of Bludylan Cyrus Pizarra',
    summary:
      'Verified credentials covering MongoDB, Neo4j, Redis, Cassandra, Microsoft SC-900T00, React, Git & GitHub, Java, Cisco Packet Tracer, Project Management, Python Data Structures, AI Fundamentals, Notion, Salesforce, and Linux LFS101.',
  },
  {
    slug: 'experience',
    title: 'Experience & Skills | Bludylan Cyrus Pizarra',
    description:
      'Academic progression, Asia Pacific College BS Information Technology standing (3.79 GPA), and technical competencies of Bludylan Cyrus Pizarra.',
    heading: 'Experience & Skills of Bludylan Cyrus Pizarra',
    summary:
      'Second-year BS Information Technology student at Asia Pacific College (3.79 GPA, expected 2029) and Taguig Science High School STEM With Honors graduate.',
  },
  {
    slug: 'stack',
    title: 'Technical Stack | Bludylan Cyrus Pizarra',
    description:
      'Core languages, frontend frameworks, relational databases, embedded microcontrollers, and developer tooling used by Bludylan Cyrus Pizarra.',
    heading: 'Technical Stack of Bludylan Cyrus Pizarra',
    summary:
      'React 19, Vite, JavaScript ES6+, Tailwind CSS, Sass, MySQL, Python, Java, Arduino Uno C++, 74xx TTL logic gates, Git, and Linux.',
  },
  {
    slug: 'gear',
    title: 'Workstation & Gear | Bludylan Cyrus Pizarra',
    description:
      'Development workstation, laptop, display, peripherals, and mobile test devices used by Bludylan Cyrus Pizarra.',
    heading: 'Workstation & Gear of Bludylan Cyrus Pizarra',
    summary:
      'Hardware setup used for daily software engineering, responsive breakpoint verification, and campus coursework.',
  },
  {
    slug: 'gallery',
    title: 'Visual Gallery | Bludylan Cyrus Pizarra',
    description:
      'Destination photography and travel stories from the Blu Travel & Nightlife Journal curated by Bludylan Cyrus Pizarra.',
    heading: 'Visual Gallery by Bludylan Cyrus Pizarra',
    summary:
      'Ten Philippine destination photographs and field journal stories across island escapes and city nightlife.',
  },
  {
    slug: 'contact',
    title: 'Contact | Bludylan Cyrus Pizarra',
    description:
      'Contact Bludylan Cyrus Pizarra (bludylanp@gmail.com) for internships, web engineering collaborations, and software projects.',
    heading: 'Contact Bludylan Cyrus Pizarra',
    summary:
      'Reach Bludylan Cyrus A. Pizarra via email (bludylanp@gmail.com), GitHub (@BluPizarra), or LinkedIn.',
  },
];

const escapeHtml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const prerenderRoutesPlugin = () => ({
  name: 'prerender-portfolio-routes',
  closeBundle() {
    const distDir = path.resolve('dist');
    const indexPath = path.join(distDir, 'index.html');
    if (!fs.existsSync(indexPath)) return;

    const baseHtml = fs.readFileSync(indexPath, 'utf8');
    for (const route of ROUTE_SNAPSHOTS) {
      const canonical = `${SITE_ORIGIN}/${route.slug}`;
      const titleEscaped = escapeHtml(route.title);
      const descEscaped = escapeHtml(route.description);

      let html = baseHtml
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${titleEscaped}</title>`)
        .replace(
          /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
          `<meta name="description" content="${descEscaped}" />`
        )
        .replace(
          /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
          `<link rel="canonical" href="${canonical}" />`
        )
        .replace(
          /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
          `<meta property="og:title" content="${titleEscaped}" />`
        )
        .replace(
          /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
          `<meta property="og:description" content="${descEscaped}" />`
        )
        .replace(
          /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
          `<meta property="og:url" content="${canonical}" />`
        )
        .replace(
          /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
          `<meta name="twitter:title" content="${titleEscaped}" />`
        )
        .replace(
          /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
          `<meta name="twitter:description" content="${descEscaped}" />`
        )
        .replace(
          /<h1[^>]*>[\s\S]*?<\/h1>/,
          `<h1 class="shell-h1">${escapeHtml(route.heading)}</h1>\n                  <p style="margin: 0.75rem 0 0; font-size: 1rem">${escapeHtml(route.summary)}</p>`
        );

      const routeDir = path.join(distDir, route.slug);
      fs.mkdirSync(routeDir, { recursive: true });
      fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf8');
    }
  },
});

export default defineConfig({
  base: BASE_PATH,
  plugins: [react(), tailwindcss(), prerenderRoutesPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/react-router')
          ) {
            return 'react-vendor';
          }
        },
      },
    },
  },
});
