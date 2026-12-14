# Pizarra Personal Portfolio

[![Live Website](https://img.shields.io/badge/Live%20Website-Personal%20Portfolio-404258?style=for-the-badge&logo=githubpages&logoColor=white)](https://blupizarra.github.io/Pizarra-Personal-Portfolio/)
[![React](https://img.shields.io/badge/React-19-474E68?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-50577A?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-6B728E?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Sass](https://img.shields.io/badge/Sass-1.89-404258?style=for-the-badge&logo=sass&logoColor=white)](https://sass-lang.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-474E68?style=for-the-badge)](https://opensource.org/licenses/MIT)

> **Multi-page personal developer portfolio for Bludylan Cyrus Pizarra (`@BluPizarra`), built with React 19, Vite, Tailwind CSS, Sass, and React Router.**

## Overview

A responsive multi-page developer portfolio SPA featuring a desktop side navigation rail with direct `mailto:` contact, a compact mobile drawer menu, persistent Light/Dark mode switching, dynamic GitHub contribution and repository sync, seven downloadable academic research papers, 34 verified certifications (including all 30 LinkedIn credentials) with preview cards and verification links, an eight-item workstation gear showcase, an interactive visual gallery, a validated email composer, and a lower-right Back to Top + FAQ Ask Bot dock.

## Features

- **Multi-Page Side Navigation**: Dedicated routes for Overview, Gear, Gallery, Research, Projects, Stack, Certifications, Experience, and Contact, paired with a mobile drawer toggle and direct email link in the lower rail.
- **Persistent Light & Dark Mode**: High-contrast monochrome theme backed by `ThemeContext` (`useReducer`), `useEffect`, and `localStorage`.
- **Live GitHub Integration**: Fetches public repository metadata and live contribution history for `@BluPizarra` with loading, error, fallback, search (`useMemo`), and transition filtering (`useTransition`).
- **Research & Certifications**: Seven academic research papers with full PDF viewers and findings modals, plus 34 verified credentials across LinkedIn Learning, DataCamp, Microsoft Learn, Cisco, Oracle, IBM, Notion, Salesforce, and The Linux Foundation with preview certificates and direct Visit links.
- **Interactive Modules**: Lightbox `PictureGallery` with blog story reader, lazy-loaded `ContactForm` (`React.lazy` + `Suspense`) with validation, and lower-right `FaqAskBot` drawer.

## Local Development

```bash
npm install
npm run dev
```

## Lint & Build

```bash
npm run lint
npm run build
```
