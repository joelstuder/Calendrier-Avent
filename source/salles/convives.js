// Convives attablés (salle à manger) : un roi, une jeune reine, et un couple plus âgé (les parents de la reine).
// Personnages originaux, en habits civils médiévaux génériques (pas d'armure à table) :
// ils ne représentent aucun personnage de la série ni aucun acteur, et ne reprennent aucun costume de la série.
// Même principe que chevaliers.js : jambes fixes + buste qui respire, tête qui se tourne de temps en temps vers ses voisins.
// Pièces fusionnées par matériau pour rester légères sur iPad.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const HAUT = V(0, 1, 0);

let MAT = null;
function materiaux() {
  if (MAT) return MAT;
  MAT = {
    tissu: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 }),
    peau: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62 }),
    or: new THREE.MeshStandardMaterial({ color: 0xc89b3c, metalness: 0.85, roughness: 0.35 }),
    etain: new THREE.MeshStandardMaterial({ color: 0x7c7b77, metalness: 0.75, roughness: 0.5 }),
    oeil: new THREE.MeshStandardMaterial({ color: 0x1c1410, roughness: 0.3 })
  };
  return MAT;
}

const tmp = new THREE.Object3D();
function place(geo, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  tmp.position.set(x, y, z); tmp.rotation.set(rx, ry, rz); tmp.scale.set(sx, sy, sz);
  tmp.updateMatrix(); geo.applyMatrix4(tmp.matrix); return geo;
}
function entre(a, b, r1, r2, seg = 10) {
  const d = b.clone().sub(a); const L = d.length();
  const g = new THREE.CylinderGeometry(r2, r1, L, seg);
  const m = new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(HAUT, d.normalize()), V(1, 1, 1));
  return g.applyMatrix4(m);
}
class Lot {
  constructor() { this.p = {}; }
  ajouter(mat, geo, couleur) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    g.clearGroups();
    if (mat === 'tissu' || mat === 'peau') {
      const c = new THREE.Color(couleur), n = g.attributes.position.count, a = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
      g.setAttribute('color', new THREE.BufferAttribute(a, 3));
    }
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) g.deleteAttribute(k);
    (this.p[mat] ||= []).push(g);
  }
  vers(groupe) {
    const M = materiaux();
    for (const [k, geos] of Object.entries(this.p)) groupe.add(new THREE.Mesh(mergeGeometries(geos), M[k]));
  }
}

// Bras : [coude, poignet] dans le repère du siège (assis, regard vers -z), y relatif au sol
const BRAS = {
  table: (s, h) => [V(s * 0.27, h + 0.3, -0.26), V(s * 0.15, h + 0.33, -0.52)],
  cuisse: (s, h) => [V(s * 0.27, h + 0.22, 0.0), V(s * 0.17, h + 0.12, -0.24)],
  croise: (s, h) => [V(s * 0.25, h + 0.27, -0.08), V(-s * 0.05, h + 0.33 + (s > 0 ? 0.03 : 0), -0.2)],
  coupe: (s, h) => [V(s * 0.3, h + 0.36, -0.2), V(s * 0.24, h + 0.62, -0.32)],
  pain: (s, h) => [V(s * 0.25, h + 0.32, -0.22), V(s * 0.08, h + 0.4, -0.45)]
};

