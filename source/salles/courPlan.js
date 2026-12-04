// Plan de la cour du château (en mètres) — x vers l'est, z vers le sud, y vers le haut.
// La façade du château (la salle du trône) est à l'ouest ; la Grande Porte à l'est ; le labo de Merlin
// caché au nord-ouest, derrière la grosse tour ronde ; la chapelle sur le chemin du labo.
export const XF = -16;                 // façade du château (face est)
export const ZD = 2;                   // axe de la porte du château
export const XE = 20;                  // rempart est (face intérieure)
export const ZN = -16, ZS = 16;        // remparts nord et sud (faces intérieures)
export const XO = -30;                 // mur ouest de la basse-cour du labo
export const ZCH = -11;                // mur nord du château (côté basse-cour)
export const EP = 2.6;                 // épaisseur des remparts
export const H_MUR = 9;                // hauteur du chemin de ronde
export const H_FACADE = 14;            // hauteur de la façade sous le toit
export const TOUR = { x: -16, z: -8, r: 3.4, h: 18 };
export const DONJON = { x: -24, z: 6, c: 9, h: 27 };
export const LABO = { x0: -29.6, x1: -23, z0: -15.6, z1: -11.6, zPorte: -13.6 };
export const CHAPELLE = { x0: -9, x1: -1, z0: -16, z1: -9.6, xPorte: -5 };
export const APPENTIS = { x0: 3, x1: 12.5, z0: -16, z1: -12.6 };
export const PUITS = { x: 3.5, z: -1.5 };
export const PORTE_G = { x: 18.5, z: 0, demi: 2.4, h: 4.0, x1: 27, W: 7.2 };   // Grande Porte : face intérieure, demi-largeur, naissance de l'arc
export const LICE = { x0: -9, x1: 0, z0: 7.5, z1: 15.4 };
export const POTAGER = { x0: 6, x1: 15, z0: 10.5, z1: 15.3 };            // place réservée (potager de Guethenoc, en attente)
