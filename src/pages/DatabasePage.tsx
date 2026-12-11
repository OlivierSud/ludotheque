import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Jeu } from '@/types';
import { normalizeLien } from '@/lib/validation';
import { filterGames } from '@/lib/filterGames';
import { GAME_PALETTE, pickGamesVisuals } from '@/lib/colors';
import { gameMeta } from '@/lib/gameMeta';
import { useData } from '@/context/DataContext';
import { useFilters } from '@/context/FiltersContext';
import { GameCard } from '@/components/GameCard';
import { FiltersModal } from '@/components/FiltersModal';

export function DatabasePage() {
  const { data } = useData();
  const { selection, activeCount, clear } = useFilters();
  const navigate = useNavigate();
  const [filtersOpen, setFiltersOpen] = useState(false);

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
  };

  return (
    <div className="screen__inner">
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
          className="filters-button"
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

      <section className="game-list" aria-label="Liste des jeux">
        {data === null && <p className="state">Chargement…</p>}
        {data !== null && jeux.length === 0 && (
          <div className="state">
            <p>
              {activeCount > 0 ? 'Aucun jeu ne correspond aux filtres.' : 'Aucun jeu enregistré.'}
            </p>
            {activeCount > 0 && (
              <button type="button" className="secondary-button" onClick={clear}>
                Tout effacer
              </button>
            )}
          </div>
        )}
        {data !== null &&
          jeux.map((jeu: Jeu, index: number) => (
            <GameCard
              key={jeu.id}
              jeu={jeu}
              visual={gameVisuals[index]}
              meta={gameMeta(jeu, data.criteres)}
              onOpen={openGame}
              onEdit={() => navigate(`/jeu/${jeu.id}`)}
            />
          ))}
      </section>

      {filtersOpen && <FiltersModal onClose={() => setFiltersOpen(false)} />}
    </div>
  );
}
