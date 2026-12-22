// Personnages debout (salle du trône, et réutilisables ailleurs : cour, taverne…) :
//  - paysans en haillons, fourche à la main, qui lèvent leur fourche et crient quand on passe à côté ;
//  - gardes en gambison et tabard aux armes du château, casque conique sur un camail, hallebarde ;
//  - armure complète exposée sur un mannequin de bois.
// Personnages originaux et génériques : ils ne représentent aucun personnage de la série ni aucun acteur,
// et ne reprennent aucun costume de la série. Même principe que convives.js : pièces fusionnées par matériau,
// le haut du corps, les bras et la tête sont des groupes à part pour pouvoir bouger.
// Repère : les pieds en y = 0, le personnage regarde vers -z.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rng } from '../textures.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const HAUT = V(0, 1, 0);

// ── Textures dessinées ──
function toile(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
function tex(c, rep = [1, 1]) {
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]);
  return t;
}
// Toile grossière, usée et tachée (claire : la couleur du vêtement vient par-dessus)
function texHaillon() {
  const r = rng(17), W = 256, H = 256;
  const [c, g] = toile(W, H);
  g.fillStyle = '#d9d2c4'; g.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += 3) { g.fillStyle = `rgba(70,55,35,${0.06 + r() * 0.08})`; g.fillRect(0, y, W, 1); }
  for (let x = 0; x < W; x += 3) { g.fillStyle = `rgba(70,55,35,${0.04 + r() * 0.07})`; g.fillRect(x, 0, 1, H); }
  // taches de boue, de graisse, de suie
  for (let i = 0; i < 26; i++) {
    const x = r() * W, y = r() * H, rr = 6 + r() * 26;
    const gr = g.createRadialGradient(x, y, 1, x, y, rr);
    const a = 0.25 + r() * 0.35;
    gr.addColorStop(0, `rgba(60,42,24,${a})`); gr.addColorStop(1, 'rgba(60,42,24,0)');
    g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, rr, rr * (0.5 + r() * 0.6), r() * 3, 0, 7); g.fill();
  }
  // accrocs et reprises grossières
  g.strokeStyle = 'rgba(40,30,20,0.55)'; g.lineWidth = 1.5;
  for (let i = 0; i < 7; i++) {
    const x = r() * W, y = r() * H, l = 10 + r() * 20;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y + (r() - 0.5) * 6); g.stroke();
    for (let k = 0; k < l; k += 4) { g.beginPath(); g.moveTo(x + k, y - 3); g.lineTo(x + k + 1, y + 3); g.stroke(); }
  }
  return tex(c, [2, 2]);
}
// Gambison : étoffe matelassée en côtes verticales, piquée
function texMatelasse() {
  const W = 256, H = 256;
  const [c, g] = toile(W, H);
  g.fillStyle = '#e4dfd2'; g.fillRect(0, 0, W, H);
  for (let x = 0; x < W; x += 16) {
    const gr = g.createLinearGradient(x, 0, x + 16, 0);
    gr.addColorStop(0, 'rgba(0,0,0,0.32)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.12)'); gr.addColorStop(1, 'rgba(0,0,0,0.32)');
    g.fillStyle = gr; g.fillRect(x, 0, 16, H);
    g.fillStyle = 'rgba(40,30,20,0.5)';
    for (let y = 0; y < H; y += 6) g.fillRect(x, y, 1, 3);
  }
  return tex(c, [1, 2]);
}

