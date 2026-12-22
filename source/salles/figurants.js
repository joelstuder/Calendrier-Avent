// Figurants de la cour : personnages articulés (hanches, genoux, épaules, coudes) qui peuvent marcher, courir,
// lancer un caillou, taper du maillet, croiser le fer, s'accroupir — et des poules.
// Même style que gens.js (pièces fusionnées par matériau, visage simple). Personnages originaux et génériques :
// aucun ne ressemble à un acteur ni ne reprend un costume de la série.
// Repère : les pieds en y = 0, le personnage regarde vers -z.
import * as THREE from 'three';
import { Lot, place, entre, materiaux, tete, buste, COIFFES, barbe, assombrir, Y_HANCHE, Y_EPAULE, Y_COU } from './gens.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const PI = Math.PI;

// Coiffures en plus de celles des paysans
const COIFFES_PLUS = {
  court(T, o, cheveux) {
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.108, 18, 12, 0, PI * 2, 0, PI * 0.55), 0, o + 0.014, 0.012, 0.6, 0, 0, 0.95, 1.04, 1.03), cheveux);
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.1, 14, 10), 0, o - 0.012, 0.035, 0, 0, 0, 0.96, 0.95, 0.86), cheveux);
  },
  ras(T, o, cheveux) {               // cheveux très courts, collés au crâne (le tricheur de la taverne)
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.1, 20, 12, 0, PI * 2, 0, PI * 0.56), 0, o + 0.01, 0.004, 0.72, 0, 0, 0.935, 1.15, 1.1), cheveux);
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.095, 14, 10), 0, o - 0.016, 0.03, 0, 0, 0, 0.93, 0.98, 0.9), cheveux);
  },
  tonsure(T, o, cheveux) {           // couronne de cheveux du moine, le sommet rasé
    T.ajouter('tissu', place(new THREE.TorusGeometry(0.088, 0.026, 8, 22), 0, o + 0.035, 0.006, PI / 2 + 0.12, 0, 0, 1, 1.05, 1), cheveux);
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.1, 14, 10), 0, o - 0.03, 0.04, 0, 0, 0, 0.95, 0.85, 0.8), cheveux);
  },
  grisonnant(T, o, cheveux) {        // cheveux gris mi-longs, rejetés en arrière, qui tombent jusqu'à la nuque
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.112, 18, 12, 0, PI * 2, 0, PI * 0.6), 0, o + 0.016, 0.014, 0.45, 0, 0, 0.99, 1.06, 1.08), cheveux);
    T.ajouter('tissu', place(new THREE.CylinderGeometry(0.105, 0.125, 0.17, 16, 1, false, -PI * 0.6, PI * 1.2), 0, o - 0.06, 0.03, 0.15, 0, 0, 1, 1, 1), cheveux);
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.07, 10, 8), 0, o - 0.13, 0.07, 0, 0, 0, 1.4, 0.7, 0.9), cheveux);
  },
  boucle(T, o, cheveux) {            // cheveux courts et frisés (comme le père de la reine à la salle à manger)
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.108, 20, 12, 0, PI * 2, 0, PI * 0.55), 0, o + 0.01, 0.012, 0.75, 0, 0, 0.94, 1.08, 1.04), cheveux);
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.1, 16, 10), 0, o - 0.01, 0.03, 0, 0, 0, 0.9, 1.0, 0.85), cheveux);
    let graine = 7;
    const hasard = () => ((graine = (graine * 16807) % 2147483647) / 2147483647);
    for (let k = 0; k < 70; k++) {
      const theta = Math.acos(1 - hasard() * 1.25), phi = hasard() * PI * 2;
      const x = Math.sin(theta) * Math.sin(phi), y = Math.cos(theta), z = Math.cos(phi) * Math.sin(theta);
      if (z < -0.35 && y < 0.75) continue;
      if (z < 0 && y < 0.2) continue;
      T.ajouter('tissu', place(new THREE.SphereGeometry(0.02 + hasard() * 0.012, 7, 5), x * 0.104, o + 0.012 + y * 0.118, 0.012 + z * 0.106), cheveux);
    }
  },
  petard(T, o, cheveux) {            // cheveux dressés en tous sens (après une explosion)
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.112, 16, 10, 0, PI * 2, 0, PI * 0.6), 0, o + 0.012, 0.012, 0.3, 0, 0, 1, 1.05, 1.06), cheveux);
    let graine = 11;
    const hasard = () => ((graine = (graine * 16807) % 2147483647) / 2147483647);
    const haut = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion(), e = new THREE.Euler();
    for (let k = 0; k < 46; k++) {
      const theta = Math.acos(1 - hasard() * 1.35), phi = hasard() * PI * 2;
      const d = new THREE.Vector3(Math.sin(theta) * Math.sin(phi), Math.cos(theta), Math.cos(phi) * Math.sin(theta));
      if (d.z < -0.55 && d.y < 0.5) continue;                       // pas sur le visage
      const L = 0.07 + hasard() * 0.09;
      q.setFromUnitVectors(haut, d); e.setFromQuaternion(q);
      const c = new THREE.Vector3(0, o + 0.015, 0.012).addScaledVector(d, 0.1 + L / 2);
      T.ajouter('tissu', place(new THREE.ConeGeometry(0.016 + hasard() * 0.01, L, 5), c.x, c.y, c.z, e.x, e.y, e.z), cheveux);
    }
  },
  bol(T, o, cheveux) {               // coupe au bol, courte : calotte ronde, frange droite au-dessus des sourcils
    const r = 0.104, th = 0.2, c = [0, o + 0.036, 0.006], e = [0.94, 1.1, 1.04];
    T.ajouter('tissu', place(new THREE.SphereGeometry(r, 22, 12, 0, PI * 2, 0, PI * 0.5), c[0], c[1], c[2], th, 0, 0, ...e), cheveux);
    // le bord épais du bol (la frange et le tour, coupés net)
    const h = 0.026;
    T.ajouter('tissu', place(new THREE.CylinderGeometry(r, r * 1.015, h, 22, 1, true), c[0], c[1] - (h / 2) * Math.cos(th), c[2] - (h / 2) * Math.sin(th), th, 0, 0, ...e), cheveux);
    // nuque courte
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.1, 14, 10), 0, o - 0.012, 0.036, 0, 0, 0, 0.95, 0.92, 0.85), cheveux);
  },
  long(T, o, cheveux) {              // longue chevelure qui tombe dans le dos, une mèche sur chaque épaule
    COIFFES_PLUS.court(T, o, cheveux);
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.1, 14, 12), 0, o - 0.2, 0.07, 0.12, 0, 0, 1.0, 2.1, 0.45), cheveux);
    for (const s of [-1, 1]) T.ajouter('tissu', place(new THREE.SphereGeometry(0.04, 10, 8), s * 0.09, o - 0.14, -0.02, 0.15, 0, s * 0.15, 0.7, 2.4, 0.8), cheveux);
  },
  guimpe(T, o, cheveux) {            // guimpe de lin blanc et voile sombre
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.114, 20, 14, 0, PI * 2, 0, PI * 0.62), 0, o + 0.008, 0.008, 0.9, 0, 0, 0.92, 1.08, 1.02), 0xe8e2d4);
    T.ajouter('tissu', place(new THREE.TorusGeometry(0.083, 0.028, 8, 20, PI), 0, o - 0.015, -0.012, -0.3, 0, PI, 1, 1.12, 1), 0xe8e2d4);
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.125, 20, 12, 0, PI * 2, 0, PI * 0.5), 0, o + 0.012, 0.03, 0.75, 0, 0, 0.95, 1.08, 1.02), cheveux);
    T.ajouter('tissu', place(new THREE.CylinderGeometry(0.115, 0.18, 0.32, 18, 1, true, -PI / 2 - 0.5, PI + 1.0), 0, o - 0.13, 0.04, 0, 0, 0, 1, 1, 0.9), cheveux);
  },
  raide(T, o, cheveux) {             // cheveux mi-longs, raides
    T.ajouter('tissu', place(new THREE.SphereGeometry(0.11, 18, 12, 0, PI * 2, 0, PI * 0.55), 0, o + 0.014, 0.012, 0.62, 0, 0, 0.98, 1.05, 1.05), cheveux);
    T.ajouter('tissu', place(new THREE.CylinderGeometry(0.105, 0.118, 0.2, 18, 1, false, -PI * 0.68, PI * 1.36), 0, o - 0.06, 0.014, 0, 0, 0, 1, 1, 1), cheveux);
  }
};

