import { useState } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { DataProvider } from '@/context/DataContext';
import { FiltersProvider } from '@/context/FiltersContext';
import { UnsavedChangesProvider, useUnsavedChanges } from '@/context/UnsavedChangesContext';
import { AppTabs } from '@/components/AppTabs';
import { HomePage } from '@/pages/HomePage';
import { FiltersPage } from '@/pages/FiltersPage';
import { DatabasePage } from '@/pages/DatabasePage';
import { GameFormPage } from '@/pages/GameFormPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { LegalPage } from '@/pages/LegalPage';

const OVERLAY_PATHS = ['/reglages', '/mentions-legales', '/confidentialite'];

const LOGO_SRC = `${import.meta.env.BASE_URL}brand/titre-ludotheque.png`;

function Shell() {
  const location = useLocation();
  const { attemptNavigate } = useUnsavedChanges();
  const [logoMissing, setLogoMissing] = useState(false);
  const isOverlay = OVERLAY_PATHS.some(
    (path) => location.pathname === path || location.pathname.startsWith(`${path}/`),
  );

  return (
    <div className="app">
      <div className="app__shell" aria-hidden={isOverlay || undefined} inert={isOverlay}>
        <header className="app__header">
          <h1 className="app__brand">
            {logoMissing ? (
              <span className="app__brand-fallback">
                <span className="app__brand-fallback-title">La Ludothèque</span>
                <span className="app__brand-fallback-sub">Le répertoire des jeux pédagogiques</span>
              </span>
            ) : (
              <img
                src={LOGO_SRC}
                alt="La Ludothèque — Le répertoire des jeux pédagogiques"
                onError={() => setLogoMissing(true)}
              />
            )}
          </h1>
          <button
            type="button"
            className="icon-button"
            onClick={() => attemptNavigate('/reglages')}
            aria-label="Ouvrir les réglages"
            title="Réglages"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <line x1="4" y1="7" x2="20" y2="7" />
              <circle cx="9" cy="7" r="2.2" />
              <line x1="4" y1="17" x2="20" y2="17" />
              <circle cx="15" cy="17" r="2.2" />
            </svg>
          </button>
        </header>

        <AppTabs />

        <main className="app__main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/filtres" element={<FiltersPage />} />
            <Route path="/liste" element={<DatabasePage />} />
            <Route path="/jeu/:id" element={<GameFormPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
      </div>

      {/* Overlay plein écran pour Réglages et pages légales */}
      {isOverlay && (
        <div className="app__overlay" aria-modal="true" role="dialog">
          <div className="app__overlay-inner">
            <Routes>
              <Route path="/reglages" element={<SettingsPage />} />
              <Route path="/mentions-legales" element={<LegalPage kind="mentions" />} />
              <Route path="/confidentialite" element={<LegalPage kind="confidentialite" />} />
            </Routes>
          </div>
        </div>
      )}
    </div>
  );
}

export function App() {
  return (
    <DataProvider>
      <FiltersProvider>
        <HashRouter>
          <UnsavedChangesProvider>
            <Shell />
          </UnsavedChangesProvider>
        </HashRouter>
      </FiltersProvider>
    </DataProvider>
  );
}
