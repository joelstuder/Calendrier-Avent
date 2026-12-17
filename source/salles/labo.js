// Salle 6 — Le laboratoire de Merlin (cases 17 à 19), un bâtiment au nord-ouest de la cour (porte de retour vers la cour).
// D'après les captures fournies par Joel (deux époques de décor : Paris aux Livres I-II, Lyon à partir du III) :
// l'ambiance plus que la copie. Une pièce basse et très chargée, un vrai bazar : pierre du château noircie de suie,
// fenêtre à losanges de plomb au fond avec des fioles colorées à contre-jour, cheminée avec tresses d'ail et crâne,
// établi couvert de fioles, poutres basses où tout pend (ail, herbes, pattes griffues, fourrure…), étagères du sol au
// plafond, grimoires, parchemins, un coin menuiserie (pour les plaques de dissimulation), une brûlure au plafond.
// Plan : laboPlan.js. Personnages et scènes (17 : Élias seul après l'explosion ; 18 : le concours de potions ;
// 19 : la case cachée sous une plaque de dissimulation ; 20 et après : calme) : laboScenes.js.
import * as THREE from 'three';
import { Fusion } from './fusion.js';
import * as P from './laboPlan.js';
import * as LT from './laboTextures.js';
import * as O from './taverneObjets.js';
import * as CT from './courTextures.js';
import { texPeau } from './salleAManger.js';
import { construireScenes } from './laboScenes.js';
import { creerItineraire, horsDe } from './itineraire.js';
import { creerCase, creerFlamme, creerBraises, creerPoussiere, vaciller, MATERIAUX } from '../elements.js';
import { rng } from '../textures.js';

export const ressources = { textures: ['mur', 'sol', 'bois', 'bois-sombre'] };
const PI = Math.PI;
const tour = (pts, seg = 12) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
const std = (color, roughness = 0.8, metalness = 0, plus = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...plus });

// ── Formes de fioles (profils tournés), à l'échelle k ──
const FORMES = [
  [[0, 0], [0.05, 0], [0.065, 0.04], [0.06, 0.09], [0.02, 0.12], [0.016, 0.19], [0.022, 0.2], [0, 0.2]],          // ballon
  [[0, 0], [0.035, 0], [0.038, 0.16], [0.02, 0.19], [0.014, 0.24], [0.02, 0.25], [0, 0.25]],                       // bouteille haute
  [[0, 0], [0.06, 0], [0.02, 0.13], [0.016, 0.18], [0.022, 0.19], [0, 0.19]],                                      // conique
  [[0, 0], [0.04, 0], [0.045, 0.05], [0.03, 0.08], [0.012, 0.09], [0.012, 0.12], [0, 0.12]],                       // petite fiole
  [[0, 0], [0.085, 0], [0.11, 0.08], [0.1, 0.18], [0.05, 0.25], [0.035, 0.3], [0.04, 0.31], [0, 0.31]]             // dame-jeanne
];