// ─────────────────────────────────────────────────────────────
//  Personnage articulé
//  options : vetement, mat ('tissu' | 'haillon' | 'matelasse'), jambe, chaussure, peau, cheveux,
//            coiffe (court, ras, tonsure, raide, bol, hirsute, chauve, paille, coif), barbe (courte, chaume),
//            carrure, ventre, taille, robe (habit long jusqu'aux chevilles), longueur (bas de la tunique),
//            col (couleur d'un col de fourrure), manteau (couleur d'une cape), ceinture, tablier (cuir), manche, phase
// ─────────────────────────────────────────────────────────────
export function creerFigurant({
  vetement = 0x6a5a40, mat = 'tissu', jambe = 0x4a3c2c, chaussure = 0x2a1c12, peau = 0xd2a07e, cheveux = 0x3a2416,
  coiffe = 'court', barbe: typeBarbe = null, carrure = 1, ventre = 0, taille = 1, robe = false, longueur = 0.52,
  col = null, manteau = null, ceinture = 0x3e2a1a, tablier = null, manche = 0.5, gants = false, humeur = 1, phase = 0
} = {}) {
  const racine = new THREE.Group();
  const corps = new THREE.Group(); corps.scale.setScalar(taille); racine.add(corps);
  const bassin = new THREE.Group(); bassin.position.y = Y_HANCHE; corps.add(bassin);

  // jambes : hanche → genou → pied
  const jambes = [];
  for (const s of [-1, 1]) {
    const hanche = new THREE.Group(); hanche.position.set(s * 0.1, 0, 0); bassin.add(hanche);
    const H = new Lot(); H.ajouter('tissu', entre(V(0, 0.02, 0), V(0, -0.42, 0), 0.082, 0.064, 10), jambe); H.vers(hanche);
    const genou = new THREE.Group(); genou.position.set(0, -0.42, 0); hanche.add(genou);
    const G = new Lot();
    G.ajouter('tissu', place(new THREE.SphereGeometry(0.063, 10, 8), 0, 0, 0), jambe);
    G.ajouter('tissu', entre(V(0, 0, 0), V(0, -0.41, 0.01), 0.062, 0.048, 10), jambe);
    G.ajouter('tissu', place(new THREE.BoxGeometry(0.105, 0.085, 0.25), 0, -0.455, -0.05), chaussure);
    G.vers(genou);
    jambes.push({ hanche, genou, s });
  }
  // bas du vêtement, porté par le bassin
  const Bas = new Lot();
  if (robe) {
    Bas.ajouter(mat, place(new THREE.CylinderGeometry(0.2, 0.33, Y_HANCHE - 0.04, 18, 1, true), 0, -(Y_HANCHE - 0.04) / 2 + 0.06, 0, 0, 0, 0, 1, 1, 0.82), vetement);
    Bas.ajouter(mat, place(new THREE.CircleGeometry(0.33, 18), 0, -Y_HANCHE + 0.1, 0, PI / 2, 0, 0, 1, 0.82, 1), assombrir(vetement, 0.4));
  } else {
    const h = Y_HANCHE + 0.08 - longueur;
    Bas.ajouter(mat, place(new THREE.CylinderGeometry(0.19, 0.25, h, 18, 1, true), 0, 0.08 - h / 2, 0, 0, 0, 0, 1, 1, 0.8), vetement);
    Bas.ajouter(mat, place(new THREE.CircleGeometry(0.245, 18), 0, longueur - Y_HANCHE + 0.005, 0, PI / 2, 0, 0, 1, 0.8, 1), assombrir(vetement, 0.45));
  }
  if (tablier) Bas.ajouter('cuir', place(new THREE.CylinderGeometry(0.21, 0.27, 0.55, 12, 1, true, PI - 0.7, 1.4), 0, -0.22, 0, 0, 0, 0, 1, 1, 0.85));
  Bas.vers(bassin);

  // haut du corps
  const haut = new THREE.Group(); bassin.add(haut);
  const B = new Lot();
  const { rH } = buste(B, { matVet: mat, vetement, carrure, ventre });
  if (ceinture !== null) B.ajouter('cuir', place(new THREE.TorusGeometry(0.19 * carrure + ventre * 0.12, 0.02, 6, 22), 0, 0.02, -ventre * 0.03, PI / 2, 0, 0, 1, 0.72 + ventre * 0.2, 1));
  if (tablier) {
    // la bavette du tablier, plate sur la poitrine, bombée sur le ventre
    B.ajouter('cuir', place(new THREE.CylinderGeometry(0.2 * carrure, 0.185 * carrure + ventre * 0.3, 0.34, 10, 1, true, PI - 0.75, 1.5), 0, 0.22, -0.006 - ventre * 0.05, 0, 0, 0, 1, 1, 0.7 + ventre * 0.25));
    if (ventre) B.ajouter('cuir', place(new THREE.SphereGeometry(0.208, 12, 10, PI * 0.27, PI * 0.46, PI * 0.2, PI * 0.7).rotateY(PI), 0, 0.12, -0.045, 0, 0, 0, 1.0 * carrure, 0.87, 0.77 + ventre));
  }
  if (col) B.ajouter('tissu', place(new THREE.TorusGeometry(0.15 * carrure, 0.065, 8, 20), 0, Y_EPAULE - Y_HANCHE + 0.0, 0.01, PI / 2, 0, 0, 1.05, 0.85, 1), col);
  if (manteau) B.ajouter('tissu', place(new THREE.CylinderGeometry(0.21 * carrure, 0.33, 1.15, 16, 1, false, -PI * 0.38, PI * 0.76), 0, -0.08, 0.03, 0, 0, 0, 1, 1, 0.9), manteau);
  B.ajouter('peau', place(new THREE.CylinderGeometry(0.046, 0.054, 0.14, 12), 0, Y_COU - Y_HANCHE + 0.01, 0), peau);
  B.vers(haut);

  // tête
  const teteG = new THREE.Group(); teteG.position.y = Y_COU - Y_HANCHE + 0.05; haut.add(teteG);
  const T = new Lot();
  const o = tete(T, { peau, cheveux, humeur });
  (COIFFES_PLUS[coiffe] || COIFFES[coiffe] || COIFFES_PLUS.court)(T, o, cheveux, 0x8a3a2a);
  if (typeBarbe) barbe(T, o, typeBarbe, cheveux);
  T.vers(teteG);
  const bouche = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 8), materiaux().bouche);
  bouche.position.set(0, o - 0.058, -0.083); bouche.scale.set(1, 0.25, 0.45); teteG.add(bouche);

  // bras : épaule → coude → main (un groupe « main » pour tenir un objet)
  const bras = {};
  for (const s of [-1, 1]) {
    const epaule = new THREE.Group(); epaule.position.set(s * (rH + 0.02), Y_EPAULE - Y_HANCHE - 0.035, 0); haut.add(epaule);
    const A = new Lot();
    A.ajouter(mat, entre(V(0, 0, 0), V(0, -0.29, 0), 0.06, 0.052, 10), vetement);
    A.ajouter(mat, place(new THREE.SphereGeometry(0.062, 10, 8), 0, 0, 0), vetement);
    A.vers(epaule);
    const coude = new THREE.Group(); coude.position.set(0, -0.29, 0); epaule.add(coude);
    const C = new Lot();
    C.ajouter(mat, place(new THREE.SphereGeometry(0.054, 10, 8), 0, 0, 0), vetement);
    const fin = V(0, -0.25 * manche, 0);
    C.ajouter(mat, entre(V(0, 0, 0), fin, 0.052, 0.05, 10), vetement);
    if (manche < 1) C.ajouter(gants ? 'cuir' : 'peau', entre(fin, V(0, -0.25, 0), 0.04, 0.034, 10), peau);
    C.ajouter(gants ? 'cuir' : 'peau', place(new THREE.SphereGeometry(0.045, 10, 8), 0, -0.3, 0, 0, 0, 0, 1, 1.05, 0.9), peau);
    C.vers(coude);
    const main = new THREE.Group(); main.position.set(0, -0.3, 0); coude.add(main);
    bras[s] = { epaule, coude, main };
  }

  const f = {
    groupe: racine, corps, bassin, haut, tete: teteG, bouche, jambes, bras, phase,
    // remet la pose de base (debout, bras le long du corps)
    neutre() {
      corps.position.y = 0; bassin.rotation.set(0, 0, 0); haut.rotation.set(0, 0, 0); teteG.rotation.set(0, 0, 0);
      for (const j of jambes) { j.hanche.rotation.set(0, 0, 0); j.genou.rotation.set(0, 0, 0); }
      for (const s of [-1, 1]) { bras[s].epaule.rotation.set(0.05, 0, -s * 0.06); bras[s].coude.rotation.set(0.15, 0, 0); }
      bouche.scale.y = 0.25;
    },
    // respiration et petits mouvements de repos
    repos(t, k = 1) {
      const r = Math.sin(t * 1.2 + phase);
      haut.rotation.x += 0.012 * r * k;
      haut.scale.set(1 + 0.006 * r, 1, 1 + 0.01 * r);
    },
    // marche ou course : ph = phase du pas (radians), k = 0 (sur place) … 1 (marche) … 2 (course)
    pas(ph, k = 1) {
      const course = Math.max(0, k - 1);
      const a = Math.sin(ph);
      for (const j of jambes) {
        const sj = j.s < 0 ? 1 : -1;
        const sw = a * sj;
        j.hanche.rotation.x = sw * (0.42 + 0.35 * course) * Math.min(1, k);
        j.genou.rotation.x = -Math.max(0, Math.sin(ph * 1 + (sj > 0 ? 0 : PI) - 0.9)) * (0.6 + 0.7 * course) * Math.min(1, k) - 0.05;
      }
      for (const s of [-1, 1]) {
        const sb = s < 0 ? -1 : 1;
        bras[s].epaule.rotation.x = a * sb * (0.35 + 0.45 * course) * Math.min(1, k) + 0.08;
        bras[s].coude.rotation.x = 0.25 + 0.9 * course;
      }
      corps.position.y = Math.abs(Math.cos(ph)) * (0.02 + 0.05 * course) * Math.min(1, k);
      haut.rotation.x = -0.04 - 0.22 * course;
    },
    // accroupi (k : 0 debout → 1 accroupi)
    accroupi(k) {
      for (const j of jambes) { j.hanche.rotation.x = 1.45 * k; j.genou.rotation.x = -2.3 * k; }
      corps.position.y = -0.5 * k;
      haut.rotation.x = -0.45 * k;
    },
    // un genou à terre (k : 0 → 1) — le charpentier qui cloue en bas de la baliste
    genouATerre(k) {
      jambes[0].hanche.rotation.x = 1.35 * k; jambes[0].genou.rotation.x = -1.45 * k;
      jambes[1].hanche.rotation.x = -0.15 * k; jambes[1].genou.rotation.x = -1.6 * k;
      corps.position.y = -0.42 * k;
      haut.rotation.x = -0.2 * k;
    },
    parler(t, k = 1) { bouche.scale.y = 0.25 + k * (0.5 + 0.5 * Math.abs(Math.sin(t * 9 + phase))); },
    crier(t, k = 1) { bouche.scale.y = 0.25 + k * (1.0 + 0.4 * Math.abs(Math.sin(t * 7 + phase))); bouche.scale.x = 1 + 0.15 * k; }
  };
  f.neutre();
  return f;
}

