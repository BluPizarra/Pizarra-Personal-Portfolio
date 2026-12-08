import { useContext, useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ThemeContext } from '../context/themeContextValue';
import { PROFILE } from '../data/profile';
import navStyles from './SidebarNav.module.css';

const NAV_GROUPS = [
  {
    groupLabel: 'Portfolio',
    items: [
      { to: '/gear', label: 'Gear' },
      { to: '/gallery', label: 'Gallery' },
      { to: '/research', label: 'Research' },
      { to: '/projects', label: 'Projects' },
      { to: '/stack', label: 'Stack' },
      { to: '/certifications', label: 'Certifications' },
      { to: '/experience', label: 'Experience' },
    ],
  },
  {
    groupLabel: 'Connect',
    items: [
      { to: '/contact', label: 'Contact' },
    ],
  },
];

const SunIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);

const MoonIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);

const MailIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const HamburgerIcon = ({ open }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {open ? (
      <path d="M18 6 6 18M6 6l12 12" />
    ) : (
      <path d="M4 7h16M4 12h16M4 17h16" />
    )}
  </svg>
);

const SidebarNav = () => {
  const { state, dispatch } = useContext(ThemeContext);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuTriggerRef = useRef(null);
  const closeDrawerButtonRef = useRef(null);

  const avatarSrc = `${import.meta.env.BASE_URL}profile-portrait.jpg`;
  const themeText = state.darkMode ? 'Dark Mode' : 'Light Mode';
  const themeActionLabel = state.darkMode
    ? 'Switch to light mode'
    : 'Switch to dark mode';

  useEffect(() => {
    if (!drawerOpen) return undefined;

    const frame = window.requestAnimationFrame(() => {
      closeDrawerButtonRef.current?.focus();
    });

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        menuTriggerRef.current?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const renderGroups = () => (
    <div className="flex-1 space-y-5 overflow-y-auto px-3.5 py-4">
      {NAV_GROUPS.map((group) => (
        <div key={group.groupLabel} className="space-y-1">
          <p className="px-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--rail-muted)]">
            {group.groupLabel}
          </p>
          <ul className="space-y-1">
            {group.items.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={() => setDrawerOpen(false)}
                  className={({ isActive }) =>
                    `${navStyles.navLink} ${isActive ? navStyles.navLinkActive : ''}`
                  }
                >
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );

  const renderLowerUtility = () => (
    <div className="space-y-3 border-t border-[var(--rail-border)] p-3.5">
      <button
        type="button"
        role="switch"
        aria-checked={state.darkMode}
        aria-label={themeActionLabel}
        onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
        className={navStyles.themeSwitch}
      >
        <span className="inline-flex items-center gap-2">
          {state.darkMode ? <MoonIcon /> : <SunIcon />}
          <span>{themeText}</span>
        </span>
        <span className="font-mono text-xs text-[var(--rail-muted)]">
          {state.darkMode ? 'ON' : 'OFF'}
        </span>
      </button>

      <div className="space-y-1 pt-1">
        <p className="whitespace-nowrap text-[10px] leading-snug tracking-[-0.015em] text-[var(--rail-muted)]">
          For work, collabs &amp; everything else, reach me at
        </p>
        <a
          href={`mailto:${PROFILE.email}`}
          className="inline-flex min-h-11 items-center gap-2 font-mono text-xs font-semibold text-[var(--rail-text)] underline decoration-[var(--border)] underline-offset-4 hover:decoration-[var(--rail-text)]"
        >
          <MailIcon />
          <span>{PROFILE.email}</span>
        </a>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Side Navigation */}
      <aside className={navStyles.desktopRail} aria-label="Sidebar navigation">
        <div className="border-b border-[var(--rail-border)] px-4 py-4">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${navStyles.brandButton} w-full rounded-md px-2 py-1.5 ${
                isActive ? 'bg-[var(--rail-surface)]' : ''
              }`
            }
          >
            <img
              src={avatarSrc}
              alt="Portrait of Bludylan Cyrus Pizarra"
              width="36"
              height="36"
              className={navStyles.brandAvatar}
            />
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-sm font-bold text-[var(--rail-text)]">
                {PROFILE.displayName}
              </span>
              <span className="block font-mono text-[11px] font-medium text-[var(--rail-muted)]">
                Overview · {PROFILE.handle}
              </span>
            </span>
          </NavLink>
        </div>

        <nav className="flex min-h-0 flex-1 flex-col" aria-label="Primary pages">
          {renderGroups()}
          {renderLowerUtility()}
        </nav>
      </aside>

      {/* Mobile & Tablet Compact Top Bar (icon-only hamburger per brief) */}
      <header className={navStyles.mobileBar}>
        <NavLink to="/" end className={navStyles.brandButton}>
          <img
            src={avatarSrc}
            alt="Portrait of Bludylan Cyrus Pizarra"
            width="36"
            height="36"
            className={navStyles.brandAvatar}
          />
          <span className="truncate text-sm font-bold text-[var(--rail-text)]">
            {PROFILE.displayName}
          </span>
        </NavLink>

        <div className="flex items-center gap-2">
          <button
            type="button"
            role="switch"
            aria-checked={state.darkMode}
            aria-label={themeActionLabel}
            onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
            className={navStyles.compactSwitch}
          >
            {state.darkMode ? <MoonIcon /> : <SunIcon />}
          </button>

          <button
            ref={menuTriggerRef}
            type="button"
            aria-expanded={drawerOpen}
            aria-controls="mobile-side-drawer"
            aria-label="Open navigation menu"
            onClick={() => setDrawerOpen(true)}
            className={navStyles.compactSwitch}
          >
            <HamburgerIcon open={false} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer Sheet */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-[90] flex bg-black/60 lg:hidden"
          role="presentation"
          onClick={() => {
            setDrawerOpen(false);
            menuTriggerRef.current?.focus();
          }}
        >
          <nav
            id="mobile-side-drawer"
            aria-label="Mobile navigation drawer"
            className="flex h-full w-72 max-w-[85vw] flex-col border-r border-[var(--rail-border)] bg-[var(--rail-bg)] text-[var(--rail-text)] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--rail-border)] px-4 py-3.5">
              <NavLink
                to="/"
                end
                onClick={() => setDrawerOpen(false)}
                className="min-w-0 text-left no-underline"
              >
                <p className="truncate text-sm font-bold text-[var(--rail-text)]">
                  {PROFILE.displayName}
                </p>
                <p className="font-mono text-xs text-[var(--rail-muted)]">Overview</p>
              </NavLink>
              <button
                ref={closeDrawerButtonRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={() => {
                  setDrawerOpen(false);
                  menuTriggerRef.current?.focus();
                }}
                className={navStyles.compactSwitch}
              >
                <HamburgerIcon open />
              </button>
            </div>

            {renderGroups()}
            {renderLowerUtility()}
          </nav>
        </div>
      )}
    </>
  );
};

export default SidebarNav;
