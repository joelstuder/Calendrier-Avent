// La troupe du 24 : toute la cour réunie devant la grande case (environ 35 personnages originaux du château, debout,
// qui marchent). Chaque personnage articulé (figurants.js) est fondu en un seul maillage à squelette : un seul appel
// de dessin par personnage au lieu d'une vingtaine, sans quoi l'iPad ne suivrait pas.
// Personnages originaux et génériques : aucun ne ressemble à un acteur ni ne reprend un costume de la série.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { creerFigurant, epee } from './figurants.js';
import { Lot, fourche } from './gens.js';
import { LotChevalier, cotteDArmes, coifferChevalier } from './chevaliers.js';
import { tablee } from './tableRonde.js';
import { creerFlamme } from '../elements.js';

const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z);

// ── Matière commune : couleurs par sommet, métal par sommet, un peu de neige sur les épaules et les têtes ──
const MATS = {};
function matiere(neige = true) {
  if (MATS[neige]) return MATS[neige];
  const MAT = MATS[neige] = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 });
  MAT.userData.sansNeige = true;
  MAT.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aMetal; varying float vMetal, vHaut;')
      .replace('#include <skinnormal_vertex>', '#include <skinnormal_vertex>\nvMetal = aMetal; vHaut = normalize(mat3(modelMatrix) * objectNormal).y;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vMetal, vHaut;')
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\nfloat nT = smoothstep(0.62, 0.95, vHaut) * ${neige ? '0.5' : '0.0'}; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.9, 0.97), nT); roughnessFactor = mix(roughnessFactor, 0.36, vMetal * (1.0 - nT));`)
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = vMetal * 0.7 * (1.0 - nT);');
  };
  MAT.customProgramCacheKey = () => 'troupe' + neige;
  return MAT;
}

// Fond un figurant (et ce qu'il tient) en un seul maillage ; ses groupes deviennent les os
// (neige : un peu de neige sur les épaules ; à l'intérieur, non)
export function fondre(f, { neige = true } = {}) {
  const racine = f.groupe; racine.updateMatrixWorld(true);
  const os = [], geos = [], pieces = [];
  racine.traverse((o) => { if (o.isMesh) pieces.push(o); });
  for (const m of pieces) {
    const garde = m === f.bouche, porteur = garde ? m : m.parent;
    let k = os.indexOf(porteur); if (k < 0) k = os.push(porteur) - 1;
    const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(), n = g.attributes.position.count;
    g.applyMatrix4(m.matrixWorld);
    const mat = [].concat(m.material)[0], base = mat.color || new THREE.Color(1, 1, 1), t = mat.map ? (mat.metalness > 0.5 ? 0.45 : 0.72) : 1, src = mat.vertexColors ? g.attributes.color : null;
    const col = new Float32Array(n * 3), met = new Float32Array(n), si = new Uint16Array(n * 4), sw = new Float32Array(n * 4);
    const force = m.userData.teinte !== undefined ? new THREE.Color(m.userData.teinte) : null, metal = m.userData.metal ?? (mat.metalness > 0.5 ? 1 : 0);
    for (let i = 0; i < n; i++) {
      col[i * 3] = force ? force.r : base.r * t * (src ? src.getX(i) : 1); col[i * 3 + 1] = force ? force.g : base.g * t * (src ? src.getY(i) : 1); col[i * 3 + 2] = force ? force.b : base.b * t * (src ? src.getZ(i) : 1);
      met[i] = metal; si[i * 4] = k; sw[i * 4] = 1;
    }
    for (const a of Object.keys(g.attributes)) if (a !== 'position' && a !== 'normal') g.deleteAttribute(a);
    g.clearGroups();
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('aMetal', new THREE.BufferAttribute(met, 1));
    g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
    geos.push(g);
    if (garde) m.layers.mask = 0; else m.parent.remove(m);          // (la bouche s'ouvre : elle reste, invisible, comme un os)
  }
  const peau = new THREE.SkinnedMesh(mergeGeometries(geos), matiere(neige));
  racine.add(peau); racine.updateMatrixWorld(true);
  peau.bind(new THREE.Skeleton(os), new THREE.Matrix4());
  peau.boundingSphere = new THREE.Sphere(V(0, 1.1, 0), 1.9);
  peau.castShadow = true; peau.receiveShadow = true; peau.raycast = () => {};
  f.peau = peau;
  return f;
}

const mesh = (geo, couleur, metal = 0) => { const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: couleur, metalness: metal, roughness: 0.8 })); return m; };
const poser = (parent, geo, couleur, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1, metal = 0) => { const m = mesh(geo, couleur, metal); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.scale.set(sx, sy, sz); parent.add(m); return m; };
const sansPieces = (g) => { for (const m of [...g.children]) if (m.isMesh) g.remove(m); };

// couronne posée sur les cheveux (roi : fleurons ; reine : fin diadème)
export function couronne(f, reine = false) {
  const g = new THREE.Group(); g.position.set(0, 0.2, 0.01); f.tete.add(g);
  const or = 0xd4a640, r = reine ? 0.107 : 0.114;
  poser(g, new THREE.TorusGeometry(r, reine ? 0.007 : 0.012, 6, 22), or, 0, 0, 0, PI / 2, 0, 0, 1, 1, reine ? 1 : 2.4, 1);
  for (let k = 0; k < 8; k++) { const a = (k / 8) * PI * 2; poser(g, reine ? new THREE.SphereGeometry(0.011, 6, 5) : new THREE.ConeGeometry(0.019, 0.065, 4), or, Math.sin(a) * r, reine ? 0.012 : 0.045, Math.cos(a) * r, 0, 0, 0, 1, 1, 1, 1); }
}
// lanterne à bout de bras (la flamme est un halo à part)
function lanterne(f, s) {
  const g = new THREE.Group(); g.position.set(0, -0.2, 0); f.bras[s].main.add(g);
  for (const y of [-0.1, 0.1]) poser(g, new THREE.BoxGeometry(0.13, 0.02, 0.13), 0x24201c, 0, y, 0, 0, 0, 0, 1, 1, 1, 1);
  for (const a of [-1, 1]) for (const b of [-1, 1]) poser(g, new THREE.BoxGeometry(0.012, 0.2, 0.012), 0x24201c, a * 0.055, 0, b * 0.055, 0, 0, 0, 1, 1, 1, 1);
  poser(g, new THREE.CylinderGeometry(0.022, 0.026, 0.1, 8), 0xfff0c0, 0, -0.04, 0); poser(g, new THREE.TorusGeometry(0.05, 0.007, 5, 12), 0x24201c, 0, 0.15, 0, 0, 0, 0, 1, 1, 1, 1);
  const h = creerFlamme(0.62); h.position.set(0, 0.0, 0); g.add(h);
  return h;
}

// ── Les personnages ──
// un chevalier de la Table ronde, debout : mêmes casque, cimier et armoiries que dans sa salle
function chevalier(o, phase) {
  const f = creerFigurant({ vetement: o.couleur, jambe: 0x8c8e90, chaussure: 0x9a9c9e, coiffe: 'ras', carrure: o.carrure, longueur: 0.5, manche: 1, ceinture: null, phase });
  sansPieces(f.haut); sansPieces(f.tete); f.bouche = null;
  const B = new LotChevalier(); cotteDArmes(B, o); B.vers(f.haut);
  const T = new LotChevalier(); coifferChevalier(T, V(0, 0.14, 0), o); T.vers(f.tete);
  for (const s of [-1, 1]) for (const g of [f.bras[s].epaule, f.bras[s].coude]) for (const m of g.children) if (m.isMesh) { m.userData.teinte = 0x9a9c9e; m.userData.metal = 1; }
  for (const j of f.jambes) for (const g of [j.hanche, j.genou]) for (const m of g.children) if (m.isMesh) m.userData.metal = 0.8;
  return f;
}
// Personnages inventés pour cette scène, avec leurs propres noms : sire Boisfendu (la baliste), la sergente Estoc
// (la lice), maître Grand-Louche (l'aubergiste), les enchanteurs Houssaye et Prunelle, dame Godaille et Tonnelet
function boisfendu() {
  const f = creerFigurant({ vetement: 0xb87a2c, robe: true, peau: 0xd8a080, cheveux: 0xb4b0a6, coiffe: 'chauve', carrure: 0.98, taille: 1.1, manteau: 0x3c5a34, col: 0xe2dccc, ceinture: 0x5a2a1a, manche: 1, humeur: 1, phase: 0.4 });
  // grand feutre à plume de faisan, longues moustaches grises qui tombent, plans roulés sous le bras
  poser(f.tete, new THREE.CylinderGeometry(0.24, 0.26, 0.02, 24), 0x6a2a22, 0, 0.19, 0.01, -0.14, 0, 0.1); poser(f.tete, new THREE.SphereGeometry(0.12, 16, 10, 0, PI * 2, 0, PI / 2), 0x6a2a22, 0, 0.19, 0.015, 0, 0, 0, 1, 0.95, 1);
  poser(f.tete, new THREE.ConeGeometry(0.03, 0.42, 6), 0xd8862a, 0.13, 0.36, 0.1, 0.7, 0, -0.35, 1, 1, 0.3);
  for (const s of [-1, 1]) poser(f.tete, new THREE.CapsuleGeometry(0.016, 0.15, 4, 8), 0xb4b0a6, s * 0.052, 0.015, -0.095, 0, 0, s * 0.22);
  for (let k = 0; k < 2; k++) poser(f.haut, new THREE.CylinderGeometry(0.025, 0.025, 0.55, 8), 0xe4d2a2, -0.24, 0.24 + k * 0.05, 0.02 + k * 0.03, PI / 2 - 0.25);
  return f;
}
function estoc() {
  const f = creerFigurant({ mat: 'matelasse', vetement: 0x2f5a3a, jambe: 0x4a3226, chaussure: 0x1c140e, peau: 0xe4b896, cheveux: 0xd8a84a, coiffe: 'court', carrure: 0.98, taille: 1.03, longueur: 0.6, col: 0xe8e4da, ceinture: 0x5a2a1a, manche: 1, gants: true, humeur: 1, phase: 0.9 });
  // une grosse natte blonde sur l'épaule, un bandeau rouge
  for (let k = 0; k < 9; k++) poser(f.haut, new THREE.SphereGeometry(0.042 - k * 0.0018, 8, 6), 0xd8a84a, 0.12 + Math.sin(k * 0.4) * 0.03, 0.6 - k * 0.055, -0.1 - k * 0.012);
  poser(f.tete, new THREE.TorusGeometry(0.103, 0.014, 6, 22), 0xb02a24, 0, 0.175, 0.008, PI / 2 - 0.1);
  return f;
}
function grandLouche() {
  const f = creerFigurant({ vetement: 0x4a6a8a, jambe: 0x3c3026, peau: 0xe0a888, cheveux: 0x1a1412, coiffe: 'chauve', carrure: 1.22, ventre: 0.4, taille: 1.0, manche: 0.4, longueur: 0.6, manteau: 0xb85a2a, ceinture: null, humeur: -0.6, phase: 1.1 });
  // moustaches noires en crocs, toque de drap jaune, grand tablier blanc
  for (const s of [-1, 1]) { poser(f.tete, new THREE.CapsuleGeometry(0.019, 0.07, 4, 8), 0x1a1412, s * 0.045, 0.082, -0.1, 0, 0, s * 1.3); poser(f.tete, new THREE.ConeGeometry(0.018, 0.07, 7), 0x1a1412, s * 0.095, 0.115, -0.095, 0, 0, -s * 0.3); }
  poser(f.tete, new THREE.CylinderGeometry(0.15, 0.108, 0.13, 16), 0xe2c25a, 0, 0.245, 0.01, 0.12); poser(f.tete, new THREE.TorusGeometry(0.106, 0.016, 6, 20), 0xa8862a, 0, 0.18, 0.006, PI / 2);
  poser(f.haut, new THREE.SphereGeometry(0.225, 14, 10, PI * 0.25, PI * 0.5).rotateY(PI), 0xe8e2d4, 0, 0.13, -0.075, 0, 0, 0, 1.15, 1.1, 1.08);
  return f;
}
// deux enchanteurs (Houssaye et Prunelle), en manteau d'hiver
function enchanteurSapin() {
  const f = creerFigurant({ vetement: 0x1f4a3a, robe: true, peau: 0xd8aa8a, cheveux: 0xe8e6e0, coiffe: 'court', barbe: 'courte', carrure: 1.0, taille: 1.06, manteau: 0x2f6a4c, col: 0xe6e0d0, ceinture: 0x8a5a2a, manche: 1, humeur: -0.4, phase: 0.6 });
  // longue barbe tressée, nouée d'un ruban rouge ; grand chapeau de feutre plié, un brin de houx piqué dessus
  for (let k = 0; k < 6; k++) poser(f.tete, new THREE.SphereGeometry(0.06 - k * 0.006, 10, 8), 0xe8e6e0, (k % 2 ? 0.012 : -0.012), -0.02 - k * 0.062, -0.085 - k * 0.012);
  poser(f.tete, new THREE.TorusGeometry(0.03, 0.012, 6, 12), 0xb02a24, 0, -0.31, -0.15, PI / 2);
  poser(f.tete, new THREE.CylinderGeometry(0.23, 0.25, 0.022, 22), 0x2f6a4c, 0, 0.2, 0.01, -0.1);
  poser(f.tete, new THREE.ConeGeometry(0.125, 0.3, 16), 0x2f6a4c, 0, 0.34, 0.02, 0.12); poser(f.tete, new THREE.ConeGeometry(0.06, 0.24, 12), 0x2f6a4c, 0.05, 0.5, 0.1, 0.9, 0, -0.5);
  for (const a of [-0.5, 0.4]) poser(f.tete, new THREE.SphereGeometry(0.05, 8, 6), 0x1c5a2a, 0.1, 0.26, -0.07 + a * 0.06, a, 0.4, 0, 0.5, 1.3, 0.25);
  for (let k = 0; k < 3; k++) poser(f.tete, new THREE.SphereGeometry(0.015, 7, 6), 0xd02a20, 0.11, 0.245 + k * 0.012, -0.1 + k * 0.02);
  // un bâton noueux
  const b = new THREE.Group(); f.bras[1].main.add(b); f.baton = b;
  poser(b, new THREE.CylinderGeometry(0.02, 0.028, 1.75, 7), 0x5a3e26, 0, 0.1, 0); poser(b, new THREE.TorusGeometry(0.075, 0.018, 6, 14, 5), 0x5a3e26, 0, 1.03, 0); poser(b, new THREE.SphereGeometry(0.045, 10, 8), 0x9affd0, 0, 1.03, 0);
  return f;
}
function enchanteurPrune() {
  const f = creerFigurant({ vetement: 0x5a2a5e, robe: true, peau: 0xe0b094, cheveux: 0xa8481c, coiffe: 'chauve', barbe: 'courte', carrure: 1.2, ventre: 0.34, taille: 0.9, manteau: 0x3a1c44, col: 0xc8a878, ceinture: 0xd0a030, manche: 1, humeur: 0.8, phase: 2.2 });
  // toque de fourrure plate, grosses lunettes rondes, écharpe jaune
  poser(f.tete, new THREE.CylinderGeometry(0.13, 0.12, 0.09, 18), 0xc8a878, 0, 0.215, 0.01); poser(f.tete, new THREE.SphereGeometry(0.035, 8, 6), 0xd0a030, 0, 0.28, 0.01);
  for (const s of [-1, 1]) poser(f.tete, new THREE.TorusGeometry(0.03, 0.007, 6, 16), 0xd0a030, s * 0.036, 0.138, -0.1, 0, 0, 0, 1, 1, 1, 1);
  poser(f.haut, new THREE.TorusGeometry(0.105, 0.035, 8, 18), 0xd8b030, 0, 0.6, 0, PI / 2); poser(f.haut, new THREE.BoxGeometry(0.09, 0.42, 0.03), 0xd8b030, 0.07, 0.4, -0.26, 0.12, 0, 0.1);
  return f;
}
// deux fêtards (dame Godaille et Tonnelet), qui arrivent avec l'aubergiste
export function grandeFetarde() {
  const f = creerFigurant({ vetement: 0x3a7a72, robe: true, peau: 0xb8805c, cheveux: 0x2a1a12, coiffe: 'court', carrure: 0.92, taille: 1.1, manteau: 0x8a4a22, ceinture: 0xd8c8a0, manche: 1, humeur: -0.6, phase: 1.1 });
  poser(f.tete, new THREE.SphereGeometry(0.118, 16, 10, 0, PI * 2, 0, PI * 0.5), 0xe0d4b8, 0, 0.15, 0.012, 0.1); poser(f.tete, new THREE.SphereGeometry(0.04, 8, 6), 0xc83a2a, 0, 0.29, 0.02);
  for (const s of [-1, 1]) { poser(f.tete, new THREE.SphereGeometry(0.045, 8, 6), 0xe0d4b8, s * 0.09, 0.08, 0.01, 0, 0, 0, 0.5, 1.4, 1); for (let k = 0; k < 5; k++) poser(f.tete, new THREE.SphereGeometry(0.03, 7, 6), 0x2a1a12, s * 0.1, -0.02 - k * 0.05, -0.02 - k * 0.012); }
  // un chapelet de saucisses autour du cou
  for (let k = 0; k < 9; k++) { const a = -1.9 + k * 0.475; poser(f.haut, new THREE.CapsuleGeometry(0.026, 0.07, 3, 8), 0xa04a34, Math.sin(a) * 0.17, 0.42 - 0.12 * Math.cos(a), -0.17 - 0.05 * Math.cos(a), 0, 0, Math.cos(a) * 1.4); }
  return f;
}
export function petitFetard() {
  const f = creerFigurant({ vetement: 0xd09a2a, jambe: 0x5a3a5a, peau: 0xe8b898, cheveux: 0xd8762a, coiffe: 'chauve', carrure: 1.25, ventre: 0.42, taille: 0.84, longueur: 0.55, ceinture: 0x3a2414, manche: 1, humeur: -0.8, phase: 3.0 });
  // énormes moustaches rousses, bonnet pointu à grelot, un tonnelet sous le bras
  for (const s of [-1, 1]) { poser(f.tete, new THREE.CapsuleGeometry(0.02, 0.09, 4, 8), 0xd8762a, s * 0.055, 0.085, -0.1, 0, 0, s * 1.15); poser(f.tete, new THREE.SphereGeometry(0.02, 7, 6), 0xd8762a, s * 0.11, 0.115, -0.09); }
  poser(f.tete, new THREE.ConeGeometry(0.115, 0.3, 14), 0x7a2a52, 0, 0.3, 0.03, 0.25); poser(f.tete, new THREE.TorusGeometry(0.105, 0.022, 7, 18), 0xe8dcc0, 0, 0.18, 0.005, PI / 2 + 0.1); poser(f.tete, new THREE.SphereGeometry(0.03, 8, 6), 0xd8b040, 0, 0.45, 0.07, 0, 0, 0, 1, 1, 1, 1);
  const t = new THREE.Group(); t.position.set(-0.36, 0.2, -0.05); f.haut.add(t); f.tonnelet = t;
  poser(t, new THREE.CylinderGeometry(0.13, 0.13, 0.34, 14), 0x8a5a30, 0, 0, 0, PI / 2); for (const z of [-0.1, 0.1]) poser(t, new THREE.TorusGeometry(0.133, 0.01, 5, 18), 0x2a2622, 0, 0, z, 0, 0, 0, 1, 1, 1, 1);
  return f;
}

// ── La troupe entière : { cle, f, porte (par où il arrive), rang (place devant la case), tient } ──
export function creerTroupe({ GROS, MAIGRE, ROI, ELEVE }) {
  const L = [], P = (cle, f, entree, options = {}) => { if (options.fourche) { const g = new THREE.Group(); g.rotation.order = 'ZYX'; f.bras[1].main.add(g); const q = new Lot(); fourche(q, { bas: 0.95, ...options.fourche }); q.vers(g); f.fourche = g; } const h = options.lanterne ? lanterne(f, options.lanterne) : null; fondre(f); if (f.fourche) f.peau.boundingSphere.radius = 2.8; L.push({ cle, f, entree, halo: h, ...options }); };
  const F = creerFigurant;
  { const f = F(ROI); couronne(f); P('roi', f, 'cour'); }
  P('boisfendu', boisfendu(), 'cour');
  { const f = F({ vetement: 0x56704a, robe: true, peau: 0xe2b79a, cheveux: 0x6a3a1e, coiffe: 'long', carrure: 0.86, taille: 0.96, manteau: 0x7a2430, col: 0xe8e2d4, ceinture: 0xc8a050, manche: 1, humeur: -0.3, phase: 2.1 }); couronne(f, true); P('reine', f, 'chateau'); }
  P('mere', F({ vetement: 0x5a2436, robe: true, peau: 0xd6a688, cheveux: 0x2a2024, coiffe: 'guimpe', carrure: 0.92, taille: 0.97, manteau: 0x3a3040, ceinture: 0x9a7a40, manche: 1, humeur: 1, phase: 5.3 }), 'chateau');
  P('trone1', F({ vetement: 0x5a3a22, peau: 0xd2a080, cheveux: 0x3a2414, coiffe: 'court', manteau: 0x26314a, carrure: 1.08, manche: 1, phase: 1.7 }), 'chateau');
  P('trone2', F({ vetement: 0x7a5a30, peau: 0xc89474, cheveux: 0x1e1610, coiffe: 'boucle', barbe: 'courte', manteau: 0x3a3a36, carrure: 1.12, manche: 1, phase: 3.9 }), 'chateau');
  for (const [k, o] of Object.entries(tablee)) if (+k) P('chevalier' + k, chevalier(o, +k * 1.7), 'chateau');           // (le siège 0 est celui du roi)
  const H = { mat: 'haillon', manche: 0.45, ceinture: 0x8c7656 };
  P('paysan1', F({ ...H, vetement: 0x6e5638, jambe: 0x5a4a38, peau: 0xc89070, cheveux: 0x3a2416, coiffe: 'paille', barbe: 'chaume', carrure: 1.05, phase: 0.2 }), 'chateau', { lanterne: -1, fourche: { dents: 3 } });
  P('paysan2', F({ ...H, vetement: 0x5e5c44, jambe: 0x4c4234, peau: 0xd6a484, cheveux: 0x2e2218, coiffe: 'coif', barbe: 'courte', phase: 1.4 }), 'chateau', { fourche: { dents: 2, bois: true } });
  P('paysanne', F({ ...H, vetement: 0x6a5a48, robe: true, peau: 0xdcaa8c, cheveux: 0x4a2a16, coiffe: 'fichu', carrure: 0.9, taille: 0.94, phase: 2.7 }), 'chateau', { lanterne: -1, fourche: { dents: 2, bois: true } });
  P('paysan3', F({ ...H, vetement: 0x4c5560, jambe: 0x50463a, peau: 0xd09a78, cheveux: 0x2a1c12, coiffe: 'chauve', barbe: 'chaume', carrure: 1.12, ventre: 0.25, phase: 3.6 }), 'chateau', { fourche: { dents: 3 } });
  P('paysan4', F({ ...H, vetement: 0x8a7444, jambe: 0x4a3e30, peau: 0xe0b090, cheveux: 0x7a3a1a, coiffe: 'hirsute', carrure: 0.95, taille: 1.04, phase: 4.8 }), 'chateau', { lanterne: -1, fourche: { dents: 3 } });
  P('moine', F({ vetement: 0x2c2826, jambe: 0x2a2420, peau: 0xd4a888, cheveux: 0x4a3828, coiffe: 'tonsure', robe: true, carrure: 1.05, ventre: 0.15, ceinture: 0x8a7a5a, manche: 1, phase: 1.3 }), 'chapelle');
  P('sapin', enchanteurSapin(), 'labo'); P('prune', enchanteurPrune(), 'labo');
  P('gros', F(GROS), 'cour'); P('maigre', F(MAIGRE), 'cour');
  { const f = estoc(); f.bras[1].main.add(epee()); P('estoc', f, 'cour'); }
  { const f = F(ELEVE); f.bras[1].main.add(epee()); P('eleve', f, 'cour'); }
  P('charpentier1', F({ vetement: 0xb0a088, jambe: 0x4a4034, peau: 0xc89474, cheveux: 0x3a2a1a, coiffe: 'coif', barbe: 'courte', tablier: true, manche: 0.3, carrure: 1.05, phase: 0.2 }), 'cour');
  P('charpentier2', F({ vetement: 0x7a5a3a, jambe: 0x3e3428, peau: 0xdcaa88, cheveux: 0x6a4224, coiffe: 'court', tablier: true, manche: 0.3, phase: 1.9 }), 'cour');
  P('louche', grandLouche(), 'porte', { lanterne: 1 });
  P('grande', grandeFetarde(), 'porte'); P('petit', petitFetard(), 'porte');
  return L;
}
