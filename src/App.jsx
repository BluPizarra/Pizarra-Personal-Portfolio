import { Suspense, lazy, useContext, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Link,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import CertificationsPage from './components/CertificationsPage';
import ExperiencePage from './components/ExperiencePage';
import FaqAskBot from './components/FaqAskBot';
import GearSection from './components/GearSection';
import HeroSection from './components/HeroSection';
import PictureGallery from './components/PictureGallery';
import ProjectsSection from './components/ProjectsSection';
import ResearchSection from './components/ResearchSection';
import SidebarNav from './components/SidebarNav';
import SiteFooter from './components/SiteFooter';
import StackPage from './components/StackPage';
import { buttonVariants } from './components/ui/buttonVariants';
import { ThemeContext } from './context/themeContextValue';
import { ThemeProvider } from './context/ThemeContext';
import withSectionLogger from './hoc/withSectionLogger';
import './styles/dossier.scss';
import './styles/global.css';

const ContactForm = lazy(() => import('./components/ContactForm'));

const LoggedOverview = withSectionLogger(HeroSection, 'OverviewPage');
const LoggedProjects = withSectionLogger(ProjectsSection, 'ProjectsPage');
const LoggedResearch = withSectionLogger(ResearchSection, 'ResearchPage');
const LoggedGallery = withSectionLogger(PictureGallery, 'GalleryPage');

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

const ScrollToTopOnRoute = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const PortfolioShell = () => {
  const { state } = useContext(ThemeContext);

  useEffect(() => {
    document.title = state.darkMode
      ? 'Bludylan Cyrus Pizarra | Developer Portfolio (Dark)'
      : 'Bludylan Cyrus Pizarra | Developer Portfolio';
  }, [state.darkMode]);

  return (
    <div className="min-h-dvh bg-[var(--bg)] text-[var(--text)]">
      <ScrollToTopOnRoute />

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
                <Suspense
                  fallback={
                    <div
                      role="status"
                      className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-8 text-center text-sm font-semibold text-[var(--heading)]"
                    >
                      Loading email form...
                    </div>
                  }
                >
                  <ContactForm />
                </Suspense>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <SiteFooter />
        </div>
      </div>

      <FaqAskBot />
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
