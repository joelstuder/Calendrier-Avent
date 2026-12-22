// Salle 7 — La taverne (cases 20 à 23), hors du château, au bout du chemin de la forêt (chemin.js).
// D'après les scènes de taverne de la série (l'ambiance, pas une copie) : tout en bois, basse, sombre, ambrée, presque
// seulement des bougies ; planches verticales, enduit sale, poteaux bruts avec leur applique, petits carreaux rouges et
// jaunes, charcuterie pendue derrière le comptoir, ail, étain, dames-jeannes, tonneaux.
// Plan : tavernePlan.js. Personnages et scènes du 20 au 24 : taverneScenes.js.
import * as THREE from 'three';
import { Fusion } from './fusion.js';
import * as P from './tavernePlan.js';
import * as O from './taverneObjets.js';
import * as CT from './courTextures.js';
import * as X from './cheminTextures.js';
import { construireScenes } from './taverneScenes.js';
import { creerItineraire, horsDe } from './itineraire.js';
import { creerCase, creerFlamme, creerBraises, creerPoussiere, vaciller, MATERIAUX } from '../elements.js';
import { rng } from '../textures.js';
import { texPeau } from './salleAManger.js';

export const ressources = { textures: ['bois', 'bois-sombre', 'cour-mur', 'cour-sol'] };
const PI = Math.PI;