let MAT = null;
function materiaux() {
  if (MAT) return MAT;
  MAT = {
    tissu: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 }),
    haillon: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, map: texHaillon() }),
    matelasse: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, map: texMatelasse() }),
    peau: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62 }),
    acier: new THREE.MeshStandardMaterial({ color: 0xb0b3b6, metalness: 0.88, roughness: 0.34 }),
    fer: new THREE.MeshStandardMaterial({ color: 0x3a3734, metalness: 0.7, roughness: 0.55 }),
    bois: new THREE.MeshStandardMaterial({ color: 0x6a4a30, roughness: 0.85 }),
    cuir: new THREE.MeshStandardMaterial({ color: 0x3e2a1a, roughness: 0.8 }),
    or: new THREE.MeshStandardMaterial({ color: 0xc89b3c, metalness: 0.85, roughness: 0.35 }),
    oeil: new THREE.MeshStandardMaterial({ color: 0x1c1410, roughness: 0.3 }),
    bouche: new THREE.MeshStandardMaterial({ color: 0x2a0e0a, roughness: 0.8 })
  };
  return MAT;
}
const COLORES = ['tissu', 'haillon', 'matelasse', 'peau'];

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
  ajouter(mat, geo, couleur = 0xffffff) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    g.clearGroups();
    if (COLORES.includes(mat)) {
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
const assombrir = (c, k) => new THREE.Color(c).multiplyScalar(k).getHex();

// ── Squelette commun : hanches 0.92, épaules 1.42, centre de la tête 1.66 (taille 1) ──
const Y_HANCHE = 0.92, Y_EPAULE = 1.42, Y_COU = 1.53;

// Jambes et bas du vêtement (immobiles)
function jambes(J, { matVet, vetement, jambe, chaussure, jupe = false, longueur = 0.52, boue = false, matJambe = 'haillon' }) {
  if (jupe) {
    // jupe longue jusqu'aux chevilles
    J.ajouter(matVet, place(new THREE.CylinderGeometry(0.2, 0.32, Y_HANCHE + 0.06 - 0.06, 18, 1, true), 0, (Y_HANCHE + 0.06) / 2 + 0.03, 0, 0, 0, 0, 1, 1, 0.8), vetement);
    J.ajouter(matVet, place(new THREE.CircleGeometry(0.32, 18), 0, 0.06, 0, Math.PI / 2, 0, 0, 1, 0.8, 1), assombrir(vetement, 0.5));
    for (const s of [-1, 1]) J.ajouter('tissu', place(new THREE.BoxGeometry(0.1, 0.07, 0.22), s * 0.1, 0.035, -0.08), chaussure);
    return;
  }
  for (const s of [-1, 1]) {
    const hanche = V(s * 0.1, Y_HANCHE, 0), genou = V(s * 0.115, 0.5, -0.02), cheville = V(s * 0.12, 0.09, 0.01);
    J.ajouter(matJambe, entre(hanche, genou, 0.08, 0.062, 10), jambe);
    J.ajouter(matJambe, entre(genou, cheville, 0.06, 0.047, 10), boue ? assombrir(jambe, 0.8) : jambe);
    if (boue) J.ajouter('haillon', entre(V(s * 0.12, 0.08, 0.01), V(s * 0.118, 0.24, 0), 0.055, 0.058, 10), 0x4a3a28);   // bandes molletières crottées
    J.ajouter('tissu', place(new THREE.BoxGeometry(0.105, 0.085, 0.25), s * 0.12, 0.042, -0.05), chaussure);
  }
  // bas de la tunique (jusqu'aux genoux, ou un peu au-dessus)
  J.ajouter(matVet, place(new THREE.CylinderGeometry(0.185, 0.245, Y_HANCHE + 0.08 - longueur, 18, 1, true), 0, (Y_HANCHE + 0.08 + longueur) / 2, 0, 0, 0, 0, 1, 1, 0.78), vetement);
  J.ajouter(matVet, place(new THREE.CircleGeometry(0.24, 18), 0, longueur + 0.005, 0, Math.PI / 2, 0, 0, 1, 0.78, 1), assombrir(vetement, 0.45));
}

// Buste (dans le groupe « haut », dont l'origine est aux hanches)
function buste(B, { matVet, vetement, carrure = 1, ventre = 0 }) {
  const c = carrure, y0 = -0.04, y1 = Y_EPAULE - Y_HANCHE, ap = 0.66;
  B.ajouter(matVet, place(new THREE.CylinderGeometry(0.195 * c, 0.165 * c + ventre * 0.5, y1 - y0, 20), 0, (y0 + y1) / 2, 0, 0, 0, 0, 1, 1, ap), vetement);
  if (ventre) B.ajouter(matVet, place(new THREE.SphereGeometry(0.2, 16, 12), 0, 0.12, -0.04, 0, 0, 0, 1.0 * c, 0.85, 0.75 + ventre), vetement);
  B.ajouter(matVet, place(new THREE.SphereGeometry(0.195 * c, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0, y1, 0, 0, 0, 0, 1, 0.42, ap), vetement);
  return { rH: 0.195 * c, ap };
}

// Tête : visage simple (yeux, sourcils, nez, oreilles), bouche à part pour pouvoir crier
// humeur : 1 sourcils froncés, 0 neutre, -1 débonnaire
function tete(T, { peau, cheveux = 0x3a2416, sourcils = cheveux, bouche = true, humeur = 1 }) {
  const o = 0.12;
  T.ajouter('peau', place(new THREE.SphereGeometry(0.1, 20, 16), 0, o, 0, 0, 0, 0, 0.86, 1.12, 0.98), peau);
  T.ajouter('peau', place(new THREE.SphereGeometry(0.03, 8, 6), 0, o - 0.015, -0.098, 0, 0, 0, 0.72, 1.1, 0.9), peau);
  for (const s of [-1, 1]) {
    T.ajouter('oeil', place(new THREE.SphereGeometry(0.011, 8, 6), s * 0.034, o + 0.018, -0.088));
    T.ajouter('tissu', place(new THREE.BoxGeometry(0.042, 0.01, 0.012), s * 0.036, o + 0.043, -0.086, 0, 0, s * 0.2 * humeur), sourcils);
    T.ajouter('peau', place(new THREE.SphereGeometry(0.022, 8, 6), s * 0.085, o + 0.005, 0.005, 0, 0, 0, 0.5, 1, 0.8), peau);
  }
  if (!bouche) T.ajouter('tissu', place(new THREE.BoxGeometry(0.04, 0.008, 0.01), 0, o - 0.058, -0.085), 0x7a3e34);
  return o;
}

// Bras : un groupe qui pivote à l'épaule ; le bras pend (coude légèrement plié), la main au bout
function bras(B, { matVet, vetement, peau, manche = 0.5, poing = false, gant = null }) {
  const coude = V(0, -0.29, 0.02), poignet = V(0, -0.54, -0.05), main = V(0, -0.6, -0.07);
  B.ajouter(matVet, entre(V(0, 0, 0), coude, 0.06, 0.052, 10), vetement);
  B.ajouter(matVet, place(new THREE.SphereGeometry(0.054, 10, 8), coude.x, coude.y, coude.z), vetement);
  // manche (retroussée ou non), puis avant-bras nu ou gant
  const finManche = coude.clone().lerp(poignet, manche);
  B.ajouter(matVet, entre(coude, finManche, 0.052, 0.05, 10), vetement);
  if (manche < 1) B.ajouter(gant ? 'cuir' : 'peau', entre(finManche, poignet, 0.04, 0.034, 10), peau);
  B.ajouter(gant ? 'cuir' : 'peau', place(new THREE.SphereGeometry(0.045, 10, 8), main.x, main.y, main.z, 0, 0, 0, poing ? 1 : 0.85, poing ? 0.95 : 1.2, poing ? 1 : 0.75), peau);
  return main;
}

// ── Coiffures et couvre-chefs des paysans ──
const COIFFES = {
  paille(T, o, cheveux) {           // chapeau de paille à large bord, cheveux courts dessous
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.1, 16, 10), 0, o - 0.005, 0.03, 0, 0, 0, 0.92, 1.0, 0.86), cheveux);
    T.ajouter('haillon', place(new THREE.CylinderGeometry(0.25, 0.27, 0.014, 22), 0, o + 0.065, 0.005, -0.08, 0, 0.04), 0xc8a65e);
    T.ajouter('haillon', place(new THREE.CylinderGeometry(0.095, 0.115, 0.11, 18), 0, o + 0.12, 0.005, -0.08, 0, 0.04), 0xb8964e);
    T.ajouter('haillon', place(new THREE.CylinderGeometry(0.117, 0.117, 0.022, 18), 0, o + 0.08, 0.005, -0.08, 0, 0.04), 0x6a4a2a);
  },
  coif(T, o) {                      // béguin de lin noué sous le menton, couleur d'usure
    T.ajouter('haillon', place(new THREE.SphereGeometry(0.113, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.58), 0, o + 0.01, 0.01, 0.55, 0, 0, 0.93, 1.06, 1.02), 0xcfc6b0);
    for (const s of [-1, 1]) T.ajouter('haillon', entre(V(s * 0.085, o - 0.04, -0.01), V(s * 0.03, o - 0.11, -0.06), 0.008, 0.008, 5), 0xc0b69e);
  },
  chauve(T, o, cheveux) {           // crâne dégarni, couronne de cheveux sur les côtés et la nuque
    T.ajouter('tissu', place(new THREE.TorusGeometry(0.087, 0.026, 8, 20, Math.PI * 1.25), 0, o - 0.005, 0.018, Math.PI / 2 + 0.25, 0, Math.PI * -0.125 + Math.PI / 2 - Math.PI * 0.5, 1, 1.05, 1), cheveux);
  },
  hirsute(T, o, cheveux) {          // tignasse en bataille : calotte épaisse et mèches courtes qui partent dans tous les sens
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.112, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), 0, o + 0.014, 0.012, 0.7, 0, 0, 0.96, 1.1, 1.06), cheveux);
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.1, 16, 10), 0, o - 0.005, 0.035, 0, 0, 0, 0.95, 1.0, 0.86), cheveux);
    let graine = 11;
    const h = () => ((graine = (graine * 16807) % 2147483647) / 2147483647);
    for (let k = 0; k < 60; k++) {
      const th = Math.acos(1 - h() * 1.25), ph = h() * Math.PI * 2;
      const x = Math.sin(th) * Math.sin(ph), y = Math.cos(th), z = Math.cos(ph) * Math.sin(th);
      if (z < -0.35 && y < 0.72) continue;
      if (z < 0 && y < 0.2) continue;
      const r = 0.022 + h() * 0.014;
      T.ajouter('tissu', place(new THREE.SphereGeometry(r, 7, 5), x * 0.112, o + 0.02 + y * 0.118, 0.015 + z * 0.11, h() * 3, h() * 3, 0, 1, 1.6, 1), cheveux);
    }
  },
  fichu(T, o, cheveux, couleur) {   // fichu noué sur la nuque, mèches qui dépassent
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.1, 14, 10), 0, o - 0.06, 0.05, 0.2, 0, 0, 1.0, 1.1, 0.7), cheveux);
    T.ajouter('haillon', place(new THREE.SphereGeometry(0.114, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56), 0, o + 0.012, 0.01, 0.62, 0, 0, 0.95, 1.06, 1.04), couleur);
    T.ajouter('haillon', place(new THREE.SphereGeometry(0.03, 8, 6), 0, o - 0.03, 0.105, 0, 0, 0, 1.3, 0.8, 0.9), couleur);
    for (const s of [-1, 1]) T.ajouter('haillon', place(new THREE.ConeGeometry(0.03, 0.12, 6), s * 0.03, o - 0.09, 0.12, 0.4, 0, s * 0.35), couleur);
  }
};
function barbe(T, o, type, cheveux) {
  if (type === 'courte') T.ajouter('tissu', place(new THREE.SphereGeometry(0.088, 14, 10, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), 0, o - 0.01, -0.005, 0.1, 0, 0, 0.93, 0.88, 1.02), cheveux);
  if (type === 'chaume') T.ajouter('tissu', place(new THREE.SphereGeometry(0.087, 14, 10, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.35), 0, o - 0.005, -0.003, 0.1, 0, 0, 0.93, 0.85, 1.0), assombrir(cheveux, 0.75));
}

