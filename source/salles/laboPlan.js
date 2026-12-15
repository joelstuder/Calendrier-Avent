// Plan du laboratoire de Merlin (en mètres) — x vers l'est, z vers le sud, y vers le haut.
// On entre par la porte du mur est (depuis la basse-cour, au nord-ouest de la cour) ; en face, au fond (ouest),
// la fenêtre à losanges de plomb avec ses fioles à contre-jour, entre la case 17 (à droite) et la case 19 (à gauche,
// cachée sous une plaque de dissimulation jusqu'au 19). L'établi au milieu, côté nord, devant la case 18.
// La cheminée au mur sud, le coin menuiserie près de la porte.
export const X0 = -4, X1 = 4, Z0 = -3, Z1 = 3, H = 3.3;
export const PORTE = { z: 1.15, demi: 0.62, h: 2.12 };
export const FENETRE = { z: 0, l: 1.2, y0: 1.25, y1: 2.55 };
export const CASES = {
  17: { x: X0 + 0.06, z: -1.95, ry: Math.PI / 2, hauteur: 1.9, recul: 2.1 },
  18: { x: 0.3, z: Z0 + 0.06, ry: 0, hauteur: 2.05, recul: 2.65 },
  19: { x: X0 + 0.06, z: 1.95, ry: Math.PI / 2, hauteur: 1.9, recul: 2.1 }
};
export const ETABLI = { x: 0.3, z: -1.05, l: 2.4, p: 0.8, h: 0.88 };
export const CHEMINEE = { x: -1.3, z: Z1 };
export const COFFRE = { x: X1 - 0.42, z: -2.0 };
export const MENUISERIE = { x: 2.3, z: 2.45 };
// où se tiennent les deux enchanteurs à l'établi (Merlin à l'ouest, Élias à l'est)
export const MERLIN_ETABLI = { x: ETABLI.x - ETABLI.l / 2 - 0.42, z: ETABLI.z };
export const ELIAS_ETABLI = { x: ETABLI.x + ETABLI.l / 2 + 0.42, z: ETABLI.z };
// le 19 : le tabouret invisible de Merlin (une plaque posée sur rien), au milieu de la pièce
export const SIEGE = { x: 0.35, z: 1.0 };
// rectangles à contourner (le visiteur et les personnages) : établi, cheminée, coffre, menuiserie, étagères
export const RECTS = [
  { x0: ETABLI.x - ETABLI.l / 2 - 0.15, x1: ETABLI.x + ETABLI.l / 2 + 0.15, z0: ETABLI.z - ETABLI.p / 2 - 0.15, z1: ETABLI.z + ETABLI.p / 2 + 0.15 },
  { x0: CHEMINEE.x - 1.25, x1: CHEMINEE.x + 1.25, z0: Z1 - 0.95, z1: Z1 + 1 },
  { x0: COFFRE.x - 0.45, x1: X1 + 1, z0: COFFRE.z - 0.55, z1: COFFRE.z + 0.55 },
  { x0: MENUISERIE.x - 0.9, x1: MENUISERIE.x + 0.95, z0: MENUISERIE.z - 0.45, z1: Z1 + 1 },
  { x0: X0 - 1, x1: X0 + 0.55, z0: -0.85, z1: 0.85 },                 // sous la fenêtre : la table aux fioles
  { x0: -3.3, x1: -1.2, z0: Z0 - 1, z1: Z0 + 0.5 },                   // étagères du mur nord
  { x0: 1.8, x1: 3.7, z0: Z0 - 1, z1: Z0 + 0.5 }
];
// points de passage pour contourner les meubles
export const PASSAGES = [[2.6, 0.2], [2.7, 1.2], [1.6, -0.2], [-1.2, -0.15], [-2.4, 0.15], [-2.7, 1.0], [-1.3, 1.6], [0.4, 1.75], [1.9, 1.6], [-3.1, -1.2], [-3.1, 1.3], [2.6, -1.0], [1.8, -2.25], [-1.0, -2.2]].map(([x, z]) => ({ x, z }));
