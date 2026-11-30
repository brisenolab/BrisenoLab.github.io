/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import Navbar, { type PageRoute } from './components/Navbar';
import HomePage from './components/HomePage';
import ResearchSection from './components/ResearchSection';
import SoftwareSection from './components/SoftwareSection';
import PublicationsSection from './components/PublicationsSection';
import PeoplePage from './components/PeoplePage';
import TeachingPage from './components/TeachingPage';
import NewsPage from './components/NewsPage';
import ContactJoinSection from './components/ContactJoinSection';
import Footer from './components/Footer';

const VALID_ROUTES = new Set<PageRoute>([
  'home',
  'research',
  'software',
  'publications',
  'people',
  'teaching',
  'news',
  'contact',
]);

function parseHashRoute(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (!raw) return 'home';
  if (VALID_ROUTES.has(raw as PageRoute)) {
    return raw as PageRoute;
  }
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseHashRoute());
  const [activeSystemId, setActiveSystemId] = useState<string>('mushroom');
  const [highlightedPubId, setHighlightedPubId] = useState<string | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (nextRoute: PageRoute) => {
    const targetHash = nextRoute === 'home' ? '#/' : `#/${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectSystem = (systemId: string) => {
    setActiveSystemId(systemId);
    navigateTo('research');
  };

  const handleJumpToPublication = (pubId: string) => {
    setHighlightedPubId(pubId);
    navigateTo('publications');
    setTimeout(() => {
      const el = document.getElementById(`pub-${pubId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
    setTimeout(() => {
      setHighlightedPubId((current) => (current === pubId ? null : current));
    }, 3500);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAF8] text-[#182230]">
      <Navbar currentRoute={route} onNavigate={navigateTo} />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onSelectSystem={handleSelectSystem}
            onJumpToPublication={handleJumpToPublication}
          />
        )}

        {route === 'research' && (
          <ResearchSection
            activeSystemId={activeSystemId}
            onSelectSystem={setActiveSystemId}
            onJumpToPublication={handleJumpToPublication}
            onNavigate={navigateTo}
          />
        )}

        {route === 'software' && <SoftwareSection onNavigate={navigateTo} />}

        {route === 'publications' && (
          <PublicationsSection
            highlightedPubId={highlightedPubId}
            onNavigate={navigateTo}
          />
        )}

        {route === 'people' && <PeoplePage onNavigate={navigateTo} />}

        {route === 'teaching' && <TeachingPage onNavigate={navigateTo} />}

        {route === 'news' && <NewsPage onNavigate={navigateTo} />}

        {route === 'contact' && <ContactJoinSection onNavigate={navigateTo} />}
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