// Fourche de paysan : manche de bois, dents de fer forgé (ou fourche toute en bois, à deux dents)
function fourche(F, { dents = 3, bois = false, longueur = 1.75, bas = 0.82 }) {
  const y0 = -bas, y1 = y0 + longueur;
  F.ajouter('bois', entre(V(0, y0, 0), V(0, y1, 0), 0.02, 0.018, 7));
  const mat = bois ? 'bois' : 'fer';
  const ecart = dents === 2 ? 0.13 : 0.2;
  // traverse, puis dents légèrement courbes
  F.ajouter(mat, place(new THREE.BoxGeometry(ecart + 0.03, 0.035, 0.03), 0, y1, 0));
  if (!bois) F.ajouter('fer', entre(V(0, y1 - 0.08, 0), V(0, y1, 0), 0.024, 0.02, 6));
  for (let k = 0; k < dents; k++) {
    const x = dents === 1 ? 0 : -ecart / 2 + (ecart * k) / (dents - 1);
    const a = V(x, y1, 0), b = V(x * 1.08, y1 + 0.18, -0.015), c = V(x * 1.1, y1 + 0.33, -0.045);
    F.ajouter(mat, entre(a, b, bois ? 0.014 : 0.009, bois ? 0.012 : 0.008, 5));
    F.ajouter(mat, entre(b, c, bois ? 0.012 : 0.008, 0.002, 5));
  }
}

