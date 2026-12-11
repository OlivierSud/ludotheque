import type React from 'react';
import type { Jeu } from '@/types';
import { pickGameVisual, type GameVisual } from '@/lib/colors';

interface GameCardProps {
  readonly jeu: Jeu;
  readonly visual?: GameVisual | undefined;
  /** Libellés de critères affichés à droite de la ligne (ex. « Cartes / Quiz »). */
  readonly meta?: string;
  readonly onOpen: (jeu: Jeu) => void;
  readonly onEdit?: (jeu: Jeu) => void;
}

export function GameCard({ jeu, visual, meta, onOpen, onEdit }: GameCardProps) {
  const v = visual ?? pickGameVisual(jeu.id);

  return (
    <div
      className="game-row"
      onClick={(event) => {
        if ((event.target as HTMLElement).closest('.game-row__edit')) return;
        onOpen(jeu);
      }}
      style={
        {
          '--game-bg': v.background,
          '--game-fg': v.foreground,
          '--game-fg-soft': v.foregroundSoft,
        } as React.CSSProperties
      }
    >
      <button
        type="button"
        className="game-row__main"
        onClick={(event) => {
          event.stopPropagation();
          onOpen(jeu);
        }}
        aria-label={`Ouvrir ${jeu.nom}`}
      >
        <span className="game-row__title">{jeu.nom}</span>
        {meta !== undefined && meta !== '' && <span className="game-row__meta">{meta}</span>}
      </button>

      {onEdit && (
        <button
          type="button"
          className="game-row__edit"
          onClick={() => onEdit(jeu)}
          aria-label={`Fiche et édition de ${jeu.nom}`}
          title="Fiche du jeu / Éditer"
        >
          i
        </button>
      )}
    </div>
  );
}
