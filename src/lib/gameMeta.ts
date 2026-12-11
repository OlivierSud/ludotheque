import type { Critere, Jeu } from '@/types';

/**
 * Libellés des critères d'un jeu, dans l'ordre des critères, limités à `max`.
 * Sert de mention secondaire sur la ligne du jeu (« Cartes / Quiz »).
 */
export function gameMeta(jeu: Jeu, criteres: readonly Critere[], max = 2): string {
  const labels: string[] = [];
  const ordered = [...criteres].sort((a, b) => a.ordre - b.ordre);

  for (const critere of ordered) {
    const ids = jeu.criteres[critere.id] ?? [];
    for (const id of ids) {
      const option = critere.options.find((item) => item.id === id);
      if (option) labels.push(option.libelle);
      if (labels.length >= max) return labels.join(' / ');
    }
  }

  return labels.join(' / ');
}
