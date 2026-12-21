import { useState, type ReactNode } from 'react';
import { Mail, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE, type PageId } from '../data/profileData';

interface LayoutProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  children: ReactNode;
}

const NAV_ITEMS: Array<{ id: PageId; label: string }> = [
  { id: 'overview', label: 'Overview' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack & Architecture' },
  { id: 'contact', label: 'Contact' },
];

export function Layout({
  activePage,
  onNavigate,
  isDark,
  onToggleTheme,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface transition-colors duration-200">
      <header className="sticky top-0 z-30 border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low/95 dark:bg-dark-surface-container-low/95 backdrop-blur-sm">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => handleNavClick('overview')}
            className="font-display text-2xl font-semibold tracking-tight text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-[4px] cursor-pointer"
          >
            {PROFILE.name}
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-[4px] cursor-pointer ${
                    isActive
                      ? 'text-light-primary dark:text-dark-primary'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[2px] bg-light-primary dark:bg-dark-primary transition-opacity duration-150 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center shrink-0">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 text-[13px] font-medium bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary rounded-[6px] hover:bg-light-primary-container dark:hover:opacity-90 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary dark:focus-visible:ring-offset-dark-surface"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Email Pradeep</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low px-4 py-4 flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full text-left px-3 py-2.5 text-[15px] font-medium rounded-[4px] transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-light-surface-container-highest dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary'
                      : 'text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[14px] font-medium bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary rounded-[6px]"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Email Pradeep</span>
            </a>
          </div>
        )}
      </header>

      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-8 py-8 sm:py-12">
        {children}
      </main>

      <footer className="border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span className="font-medium text-light-on-surface dark:text-dark-on-surface">
              {PROFILE.name}
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-light-outline-variant dark:text-dark-outline-variant">
              ·
            </span>
            <span>{PROFILE.fullTitle}</span>
            <span aria-hidden="true" className="hidden sm:inline text-light-outline-variant dark:text-dark-outline-variant">
              ·
            </span>
            <span>{PROFILE.location}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] font-mono">
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap"
            >
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.phoneHref}
              className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface tabular-nums whitespace-nowrap"
            >
              {PROFILE.phone}
            </a>
            <a
              href={PROFILE.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary whitespace-nowrap"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.gitHubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary whitespace-nowrap"
            >
              GitHub
            </a>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center gap-1.5 text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-[4px] py-1 px-1.5"
            >
              {isDark ? (
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{isDark ? 'Light' : 'Dark'}</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
