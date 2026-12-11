# Design & maquette

## Règle absolue

**La maquette fournie est la source de vérité visuelle.** Aucune couleur, taille, typographie,
espacement ou composant ne doit être inventé. En cas d'ambiguïté : demander, ne pas deviner.

## Style cible

- Ton **joyeux**, chaleureux, ludique.
- **Couleurs vives** en accents, sur une base lisible.
- Formes arrondies, ombres douces, micro-animations discrètes.
- Aucun effet au détriment de la lisibilité ou de la performance.

> ⚠️ **Références de style à demander avant toute implémentation visuelle.**
> Demander à l'utilisateur : 2–4 références (sites, applications, captures, Dribbble/Pinterest),
> la palette souhaitée, la typographie et l'ambiance générale. Ne pas commencer le styling sans
> ces éléments.

## Écrans à recevoir (wireframes)

1. Liste / accueil (recherche + filtres)
2. Fiche d'un jeu
3. Formulaire d'ajout
4. Réglages (dont installation PWA, mentions légales, version)
5. Mentions légales / confidentialité
6. États : chargement, vide, erreur, succès

Pour chaque écran, récupérer : version mobile, version desktop, états interactifs, et les
espacements/marges si disponibles.

## Responsive

| Palier   | Largeur       | Cible                       |
| -------- | ------------- | --------------------------- |
| Mobile   | 360 – 767 px  | 1 colonne, navigation basse |
| Tablette | 768 – 1023 px | 2 colonnes                  |
| Desktop  | ≥ 1024 px     | 3–4 colonnes, marges larges |

> Ces paliers sont une hypothèse : **à confirmer avec la maquette**.

Règles :

- Mobile-first, media queries en `min-width`.
- Zones tactiles ≥ 44 × 44 px.
- Pas de scroll horizontal, jamais.
- Le menu Réglages est accessible sur les deux formats (icône ou entrée dédiée).

## Jetons de design (design tokens)

À extraire de la maquette dans un fichier unique (CSS variables) :

```css
:root {
  --color-primary: …; /* couleur vive principale */
  --color-secondary: …;
  --color-accent: …;
  --color-surface: …;
  --color-text: …;
  --color-text-muted: …;
  --radius-sm: …;
  --radius-md: …;
  --radius-lg: …;
  --space-1: …;
  --font-body: …;
  --font-heading: …;
}
```

Aucune valeur codée en dur dans un composant. Les noms sont **à valider** avec la maquette.

## Accessibilité visuelle

Les couleurs vives imposent des précautions :

- Contraste texte/fond ≥ 4,5:1 (≥ 3:1 pour les grands textes) — vérifier chaque paire.
- Ne jamais transmettre une information **uniquement** par la couleur (ajouter icône, texte, forme).
- Focus visible sur tous les éléments interactifs.
- Tester en niveaux de gris et en mode sombre si la maquette le prévoit.
- Respecter `prefers-reduced-motion`.

## Process de validation visuelle

1. Recevoir wireframes + maquette + références.
2. Lister les écrans et les états manquants ; poser les questions.
3. Extraire les jetons, créer la structure sans style.
4. Implémenter écran par écran, mobile d'abord.
5. Comparer côte à côte (capture vs maquette) aux largeurs 375 / 768 / 1440.
6. Corriger les écarts ; documenter tout écart validé.
7. Faire valider avant de passer à l'écran suivant.

## Maquette actuelle — refonte du 2026-12-11

Source : capture mobile fournie par l'utilisateur, complétée par le logo `LUDOTHÈQUE` en
lettres creuses (`public/brand/titre-ludotheque.png`). Cette refonte remplace le principe de
placement du 2026-10-29 (conservé ci-dessous comme historique).

### Principes visuels

- Fond blanc, texte noir, aucun ombrage de carte : la page est pleine largeur, contenu centré
  (`max-width: 900px`).
- En-tête : logo image (titre + sous-titre inclus) à gauche, bouton Réglages (curseurs) à droite.
- Boutons en pilule : noir plein pour l'action principale (« + Nouveau jeu »), blanc bordé pour
  les actions secondaires (« Filtres »).
- Navigation à deux vues : « Filtres » et « Liste des jeux ». Barre fixe en bas sur mobile,
  barre en haut sur desktop ; la vue active est une pilule noire, l'autre un libellé discret.

### Typographie

Police **Inter** (SIL OFL 1.1), auto-hébergée en woff2 (`src/assets/fonts/`, déclarée dans
`src/styles/fonts.css`). Hiérarchie appliquée :

| Rôle                                                       | Graisse | Détail                        |
| ---------------------------------------------------------- | ------- | ----------------------------- |
| Noms des jeux dans les blocs                               | 700     | `letter-spacing: -0.02em`     |
| Intitulés en capitales (FICHE DE JEU, NOM DU JEU, FORMAT…) | 600     | `letter-spacing: 0.04em`      |
| Boutons et badges (Nouveau jeu, Filtres, tags, pastilles)  | 500     | lecture nette sur fond coloré |
| Descriptions et champs de formulaire                       | 400     | 14 à 16 px                    |

### Liste des jeux

- Une ligne colorée par jeu (rayon 8 px, hauteur ~42 px), nom en gras à gauche et jusqu'à deux
  libellés de critères à droite, dans une teinte atténuée.
- Couleurs des lignes : `GAME_PALETTE` de `src/lib/colors.ts` — `#5687a5`, `#ea3f35`, `#53cda4`,
  `#d8caae`, `#9f65a7`, `#eea340`, `#2f404e` — avec texte blanc ou sombre selon le contraste.
  Aucune couleur identique sur deux lignes adjacentes.