// ── Objets tenus en main (le groupe « main » : le poing, le bras pend vers -y) ──
const MAT_OBJ = {};
function matObj() {
  if (MAT_OBJ.bois) return MAT_OBJ;
  Object.assign(MAT_OBJ, {
    bois: new THREE.MeshStandardMaterial({ color: 0x6a4a30, roughness: 0.85 }),
    boisClair: new THREE.MeshStandardMaterial({ color: 0x9a7650, roughness: 0.8 }),
    acier: new THREE.MeshStandardMaterial({ color: 0xc0c4c8, metalness: 0.9, roughness: 0.3 }),
    fer: new THREE.MeshStandardMaterial({ color: 0x3a3734, metalness: 0.7, roughness: 0.55 }),
    cuir: new THREE.MeshStandardMaterial({ color: 0x3e2a1a, roughness: 0.8 }),
    pierre: new THREE.MeshStandardMaterial({ color: 0x8a8070, roughness: 0.9 })
  });
  return MAT_OBJ;
}
// Épée : la lame part vers -z (devant, quand l'avant-bras est tendu devant soi)
export function epee() {
  const m = matObj(), g = new THREE.Group();
  const lame = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.012, 0.85), m.acier); lame.position.set(0, 0, -0.5); g.add(lame);
  const pointe = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.1, 4), m.acier); pointe.rotation.x = -PI / 2; pointe.position.set(0, 0, -0.97); g.add(pointe);
  const garde = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.03, 0.03), m.fer); garde.position.z = -0.07; g.add(garde);
  const poignee = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.14, 6), m.cuir); poignee.rotation.x = PI / 2; poignee.position.z = 0.0; g.add(poignee);
  const pommeau = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), m.fer); pommeau.position.z = 0.08; g.add(pommeau);
  return g;
}
// Maillet de charpentier : le manche dans le poing, la tête vers -z
export function maillet() {
  const m = matObj(), g = new THREE.Group();
  const manche = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.5, 6), m.boisClair); manche.rotation.x = PI / 2; manche.position.z = -0.18; g.add(manche);
  const tete = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.24, 10), m.bois); tete.rotation.z = PI / 2; tete.position.z = -0.42; g.add(tete);
  return g;
}
// Le plan de la baliste (parchemin tenu à deux mains : on le pose dans la main droite)
export function parcheminTenu(tex) {
  const g = new THREE.Group();
  const p = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.32), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, side: THREE.DoubleSide }));
  p.rotation.set(0, PI, 0); g.add(p);                         // la face regarde devant le personnage (-z) : lisible pour qui lui fait face
  for (const y of [0.165, -0.165]) {
    const rouleau = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.46, 6), new THREE.MeshStandardMaterial({ color: 0xd8c59a, roughness: 0.9 }));
    rouleau.rotation.z = PI / 2; rouleau.position.set(0, y, 0); g.add(rouleau);
  }
  return g;
}
// Un caillou (tenu en main, ou lancé)
export function caillou(r = 0.04) { return new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), matObj().pierre); }

