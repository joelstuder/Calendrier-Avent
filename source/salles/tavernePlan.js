// Plan de la taverne (en mètres) — x vers la droite et z vers la porte quand on entre (on regarde vers -z).
// Le comptoir est à gauche en entrant, les tables de jeu à droite, la cheminée au fond.
export const X0 = -6, X1 = 6, Z0 = -6, Z1 = 4.8, H = 3.2;
export const PORTE = { x: 0.4, z: Z1 };
export const COMPTOIR = { x0: -4.15, x1: -3.5, z0: -2.5, z1: 2.7, h: 1.08 };
export const TABLE_DUO = { x: 0.4, z: 1.05, l: 2.3, p: 0.95 };              // Perceval et Karadoc
export const TABLE_JEU = { x: 4.1, z: -1.7, l: 1.35, p: 1.25 };             // cul de chouette
export const TABLE_FOND = { x: 2.2, z: -4.65, l: 1.7, p: 0.9 };             // le tricheur, devant la case 22
export const TABLE_COIN = { x: -4.9, z: 4.0, l: 1.1, p: 0.8 };              // deux buveurs, près de la porte
export const CHEMINEE = { x: -3.0, l: 2.0 };
export const TAS = { x: 4.5, z: 3.35 };                                     // les artichauts
export const CAGE = { x: -3.82, z: -1.9 };
export const PASSE_PLAT = { z: -1.55, y: 1.42 };
// où l'on ne marche pas (avec la place du corps)
export const RECTS = [
  { x0: -12, x1: -3.0, z0: -2.95, z1: 9 },                                  // comptoir, et la table du coin
  { x0: -1.35, x1: 2.2, z0: -0.45, z1: 2.0 },                               // table des chevaliers
  { x0: 1.9, x1: 12, z0: 0.1, z1: 1.65 },                                   // cloison et tonneaux : on passe forcément à gauche
  { x0: 3.15, x1: 5.3, z0: -2.95, z1: -0.45 },                              // table de jeu
  { x0: 1.1, x1: 3.3, z0: -12, z1: -3.85 },                                 // table du fond
  { x0: -4.2, x1: -1.8, z0: -12, z1: -4.8 },                                // cheminée
  { x0: 3.1, x1: 12, z0: 2.2, z1: 12 }                                      // le coin aux artichauts
];
// le 23, dame Godaille et Tonnelet sont accoudés au comptoir : on passe un peu plus au large
export const BAR = { x: -3.12, zGrande: 0.6, zPetit: -0.35 };
export const RECT_BAR = { x0: -4, x1: -2.5, z0: -0.9, z1: 1.1 };
export const PASSAGES = [[-2.15, 3.0], [-2.15, -1.0], [0.6, -1.1], [2.5, -1.3], [2.7, -3.4], [0.4, -3.3], [-1.2, -3.3], [-2.6, -3.7], [2.4, 2.9], [0.4, 3.2], [4.4, -3.4], [5.65, -3.3]].map(([x, z]) => ({ x, z }));