// Hallebarde : longue hampe, fer de hache, pointe et crochet
function hallebarde(F, { bas = 0.84 }) {
  const y0 = -bas, y1 = y0 + 2.25;
  F.ajouter('bois', entre(V(0, y0, 0), V(0, y1, 0), 0.022, 0.02, 7));
  F.ajouter('fer', entre(V(0, y0, 0), V(0, y0 + 0.08, 0), 0.026, 0.024, 7));
  const lame = new THREE.Shape();
  lame.moveTo(0, -0.14); lame.lineTo(0.12, -0.2); lame.quadraticCurveTo(0.24, 0, 0.12, 0.2); lame.lineTo(0, 0.13); lame.closePath();
  const geoLame = new THREE.ExtrudeGeometry(lame, { depth: 0.012, bevelEnabled: false, curveSegments: 8 });
  F.ajouter('acier', place(geoLame, 0.015, y1 - 0.14, -0.006, 0, 0, 0));
  F.ajouter('acier', place(new THREE.ConeGeometry(0.022, 0.13, 4), -0.07, y1 - 0.12, 0, 0, 0, Math.PI / 2 - 0.25));
  F.ajouter('acier', place(new THREE.ConeGeometry(0.026, 0.34, 4), 0, y1 + 0.17, 0));
  F.ajouter('fer', place(new THREE.BoxGeometry(0.05, 0.36, 0.05), 0, y1 - 0.16, 0));
}

