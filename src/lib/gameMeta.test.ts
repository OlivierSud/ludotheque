import { describe, expect, it } from 'vitest';
import type { Critere, Jeu } from '@/types';
import { gameMeta } from './gameMeta';

const CRITERES: readonly Critere[] = [
  {
    id: 'format',
    nom: 'Format',
    ordre: 1,
    multiple: false,
    options: [
      { id: 'cartes', libelle: 'Cartes', couleur: 'teal', ordre: 1 },
      { id: 'numerique', libelle: 'Numérique', couleur: 'blue', ordre: 2 },
    ],
  },
  {
    id: 'mecanique',
    nom: 'Mécanique',
    ordre: 2,
    multiple: true,
    options: [
      { id: 'quiz', libelle: 'Quiz', couleur: 'blue', ordre: 1 },
      { id: 'typo', libelle: 'Typo', couleur: 'teal', ordre: 2 },
    ],
  },
];

function jeu(criteres: Jeu['criteres']): Jeu {
  return { id: '1', nom: 'Test', lien: '', criteres };
}

describe('gameMeta', () => {
  it('assemble les deux premiers libellés dans l’ordre des critères', () => {
    expect(gameMeta(jeu({ format: ['cartes'], mecanique: ['typo'] }), CRITERES)).toBe(
      'Cartes / Typo',
    );
  });

  it('ignore les identifiants inconnus et complète avec le critère suivant', () => {
    expect(gameMeta(jeu({ format: ['inconnu'], mecanique: ['quiz'] }), CRITERES)).toBe('Quiz');
  });

  it('renvoie une chaîne vide sans valeur', () => {
    expect(gameMeta(jeu({}), CRITERES)).toBe('');
  });
});
