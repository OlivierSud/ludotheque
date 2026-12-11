import { useLocation } from 'react-router-dom';
import { useUnsavedChanges } from '@/context/UnsavedChangesContext';

const LIST_PATHS = ['/liste', '/jeu'];

export function AppTabs() {
  const location = useLocation();
  const { attemptNavigate } = useUnsavedChanges();

  const isListActive = LIST_PATHS.some(
    (p) => location.pathname === p || location.pathname.startsWith(`${p}/`),
  );
  const isFiltersActive = !isListActive;

  return (
    <nav className="app-tabs" aria-label="Navigation principale" role="tablist">
      <button
        type="button"
        role="tab"
        aria-selected={isFiltersActive}
        className={`app-tab ${isFiltersActive ? 'app-tab--active' : ''}`}
        onClick={() => attemptNavigate('/')}
      >
        Filtres
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={isListActive}
        className={`app-tab ${isListActive ? 'app-tab--active' : ''}`}
        onClick={() => attemptNavigate('/liste')}
      >
        Liste des jeux
      </button>
    </nav>
  );
}