// ─────────────────────────────────────────────────────────────
//  Paysan
//  options : vetement (couleur), jambe, chaussure, peau, cheveux, coiffe ('paille' | 'coif' | 'chauve' | 'hirsute' | 'fichu'),
//            couleurCoiffe, barbe (null | 'courte' | 'chaume'), femme (jupe longue et tablier), tablier (couleur),
//            pieces (couleurs des pièces rapiécées), carrure, ventre, taille, dents, fourcheEnBois, phase
// ─────────────────────────────────────────────────────────────
export function creerPaysan({
  vetement, jambe = 0x5a4c3c, chaussure = 0x2e2018, peau = 0xd0a07c, cheveux = 0x3a2416,
  coiffe = 'hirsute', couleurCoiffe = 0x8a3a2a, barbe: typeBarbe = null, femme = false, tablier = 0xb8ae98,
  pieces = [], carrure = 1, ventre = 0, taille = 1, dents = 3, fourcheEnBois = false, phase = 0
}) {
  const racine = new THREE.Group();
  const corps = new THREE.Group(); corps.scale.setScalar(taille); racine.add(corps);
  const J = new Lot();
  jambes(J, { matVet: 'haillon', vetement, jambe, chaussure, jupe: femme, longueur: 0.5, boue: !femme });
  if (femme) J.ajouter('haillon', place(new THREE.CylinderGeometry(0.24, 0.29, 0.66, 12, 1, true, Math.PI - 0.75, 1.5), 0, 0.55, 0.01, 0, 0, 0, 1, 1, 0.85), tablier);
  J.vers(corps);

  // haut du corps : pivote aux hanches (se penche, se cambre quand il crie)
  const haut = new THREE.Group(); haut.position.y = Y_HANCHE; corps.add(haut);
  const B = new Lot();
  const { rH } = buste(B, { matVet: 'haillon', vetement, carrure, ventre });
  // ceinture de corde, pièces rapiécées, encolure lâche
  B.ajouter('haillon', place(new THREE.TorusGeometry(0.19 * carrure + ventre * 0.12, 0.016, 6, 22), 0, 0.02, -ventre * 0.03, Math.PI / 2, 0, 0, 1, 0.72 + ventre * 0.2, 1), 0x8c7656);
  if (femme) {
    B.ajouter('haillon', place(new THREE.BoxGeometry(0.26, 0.24, 0.02), 0, 0.2, -0.145 - ventre * 0.1), tablier);
    B.ajouter('haillon', place(new THREE.TorusGeometry(0.1, 0.012, 5, 18, Math.PI), 0, 0.52, -0.03, -Math.PI / 2 + 0.3, 0, 0, 1, 1, 1), tablier);
  }
  B.ajouter('haillon', place(new THREE.TorusGeometry(0.08, 0.018, 6, 18), 0, Y_EPAULE - Y_HANCHE + 0.045, 0, Math.PI / 2, 0, 0, 1, 0.8, 1), assombrir(vetement, 0.75));
  pieces.forEach((col, i) => {
    const a = [-0.5, 0.65, 2.4, -2.6][i % 4], y = [0.3, 0.12, 0.34, 0.18][i % 4];
    B.ajouter('haillon', place(new THREE.BoxGeometry(0.09 + (i % 2) * 0.03, 0.08 + (i % 3) * 0.02, 0.02), Math.sin(a) * 0.19 * carrure, y, -Math.cos(a) * 0.135 * carrure, 0.04, a, 0.12 * (i % 2 ? 1 : -1)), col);
  });
  B.ajouter('peau', place(new THREE.CylinderGeometry(0.046, 0.054, 0.14, 12), 0, Y_COU - Y_HANCHE + 0.01, 0), peau);
  B.vers(haut);

  // tête (pivot au cou)
  const teteG = new THREE.Group(); teteG.position.y = Y_COU - Y_HANCHE + 0.05; haut.add(teteG);
  const T = new Lot();
  const o = tete(T, { peau, cheveux, sourcils: coiffe === 'chauve' ? cheveux : cheveux });
  // un peu de crasse sur le visage
  T.ajouter('peau', place(new THREE.SphereGeometry(0.03, 8, 6), 0.055, o - 0.035, -0.07, 0, 0.5, 0, 1, 0.6, 0.35), assombrir(peau, 0.72));
  COIFFES[coiffe](T, o, cheveux, couleurCoiffe);
  if (typeBarbe) barbe(T, o, typeBarbe, cheveux);
  T.vers(teteG);
  const bouche = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 8), materiaux().bouche);
  bouche.position.set(0, o - 0.058, -0.083); bouche.scale.set(1, 0.25, 0.45); teteG.add(bouche);

  // bras : le droit tient la fourche, le gauche pend (poing serré)
  const brasG = {};
  for (const s of [-1, 1]) {
    const pivot = new THREE.Group(); pivot.position.set(s * (rH + 0.02), Y_EPAULE - Y_HANCHE - 0.035, 0); haut.add(pivot);
    const A = new Lot();
    const main = bras(A, { matVet: 'haillon', vetement, peau, manche: 0.45, poing: true });
    A.vers(pivot);
    brasG[s] = { pivot, main };
  }
  // la fourche, tenue dans la main droite ; elle reste à peu près verticale quel que soit le geste
  const fourcheG = new THREE.Group(); fourcheG.position.copy(brasG[1].main); fourcheG.rotation.order = 'ZYX'; brasG[1].pivot.add(fourcheG);
  const F = new Lot();
  fourche(F, { dents, bois: fourcheEnBois, bas: 0.82 });
  F.vers(fourcheG);

  // ── Animation ──
  // repos : on grommelle (léger balancement, la tête tourne) ; cri : fourche et poing levés, secoués, bouche ouverte
  let debut = -99;
  const lisse = (k) => k * k * (3 - 2 * k);
  const pos01 = (v) => Math.max(0, Math.min(1, v));
  const etat = { tourne: 0 };
  return {
    groupe: racine,
    get crie() { return debut > -50; },
    // t0 : instant (horloge de la salle) où le cri commence
    crier(t0) { debut = t0; },
    // vers : angle (repère du personnage) vers lequel se tourner en criant (le visiteur), ou null
    animer(t, vers = null) {
      const e = t - debut;
      const DUREE = 3.3;
      let k = 0, secoue = 0, ouvre = 0;
      if (e >= 0 && e < DUREE) {
        k = e < 0.35 ? lisse(e / 0.35) : e > 2.7 ? 1 - lisse((e - 2.7) / 0.6) : 1;
        secoue = Math.sin(e * Math.PI * 2 * 2.1 + phase) * (e > 0.3 && e < 2.7 ? 1 : 0);
        ouvre = e < 2.8 ? 0.55 + 0.45 * Math.abs(Math.sin(e * 7.5 + phase)) : 0;
      } else if (e >= DUREE) debut = -99;
      // se tourne à demi vers le visiteur pendant le cri
      const cibleTourne = k > 0 && vers !== null ? Math.max(-0.9, Math.min(0.9, vers)) * k : 0;
      etat.tourne += (cibleTourne - etat.tourne) * 0.12;

      const resp = Math.sin(t * 1.3 + phase);
      haut.rotation.x = 0.02 * resp + 0.1 * k;
      haut.rotation.y = etat.tourne * 0.65 + 0.05 * Math.sin(t * 0.37 + phase);
      haut.rotation.z = 0.02 * Math.sin(t * 0.5 + phase * 1.3);
      corps.position.y = k * 0.03 * Math.abs(secoue);
      teteG.rotation.y = etat.tourne * 0.45 + (1 - k) * 0.25 * Math.sin(t * 0.23 + phase * 1.7);
      teteG.rotation.x = -0.18 * k + 0.04 * Math.sin(t * 0.31 + phase);
      bouche.scale.y = 0.25 + ouvre * 1.0;
      bouche.scale.x = 1 + ouvre * 0.15;

      // bras droit (fourche) : de « tenue à côté du corps » à « brandie au-dessus de la tête »
      const d = brasG[1].pivot, gq = brasG[-1].pivot;
      d.rotation.x = 0.22 + k * (2.55 + 0.22 * secoue);
      d.rotation.z = 0.12 + k * 0.28;
      fourcheG.rotation.x = -d.rotation.x + k * 0.12;
      fourcheG.rotation.z = -d.rotation.z + 0.04;
      // bras gauche : pend, puis poing levé
      gq.rotation.x = 0.06 + 0.03 * resp + k * (2.75 - 0.25 * secoue);
      gq.rotation.z = -0.08 - k * 0.32;
    }
  };
}