export function construireLabo({ res, moteur }) {
  const groupe = new THREE.Group();
  const add = (m, parent = groupe) => { parent.add(m); return m; };
  const jour = moteur?.jour ?? 18;
  const r = rng(117), flammes = [];
  const F = new Fusion();                 // murs (arrêtent le doigt)
  const G = new Fusion();                 // meubles et objets
  const { X0, X1, Z0, Z1, H } = P, LX = X1 - X0, LZ = Z1 - Z0;

  // ── Matériaux ──
  const photo = (nom, u, c, ru = 0.9, relief = 1.4) => { const m = res.materiau(nom, 1, 1, { color: c, roughness: ru, relief }); m.userData.uvMonde = u; return m; };
  const M = {
    mur: photo('mur', 2.4, 0x7a736a, 0.95, 1.7), murSuie: photo('mur', 2.4, 0x4a453f, 0.98, 1.7),
    poutre: photo('bois', 1.6, 0x4a3828), plafond: photo('bois-sombre', 2.2, 0x2a2018), meuble: photo('bois-sombre', 1.3, 0x5a4636, 0.7),
    clair: photo('bois', 1.1, 0x8e7458), etagere: photo('bois-sombre', 1.4, 0x4c3a2c, 0.8),
    ...O.materiaux(), tonneau: (() => { const m = new THREE.MeshStandardMaterial({ map: CT.planches([110, 74, 44], 11, 8), roughness: 0.8 }); m.userData.uvMonde = 1; return m; })(),
    fer: MATERIAUX.FER, os: std(0xd8ceb4, 0.7), crane: std(0xcdbf9e, 0.65), cire: std(0xeee0c0, 0.6, 0, { emissive: 0x3a2408 }),
    herbe: std(0x56663a, 1), herbeSeche: std(0x8a7a4a, 1), sapin: std(0x2f4a30, 1), griffe: std(0x2a2420, 0.6), plume: std(0x16161c, 0.5, 0.1),
    parchemin: std(0xd8c69a, 0.95), cuirLivre: std(0x5a2a1e, 0.8), cuirLivre2: std(0x2e3a2a, 0.8), cuirLivre3: std(0x6a4a2a, 0.8),
    corne: std(0xc8b48a, 0.6), sciure: std(0xc8a878, 1), poisson: std(0x8a8070, 0.5, 0.2), cuivre: std(0xb06a3a, 0.4, 0.8),
    grimoires: new THREE.MeshStandardMaterial({ map: LT.grimoires(3), roughness: 0.85 }), grimoires2: new THREE.MeshStandardMaterial({ map: LT.grimoires(8), roughness: 0.85 }),
    etiquette: new THREE.MeshStandardMaterial({ map: LT.etiquette(9), roughness: 0.9 })
  };
  // le verre des fioles : couleurs vives, un peu lumineuses (elles prennent la lumière de la fenêtre et des bougies)
  const VERRES = [0x3aa04a, 0xb02a2a, 0xd8901e, 0x2a5ac0, 0x7a3aa8, 0x2a8a8a, 0xc8c040].map((c) => std(c, 0.12, 0.1, { transparent: true, opacity: 0.78, emissive: c, emissiveIntensity: 0.22 }));
  const verreClair = std(0xc8d4c0, 0.08, 0.2, { transparent: true, opacity: 0.4 });

  // ── Sol, murs, plafond bas, poutres ──
  const sol = add(new THREE.Mesh(new THREE.PlaneGeometry(LX, LZ), res.materiau('sol', LX / 2.6, LZ / 2.6, { color: 0x5e5850, roughness: 1, relief: 1 })));
  sol.rotation.x = -PI / 2; sol.userData.sol = true;
  const E = 0.5;                                                          // épaisseur des murs (fenêtre profonde)
  // ouest, percé de la fenêtre
  const W = P.FENETRE, zf0 = W.z - W.l / 2, zf1 = W.z + W.l / 2;
  F.boite(M.mur, E, H, zf0 - (Z0 - E), X0 - E / 2, H / 2, (zf0 + Z0 - E) / 2);
  F.boite(M.mur, E, H, Z1 + E - zf1, X0 - E / 2, H / 2, (zf1 + Z1 + E) / 2);
  F.boite(M.mur, E, W.y0, W.l, X0 - E / 2, W.y0 / 2, W.z);
  F.boite(M.mur, E, H - W.y1, W.l, X0 - E / 2, (H + W.y1) / 2, W.z);
  // est, percé de la porte
  const D = P.PORTE, zd0 = D.z - D.demi, zd1 = D.z + D.demi;
  F.boite(M.mur, E, H, zd0 - (Z0 - E), X1 + E / 2, H / 2, (zd0 + Z0 - E) / 2);
  F.boite(M.mur, E, H, Z1 + E - zd1, X1 + E / 2, H / 2, (zd1 + Z1 + E) / 2);
  F.boite(M.mur, E, H - D.h, 2 * D.demi, X1 + E / 2, (H + D.h) / 2, D.z);
  // nord et sud (le sud, autour de la cheminée, est noirci)
  F.boite(M.mur, LX + 2 * E, H, E, 0, H / 2, Z0 - E / 2);
  F.boite(M.murSuie, LX + 2 * E, H, E, 0, H / 2, Z1 + E / 2);
  const plafond = add(new THREE.Mesh(new THREE.PlaneGeometry(LX, LZ), M.plafond)); plafond.rotation.x = PI / 2; plafond.position.y = H;
  { const uv = plafond.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * LX / 2.2, uv.getY(i) * LZ / 2.2); M.plafond.map.wrapS = M.plafond.map.wrapT = THREE.RepeatWrapping; }
  const POUTRES = [-1.75, 0.1, 1.9];
  for (const z of POUTRES) F.ajouter(M.poutre, new THREE.BoxGeometry(LX, 0.3, 0.26), 0, H - 0.15, z, 0.015, 0, 0.004);
  for (let k = 0; k < 13; k++) F.boite(M.poutre, 0.11, 0.12, LZ, X0 + 0.3 + k * (LX - 0.6) / 12, H - 0.06, 0);
  // embrasure et rebord de la fenêtre, croisée
  F.boite(M.mur, E + 0.12, 0.08, W.l + 0.2, X0 - E / 2 + 0.04, W.y0 - 0.02, W.z);

  // ── La fenêtre du fond, et le jour verdâtre qui entre ──
  const vitre = add(new THREE.Mesh(new THREE.PlaneGeometry(W.l, W.y1 - W.y0), new THREE.MeshBasicMaterial({ map: LT.fenetre(), color: 0xdfe8d2, fog: false })));
  vitre.position.set(X0 - E + 0.1, (W.y0 + W.y1) / 2, W.z); vitre.rotation.y = PI / 2;
  const jourVitre = add(new THREE.SpotLight(0xd8efc0, 34, 11, 0.62, 0.8, 1.2));
  jourVitre.position.set(X0 - 1.6, 2.6, W.z); jourVitre.target.position.set(1.0, 0.3, 0.35); add(jourVitre.target);
  jourVitre.castShadow = true; jourVitre.shadow.mapSize.set(1024, 1024); jourVitre.shadow.bias = -0.0008; jourVitre.shadow.normalBias = 0.03; jourVitre.shadow.camera.near = 0.6;
  // une rangée de fioles sur le rebord, et une planche en travers de la fenêtre, chargée de fioles à contre-jour
  const fiole = (x, y, z, k = 1, f = null, v = null) => {
    const forme = FORMES[f ?? Math.floor(r() * 4)], verre = v ?? VERRES[Math.floor(r() * VERRES.length)];
    G.ajouter(verre, tour(forme, 12), x, y, z, 0, 0, 0, k, k, k);
    G.ajouter(M.buche, new THREE.CylinderGeometry(0.014 * k, 0.012 * k, 0.03 * k, 6), x, y + (forme[forme.length - 1][1] + 0.006) * k, z);
  };
  for (let i = 0; i < 6; i++) fiole(X0 - 0.12 - (i % 2) * 0.15, W.y0 + 0.02, W.z - 0.48 + i * 0.19, 1.1 + r() * 0.5);
  G.boite(M.etagere, 0.24, 0.04, W.l + 0.5, X0 + 0.08, 1.88, W.z);
  for (const s of [-1, 1]) G.boite(M.fer, 0.2, 0.03, 0.03, X0 + 0.08, 1.84, W.z + s * 0.65);
  [[0, 1.45], [4, 0.8], [1, 1.3], [2, 1.5], [0, 1.1], [3, 1.6], [1, 1.25], [2, 1.2]].forEach(([f, k], i) => fiole(X0 + 0.06 + (i % 2) * 0.06, 1.9, W.z - 0.62 + i * 0.175, k * 0.9, f));
  // table sous la fenêtre : mortier, herbes, bougies
  O.table(G, { meuble: M.meuble, poutre: M.poutre }, X0 + 0.32, W.z, 0.5, 1.55, 0.92);
  G.ajouter(M.gres, tour([[0, 0], [0.07, 0], [0.09, 0.08], [0.085, 0.1], [0.06, 0.03], [0, 0.03]]), X0 + 0.3, 0.92, W.z - 0.35);
  G.ajouter(M.clair, new THREE.CylinderGeometry(0.015, 0.025, 0.2, 6), X0 + 0.3, 1.02, W.z - 0.33, 0.5, 0, 0.3);
  for (let i = 0; i < 4; i++) G.ajouter([M.herbe, M.herbeSeche, M.sapin][i % 3], new THREE.ConeGeometry(0.05, 0.28, 5), X0 + 0.3, 0.96, W.z + 0.05 + i * 0.1, 0, 0, PI / 2);
  const bougie = (x, y, z, h = 0.14, e = 0.2, flamme = true) => {
    G.ajouter(M.cire, new THREE.CylinderGeometry(0.025, 0.03, h, 8), x, y + h / 2, z);
    G.ajouter(M.cire, new THREE.CylinderGeometry(0.04, 0.035, 0.02, 8), x, y + 0.01, z, 0, 0, 0, 1.3, 1, 1.1);   // la cire coulée
    if (!flamme) return; const f = creerFlamme(e); f.position.set(x, y + h + 0.035, z); add(f); flammes.push(f);
  };
  bougie(X0 + 0.32, 0.92, W.z + 0.55, 0.22, 0.24); bougie(X0 + 0.25, 0.92, W.z + 0.62, 0.12, 0.2);

  // ── Les cases (encadrements de pierre plus sombre) ──
  const cases = {};
  for (const j of [17, 18, 19]) {
    const q = P.CASES[j], c = creerCase(j, q.x, q.z, q.ry, { hauteur: q.hauteur, recul: q.recul });
    add(c.groupe); cases[j] = c; c.reculOuverture = q.recul;
    c.groupe.traverse((o) => { if (o.isMesh && o.material?.color?.getHex?.() === 0x8f816c) o.material.color.setHex(0x6e665a); });
  }

  // ── Étagères du mur nord, de part et d'autre de la case 18 : du sol au plafond, pleines à craquer ──
  const etageres = (xa, xb) => {
    const z = Z0 + 0.2, xc = (xa + xb) / 2, l = xb - xa;
    for (const x of [xa + 0.04, xb - 0.04, xc]) G.boite(M.etagere, 0.06, H - 0.35, 0.4, x, (H - 0.35) / 2, z);
    G.boite(M.etagere, l, 2.95, 0.03, xc, 1.475, Z0 + 0.015);
    for (const y of [0.12, 0.66, 1.2, 1.74, 2.28, 2.82]) {
      G.boite(M.etagere, l, 0.045, 0.4, xc, y, z);
      if (y > 2.8) continue;
      // de quoi remplir : grimoires en rangées, fioles, bocaux, parchemins roulés, un crâne, des cornes
      let x = xa + 0.1;
      while (x < xb - 0.12) {
        const q = r(), w = 0.2 + r() * 0.3;
        if (q < 0.3) {
          const h = 0.3 + r() * 0.12, mat = r() < 0.5 ? M.grimoires : M.grimoires2;
          const geo = new THREE.BoxGeometry(w, h, 0.26); const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * w * 1.6 + x);
          G.ajouter(mat, geo, x + w / 2, y + 0.023 + h / 2, z + 0.02);
        } else if (q < 0.62) {
          const n = 1 + Math.floor(r() * 3); for (let i = 0; i < n; i++) fiole(x + 0.06 + i * 0.1, y + 0.023, z + (r() - 0.5) * 0.15, 0.9 + r() * 0.6);
        } else if (q < 0.8) {
          // bocal en grès, bouché de cire, avec son étiquette
          const k = 0.8 + r() * 0.5;
          G.ajouter(r() < 0.5 ? M.gres : M.gresSombre, tour([[0, 0], [0.07, 0], [0.08, 0.12], [0.05, 0.17], [0.05, 0.2], [0, 0.2]]), x + 0.09, y + 0.023, z, 0, r() * 6, 0, k, k, k);
          G.ajouter(M.etiquette, new THREE.PlaneGeometry(0.07, 0.05), x + 0.09, y + 0.023 + 0.09 * k, z + 0.08 * k, 0, 0, 0, k, k, k);
        } else if (q < 0.92) {
          for (let i = 0; i < 3; i++) G.ajouter(M.parchemin, new THREE.CylinderGeometry(0.03, 0.03, 0.34, 8), x + 0.1, y + 0.05 + i * 0.045, z - 0.02 + (i % 2) * 0.05, 0, 0.2 * i, PI / 2);
        } else {
          G.ajouter(M.crane, new THREE.SphereGeometry(0.085, 12, 10), x + 0.1, y + 0.12, z + 0.02, 0, 0, 0, 1, 0.95, 1.2);
          G.ajouter(M.crane, new THREE.BoxGeometry(0.1, 0.05, 0.1), x + 0.1, y + 0.05, z + 0.07);
          for (const s of [-1, 1]) G.ajouter(M.noir, new THREE.SphereGeometry(0.022, 8, 6), x + 0.1 + s * 0.035, y + 0.13, z + 0.115);
        }
        x += w + 0.03;
      }
    }
    // des bottes d'herbes accrochées aux montants
    for (const x of [xa + 0.04, xb - 0.04]) G.ajouter([M.herbeSeche, M.herbe][Math.floor(r() * 2)], new THREE.ConeGeometry(0.07, 0.4, 6), x, 2.5, z + 0.22, PI);
  };
  etageres(-3.3, -1.2); etageres(1.8, 3.7);

  // ── L'établi, au milieu : bougies, mortier, grimoire ouvert, alambic de cuivre, fioles, parchemins ──
  const T = P.ETABLI;
  {
    const x = T.x, z = T.z, l = T.l, p = T.p, h = T.h;
    G.boite(M.meuble, l, 0.08, p, x, h - 0.04, z);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) G.boite(M.meuble, 0.1, h - 0.08, 0.1, x + sx * (l / 2 - 0.1), (h - 0.08) / 2, z + sz * (p / 2 - 0.1));
    G.boite(M.meuble, l - 0.2, 0.04, p - 0.15, x, 0.22, z);
    // en dessous : jarres, un panier, des livres
    for (let i = 0; i < 3; i++) G.ajouter(M.gresSombre, tour([[0, 0], [0.1, 0], [0.13, 0.1], [0.12, 0.24], [0.06, 0.3], [0, 0.3]]), x - 0.8 + i * 0.32, 0.24, z + (i % 2) * 0.1, 0, i, 0);
    for (let i = 0; i < 4; i++) G.boite([M.cuirLivre, M.cuirLivre2, M.cuirLivre3][i % 3], 0.34, 0.07, 0.24, x + 0.5, 0.275 + i * 0.07, z, (r() - 0.5) * 0.4);
    // dessus
    const y = h;
    G.boite(M.cuirLivre, 0.42, 0.05, 0.3, x - 0.1, y + 0.025, z + 0.14, 0.15);                          // grimoire ouvert
    for (const s of [-1, 1]) G.ajouter(M.parchemin, new THREE.BoxGeometry(0.2, 0.012, 0.28), x - 0.1 + s * 0.1, y + 0.057, z + 0.14, 0, 0.15, -s * 0.06);
    G.ajouter(M.gres, tour([[0, 0], [0.07, 0], [0.09, 0.08], [0.085, 0.1], [0.06, 0.03], [0, 0.03]]), x + 0.4, y, z + 0.22);
    G.ajouter(M.clair, new THREE.CylinderGeometry(0.015, 0.025, 0.2, 6), x + 0.42, y + 0.1, z + 0.24, 0.4, 0, -0.3);
    // alambic : panse de cuivre, chapiteau, col qui descend vers une fiole
    G.ajouter(M.cuivre, new THREE.SphereGeometry(0.11, 14, 10), x - 0.55, y + 0.13, z - 0.18);
    G.ajouter(M.cuivre, new THREE.ConeGeometry(0.06, 0.14, 12), x - 0.55, y + 0.29, z - 0.18);
    G.ajouter(M.cuivre, new THREE.CylinderGeometry(0.012, 0.012, 0.42, 6), x - 0.4, y + 0.27, z - 0.18, 0, 0, -1.1);
    for (let i = 0; i < 6; i++) fiole(x + 0.46 + (i % 3) * 0.11, y, z - 0.27 + Math.floor(i / 3) * 0.11, 0.75 + r() * 0.35);
    bougie(x - 0.35, y, z + 0.28, 0.18, 0.22); bougie(x + 0.15, y, z + 0.3, 0.1, 0.2); bougie(x + 0.85, y, z - 0.25, 0.2, 0.22);
  }

  // ── La cheminée, au mur sud ──
  const C = P.CHEMINEE;
  {
    const x = C.x, z = Z1;
    for (const s of [-1, 1]) F.boite(M.mur, 0.36, 1.35, 0.7, x + s * 0.86, 0.675, z - 0.35);
    F.boite(M.poutre, 2.2, 0.24, 0.8, x, 1.47, z - 0.4);
    F.ajouter(M.murSuie, new THREE.CylinderGeometry(0.55, 1.15, 1.6, 4, 1), x, 2.39, z - 0.12, 0, PI / 4, 0, 1, 1, 0.5);
    F.boite(M.noir, 1.4, 1.35, 0.04, x, 0.675, z - 0.03); for (const s of [-1, 1]) F.boite(M.noir, 0.02, 1.35, 0.6, x + s * 0.67, 0.675, z - 0.33);
    F.boite(M.mur, 2.3, 0.1, 1.0, x, 0.05, z - 0.5);
    for (const [dx, ry, yy] of [[-0.12, 0.2, 0.2], [0.14, -0.25, 0.2], [0, 0.05, 0.35]]) G.ajouter(M.buche, new THREE.CylinderGeometry(0.08, 0.09, 0.8, 8), x + dx, yy, z - 0.35, 0, ry, PI / 2);
    // le grand chaudron sur son trépied (le 17, après l'explosion, il a été jeté hors du feu)
    if (jour === 17) {
      O.marmite(G, M, x + 0.95, 0, z - 1.05);
    } else {
      O.marmite(G, M, x, 0.5, z - 0.38);
      for (let k = 0; k < 3; k++) G.ajouter(M.fer, new THREE.CylinderGeometry(0.012, 0.012, 0.6, 5), x + Math.cos(k * 2.1) * 0.2, 0.28, z - 0.38 + Math.sin(k * 2.1) * 0.2, Math.sin(k * 2.1) * 0.3, 0, -Math.cos(k * 2.1) * 0.3);
    }
    // sur le manteau : un crâne, une bougie, des fioles, un bocal
    const ym = 1.59;
    const zm = z - 0.68;
    G.ajouter(M.crane, new THREE.SphereGeometry(0.1, 14, 10), x - 0.55, ym + 0.12, zm, 0, 0, 0, 1, 0.95, 1.2);
    G.ajouter(M.crane, new THREE.BoxGeometry(0.12, 0.06, 0.11), x - 0.55, ym + 0.04, zm - 0.07);
    for (const s of [-1, 1]) G.ajouter(M.noir, new THREE.SphereGeometry(0.026, 8, 6), x - 0.55 + s * 0.04, ym + 0.13, zm - 0.12);
    bougie(x - 0.32, ym, zm, 0.16, 0.22);
    fiole(x + 0.2, ym, zm, 1.3, 1); fiole(x + 0.4, ym, zm + 0.05, 1.1, 0); fiole(x + 0.62, ym, zm, 1.2, 2);
    // tresses d'ail de part et d'autre de la hotte
    for (const s of [-1, 1]) { O.ail(G, M, x + s * 1.15, 2.85, z - 0.12, 1.25); O.ail(G, M, x + s * 1.32, 2.75, z - 0.12, 1.05); }
  }
  const braises = creerBraises(C.x, 0.3, Z1 - 0.38, jour === 17 ? 10 : 30); add(braises.objet);
  for (const [dx, dy, e] of jour === 17 ? [[0, 0.3, 0.4]] : [[-0.18, 0.4, 0.7], [0.16, 0.42, 0.75], [0, 0.55, 0.8]]) { const f = creerFlamme(e); f.position.set(C.x + dx, dy, Z1 - 0.36); add(f); flammes.push(f); }

  // ── Le coin menuiserie, près de la porte : deux tréteaux, une planche, une scie, de la sciure ──
  {
    const Mz = P.MENUISERIE, x = Mz.x, z = Mz.z;
    for (const s of [-1, 1]) {
      G.boite(M.clair, 0.08, 0.08, 0.7, x + s * 0.55, 0.62, z);
      for (const t of [-1, 1]) G.ajouter(M.clair, new THREE.BoxGeometry(0.05, 0.66, 0.05), x + s * 0.55, 0.31, z + t * 0.22, t * 0.28, 0, 0);
    }
    G.boite(M.clair, 1.6, 0.04, 0.5, x, 0.68, z, 0.05);
    G.boite(M.fer, 0.5, 0.004, 0.1, x + 0.3, 0.705, z - 0.05, 0.6); G.boite(M.clair, 0.12, 0.04, 0.05, x + 0.07, 0.715, z + 0.09, 0.6);
    for (let i = 0; i < 4; i++) G.ajouter(M.clair, new THREE.BoxGeometry(0.3 + r() * 0.15, 1.7 + r() * 0.4, 0.035), x - 0.2 + i * 0.28, 0.9, Z1 - 0.12, -0.18 - r() * 0.08, 0, (r() - 0.5) * 0.05);
    const sciure = new THREE.Mesh(new THREE.CircleGeometry(0.75, 18), new THREE.MeshStandardMaterial({ map: CT.paille(true), color: 0xd8b888, transparent: true, opacity: 0.55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 }));
    sciure.rotation.x = -PI / 2; sciure.position.set(x, 0.006, z - 0.1); sciure.scale.set(1.4, 0.8, 1); sciure.userData.sol = true; add(sciure);
    G.ajouter(M.fer, new THREE.CylinderGeometry(0.015, 0.015, 0.3, 5), x - 0.4, 0.71, z + 0.12, 0, 0.3, PI / 2);   // marteau
    G.boite(M.clair, 0.08, 0.06, 0.12, x - 0.28, 0.72, z + 0.12, 0.3);
  }

  // ── Le coffre clouté (côté est) : sur la plaque invisible posée dessus, le 19, trois fioles flottent ──
  {
    const x = P.COFFRE.x, z = P.COFFRE.z;
    G.boite(M.meuble, 0.55, 0.5, 0.9, x, 0.25, z); G.boite(M.meuble, 0.58, 0.08, 0.94, x, 0.53, z);
    for (const dz of [-0.3, 0.3]) G.boite(M.fer, 0.6, 0.56, 0.05, x, 0.28, z + dz);
    G.ajouter(M.fer, new THREE.TorusGeometry(0.05, 0.012, 6, 12), x - 0.29, 0.38, z, 0, PI / 2, 0);
  }

  // ── Recoins : piles de grimoires, nasse, jarres, seau, tonnelet, parchemins par terre ──
  {
    const pile = (x, z, n, ry = 0) => { for (let i = 0; i < n; i++) G.boite([M.cuirLivre, M.cuirLivre2, M.cuirLivre3][(((i + Math.round(x * 3)) % 3) + 3) % 3], 0.36 - (i % 2) * 0.04, 0.075, 0.27, x, 0.04 + i * 0.075, z, ry + (r() - 0.5) * 0.5); };
    pile(X0 + 0.4, Z1 - 0.35, 6); pile(X0 + 0.75, Z1 - 0.3, 3, 0.4); pile(X0 + 0.35, -2.75 + 0.3, 4); pile(1.55, Z0 + 0.35, 5);
    // la nasse en grillage (comme dans les vieux épisodes)
    const nasse = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.6, 10, 3, true), new THREE.MeshBasicMaterial({ color: 0x2a2620, wireframe: true }));
    nasse.rotation.z = PI / 2; nasse.position.set(X0 + 0.35, 0.22, Z1 - 0.95); add(nasse);
    for (let i = 0; i < 3; i++) G.ajouter(M.gresSombre, tour([[0, 0], [0.12, 0], [0.15, 0.14], [0.12, 0.32], [0.06, 0.4], [0.07, 0.44], [0, 0.44]]), X0 + 0.3 + i * 0.3, 0, Z0 + 0.3 + (i % 2) * 0.12, 0, i, 0, 0.9, 0.9, 0.9);
    O.seau(G, M, 2.6, 0, 1.95); O.seau(G, M, X1 - 0.35, 0, -0.6);
    for (let i = 0; i < 5; i++) G.ajouter(M.parchemin, new THREE.CylinderGeometry(0.028, 0.028, 0.32, 8), -2.6 + r() * 4.5, 0.028, -0.2 + r() * 2.2, 0, r() * 6, PI / 2);
    // un seau de bois plein de plantes, une dame-jeanne près de la porte
    G.ajouter(M.herbe, new THREE.SphereGeometry(0.2, 9, 7), 2.6, 0.36, 1.95, 0, 0, 0, 1, 0.8, 1);
    fiole(X1 - 0.4, 0, -1.15, 1.5, 4, VERRES[0]);
  }

  // ── Ce qui pend des poutres : ail, bottes d'herbes, pattes griffues, poisson séché, fourrure, louches, une cage ──
  {
    const pendre = (x, z, quoi) => {
      const yb = H - 0.3;
      if (quoi === 'ail') { O.ail(G, M, x, yb, z, 0.9); return; }
      G.ajouter(M.corde, new THREE.CylinderGeometry(0.006, 0.006, 0.25, 4), x, yb - 0.12, z);
      if (quoi === 'herbes') for (let k = 0; k < 6; k++) { const a = k; G.ajouter([M.herbe, M.herbeSeche, M.sapin][(((k + Math.round(x)) % 3) + 3) % 3], new THREE.CylinderGeometry(0.01, 0.024, 0.5, 4), x + Math.cos(a) * 0.03, yb - 0.48, z + Math.sin(a) * 0.03, Math.sin(a) * 0.15, 0, Math.cos(a) * 0.15); }
      if (quoi === 'pattes') for (let k = 0; k < 3; k++) { G.ajouter(M.griffe, new THREE.CylinderGeometry(0.012, 0.02, 0.35, 5), x + (k - 1) * 0.05, yb - 0.42, z, 0, 0, (k - 1) * 0.12); for (let d = 0; d < 3; d++) G.ajouter(M.os, new THREE.ConeGeometry(0.008, 0.07, 4), x + (k - 1) * 0.05 + (d - 1) * 0.02, yb - 0.63, z + 0.01, PI + (d - 1) * 0.3, 0, 0); }
      if (quoi === 'poisson') { G.ajouter(M.poisson, new THREE.SphereGeometry(0.1, 10, 8), x, yb - 0.45, z, 0, 0, 0, 0.35, 1.6, 0.9); G.ajouter(M.poisson, new THREE.ConeGeometry(0.07, 0.12, 4), x, yb - 0.23, z, 0, 0, 0, 0.3, 1, 1); }
      if (quoi === 'louche') { G.ajouter(M.fer, new THREE.CylinderGeometry(0.008, 0.008, 0.45, 5), x, yb - 0.45, z); G.ajouter(M.fer, new THREE.SphereGeometry(0.05, 8, 6, 0, PI * 2, PI / 2, PI / 2), x, yb - 0.67, z); }
      if (quoi === 'cage') { G.ajouter(M.fer, new THREE.CylinderGeometry(0.12, 0.14, 0.3, 8, 1, true), x, yb - 0.4, z); G.ajouter(M.fer, new THREE.ConeGeometry(0.13, 0.12, 8), x, yb - 0.19, z); G.ajouter(M.griffe, new THREE.SphereGeometry(0.04, 8, 6), x, yb - 0.5, z, 0, 0, 0, 1, 0.7, 1.5); }
      if (quoi === 'plumes') for (let k = 0; k < 5; k++) G.ajouter(M.plume, new THREE.BoxGeometry(0.03, 0.3, 0.008), x + (k - 2) * 0.02, yb - 0.38, z, 0, k, (k - 2) * 0.15);
    };
    const QUOI = ['ail', 'herbes', 'pattes', 'herbes', 'poisson', 'ail', 'louche', 'herbes', 'plumes', 'cage', 'herbes', 'pattes'];
    let n = 0;
    for (const z of POUTRES) for (let x = X0 + 0.45; x < X1 - 0.4; x += 0.42 + r() * 0.35) {
      if (z > 1.5 && x > C.x - 1.1 && x < C.x + 1.1) continue;                  // pas devant la hotte
      pendre(x, z + (r() - 0.5) * 0.12, QUOI[n++ % QUOI.length]);
    }
    // une fourrure pendue à la poutre, près de la porte
    const peau = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 1.0), new THREE.MeshStandardMaterial({ map: texPeau([110, 84, 60], 21), alphaTest: 0.4, roughness: 1, side: THREE.DoubleSide }));
    peau.position.set(X1 - 0.9, H - 0.8, -1.75); peau.rotation.y = PI / 2 + 0.2; add(peau);
  }
  // une mâchoire de requin (il lui manque une dent) au-dessus de la porte
  {
    const x = X1 - 0.03, y = P.PORTE.h + 0.48, z = P.PORTE.z;
    G.ajouter(M.os, new THREE.TorusGeometry(0.22, 0.03, 6, 18, PI), x, y, z, 0, -PI / 2, PI);
    G.ajouter(M.os, new THREE.TorusGeometry(0.18, 0.025, 6, 18, PI), x, y + 0.02, z, 0, -PI / 2, 0, 1, 0.55, 1);
    for (let k = 0; k < 9; k++) { if (k === 4) continue; const a = PI * (k + 0.5) / 9; G.ajouter(M.os, new THREE.ConeGeometry(0.018, 0.06, 4), x - 0.03, y - Math.sin(a) * 0.2 + 0.03, z + Math.cos(a) * 0.2, 0, 0, 0); }
  }
  // un corbeau empaillé sur l'étagère, près de l'établi (Merlin y répète ses blagues pour le rassemblement des druides)
  {
    const x = -1.45, y = 1.765, z = Z0 + 0.22, m = M.plume;
    G.ajouter(m, new THREE.SphereGeometry(0.1, 10, 8), x, y + 0.14, z, 0, 0, 0, 0.8, 1, 1.4);
    G.ajouter(m, new THREE.SphereGeometry(0.06, 8, 6), x, y + 0.26, z + 0.1);
    G.ajouter(M.noir, new THREE.ConeGeometry(0.022, 0.09, 5), x, y + 0.25, z + 0.18, PI / 2);
    G.ajouter(m, new THREE.BoxGeometry(0.05, 0.03, 0.18), x, y + 0.1, z - 0.15, -0.5);
  }

  // ── Suie : la grande brûlure au plafond, au-dessus de l'établi, et des traînées autour de la cheminée ──
  const tache = (x, y, z, l, h, rx, ry, o = 0.9) => { const m = add(new THREE.Mesh(new THREE.PlaneGeometry(l, h), new THREE.MeshStandardMaterial({ map: CT.suie(), transparent: true, opacity: o, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 }))); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.userData.ignorerOmbre = true; return m; };
  tache(-0.6, H - 0.005, -0.4, 2.6, 2.2, PI / 2, 0, 1);
  tache(-1.3, 2.4, Z1 - 0.01, 3.2, 2.4, 0, PI, 0.8);
  if (jour === 17) {
    // le 17, juste après l'explosion : suie partout, verre brisé, parchemins éparpillés
    tache(1.0, H - 0.005, 0.6, 3.4, 3.0, PI / 2, 0, 1); tache(0.3, 2.0, Z0 + 0.01, 3.6, 2.6, 0, 0, 0.75); tache(X0 + 0.01, 1.8, -1.2, 3.0, 2.4, 0, PI / 2, 0.6);
    const eclat = std(0x6aa04a, 0.1, 0.1, { transparent: true, opacity: 0.7 });
    for (let i = 0; i < 40; i++) G.ajouter([eclat, VERRES[1], VERRES[4]][i % 3], new THREE.CircleGeometry(0.02 + r() * 0.03, 3), -1.0 + r() * 3.2, 0.005, -0.4 + r() * 1.9, -PI / 2, 0, r() * 6);
    for (let i = 0; i < 8; i++) G.ajouter(M.parchemin, new THREE.BoxGeometry(0.2, 0.004, 0.28), -2.2 + r() * 4.5, 0.004, -0.3 + r() * 2.3, 0, r() * 6, 0);
  }

  // ── Appliques et bougies ──
  const applique = (x, y, z, ry) => { const s = Math.sin(ry), c = Math.cos(ry); G.ajouter(M.fer, new THREE.BoxGeometry(0.06, 0.32, 0.03), x + s * 0.015, y, z + c * 0.015, 0, ry, 0); G.ajouter(M.fer, new THREE.BoxGeometry(0.03, 0.03, 0.18), x + s * 0.1, y - 0.08, z + c * 0.1, 0, ry, 0); G.ajouter(M.fer, new THREE.CylinderGeometry(0.055, 0.035, 0.04, 10), x + s * 0.2, y - 0.06, z + c * 0.2); bougie(x + s * 0.2, y - 0.04, z + c * 0.2, 0.15, 0.24); };
  applique(X0 + 0.02, 2.05, -0.85, PI / 2); applique(X0 + 0.02, 2.05, 0.85, PI / 2);
  bougie(X0 + 1.15, 0, 0.75, 0.3, 0.28); bougie(X0 + 1.3, 0, 0.62, 0.18, 0.22);                  // deux grosses bougies par terre, près de l'ombre sans objet applique(X1 - 0.02, 1.9, -1.0, -PI / 2); applique(2.8, 1.95, Z1 - 0.02, PI);

  // ── Lumières (peu nombreuses : iPad) ──
  const lum = [];
  const point = (c, i, x, y, z, d = 6, dec = 1.5, vac = 0.1) => { const l = add(new THREE.PointLight(c, i, d, dec)); l.position.set(x, y, z); lum.push({ l, base: i, vac, ph: r() * 9 }); return l; };
  const hemi = add(new THREE.HemisphereLight(0xd8dcc4, 0x24180e, 0.72));
  const feu = point(0xff8a40, jour === 17 ? 6 : 15, C.x, 0.9, Z1 - 0.9, 7, 1.4, 0.2);
  feu.castShadow = true; feu.shadow.mapSize.set(512, 512); feu.shadow.bias = -0.004; feu.shadow.camera.near = 0.2;
  point(0xffb070, 11, T.x, 1.75, T.z + 0.2, 5.5, 1.4);
  point(0xffb87a, 7, X0 + 0.6, 2.1, 0, 4.5, 1.5);
  point(0xffb070, 4, X0 + 1.2, 0.45, 0.7, 2.8, 1.6);
  point(0xffb070, 6, 2.6, 2.1, 1.6, 5, 1.5);

  // ── La porte de sortie, vers la cour ──
  const DW = D.demi, DH = D.h, zd = D.z;
  for (const s of [-1, 1]) F.boite(M.poutre, 0.3, DH + 0.1, 0.16, X1 + 0.05, DH / 2, zd + s * (DW + 0.06));
  F.boite(M.poutre, 0.34, 0.2, 2 * DW + 0.3, X1 + 0.05, DH + 0.1, zd);
  const dehors = add(new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshBasicMaterial({ color: 0xe8e2d2, fog: false })));
  dehors.position.set(X1 + 1.2, 1.2, zd); dehors.rotation.y = -PI / 2;
  for (const s of [-1, 1]) { const j = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.4), M.mur); j.position.set(X1 + 0.6, 1.2, zd + s * DW); j.rotation.y = s > 0 ? PI : 0; add(j); }
  const pivot = add(new THREE.Group()); pivot.position.set(X1 + 0.02, 0, zd + DW);
  const bat = new THREE.Mesh(new THREE.BoxGeometry(0.07, DH, 2 * DW), new THREE.MeshStandardMaterial({ map: CT.planches([120, 116, 104], 37, 5), roughness: 0.9 })); bat.position.set(0, DH / 2, -DW); pivot.add(bat);
  for (const y of [0.4, DH - 0.45]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.08, 2 * DW * 0.9), MATERIAUX.FER); b.position.set(-0.05, y, -DW); pivot.add(b); }
  const passage = add(new THREE.PointLight(0xfff0d8, 0, 6, 1.5)); passage.position.set(X1 - 0.4, 1.6, zd);

  // ── Les personnages et les scènes ──
  const scenes = construireScenes({ add, groupe, moteur, jour, M, cases, flammes, VERRES, fiole: { formes: FORMES, tour } });

  F.vers(groupe, { mur: true }); G.vers(groupe);
  const poussiere = creerPoussiere({ minX: X0, maxX: X1, minY: 0.3, maxY: 2.9, minZ: Z0, maxZ: Z1 }, 110); add(poussiere.objet);

  groupe.traverse((o) => {
    if (!o.isMesh || o.userData.ignorerOmbre) return;
    o.receiveShadow = true; o.castShadow = !o.userData.sol && !o.userData.mur && ![].concat(o.material).every((m) => m.isMeshBasicMaterial || m.transparent);
  });

  const porteRetour = {
    groupe: pivot, ouverture: 0, cible: 0, vers: 'cour',
    arret: { x: X1 - 1.5, z: zd, yaw: -PI / 2, pitch: 0 }, traversee: { x: X1 + 0.7, z: zd, yaw: -PI / 2, pitch: 0 },
    seuil: { x: X1 - 0.45, z: zd }, arrivee: { x: X1 - 1.35, z: zd + 0.05, yaw: PI / 2 + 0.12, pitch: -0.04 }, delaiOuverture: 1100,
    apresArrivee() { scenes.arrive?.(); },
    animer(dt) { this.ouverture += (this.cible - this.ouverture) * Math.min(1, dt * 2.4); pivot.rotation.y = this.ouverture * 1.45; passage.intensity = this.ouverture * 7; }
  };
  const act = { type: 'retour' };
  pivot.traverse((o) => { if (o.isMesh) o.userData.action = act; });

  const RECTS = [...P.RECTS, ...scenes.rectangles];
  const contre = horsDe(RECTS);
  const itin = creerItineraire(RECTS, P.PASSAGES, { marge: 0.1 });
  let tp = 0;
  return {
    groupe, cases, porteRetour, entree: { ...porteRetour.arrivee },
    depart: { x: 2.65, z: 1.55, yaw: 1.2, pitch: -0.04 },
    lumieresOmbre: { fortes: [feu], legeres: [jourVitre] },
    limites: { minX: X0 + 0.45, maxX: X1 - 0.45, minZ: Z0 + 0.5, maxZ: Z1 - 0.5 }, obstacles: [],
    contraindre: contre, itineraire: itin,
    solTouche: (p) => scenes.solTouche(p),
    scenes,
    brouillard: 0x14100c, brouillardPres: 8, brouillardLoin: 22,
    animer(t) {
      const dt = Math.min(0.05, Math.max(0, t - tp)); tp = t;
      vaciller(flammes, t); braises.animer(dt, t); poussiere.animer(dt, t);
      for (const q of lum) q.l.intensity = q.base * (1 + q.vac * (0.6 * Math.sin(t * 9 + q.ph) + 0.4 * Math.sin(t * 23 + q.ph * 2)));
      hemi.intensity = 0.72;
      scenes.animer(t, dt);
    }
  };
}
