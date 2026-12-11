import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Jeu } from '@/types';
import { filterGames } from '@/lib/filterGames';
import { normalizeLien } from '@/lib/validation';
import { GAME_PALETTE, pickGamesVisuals } from '@/lib/colors';
import { gameMeta } from '@/lib/gameMeta';
import { useData } from '@/context/DataContext';
import { useFilters } from '@/context/FiltersContext';
import { Filters } from '@/components/Filters';
import { FiltersModal } from '@/components/FiltersModal';
import { GameCard } from '@/components/GameCard';

export function HomePage() {
  const { data, loading, error, refresh } = useData();
  const { selection, activeCount, clear } = useFilters();
  const navigate = useNavigate();
  const [toast, setToast] = useState<string | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const jeux = useMemo(
    () => (data === null ? [] : filterGames(data.jeux, selection)),
    [data, selection],
  );

  const gameVisuals = useMemo(() => pickGamesVisuals(jeux, GAME_PALETTE), [jeux]);

  const openGame = (jeu: Jeu) => {
    const url = normalizeLien(jeu.lien);
    if (url === '') {
      navigate(`/jeu/${jeu.id}`);
      return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
    setToast(jeu.nom);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setToast(null), 2500);
  };

  // Filtres actifs à afficher en résumé (mobile)
  const activeChips = useMemo(() => {
    if (data === null) return [];
    const chips: Array<{ critereId: string; optionId: string; label: string; couleur: string }> =
      [];
    for (const critere of data.criteres) {
      const ids = selection[critere.id] ?? [];
      for (const optionId of ids) {
        const option = critere.options.find((o) => o.id === optionId);
        if (option)
          chips.push({
            critereId: critere.id,
            optionId,
            label: option.libelle,
            couleur: option.couleur,
          });
      }
    }
    return chips;
  }, [data, selection]);

  return (
    <div className="screen__inner">
      {error !== null && data !== null && (
        <p className="banner" role="status">
          Données hors ligne — dernière version connue affichée.
        </p>
      )}

      {loading && data === null && <div className="state">Chargement…</div>}

      {error !== null && data === null && (
        <div className="state">
          <p>Impossible de charger la ludothèque.</p>
          <button type="button" className="secondary-button" onClick={() => void refresh()}>
            Réessayer
          </button>
        </div>
      )}

      {data !== null && (
        <>
          <div className="toolbar">
            <button
              type="button"
              className="primary-button"
              onClick={() => navigate('/jeu/nouveau')}
              aria-label="Ajouter un jeu"
            >
              <span className="button-plus" aria-hidden="true">
                +
              </span>
              Nouveau jeu
            </button>

            <button
              type="button"
              className="filters-button filters-button--mobile"
              onClick={() => setFiltersOpen(true)}
              aria-expanded={filtersOpen}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="18" x2="20" y2="18" />
              </svg>
              Filtres
              {activeCount > 0 && <span className="filters-button__badge">{activeCount}</span>}
            </button>
          </div>

          {/* Desktop : affichage compact des filtres intégré */}
          <div className="home__filters-desktop">
            <Filters />
          </div>

          {/* Mobile : résumé des filtres actifs */}
          <div className="home__filters-mobile">
            {activeChips.length > 0 && (
              <div className="mobile-active-chips" aria-label="Filtres actifs">
                {activeChips.map((chip) => (
                  <span
                    key={`${chip.critereId}-${chip.optionId}`}
                    className="pill pill--active mobile-active-chip"
                    style={{
                      backgroundColor: `var(--c-${chip.couleur})`,
                      color: chip.couleur === 'yellow' ? '#2b2b2b' : '#fff',
                      borderColor: 'transparent',
                    }}
                  >
                    ✓ {chip.label}
                  </span>
                ))}
                <button type="button" className="filters__clear-btn" onClick={clear}>
                  Tout effacer
                </button>
              </div>
            )}
          </div>

          <p className="section-label">Résultats ({jeux.length})</p>

          <section className="game-list" aria-label="Jeux">
            {jeux.length === 0 ? (
              <div className="state">Aucun jeu ne correspond aux filtres.</div>
            ) : (
              jeux.map((jeu, index) => (
                <GameCard
                  key={jeu.id}
                  jeu={jeu}
                  visual={gameVisuals[index]}
                  meta={gameMeta(jeu, data.criteres)}
                  onOpen={openGame}
                  onEdit={(j) => navigate(`/jeu/${j.id}`)}
                />
              ))
            )}
          </section>
        </>
      )}

      {filtersOpen && <FiltersModal onClose={() => setFiltersOpen(false)} />}

      {toast !== null && (
        <div className="toast" role="status">
          <span>Ouverture de : {toast}</span>
          <button type="button" className="toast__close" onClick={() => setToast(null)}>
            Fermer
          </button>
        </div>
      )}
    </div>
  );
}
