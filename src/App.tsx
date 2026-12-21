import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { ContactPage } from './pages/ContactPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { OverviewPage } from './pages/OverviewPage';
import { StackArchitecturePage } from './pages/StackArchitecturePage';
import type {
  BlueprintId,
  CapabilityFilter,
  PageId,
  RoleFilter,
} from './data/profileData';

const THEME_STORAGE_KEY = 'pradeep-theme-v1';

const VALID_PAGES: PageId[] = ['overview', 'experience', 'stack', 'contact'];

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  return VALID_PAGES.includes(hash as PageId) ? (hash as PageId) : 'overview';
}

function getInitialDarkTheme(): boolean {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
  } catch {
    // Ignore storage read errors
  }
  return false;
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getPageFromHash);
  const [selectedRole, setSelectedRole] = useState<RoleFilter>('all');
  const [capabilityFilter, setCapabilityFilter] = useState<CapabilityFilter>('all');
  const [selectedBlueprintId, setSelectedBlueprintId] = useState<BlueprintId>('buyflow');
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage write errors
    }
  }, [isDark]);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenRole = (role: Exclude<RoleFilter, 'all'>) => {
    setSelectedRole(role);
    navigate('experience');
  };

  const handleOpenDomain = (domain: Exclude<CapabilityFilter, 'all'>) => {
    setCapabilityFilter(domain);
    navigate('stack');
  };

  const handleInspectBlueprint = (blueprintId: BlueprintId) => {
    setSelectedBlueprintId(blueprintId);
    setCapabilityFilter('all');
    navigate('stack');
  };

  return (
    <Layout
      activePage={activePage}
      onNavigate={navigate}
      isDark={isDark}
      onToggleTheme={() => setIsDark((prev) => !prev)}
    >
      {activePage === 'overview' && (
        <OverviewPage
          onNavigate={navigate}
          onOpenRole={handleOpenRole}
          onOpenDomain={handleOpenDomain}
        />
      )}

      {activePage === 'experience' && (
        <ExperiencePage
          selectedRole={selectedRole}
          onSelectRole={setSelectedRole}
          onInspectBlueprint={handleInspectBlueprint}
        />
      )}

      {activePage === 'stack' && (
        <StackArchitecturePage
          selectedFilter={capabilityFilter}
          onSelectFilter={setCapabilityFilter}
          selectedBlueprintId={selectedBlueprintId}
          onSelectBlueprint={setSelectedBlueprintId}
          isDark={isDark}
        />
      )}

      {activePage === 'contact' && <ContactPage />}
    </Layout>
  );
}