// ─────────────────────────────────────────────────────────────
//  Garde : gambison matelassé, tabard aux couleurs du château, casque conique sur un camail, hallebarde
// ─────────────────────────────────────────────────────────────
export function creerGarde({ gambison = 0x8c7d62, tabard = 0x7a1a1a, bordure = 0xb8902f, peau = 0xd2a07e, sourcils = 0x2e1d12, carrure = 1.05, phase = 0, dessinTabard = null }) {
  const racine = new THREE.Group();
  const J = new Lot();
  jambes(J, { matVet: 'matelasse', vetement: gambison, jambe: 0x3a3028, chaussure: 0x24180f, longueur: 0.56, matJambe: 'tissu' });
  for (const s of [-1, 1]) J.ajouter('cuir', place(new THREE.CylinderGeometry(0.062, 0.058, 0.3, 10), s * 0.12, 0.2, 0.01));   // bottes
  // pans du tabard, devant et derrière
  // (ils tombent de la ceinture en suivant l'évasement du gambison)
  for (const sz of [-1, 1]) J.ajouter('tissu', place(new THREE.BoxGeometry(0.32, 0.38, 0.012), 0, 0.77, sz * 0.165, -sz * 0.13, 0, 0), tabard);
  J.ajouter('tissu', place(new THREE.BoxGeometry(0.33, 0.028, 0.016), 0, 0.59, -0.19, 0.13, 0, 0), bordure);
  J.vers(racine);

  const haut = new THREE.Group(); haut.position.y = Y_HANCHE; racine.add(haut);
  const B = new Lot();
  const { rH } = buste(B, { matVet: 'matelasse', vetement: gambison, carrure });
  // tabard (devant et dos), bordure dorée, ceinture et fourreau
  for (const sz of [-1, 1]) {
    B.ajouter('tissu', place(new THREE.BoxGeometry(0.32, 0.5, 0.014), 0, 0.22, sz * 0.13 * carrure), tabard);
    B.ajouter('tissu', place(new THREE.BoxGeometry(0.33, 0.025, 0.018), 0, 0.47, sz * 0.131 * carrure), bordure);
  }
  if (dessinTabard) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.27), new THREE.MeshStandardMaterial({ map: dessinTabard, transparent: true, alphaTest: 0.3, roughness: 0.9 }));
    m.position.set(0, 0.25, -0.139 * carrure); m.rotation.y = Math.PI; haut.add(m);
  }
  B.ajouter('cuir', place(new THREE.TorusGeometry(0.195 * carrure, 0.022, 6, 22), 0, 0.0, 0, Math.PI / 2, 0, 0, 1, 0.7, 1));
  B.ajouter('cuir', entre(V(-0.2, -0.02, 0.02), V(-0.26, -0.75, 0.12), 0.03, 0.026, 8));
  B.ajouter('fer', place(new THREE.BoxGeometry(0.16, 0.025, 0.03), -0.2, 0.0, 0.015, 0, 0, 0.12));
  B.ajouter('fer', place(new THREE.SphereGeometry(0.025, 8, 6), -0.19, 0.1, 0.01));
  B.ajouter('cuir', entre(V(-0.198, 0.0, 0.015), V(-0.192, 0.09, 0.01), 0.015, 0.015, 6));
  B.vers(haut);

  const teteG = new THREE.Group(); teteG.position.y = Y_COU - Y_HANCHE + 0.05; haut.add(teteG);
  const T = new Lot();
  const o = tete(T, { peau, sourcils, bouche: false });
  // camail de mailles autour du visage, casque conique à nasal
  // (ouvert devant le visage : phi = 3π/2 est l'avant, vers -z)
  T.ajouter('fer', place(new THREE.SphereGeometry(0.124, 18, 12, Math.PI * 1.5 + 0.75, Math.PI * 2 - 1.5, 0, Math.PI * 0.8), 0, o + 0.005, 0.012, 0, 0, 0, 1, 1.1, 1));
  T.ajouter('fer', place(new THREE.CylinderGeometry(0.128, 0.2 * carrure, 0.16, 18, 1, true), 0, o - 0.17, 0.012, 0, 0, 0, 1, 1, 0.85));
  T.ajouter('acier', place(new THREE.ConeGeometry(0.14, 0.22, 20), 0, o + 0.155, 0.01));
  T.ajouter('acier', place(new THREE.CylinderGeometry(0.143, 0.143, 0.035, 20), 0, o + 0.05, 0.01));
  T.ajouter('acier', place(new THREE.BoxGeometry(0.03, 0.15, 0.016), 0, o - 0.015, -0.13));
  T.vers(teteG);

  // bras droit : tient la hallebarde ; bras gauche : main sur la poignée de l'épée
  const pivots = {};
  for (const s of [-1, 1]) {
    const pivot = new THREE.Group(); pivot.position.set(s * (rH + 0.02), Y_EPAULE - Y_HANCHE - 0.035, 0); haut.add(pivot);
    const A = new Lot();
    const main = bras(A, { matVet: 'matelasse', vetement: gambison, peau: 0x3e2a1a, manche: 1, poing: true, gant: true });
    A.vers(pivot);
    pivots[s] = { pivot, main };
  }
  const d = pivots[1].pivot, g = pivots[-1].pivot;
  d.rotation.set(0.42, 0, 0.1);
  g.rotation.set(0.15, 0, -0.42);
  const arme = new THREE.Group(); arme.position.copy(pivots[1].main); arme.rotation.order = 'ZYX'; arme.rotation.set(-0.42, 0, -0.1); d.add(arme);
  const F = new Lot(); hallebarde(F, { bas: 0.84 }); F.vers(arme);

  return {
    groupe: racine,
    animer(t) {
      const r = Math.sin(t * 1.15 + phase);
      haut.rotation.x = 0.012 * r;
      haut.scale.set(1 + 0.006 * r, 1, 1 + 0.01 * r);
      teteG.rotation.y = 0.18 * Math.sin(t * 0.17 + phase) * Math.max(0, Math.sin(t * 0.07 + phase * 2));
    }
  };
}