- Le clic ouvre le site du jeu ; le bouton `i` ouvre la fiche d'édition.

### Filtres

- Vue « Filtres » sur desktop : panneau de filtres en ligne au-dessus des résultats.
- Liste des jeux : bouton pilule « Filtres » qui ouvre une modale (feuille basse sur mobile,
  boîte centrée sur desktop).
- Pastilles blanches bordées ; une option active reprend la couleur de sa catégorie.

### Formulaire, réglages et pages légales

- Même langage : fond blanc, filets fins, titres en majuscules espacées, boutons pilule noirs,
  champs soulignés. Aucun composant ou couleur supplémentaire.

## Maquette reçue — principe de placement (2026-10-29) — historique

Source : `gemini-code-1793275109642.html` (fichier fourni par l'utilisateur). Le style est
provisoire et pourra évoluer ; la **structure et le placement** font foi. **Remplacé par la
refonte du 2026-12-11 ci-dessus.**

### Palette extraite

| Clé      | Hex     | Usage dans la maquette           |
| -------- | ------- | -------------------------------- |
| `olive`  | #4B6A4A | barre latérale d'un jeu          |
| `blue`   | #005B9F | onglet « Liste des jeux »        |
| `teal`   | #00959F | actif « Tag B », barres, boutons |
| `purple` | #8B73A3 | (accent)                         |
| `pink`   | #F26D7D | barre « Jeu de Français »        |
| `yellow` | #FFC222 | onglet « Filtres »               |
| `orange` | #E25822 | actif « Niveau 1 »               |
| surface  | #F8F8F8 | fond de la carte                 |
| fond     | #D1D3D4 | fond de page                     |
| texte    | #2B2B2B | texte principal                  |

Typographie (historique) : Helvetica Neue (système) ; pas de webfont payante. Remplacée par Inter
(voir la section « Typographie » de la refonte du 2026-12-11).

### Disposition desktop (carte centrée, max 1024 px, hauteur 85 vh)

- En-tête permanent : titre « La Ludothèque » + sous-titre « Le répertoire des jeux pédagogiques » + bouton réglages, toujours visible au sommet de la carte (décision D-021).
- Section **Filtres** : affichage compact limité au premier quart de l'écran (`max-height: 25%`, décision D-022) avec lignes épurées par critère, pastilles réduites et bouton de réinitialisation rapide pour maximiser la hauteur consacrée aux résultats de jeux.
- Section **Résultats** : affichage en empilement de livres (`.book-stack`, décision D-020) avec losange `◆`, bouton `i`, et légère rotation/décalage aléatoires déterministes. La carte entière prend une couleur hexadécimale tirée de la colonne `couleurs` de la feuille (D-025), avec texte blanc ou sombre selon le contraste.
- Système de volets coulissants (décision D-021) : rail coulissant en dessous du titre. En vue Filtres, la double colonne d'onglets (jaune « Filtres » et bleu « Liste des jeux ») est calée à droite ; en vue Liste des jeux, elle est calée à gauche. L'onglet actif est fortement accentué.
  - Sous-vue **Base de données** : même style unifié en pile de livres que les résultats (décision D-020).
  - Sous-vue **Édition du jeu** : retour, nom (lecture seule dans la maquette), lien, critères
    avec crayon, modale de sélection, bouton « + » pour ajouter une option.
- Modale : options en radio/checkbox, bouton « + » circulaire.
- Toast bas : « Ouverture de : … » + « Annuler ».

### Mobile (décision D-016)

Barre d'onglets basse « Jeux / Filtres / Liste ». Les onglets verticaux sont masqués.

### Écarts validés

- Bouton « Enregistrer » dans l'en-tête du formulaire et « Nouveau jeu » dans la liste
  (D-017), absents de la maquette.
- Les critères et options sont dynamiques (D-014) : la maquette en montre 3 à titre d'exemple.
- Les cartes-livres sont entièrement colorées selon une palette vive de 8 couleurs (Sun Yellow `#FFD600`, Electric Cyan `#00D4FF`, Hot Pink `#FF0066`, Royal Blue `#1E40FF`, Lime Green `#39FF14`, Orange `#FF8C00`, Red `#FF2D2D`, Violet `#6A00FF`) ou issue de la feuille, avec texte à contraste automatique et garantie qu'aucun jeu adjacent ne partage la même couleur (D-025, D-028), au lieu du fond sombre + liseré gauche coloré de la maquette.
- Boîte de dialogue « Modifications non enregistrées » à la sortie d'un formulaire modifié
  (D-027), absente de la maquette mais nécessaire pour éviter une perte de saisie.

### À confirmer avec l'utilisateur

- Style final (palette, typo) : la maquette est provisoire.
- Références de style (sites, applications) : toujours demandées.
- États vide, chargement, erreur : non représentés, à concevoir dans l'esprit de la maquette.

## Livrables attendus dans le dépôt

- `docs/design/` : captures de référence, extraits de maquette (si autorisé).
- `src/styles/tokens.css` (ou équivalent) : jetons issus de la maquette.
- Un composant = un fichier, nommé d'après le vocabulaire de la maquette.

## À ne pas faire

- Choisir une palette « en attendant ».
- Ajouter une animation non prévue.
- Utiliser une librairie UI qui impose son style (Material, Bootstrap…) sans validation.
- Adapter la maquette à la technique : c'est la technique qui s'adapte.