// ─────────────────────────────────────────────────────────────
//  Poule : corps rond, queue, tête à crête rouge ; elle picore, trottine, bat des ailes
// ─────────────────────────────────────────────────────────────
export function creerPoule({ plumage = 0xece2d0, crete = 0xc21e18, phase = 0 } = {}) {
  const g = new THREE.Group();
  const mP = new THREE.MeshStandardMaterial({ color: plumage, roughness: 0.95 });
  const mQ = new THREE.MeshStandardMaterial({ color: assombrir(plumage, 0.7), roughness: 0.95 });
  const mC = new THREE.MeshStandardMaterial({ color: crete, roughness: 0.6 });
  const mJ = new THREE.MeshStandardMaterial({ color: 0xd8a030, roughness: 0.6 });
  const mO = materiaux().oeil;
  const corps = new THREE.Group(); corps.position.y = 0.2; g.add(corps);
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), mP); b.scale.set(0.85, 0.85, 1.2); corps.add(b);
  const queue = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.2, 7), mQ); queue.position.set(0, 0.1, 0.16); queue.rotation.x = 0.7; corps.add(queue);
  const ailes = [];
  for (const s of [-1, 1]) {
    const a = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), mQ); a.scale.set(0.25, 0.65, 1.1); a.position.set(s * 0.12, 0.01, 0.02);
    const piv = new THREE.Group(); piv.position.set(s * 0.06, 0.06, 0); piv.add(a); a.position.x = s * 0.06; corps.add(piv); ailes.push({ piv, s });
  }
  const cou = new THREE.Group(); cou.position.set(0, 0.08, -0.13); corps.add(cou);
  const tete = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), mP); tete.position.set(0, 0.1, -0.03); cou.add(tete);
  const bec = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.06, 5), mJ); bec.rotation.x = -PI / 2; bec.position.set(0, 0.095, -0.1); cou.add(bec);
  const cr = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.05, 0.08), mC); cr.position.set(0, 0.17, -0.03); cou.add(cr);
  const barb = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 5), mC); barb.position.set(0, 0.06, -0.08); barb.scale.y = 1.6; cou.add(barb);
  for (const s of [-1, 1]) { const oe = new THREE.Mesh(new THREE.SphereGeometry(0.01, 6, 5), mO); oe.position.set(s * 0.05, 0.115, -0.065); cou.add(oe); }
  const pattes = [];
  for (const s of [-1, 1]) {
    const p = new THREE.Group(); p.position.set(s * 0.05, 0.1, 0.0); g.add(p);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.11, 4), mJ); m.position.y = -0.05; p.add(m);
    const pied = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.01, 0.06), mJ); pied.position.set(0, -0.1, -0.015); p.add(pied);
    pattes.push(p);
  }
  return {
    groupe: g,
    // picore (k : 0 → tête baissée 1), trottine (vitesse), bat des ailes (0 → 1)
    poser(t, { picore = 0, vitesse = 0, ailes: battre = 0 }) {
      cou.rotation.x = picore * 1.1 + 0.08 * Math.sin(t * 3 + phase);
      cou.position.z = -0.13 - picore * 0.03;
      corps.rotation.x = picore * 0.35;
      const ph = t * (6 + vitesse * 10) + phase;
      for (const [i, p] of pattes.entries()) p.rotation.x = vitesse > 0.01 ? Math.sin(ph + i * PI) * 0.7 : 0;
      corps.position.y = 0.2 + (vitesse > 0.01 ? Math.abs(Math.sin(ph)) * 0.02 : 0);
      for (const a of ailes) a.piv.rotation.z = a.s * battre * (0.5 + 0.5 * Math.sin(t * 30 + phase));
    }
  };
}
