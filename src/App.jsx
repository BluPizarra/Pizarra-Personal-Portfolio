import { Suspense, lazy, useContext, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Link,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import HeroSection from './components/HeroSection';
import SidebarNav from './components/SidebarNav';
import SiteFooter from './components/SiteFooter';
import { buttonVariants } from './components/ui/buttonVariants';
import { ThemeContext } from './context/themeContextValue';
import { ThemeProvider } from './context/ThemeContext';
import withSectionLogger from './hoc/withSectionLogger';
import './styles/dossier.scss';
import './styles/global.css';

const CertificationsPage = lazy(() => import('./components/CertificationsPage'));
const ContactForm = lazy(() => import('./components/ContactForm'));
const ExperiencePage = lazy(() => import('./components/ExperiencePage'));
const FaqAskBot = lazy(() => import('./components/FaqAskBot'));
const GearSection = lazy(() => import('./components/GearSection'));
const PictureGallery = lazy(() => import('./components/PictureGallery'));
const ProjectsSection = lazy(() => import('./components/ProjectsSection'));
const ResearchSection = lazy(() => import('./components/ResearchSection'));
const StackPage = lazy(() => import('./components/StackPage'));

const LoggedOverview = withSectionLogger(HeroSection, 'OverviewPage');
const LoggedProjects = withSectionLogger(ProjectsSection, 'ProjectsPage');
const LoggedResearch = withSectionLogger(ResearchSection, 'ResearchPage');
const LoggedGallery = withSectionLogger(PictureGallery, 'GalleryPage');

const SITE_CANONICAL_ORIGIN = 'https://blupizarra.github.io/Pizarra-Personal-Portfolio';

const ROUTE_META = {
  '/': {
    title: 'Bludylan Cyrus Pizarra | Software & Web Developer Portfolio',
    description:
      'Official developer portfolio of Bludylan Cyrus Pizarra (@BluPizarra), BS Information Technology undergraduate at Asia Pacific College building React web apps, MySQL databases, Python graph tools, and 74xx digital logic systems.',
  },
  '/projects': {
    title: 'Projects | Bludylan Cyrus Pizarra',
    description:
      'Software, web development, algorithm, and embedded hardware projects by Bludylan Cyrus Pizarra (@BluPizarra), synced with GitHub.',
  },
  '/research': {
    title: 'Academic Research (7 PDFs) | Bludylan Cyrus Pizarra',
    description:
      'Seven academic research manuscripts by Bludylan Cyrus Pizarra spanning user design research, quantitative regression, projectile kinematics, hospital robotics, and environmental STEM.',
  },
  '/certifications': {
    title: 'Certifications (34 Verified) | Bludylan Cyrus Pizarra',
    description:
      'Thirty-four verified technical certifications (all 30 LinkedIn credentials plus Microsoft Learn modules) earned by Bludylan Cyrus Pizarra across LinkedIn Learning, DataCamp, Microsoft Learn, Cisco, Oracle, IBM, Notion, Salesforce, and The Linux Foundation.',
  },
  '/experience': {
    title: 'Experience & Skills | Bludylan Cyrus Pizarra',
    description:
      'Academic progression, Asia Pacific College BS Information Technology standing (3.79 GPA), and technical competencies of Bludylan Cyrus Pizarra.',
  },
  '/stack': {
    title: 'Technical Stack | Bludylan Cyrus Pizarra',
    description:
      'Core languages, frontend frameworks, relational databases, embedded microcontrollers, and developer tooling used by Bludylan Cyrus Pizarra.',
  },
  '/gear': {
    title: 'Workstation & Gear | Bludylan Cyrus Pizarra',
    description:
      'Development workstation, laptop, display, peripherals, and mobile test devices used by Bludylan Cyrus Pizarra.',
  },
  '/gallery': {
    title: 'Visual Gallery | Bludylan Cyrus Pizarra',
    description:
      'Destination photography and travel stories from the Blu Travel & Nightlife Journal curated by Bludylan Cyrus Pizarra.',
  },
  '/contact': {
    title: 'Contact | Bludylan Cyrus Pizarra',
    description:
      'Contact Bludylan Cyrus Pizarra (bludylanp@gmail.com) for internships, web engineering collaborations, and software projects.',
  },
};

const RouteFallback = ({ label = 'Loading section...' }) => (
  <div
    role="status"
    className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-8 text-center text-sm font-semibold text-[var(--heading)]"
  >
    {label}
  </div>
);

const NotFound = () => (
  <section className="mx-auto my-12 max-w-lg rounded-lg border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
    <h1 className="fluid-h2 font-bold text-[var(--heading)]">Page Not Found</h1>
    <p className="mt-2 text-sm text-[var(--text-muted)]">
      That portfolio route does not exist. Return to Overview to explore all sections.
    </p>
    <div className="mt-5">
      <Link to="/" className={buttonVariants({ variant: 'primary' })}>
        Return to Overview
      </Link>
    </div>
  </section>
);

const ScrollAndMetaSync = ({ darkMode }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
    const meta = ROUTE_META[normalized] || ROUTE_META['/'];
    document.title = darkMode ? `${meta.title} (Dark)` : meta.title;

    const canonicalHref =
      normalized === '/'
        ? `${SITE_CANONICAL_ORIGIN}/`
        : `${SITE_CANONICAL_ORIGIN}${normalized}`;

    const setMetaContent = (selector, value) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', value);
    };

    setMetaContent('meta[name="description"]', meta.description);
    setMetaContent('meta[property="og:title"]', meta.title);
    setMetaContent('meta[property="og:description"]', meta.description);
    setMetaContent('meta[property="og:url"]', canonicalHref);
    setMetaContent('meta[name="twitter:title"]', meta.title);
    setMetaContent('meta[name="twitter:description"]', meta.description);

    const canonicalTag = document.querySelector('link[rel="canonical"]');
    if (canonicalTag) {
      canonicalTag.setAttribute('href', canonicalHref);
    }
  }, [pathname, darkMode]);

  return null;
};

const PortfolioShell = () => {
  const { state } = useContext(ThemeContext);

  return (
    <div className="min-h-dvh bg-[var(--bg)] text-[var(--text)]">
      <ScrollAndMetaSync darkMode={state.darkMode} />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <SidebarNav />

      <div className="flex min-h-dvh flex-col lg:pl-[16.5rem]">
        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-6xl flex-1 px-4 pb-16 pt-6 focus:outline-none sm:px-6 lg:px-8 lg:pt-8"
        >
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<LoggedOverview />} />
              <Route path="/gear" element={<GearSection />} />
              <Route path="/gallery" element={<LoggedGallery />} />
              <Route path="/research" element={<LoggedResearch />} />
              <Route path="/projects" element={<LoggedProjects />} />
              <Route path="/stack" element={<StackPage />} />
              <Route path="/certifications" element={<CertificationsPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route
                path="/contact"
                element={
                  <Suspense fallback={<RouteFallback label="Loading email form..." />}>
                    <ContactForm />
                  </Suspense>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>

        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <SiteFooter />
        </div>
      </div>

      <Suspense fallback={null}>
        <FaqAskBot />
      </Suspense>
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <Router basename={import.meta.env.BASE_URL}>
        <PortfolioShell />
      </Router>
    </ThemeProvider>
  );
}