// ─────────────────────────────────────────────────────────────
//  Armure complète exposée sur un mannequin de bois (heaume, plates, cotte de mailles)
// ─────────────────────────────────────────────────────────────
export function creerArmure({ socle = 0x3a281c } = {}) {
  const racine = new THREE.Group();
  const L = new Lot();
  // socle et mât du mannequin
  L.ajouter('bois', place(new THREE.BoxGeometry(0.62, 0.08, 0.5), 0, 0.04, 0));
  L.ajouter('bois', entre(V(0, 0.08, 0.05), V(0, 0.62, 0.05), 0.03, 0.03, 8));
  const y0 = 0.08;
  for (const s of [-1, 1]) {
    const hanche = V(s * 0.1, y0 + Y_HANCHE, 0), genou = V(s * 0.115, y0 + 0.5, -0.02), cheville = V(s * 0.12, y0 + 0.09, 0.01);
    L.ajouter('acier', entre(hanche, genou, 0.085, 0.068, 12));
    L.ajouter('acier', place(new THREE.SphereGeometry(0.072, 12, 8), genou.x, genou.y, genou.z - 0.015, 0, 0, 0, 1, 1, 1.1));
    L.ajouter('acier', place(new THREE.ConeGeometry(0.04, 0.06, 8), genou.x, genou.y, genou.z - 0.085, -Math.PI / 2));
    L.ajouter('acier', entre(genou, cheville, 0.064, 0.05, 12));
    L.ajouter('acier', place(new THREE.BoxGeometry(0.11, 0.07, 0.27), s * 0.12, y0 + 0.035, -0.06));
  }
  // jupe de mailles, cuirasse, faulds, épaulières et bras
  L.ajouter('fer', place(new THREE.CylinderGeometry(0.21, 0.27, 0.36, 18, 1, true), 0, y0 + Y_HANCHE - 0.12, 0, 0, 0, 0, 1, 1, 0.78));
  const yH = y0 + Y_HANCHE;
  L.ajouter('acier', place(new THREE.CylinderGeometry(0.215, 0.19, 0.5, 20), 0, yH + 0.24, 0, 0, 0, 0, 1, 1, 0.68));
  L.ajouter('acier', place(new THREE.SphereGeometry(0.2, 18, 12), 0, yH + 0.3, -0.03, 0, 0, 0, 1, 1.05, 0.72));
  for (let k = 0; k < 3; k++) L.ajouter('acier', place(new THREE.CylinderGeometry(0.2 + k * 0.012, 0.21 + k * 0.012, 0.06, 18), 0, yH - k * 0.055, 0, 0, 0, 0, 1, 1, 0.72));
  L.ajouter('or', place(new THREE.TorusGeometry(0.075, 0.012, 6, 16), 0, yH + 0.52, 0, Math.PI / 2, 0, 0, 1, 0.8, 1));
  for (const s of [-1, 1]) {
    L.ajouter('acier', place(new THREE.SphereGeometry(0.11, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), s * 0.23, yH + 0.47, 0, 0, 0, s * 0.3, 1.1, 0.85, 1));
    const ep = V(s * 0.23, yH + 0.45, 0), co = V(s * 0.27, yH + 0.17, 0.02), po = V(s * 0.27, yH - 0.08, -0.04);
    L.ajouter('acier', entre(ep, co, 0.06, 0.054, 10));
    L.ajouter('acier', place(new THREE.SphereGeometry(0.06, 10, 8), co.x, co.y, co.z));
    L.ajouter('acier', entre(co, po, 0.052, 0.046, 10));
    L.ajouter('acier', place(new THREE.BoxGeometry(0.07, 0.11, 0.09), po.x, po.y - 0.06, po.z - 0.01));
  }
  // heaume
  const T = V(0, yH + 0.74, 0);
  L.ajouter('acier', place(new THREE.CylinderGeometry(0.13, 0.142, 0.3, 20), T.x, T.y, T.z));
  L.ajouter('acier', place(new THREE.SphereGeometry(0.13, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2), T.x, T.y + 0.15, T.z, 0, 0, 0, 1, 0.35, 1));
  for (const s of [-1, 1]) L.ajouter('fer', place(new THREE.BoxGeometry(0.085, 0.016, 0.02), T.x + s * 0.055, T.y + 0.045, T.z - 0.134, 0, s * 0.35, 0));
  L.ajouter('acier', place(new THREE.BoxGeometry(0.026, 0.27, 0.016), T.x, T.y - 0.005, T.z - 0.14));
  L.ajouter('fer', entre(V(0, yH + 0.52, 0), V(0, yH + 0.6, 0), 0.06, 0.07, 10));
  L.vers(racine);
  return { groupe: racine };
}

// Outils de fabrication partagés avec les figurants de la cour (figurants.js)
export { Lot, place, entre, materiaux, tete, bras, buste, COIFFES, barbe, fourche, assombrir, Y_HANCHE, Y_EPAULE, Y_COU };