// options : robe (couleur du vêtement), garniture (bordures), manteau (cape, facultatif), peau, cheveux,
// coiffure ('court' | 'boucle' | 'long' | 'guimpe'), barbe (null | 'courte' | 'longue'), couronne (null | 'roi' | 'reine'),
// jupe (robe longue jusqu'au sol), bras gauche/droit (poses ci-dessus), carrure, assise (hauteur des hanches), phase
export function creerConvive({
  robe, garniture = 0xb8902f, manteau = null, peau = 0xd8a888, cheveux = 0x3a2416, coiffure = 'court',
  barbe = null, couronne = null, jupe = false, gauche = 'table', droit = 'table', penche = -0.08,
  carrure = 1, assise = 0.56, phase = 0, regard = 0
}) {
  const racine = new THREE.Group();
  const c = carrure, h = assise;

  // ── Jambes et bas du vêtement, immobiles ──
  const J = new Lot();
  if (jupe) {
    // robe longue : les genoux sous l'étoffe, qui retombe jusqu'au sol
    J.ajouter('tissu', place(new THREE.BoxGeometry(0.4, 0.16, 0.5), 0, h + 0.03, -0.17), robe);
    J.ajouter('tissu', place(new THREE.CylinderGeometry(0.2, 0.25, h + 0.03, 16, 1, false, Math.PI / 2, Math.PI), 0, (h + 0.03) / 2, -0.38, 0, 0, 0, 1.05, 1, 0.55), robe);
    J.ajouter('tissu', place(new THREE.BoxGeometry(0.46, 0.035, 0.08), 0, 0.02, -0.46), garniture);
  } else {
    for (const s of [-1, 1]) {
      const hanche = V(s * 0.1, h, 0.03), genou = V(s * 0.12, h, -0.4), cheville = V(s * 0.13, 0.09, -0.44);
      J.ajouter('tissu', entre(hanche, genou, 0.075, 0.062, 10), 0x2c241e);
      J.ajouter('tissu', entre(genou, cheville, 0.055, 0.045, 10), 0x2c241e);
      J.ajouter('tissu', place(new THREE.BoxGeometry(0.095, 0.08, 0.23), s * 0.13, 0.04, -0.49), 0x2a1a10);
      J.ajouter('tissu', place(new THREE.BoxGeometry(0.2, 0.035, 0.44), s * 0.1, h + 0.08, -0.15), robe);
    }
    // pan de la tunique devant les genoux
    J.ajouter('tissu', place(new THREE.BoxGeometry(0.36, 0.26, 0.025), 0, h - 0.06, -0.37), robe);
    J.ajouter('tissu', place(new THREE.BoxGeometry(0.37, 0.03, 0.03), 0, h - 0.19, -0.37), garniture);
  }
  J.vers(racine);

  // ── Buste : pivote à la hanche ──
  const buste = new THREE.Group();
  buste.position.set(0, h, 0.03); buste.rotation.x = penche;
  racine.add(buste);
  buste.updateMatrix();
  const inv = buste.matrix.clone().invert();
  const loc = (v) => v.clone().applyMatrix4(inv);
  const B = new Lot();

  const rB = (jupe ? 0.14 : 0.165) * c, rH = (jupe ? 0.165 : 0.2) * c, yB = 0.0, yH = 0.5, ap = 0.66;
  const rA = (y) => rB + (rH - rB) * (y - yB) / (yH - yB);
  B.ajouter('tissu', place(new THREE.CylinderGeometry(rH, rB, yH - yB, 20), 0, (yB + yH) / 2, 0, 0, 0, 0, 1, 1, ap), robe);
  // épaules arrondies
  B.ajouter('tissu', place(new THREE.SphereGeometry(rH, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0, yH, 0, 0, 0, 0, 1, 0.45, ap), robe);
  // encolure brodée et ceinture
  B.ajouter('tissu', place(new THREE.TorusGeometry(0.075, 0.016, 6, 18), 0, yH + 0.065, 0, Math.PI / 2, 0, 0, 1, 0.85, 1), garniture);
  B.ajouter('tissu', place(new THREE.CylinderGeometry(rA(0.1) + 0.01, rA(0.06) + 0.01, 0.045, 20), 0, 0.08, 0, 0, 0, 0, 1, 1, ap), jupe ? garniture : 0x3a2416);
  if (!jupe) B.ajouter('or', place(new THREE.BoxGeometry(0.045, 0.04, 0.012), 0, 0.08, -(rA(0.08) + 0.01) * ap - 0.005));
  if (jupe) B.ajouter('tissu', place(new THREE.BoxGeometry(0.035, 0.32, 0.01), 0, 0.3, -rA(0.3) * ap - 0.003), garniture);
  // cape sur les épaules (dans le dos)
  if (manteau) {
    B.ajouter('tissu', place(new THREE.CylinderGeometry(rH + 0.035, rH + 0.08, 0.58, 18, 1, true, -Math.PI / 2 - 0.25, Math.PI + 0.5), 0, 0.27, 0.01, 0, 0, 0, 1, 1, 0.8), manteau);
    B.ajouter('or', place(new THREE.SphereGeometry(0.022, 8, 6), -0.1, yH + 0.03, -0.1));
    B.ajouter('or', place(new THREE.SphereGeometry(0.022, 8, 6), 0.1, yH + 0.03, -0.1));
  }

  // bras : manches de tissu, mains nues
  for (const s of [-1, 1]) {
    const pose = s < 0 ? gauche : droit;
    const [coudeM, poignetM] = BRAS[pose](s, h);
    const epaule = V(s * (rH + 0.02), yH - 0.04, 0);
    const coude = loc(coudeM), poignet = loc(poignetM);
    B.ajouter('tissu', entre(epaule, coude, 0.058, 0.05, 10), robe);
    B.ajouter('tissu', place(new THREE.SphereGeometry(0.052, 10, 8), coude.x, coude.y, coude.z), robe);
    B.ajouter('tissu', entre(coude, poignet, 0.05, jupe ? 0.055 : 0.044, 10), robe);
    B.ajouter('tissu', entre(poignet.clone().lerp(coude, 0.12), poignet, 0.05, 0.05, 10), garniture);
    const dir = poignet.clone().sub(coude).normalize();
    const main = poignet.clone().addScaledVector(dir, 0.06);
    B.ajouter('peau', place(new THREE.SphereGeometry(0.04, 10, 8), main.x, main.y, main.z, 0, 0, 0, 0.9, 0.65, 1.25), peau);
    if (pose === 'coupe') {
      const g = main.clone().add(V(0, 0.01, 0));
      B.ajouter('etain', place(new THREE.CylinderGeometry(0.008, 0.008, 0.07, 6), g.x, g.y + 0.02, g.z));
      B.ajouter('etain', place(new THREE.CylinderGeometry(0.028, 0.028, 0.008, 12), g.x, g.y - 0.015, g.z));
      B.ajouter('etain', place(new THREE.CylinderGeometry(0.042, 0.024, 0.08, 14), g.x, g.y + 0.09, g.z));
    }
    if (pose === 'pain') B.ajouter('tissu', place(new THREE.SphereGeometry(0.05, 10, 8), main.x, main.y + 0.03, main.z - 0.02, 0, 0, 0, 1.3, 0.6, 0.8), 0xa86a32);
  }
  // cou
  B.ajouter('peau', place(new THREE.CylinderGeometry(0.045, 0.052, 0.13, 12), 0, yH + 0.1, 0), peau);
  B.vers(buste);

  // ── Tête (groupe à part, pour regarder ses voisins) ──
  const tete = new THREE.Group();
  const yT = yH + 0.25;
  tete.position.set(0, yT - 0.08, 0); buste.add(tete);
  const T = new Lot();
  const o = 0.08;                                     // centre de la tête au-dessus du pivot du cou
  T.ajouter('peau', place(new THREE.SphereGeometry(0.1, 20, 16), 0, o, 0, 0, 0, 0, 0.86, 1.12, 0.98), peau);
  T.ajouter('peau', place(new THREE.SphereGeometry(0.03, 8, 6), 0, o - 0.015, -0.098, 0, 0, 0, 0.7, 1.1, 0.9), peau);       // nez
  for (const s of [-1, 1]) {
    T.ajouter('oeil', place(new THREE.SphereGeometry(0.011, 8, 6), s * 0.034, o + 0.018, -0.088));
    T.ajouter('tissu', place(new THREE.BoxGeometry(0.04, 0.008, 0.012), s * 0.036, o + 0.042, -0.086, 0, 0, s * 0.12), coiffure === 'guimpe' ? 0x6a5a50 : cheveux);
    T.ajouter('peau', place(new THREE.SphereGeometry(0.022, 8, 6), s * 0.085, o + 0.005, 0.005, 0, 0, 0, 0.5, 1, 0.8), peau);  // oreilles
  }
  T.ajouter('tissu', place(new THREE.BoxGeometry(0.04, 0.008, 0.01), 0, o - 0.058, -0.085), 0x7a3e34);                        // bouche

  if (coiffure === 'boucle') {
    // cheveux courts et bouclés : une calotte, puis de petites boucles sur le dessus, les côtés et la nuque
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.108, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), 0, o + 0.01, 0.012, 0.75, 0, 0, 0.94, 1.08, 1.04), cheveux);
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.1, 16, 10), 0, o - 0.01, 0.03, 0, 0, 0, 0.9, 1.0, 0.85), cheveux);
    let graine = 7;
    const hasard = () => ((graine = (graine * 16807) % 2147483647) / 2147483647);
    for (let k = 0; k < 70; k++) {
      const theta = Math.acos(1 - hasard() * 1.25), phi = hasard() * Math.PI * 2;
      const x = Math.sin(theta) * Math.sin(phi), y = Math.cos(theta), z = Math.cos(phi) * Math.sin(theta);
      if (z < -0.35 && y < 0.75) continue;           // dégage le front et le visage
      if (z < 0 && y < 0.2) continue;                // pas de boucles sur les joues
      const r = 0.02 + hasard() * 0.012;
      T.ajouter('tissu', place(new THREE.SphereGeometry(r, 7, 5), x * 0.104, o + 0.012 + y * 0.118, 0.012 + z * 0.106), cheveux);
    }
  }
  if (coiffure === 'court' || coiffure === 'long') {
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.108, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), 0, o + 0.01, 0.012, 0.8, 0, 0, 0.92, 1.08, 1.04), cheveux);
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.1, 16, 10), 0, o - 0.01, 0.03, 0, 0, 0, 0.9, 1.0, 0.85), cheveux);
  }
  if (coiffure === 'long') {
    // longue chevelure qui tombe dans le dos, une mèche de chaque côté sur l'épaule
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.1, 14, 12), 0, o - 0.2, 0.065, 0.12, 0, 0, 1.0, 2.1, 0.45), cheveux);
    for (const s of [-1, 1]) T.ajouter('tissu', place(new THREE.SphereGeometry(0.04, 10, 8), s * 0.09, o - 0.14, -0.02, 0.15, 0, s * 0.15, 0.7, 2.4, 0.8), cheveux);
  }
  if (coiffure === 'guimpe') {
    // voile de lin blanc qui enveloppe la tête et passe sous le menton, voile sombre par-dessus
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.114, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), 0, o + 0.008, 0.008, 0.9, 0, 0, 0.92, 1.08, 1.02), 0xe8e2d4);
    T.ajouter('tissu', place(new THREE.TorusGeometry(0.083, 0.028, 8, 20, Math.PI), 0, o - 0.015, -0.012, -0.3, 0, Math.PI, 1, 1.12, 1), 0xe8e2d4);
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.125, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), 0, o + 0.012, 0.03, 0.75, 0, 0, 0.95, 1.08, 1.02), cheveux);
    T.ajouter('tissu', place(new THREE.CylinderGeometry(0.115, 0.18, 0.32, 18, 1, true, -Math.PI / 2 - 0.5, Math.PI + 1.0), 0, o - 0.13, 0.04, 0, 0, 0, 1, 1, 0.9), cheveux);
  }
  if (barbe === 'longue') {
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.075, 14, 10), 0, o - 0.095, -0.05, 0.35, 0, 0, 1.05, 1.3, 0.75), cheveux);
    T.ajouter('tissu', place(new THREE.TorusGeometry(0.03, 0.009, 6, 14, Math.PI), 0, o - 0.04, -0.093, 0, 0, Math.PI, 1, 0.6, 1), cheveux);
  } else if (barbe === 'courte') {
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.088, 14, 10, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), 0, o - 0.01, -0.005, 0.1, 0, 0, 0.92, 0.85, 1.02), cheveux);
  }
  if (couronne) {
    const roi = couronne === 'roi';
    const r = coiffure === 'guimpe' ? 0.12 : 0.106, yc = o + (roi ? 0.075 : 0.07), n = roi ? 8 : 10;
    T.ajouter('or', place(new THREE.CylinderGeometry(r + 0.004, r, roi ? 0.045 : 0.018, 22, 1, true), 0, yc, 0.012));
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2;
      const x = Math.sin(a) * r, z = Math.cos(a) * r;
      const yy = yc + (roi ? 0.04 : 0.012);
      if (roi) {
        T.ajouter('or', place(new THREE.ConeGeometry(0.018, 0.055, 4), x, yy, z + 0.012, 0, a, 0));
        T.ajouter('or', place(new THREE.SphereGeometry(0.011, 6, 4), x, yy + 0.033, z + 0.012));
      } else T.ajouter('or', place(new THREE.SphereGeometry(0.009, 6, 4), x, yy, z + 0.012));
    }
  }
  T.vers(tete);

  return {
    groupe: racine,
    animer(t) {
      buste.rotation.x = penche + 0.012 * Math.sin(t * 1.2 + phase);
      buste.rotation.y = 0.04 * Math.sin(t * 0.21 + phase * 2.1) + 0.02 * Math.sin(t * 0.57 + phase);
      buste.rotation.z = 0.012 * Math.sin(t * 0.35 + phase * 1.3);
      buste.scale.set(1 + 0.006 * Math.sin(t * 1.2 + phase), 1, 1 + 0.01 * Math.sin(t * 1.2 + phase));
      // la tête se tourne lentement vers un voisin, puis revient (comme en pleine conversation)
      const v = Math.sin(t * 0.16 + phase * 1.7);
      tete.rotation.y = regard * Math.max(0, v) * 0.9 + 0.12 * Math.sin(t * 0.43 + phase);
      tete.rotation.x = 0.04 * Math.sin(t * 0.31 + phase * 0.7);
    }
  };
}