export function construireTaverne({ res, moteur }) {
  const groupe = new THREE.Group();
  const add = (m, parent = groupe) => { parent.add(m); return m; };
  const jour = moteur?.jour ?? 20, fermee = jour >= 24;
  const flammes = [], r = rng(77);
  const F = new Fusion();                 // murs et charpente (arrêtent le doigt)
  const G = new Fusion();                 // meubles et objets (ne l'arrêtent pas)
  const { X0, X1, Z0, Z1, H } = P, LX = X1 - X0, LZ = Z1 - Z0, cx = 0, cz = (Z0 + Z1) / 2;

  // ── Matériaux ──
  const planches = (b, s, n, u, c = 0xffffff) => { const m = new THREE.MeshStandardMaterial({ map: CT.planches(b, s, n), roughness: 0.86, color: c }); m.userData.uvMonde = u; return m; };
  const photo = (nom, u, c, ru = 0.8) => { const m = res.materiau(nom, 1, 1, { color: c, roughness: ru }); m.userData.uvMonde = u; return m; };
  const M = {
    mur: planches([92, 82, 68], 5, 7, 2.1), murClair: planches([112, 100, 82], 9, 7, 2.1), plafond: planches([66, 57, 48], 15, 6, 2.4),
    enduit: (() => { const m = new THREE.MeshStandardMaterial({ map: X.torchis([118, 112, 98], 31, 2), roughness: 1 }); m.userData.uvMonde = 3.2; return m; })(),
    sol: planches([84, 73, 60], 27, 5, 1.9), poutre: photo('bois-sombre', 1.7, 0x6c665e), poteau: photo('bois', 1.5, 0x9a9184),
    meuble: photo('bois-sombre', 1.5, 0x5c524a, 0.6), clair: photo('bois', 1.2, 0x9c8268), pierre: photo('cour-mur', 2.6, 0xb0a494, 0.95),
    tonneau: planches([110, 74, 44], 11, 8, 1), ...O.materiaux()
  };
  M.boisTonneau = M.tonneau; M.boisSombre = M.poutre; M.fer = MATERIAUX.FER;

  // ── Sol, murs, plafond bas à solives ──
  const sol = add(new THREE.Mesh(new THREE.PlaneGeometry(LX, LZ), M.sol)); sol.rotation.x = -PI / 2; sol.position.set(cx, 0, cz); sol.userData.sol = true;
  { const uv = sol.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * LX / 1.5, uv.getY(i) * LZ / 3.6); M.sol.map.wrapS = M.sol.map.wrapT = THREE.RepeatWrapping; }
  const paille = new THREE.Mesh(new THREE.PlaneGeometry(LX, LZ), new THREE.MeshStandardMaterial({ map: CT.paille(true), transparent: true, opacity: 0.16, roughness: 1, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 }));
  { paille.material.map.repeat.set(9, 8); paille.rotation.x = -PI / 2; paille.position.set(cx, 0.012, cz); paille.userData.sol = true; add(paille); }
  const DW = 0.62, DH = 2.12, xd = P.PORTE.x;           // la porte
  F.boite(M.enduit, LX, H, 0.2, cx, H / 2, Z0 - 0.1);
  F.boite(M.mur, 0.2, H, LZ, X0 - 0.1, H / 2, cz);
  F.boite(M.enduit, 0.2, H, LZ, X1 + 0.1, H / 2, cz);
  F.boite(M.murClair, xd - DW - X0, H, 0.2, (X0 + xd - DW) / 2, H / 2, Z1 + 0.1); F.boite(M.murClair, X1 - xd - DW, H, 0.2, (X1 + xd + DW) / 2, H / 2, Z1 + 0.1);
  F.boite(M.murClair, 2 * DW, H - DH, 0.2, xd, (H + DH) / 2, Z1 + 0.1);
  F.boite(M.plafond, LX, 0.1, LZ, cx, H + 0.05, cz);
  for (let k = 0; k < 14; k++) F.boite(M.poutre, 0.15, 0.17, LZ, X0 + 0.45 + k * (LX - 0.9) / 13, H - 0.085, cz);
  for (const z of [-3.0, 0.1, 2.35]) F.ajouter(M.poutre, new THREE.BoxGeometry(LX, 0.28, 0.26), cx, H - 0.3, z, 0.02, 0, 0.004);
  // pans de bois sur l'enduit, plinthe
  const pan = (x, y, z, l, h, e, rz = 0, ry = 0) => F.ajouter(M.poutre, new THREE.BoxGeometry(l, h, e), x, y, z, 0, ry, rz);
  for (const x of [-5.9, -4.35, -1.65, 0.45, 1.25, 3.2, 3.62, 5.6, 5.9]) pan(x, H / 2, Z0 + 0.05, 0.17, H, 0.12, (r() - 0.5) * 0.02);
  pan(cx, 2.78, Z0 + 0.05, LX, 0.16, 0.11); pan(cx, 0.12, Z0 + 0.06, LX, 0.24, 0.1);
  for (const z of [-5.9, -3.9, -3.05, -0.35, 0.95, 2.4, 4.7]) F.boite(M.poutre, 0.12, H, 0.17, X1 - 0.05, H / 2, z);
  F.boite(M.poutre, 0.11, 0.16, LZ, X1 - 0.05, 2.78, cz); F.boite(M.poutre, 0.1, 0.24, LZ, X1 - 0.06, 0.12, cz); F.boite(M.poutre, 0.1, 0.2, LZ, X0 + 0.06, 0.1, cz); F.boite(M.poutre, LX, 0.2, 0.1, cx, 0.1, Z1 - 0.06);
  F.ajouter(M.poutre, new THREE.BoxGeometry(0.1, 2.2, 0.14), X1 - 0.05, 1.5, 1.65, 0.65); F.ajouter(M.poutre, new THREE.BoxGeometry(0.14, 1.9, 0.1), 0.85, 1.6, Z0 + 0.05, 0, 0, 0.35);

  // ── Lumières ──
  const lum = [];                           // { l, base, zone } : les scènes peuvent baisser les lumières
  const point = (c, i, x, y, z, d = 7, dec = 1.5, vac = 0.1) => { const l = add(new THREE.PointLight(c, i, d, dec)); l.position.set(x, y, z); lum.push({ l, base: i, vac, ph: r() * 9 }); return l; };
  const hemi = add(new THREE.HemisphereLight(0xf2dcc0, 0x2c241c, fermee ? 1.35 : 0.95)); lum.push({ l: hemi, base: hemi.intensity, vac: 0, ph: 0 });
  // lumière douce au-dessus de la table des chevaliers, comme sur un plateau
  const spot = add(new THREE.SpotLight(0xffdcb4, 24, 9, 0.95, 0.9, 1.3)); spot.position.set(-0.6, 3.0, 2.5); spot.target.position.set(0.5, 0.6, 0.2); add(spot.target);
  spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.bias = -0.0006; spot.shadow.normalBias = 0.03; spot.shadow.camera.near = 0.3; lum.push({ l: spot, base: 24, vac: 0.03, ph: 1 });
  const feu = point(0xff9248, fermee ? 13 : 19, P.CHEMINEE.x, 0.95, Z0 + 1.25, 8, 1.4, 0.2);
  feu.castShadow = true; feu.shadow.mapSize.set(512, 512); feu.shadow.bias = -0.004; feu.shadow.camera.near = 0.2;

  // ── La porte : basse, en planches, dehors on devine le jour (ou la neige, le 24) ──
  for (const s of [-1, 1]) F.boite(M.poutre, 0.18, DH + 0.1, 0.34, xd + s * (DW + 0.09), DH / 2, Z1);
  F.boite(M.poutre, 2 * DW + 0.5, 0.22, 0.36, xd, DH + 0.11, Z1);
  const dehors = add(new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: new THREE.TextureLoader().load(`textures/chemin-vue${fermee ? '-neige' : ''}.jpg`), fog: false, toneMapped: false })));
  dehors.material.map.colorSpace = THREE.SRGBColorSpace; dehors.position.set(xd, 1.45, Z1 + 1.1); dehors.rotation.y = PI;
  for (const s of [-1, 1]) { const j = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.6), M.murClair); j.position.set(xd + s * DW, 1.3, Z1 + 0.65); j.rotation.y = -s * PI / 2; add(j); }
  const pivot = add(new THREE.Group()); pivot.position.set(xd + DW, 0, Z1 + 0.02);
  const bat = new THREE.Mesh(new THREE.BoxGeometry(2 * DW, DH, 0.07), new THREE.MeshStandardMaterial({ map: CT.planches([112, 80, 52], 23, 5), roughness: 0.85 })); bat.position.set(-DW, DH / 2, 0); pivot.add(bat);
  for (const y of [0.45, 1.65]) { const b = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.07, 0.03), MATERIAUX.FER); b.position.set(-0.52, y, -0.05); pivot.add(b); }
  const ann = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.015, 6, 16), MATERIAUX.FER); ann.position.set(-1.06, 1.05, -0.07); pivot.add(ann);
  // une seule lumière pour la porte qui s'ouvre et pour le passe-plat (jamais en même temps) : moins à calculer sur iPad
  const passage = add(new THREE.PointLight(0xffffff, 0, 6, 1.5)), lumCuisine = { intensity: 0 };

  // ── Fenêtres ──
  const fen = (tex, l, h, x, y, z, ry) => {
    const g = add(new THREE.Group()); g.position.set(x, y, z); g.rotation.y = ry;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(l, h), new THREE.MeshBasicMaterial({ map: tex, color: fermee ? 0x9fb0d8 : 0xffffff })); m.position.z = 0.07; g.add(m);
    const E = new Fusion(); for (const s of [-1, 1]) { E.boite(M.poutre, 0.13, h + 0.26, 0.2, s * (l / 2 + 0.06), 0, 0.06); E.boite(M.poutre, l + 0.2, 0.13, 0.2, 0, s * (h / 2 + 0.06), 0.06); } E.boite(M.poutre, l + 0.4, 0.08, 0.34, 0, -h / 2 - 0.14, 0.12); E.vers(g);
  };
  fen(O.texVitrailEtroit(), 0.46, 1.5, 4.6, 1.72, Z0, 0);
  fen(O.texFenetreLosange(), 1.15, 1.45, X1, 1.72, -4.9, -PI / 2);
  fen(O.texFenetreLosange(), 1.15, 1.35, 4.0, 1.75, Z1, PI);
  fen(O.texVitrailEtroit(), 0.46, 1.4, X0, 1.75, 3.75, PI / 2);
  if (fermee) { point(0x9ab2f0, 13, 5.0, 1.7, -4.9, 8, 1.3, 0); point(0x9ab2f0, 10, 3.9, 1.7, 3.7, 8, 1.3, 0); point(0x9ab2f0, 7, -5.1, 1.7, 3.6, 7, 1.3, 0); }

  // ── Poteaux et leur applique ──
  const bougie = (x, y, z, h = 0.16, e = 0.2) => { G.ajouter(M.cire, new THREE.CylinderGeometry(0.022, 0.026, h, 8), x, y + h / 2, z); if (fermee) return; const f = creerFlamme(e); f.position.set(x, y + h + 0.035, z); add(f); flammes.push(f); };
  const applique = (x, y, z, ry) => { const s = Math.sin(ry), c = Math.cos(ry); G.ajouter(M.clair, new THREE.BoxGeometry(0.12, 0.5, 0.04), x + s * 0.02, y, z + c * 0.02, 0, ry, 0); G.ajouter(M.clair, new THREE.BoxGeometry(0.05, 0.05, 0.2), x + s * 0.12, y + 0.02, z + c * 0.12, 0, ry, 0); G.ajouter(M.clair, new THREE.BoxGeometry(0.05, 0.22, 0.05), x + s * 0.1, y - 0.1, z + c * 0.1, 0.65 * c, 0, -0.65 * s); G.ajouter(MATERIAUX.FER, new THREE.CylinderGeometry(0.06, 0.035, 0.05, 10), x + s * 0.21, y + 0.07, z + c * 0.21); bougie(x + s * 0.21, y + 0.09, z + c * 0.21, 0.17, 0.26); };
  const poteau = (x, z, e = 0.24) => { F.ajouter(M.poteau, new THREE.BoxGeometry(e, H, e), x, H / 2, z, 0, 0.06, 0); for (const s of [-1, 1]) F.ajouter(M.poutre, new THREE.BoxGeometry(0.11, 0.75, 0.11), x + s * 0.27, H - 0.6, z, 0, 0, s * 0.75); };
  poteau(-1.32, -0.35); poteau(2.12, 0.95); poteau(2.0, 2.35, 0.2);
  applique(-1.32, 1.85, -0.22, 0); applique(-1.45, 1.85, -0.35, -PI / 2); applique(2.0, 1.85, 0.95, -PI / 2); applique(2.12, 1.85, 0.82, PI);
  applique(X1, 1.75, -3.5, -PI / 2); applique(0.45, 1.75, Z0 + 0.1, 0); applique(X1, 1.8, 0.45, -PI / 2); applique(-1.2, 1.8, Z1, PI);
  if (!fermee) { point(0xffb474, 9, -1.1, 1.95, 0.05, 6); point(0xffb474, 11, 3.2, 1.9, -1.35, 6.5); point(0xffb474, 9, 1.7, 1.95, -4.5, 7); }

  // ── La cloison (planches à mi-hauteur) et ses tonneaux : pour aller au fond, on passe devant la table des chevaliers ──
  F.boite(M.mur, X1 - 2.12, 1.15, 0.08, (X1 + 2.12) / 2, 0.57, 0.95); F.boite(M.poutre, X1 - 2.12, 0.1, 0.18, (X1 + 2.12) / 2, 1.18, 0.95);
  for (const [x, z, k] of [[2.75, 0.5, 0.9], [3.5, 0.5, 0.9], [5.55, 0.52, 1]]) O.tonneau(G, M, x, 0, z, k);
  O.cruche(G, M, 2.75, 0.72, 0.5); bougie(3.45, 0.72, 0.5, 0.12); O.gobelet(G, M, 3.64, 0.72, 0.42);

  // ── Le comptoir, à gauche en entrant ──
  {
    const C = P.COMPTOIR, zc = (C.z0 + C.z1) / 2, l = C.z1 - C.z0, xc = (C.x0 + C.x1) / 2;
    G.boite(M.murClair, 0.5, C.h - 0.07, l - 0.1, xc, (C.h - 0.07) / 2, zc); G.boite(M.meuble, C.x1 - C.x0 + 0.14, 0.08, l + 0.12, xc, C.h - 0.02, zc);
    for (let k = 0; k <= 5; k++) G.boite(M.poutre, 0.08, C.h - 0.08, 0.12, C.x1 - 0.07, (C.h - 0.08) / 2, C.z0 + 0.06 + k * (l - 0.12) / 5);
    G.boite(M.poutre, 0.06, 0.1, l, C.x1 + 0.02, 0.2, zc);
    // derrière : étagères, tonneaux en perce, charcuterie, étain, dame-jeanne
    for (const [y, a, b] of [[1.25, 0.15, 2.8], [1.75, 0.15, 2.8], [2.25, 0.15, 2.8]]) { G.boite(M.meuble, 0.34, 0.05, b - a, X0 + 0.2, y, (a + b) / 2); for (const z of [a + 0.1, b - 0.1]) G.boite(M.poutre, 0.3, 0.05, 0.05, X0 + 0.18, y - 0.05, z); }
    for (const z of [0.12, 2.83]) G.boite(M.meuble, 0.34, 1.6, 0.05, X0 + 0.2, 1.75, z);
    O.dameJeanne(G, M, X0 + 0.22, 1.28, 0.5); O.dameJeanne(G, M, X0 + 0.22, 1.28, 0.95, 0.8); O.fontaine(G, M, X0 + 0.24, 1.28, 1.6); for (let k = 0; k < 4; k++) O.gobelet(G, M, X0 + 0.2, 1.28, 2.1 + k * 0.17);
    for (let k = 0; k < 7; k++) (k % 3 ? O.chope : O.gobelet)(G, M, X0 + 0.2, 1.78, 0.4 + k * 0.22); O.cruche(G, M, X0 + 0.22, 1.78, 2.2, 1.1); O.cruche(G, M, X0 + 0.22, 1.78, 2.55, 0.85);
    for (let k = 0; k < 5; k++) O.assiette(G, M, X0 + 0.09, 2.43, 0.5 + k * 0.36, true); O.cruche(G, M, X0 + 0.22, 2.28, 2.45, 0.9);
    for (const z of [0.5, 1.35, 2.2]) O.tonneauCouche(G, M, X0 + 0.45, 0.42, z);
    // une perche au-dessus du comptoir : saucissons, jambons, ail
    G.ajouter(M.poutre, new THREE.CylinderGeometry(0.03, 0.03, 4.6, 7), -4.85, 2.72, 0.1, PI / 2);
    [['s', -2.0], ['j', -1.6], ['s', -1.25], ['c', -0.9], ['s', -0.55], ['j', -0.1], ['c', 0.3], ['s', 0.6], ['a', 0.95], ['s', 1.3], ['j', 1.7], ['a', 2.1]].forEach(([q, z], i) => ({ s: O.saucisson, j: O.jambon, c: O.couronne, a: O.ail })[q](G, M, -4.85 + (i % 2) * 0.05, 2.7, z));
    // sur le comptoir
    O.gobelet(G, M, -3.75, C.h + 0.02, 1.9); O.chope(G, M, -3.9, C.h + 0.02, 2.2); O.cruche(G, M, -3.95, C.h + 0.02, 1.35); O.lanterne(G, M, -3.82, C.h + 0.02, 2.5); bougie(-3.75, C.h + 0.02, 1.05, 0.14, 0.24); bougie(-3.95, C.h + 0.02, -0.75, 0.1, 0.22);
    if (!fermee) { const f = creerFlamme(0.3); f.position.set(-3.82, C.h + 0.16, 2.5); add(f); flammes.push(f); }
    point(0xffb87c, fermee ? 10 : 21, -3.75, 2.0, 0.35, 7, 1.35);
  }
  // ── Le passe-plat de la cuisine, derrière le comptoir (la patronne est de l'autre côté) ──
  const pp = P.PASSE_PLAT, volet = add(new THREE.Group());
  {
    const z = pp.z, y = pp.y; F.boite(M.poutre, 0.2, 0.12, 1.1, X0 + 0.06, y - 0.42, z); F.boite(M.poutre, 0.2, 0.12, 1.1, X0 + 0.06, y + 0.42, z); for (const s of [-1, 1]) F.boite(M.poutre, 0.2, 0.9, 0.12, X0 + 0.06, y, z + s * 0.5);
    const fond = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.75), new THREE.MeshBasicMaterial({ color: 0xffa030 })); fond.position.set(X0 + 0.012, y, z); fond.rotation.y = PI / 2; add(fond);
    G.boite(M.meuble, 0.42, 0.05, 1.0, X0 + 0.25, y - 0.38, z);
    volet.position.set(X0 + 0.06, y + 0.37, z); const v = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.76, 0.9), M.murClair); v.position.y = -0.38; volet.add(v);
  }

  // ── La cheminée, au fond ──
  {
    const x = P.CHEMINEE.x, z = Z0;
    for (const s of [-1, 1]) F.boite(M.pierre, 0.36, 1.35, 0.75, x + s * 0.82, 0.67, z + 0.37);
    F.boite(M.poutre, 2.15, 0.24, 0.85, x, 1.42, z + 0.42); F.boite(M.pierre, 2.2, 0.1, 1.15, x, 0.05, z + 0.55);
    F.ajouter(M.enduit, new THREE.CylinderGeometry(0.62, 1.3, 1.75, 4, 1), x, 2.38, z + 0.2, 0, PI / 4, 0, 1, 1, 0.62);
    F.boite(M.noir, 1.3, 1.3, 0.04, x, 0.65, z + 0.03); for (const s of [-1, 1]) F.boite(M.noir, 0.02, 1.3, 0.6, x + s * 0.63, 0.65, z + 0.33);
    for (const [dx, ry, y] of [[-0.12, 0.2, 0.2], [0.14, -0.25, 0.2], [0, 0.05, 0.36]]) G.ajouter(M.buche, new THREE.CylinderGeometry(0.08, 0.09, 0.85, 8), x + dx, y, z + 0.36, 0, ry, PI / 2);
    for (const s of [-1, 1]) G.boite(MATERIAUX.FER, 0.03, 0.3, 0.4, x + s * 0.32, 0.2, z + 0.36);
    for (const [dx, dy, e] of fermee ? [[0, 0.32, 0.35]] : [[-0.2, 0.42, 0.75], [0.18, 0.46, 0.85], [0, 0.62, 0.9], [0.02, 0.34, 1.1]]) { const f = creerFlamme(e); f.position.set(x + dx, dy + 0.05, z + 0.38); add(f); flammes.push(f); }
    O.marmite(G, M, x, 0.86, z + 0.4); O.cruche(G, M, x - 0.7, 1.55, z + 0.4, 0.8); bougie(x + 0.6, 1.55, z + 0.4, 0.13); O.gobelet(G, M, x + 0.3, 1.55, z + 0.45);
    for (let k = 0; k < 9; k++) G.ajouter(M.buche, new THREE.CylinderGeometry(0.075, 0.08, 0.55, 7), x + 1.32 + (k % 3) * 0.16 + (Math.floor(k / 3) % 2) * 0.08, 0.08 + Math.floor(k / 3) * 0.14, z + 0.34, PI / 2);
  }
  const braises = creerBraises(P.CHEMINEE.x, 0.4, Z0 + 0.4, fermee ? 8 : 34); add(braises.objet);
  // au mur : ail, corde lovée, peaux, une rame de chapelets d'oignons
  for (const [x, z] of [[0.95, Z0 + 0.12], [5.35, Z0 + 0.12], [3.45, Z0 + 0.12]]) O.ail(G, M, x, 2.72, z, 1.2);
  O.corde(G, M, X0 + 0.12, 1.75, -5.55); O.corde(G, M, 2.9, 1.8, Z1 - 0.1, PI); O.ail(G, M, X1 - 0.14, 2.72, -2.95); O.ail(G, M, X1 - 0.14, 2.72, 2.3, 1.2);
  for (const [base, seed, x, y, z, ry, l, h] of [[[96, 74, 54], 5, 5.3, 1.75, Z1 - 0.06, PI, 0.85, 1.25], [[176, 160, 134], 8, X1 - 0.12, 1.7, 1.75, -PI / 2, 0.95, 1.3]]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(l, h), new THREE.MeshStandardMaterial({ map: texPeau(base, seed), alphaTest: 0.4, roughness: 1, side: THREE.DoubleSide })); m.position.set(x, y, z); m.rotation.y = ry; add(m);
  }

  // ── Tables, bancs, tabourets ──
  const D = P.TABLE_DUO, J = P.TABLE_JEU, TF = P.TABLE_FOND, TC = P.TABLE_COIN;
  for (const t of [D, J, TF, TC]) O.table(G, M, t.x, t.z, t.l, t.p);
  const tabourets = [[J.x - 1.0, J.z], [J.x + 0.95, J.z], [J.x, J.z - 0.95], [J.x, J.z + 0.95], [TF.x, TF.z - 0.78], [TF.x, TF.z + 0.85], [TF.x - 1.15, TF.z], [TF.x + 1.15, TF.z], [TC.x - 0.1, TC.z - 0.62], [TC.x + 0.82, TC.z]];
  if (!fermee) {
    tabourets.forEach(([x, z], i) => O.tabouret(G, M, x, 0, z, i));
    O.banc(G, M, D.x, D.z - 0.82, 2.2); O.banc(G, M, D.x, D.z + 0.78, 2.0);
  } else {
    // fermé : tabourets et bancs retournés sur les tables
    [[J, 4], [TF, 4], [TC, 2], [D, 6]].forEach(([t, n], i) => { for (let k = 0; k < n; k++) O.tabouret(G, M, n > 4 ? t.x + ((k % 3) - 1) * t.l * 0.34 : t.x + ((k % 2) - 0.5) * t.l * 0.52, 0.8, t.z + (Math.floor(k / (n > 4 ? 3 : 2)) - (n > 2 ? 0.5 : 0)) * t.p * 0.5, i * 3 + k, true); });
    O.banc(G, M, D.x, D.z - 0.82, 2.2); O.banc(G, M, D.x, D.z + 0.78, 2.0);
    for (let k = 0; k < 3; k++) O.tabouret(G, M, -3.82, P.COMPTOIR.h + 0.02, -0.2 + k * 0.5, k + 20, true);
    // un balai contre le poteau, un seau
    G.ajouter(M.clair, new THREE.CylinderGeometry(0.015, 0.015, 1.5, 6), -1.1, 0.8, 4.62, 0.12, 0, 0.1); G.ajouter(M.paille, new THREE.ConeGeometry(0.12, 0.36, 9), -1.03, 0.17, 4.53, 0.12); O.seau(G, M, -1.55, 0, 4.4);
  }
  if (!fermee) {
    // ce qu'il y a sur les tables
    O.chope(G, M, D.x - 0.6, 0.8, D.z - 0.12); O.gobelet(G, M, D.x + 0.5, 0.8, D.z - 0.2); O.cruche(G, M, D.x + 0.02, 0.8, D.z + 0.1); O.planche(G, M, D.x + 0.75, 0.8, D.z + 0.1); O.pain(G, M, D.x + 0.08, 0.8, D.z + 0.3, 0.4); bougie(D.x + 0.28, 0.8, D.z + 0.02, 0.13, 0.26); G.ajouter(MATERIAUX.FER, new THREE.CylinderGeometry(0.05, 0.06, 0.02, 10), D.x + 0.28, 0.805, D.z + 0.02);
    O.gobelet(G, M, TC.x, 0.8, TC.z - 0.2); O.chope(G, M, TC.x + 0.35, 0.8, TC.z + 0.1); bougie(TC.x - 0.2, 0.8, TC.z + 0.12, 0.12, 0.24);
    bougie(J.x + 0.45, 0.8, J.z - 0.45, 0.13, 0.26); bougie(TF.x - 0.68, 0.8, TF.z - 0.2, 0.15, 0.26); if (jour === 22) bougie(TF.x + 0.36, 0.8, TF.z - 0.4, 0.1, 0.24); else bougie(TF.x + 0.62, 0.8, TF.z - 0.34, 0.1, 0.24);   // le 22, le tavernier s'assoit là : la bougie se pousse entre lui et le tricheur
  }

  // ── Les artichauts (jeu du pélican) : quelques-uns le 20, un tas énorme le 23. Personne n'explique. ──
  add(O.artichauts({ 20: 5, 21: 24, 22: 62 }[jour] ?? 125, P.TAS.x, P.TAS.z));
  O.cageot(G, M, P.TAS.x - 0.95, 0, P.TAS.z - 0.55, 0.3); O.cageot(G, M, P.TAS.x + 0.85, 0, P.TAS.z + 0.9, -0.2);
  O.tonneau(G, M, 5.5, 0, 2.2, 1); O.tonneau(G, M, 2.75, 0, 4.4, 0.85);
  point(0xffc08c, fermee ? 3 : 6, 4.2, 2.2, 3.0, 5, 1.5);

  // ── Les cases, encadrées de bois ──
  const cases = {};
  for (const [j, x, z, ry, recul] of [[20, -0.6, Z0 + 0.06, 0, 1.9], [21, X0 + 0.06, -4.3, PI / 2, 1.9], [22, TF.x, Z0 + 0.06, 0, 2.55], [23, X1 - 0.06, J.z, -PI / 2, 3.05]]) {
    const c = creerCase(j, x, z, ry, { hauteur: 1.92, recul }); add(c.groupe); cases[j] = c; c.reculOuverture = recul;
    c.groupe.traverse((o) => { if (o.isMesh && o.material?.color?.getHex?.() === 0x8f816c) o.material = M.poutre; });
  }

  // ── Les scènes (personnages, jeux, porte du 24) ──
  const scenes = construireScenes({ add, groupe, moteur, jour, M, cases, lum, flammes, volet, lumCuisine });

  F.vers(groupe, { mur: true }); G.vers(groupe);
  const poussiere = creerPoussiere({ minX: X0, maxX: X1, minY: 0.4, maxY: 2.8, minZ: Z0, maxZ: Z1 }, 90); add(poussiere.objet);

  groupe.traverse((o) => {
    if (!o.isMesh || o.userData.ignorerOmbre) return;
    o.receiveShadow = true; o.castShadow = !o.userData.sol && !o.userData.mur && ![].concat(o.material).every((m) => m.isMeshBasicMaterial || m.transparent);
  });

  // ── La porte de sortie, vers le chemin ──
  const porteRetour = {
    groupe: pivot, ouverture: 0, cible: 0, vers: 'chemin',
    arret: { x: xd, z: Z1 - 1.75, yaw: PI, pitch: -0.03 }, traversee: { x: xd, z: Z1 + 0.5, yaw: PI, pitch: 0 },
    seuil: { x: xd, z: Z1 - 0.5 }, arrivee: { x: xd, z: Z1 - 1.25, yaw: 0.12, pitch: -0.05 }, delaiOuverture: 1100,
    avantPassage: () => scenes.avantSortie(),
    animer(dt) { this.ouverture += (this.cible - this.ouverture) * Math.min(1, dt * 2.4); pivot.rotation.y = this.ouverture * 1.5; const c = lumCuisine.intensity > 0.05; passage.color.setHex(c ? 0xffb040 : fermee ? 0xa8c0ff : 0xffe2b8); passage.position.set(c ? X0 + 0.6 : xd, c ? pp.y : 1.6, c ? pp.z : Z1 - 0.4); passage.intensity = c ? lumCuisine.intensity : this.ouverture * 9; }
  };
  const act = { type: 'retour' };
  pivot.traverse((o) => { if (o.isMesh) o.userData.action = act; });
  scenes.porte = porteRetour;

  const entree = { ...porteRetour.arrivee }, rects = jour === 23 ? [...P.RECTS, P.RECT_BAR] : P.RECTS, contre = horsDe(rects);
  let tp = 0;
  return {
    groupe, cases, porteRetour, entree,
    // le 24, on est déjà dans la salle, tournés vers la porte ; les autres jours, on vient d'entrer
    depart: fermee ? { x: -2.75, z: -2.6, yaw: -2.72, pitch: -0.06 } : entree,
    lumieresOmbre: { fortes: [feu], legeres: [spot] },
    limites: { minX: X0 + 0.5, maxX: X1 - 0.5, minZ: Z0 + 0.6, maxZ: Z1 - 0.5 }, obstacles: [],
    contraindre: contre, itineraire: creerItineraire(rects, P.PASSAGES, { marge: 0.12 }),
    solTouche: (p) => scenes.solTouche(p),
    scenes,
    brouillard: 0x1a100a, brouillardPres: 9, brouillardLoin: 26,
    animer(t) {
      const dt = Math.min(0.05, Math.max(0, t - tp)); tp = t;
      vaciller(flammes, t); braises.animer(dt, t); poussiere.animer(dt, t);
      const k = scenes.eclairage;
      for (const q of lum) q.l.intensity = q.base * k * (1 + q.vac * (0.6 * Math.sin(t * 9 + q.ph) + 0.4 * Math.sin(t * 23 + q.ph * 2)));
      scenes.animer(t, dt);
    }
  };
}
