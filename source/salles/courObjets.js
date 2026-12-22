// Objets de la cour : puits, appentis, bric-à-brac de cour de ferme (tonneaux, foin, jarres, roue, charrette,
// établi, râtelier d'armes, palissades d'osier, échelle, fagots), la lice du maître d'armes, la baliste de Léodagan
// (qui se construit du 14 au 19, puis coincée devant la Grande Porte à partir du 20), et la fumée colorée du labo.
import * as THREE from 'three';
import { Fusion } from './fusion.js';
import * as P from './courPlan.js';
import * as CT from './courTextures.js';
import { MATERIAUX } from '../elements.js';
import { rng } from '../textures.js';

const PI = Math.PI;

// ── Petits objets (ajoutés à une fusion) ──
const PROFIL_TONNEAU = [[0, 0], [0.3, 0], [0.34, 0.12], [0.37, 0.4], [0.34, 0.68], [0.3, 0.8], [0, 0.8]].map(([x, y]) => new THREE.Vector2(x, y));
const PROFIL_JARRE = [[0, 0], [0.16, 0], [0.24, 0.12], [0.27, 0.32], [0.2, 0.52], [0.12, 0.6], [0.14, 0.66], [0, 0.66]].map(([x, y]) => new THREE.Vector2(x, y));
export function tonneau(F, M, x, z, { couche = false, ry = 0, k = 1 } = {}) {
  const g = new THREE.LatheGeometry(PROFIL_TONNEAU, 14);
  if (couche) g.translate(0, -0.4, 0);                 // couché : centré sur ses cerclages
  if (couche) F.ajouter(M.boisTonneau, g, x, 0.37 * k, z, 0, ry, PI / 2, k, k, k, { monde: 1 });
  else F.ajouter(M.boisTonneau, g, x, 0, z, 0, ry, 0, k, k, k, { monde: 1 });
  for (const y of [0.14, 0.4, 0.66]) {
    const r = y === 0.4 ? 0.375 : 0.33, c = new THREE.TorusGeometry(r * k, 0.018 * k, 5, 18);
    if (couche) F.ajouter(M.fer, c, x + (y - 0.4) * k * Math.cos(ry), 0.37 * k, z - (y - 0.4) * k * Math.sin(ry), 0, ry + PI / 2, 0);
    else F.ajouter(M.fer, c, x, y * k, z, PI / 2);
  }
}
export function jarre(F, M, x, z, k = 1, couvert = false) {
  F.ajouter(M.gres, new THREE.LatheGeometry(PROFIL_JARRE, 12), x, 0, z, 0, 0, 0, k, k, k, { monde: 1 });
  if (couvert) F.ajouter(M.linge, new THREE.SphereGeometry(0.17, 10, 6, 0, PI * 2, 0, PI / 2), x, 0.64 * k, z, 0, 0, 0, k, 0.5 * k, k, { monde: 1 });
}
export function botte(F, M, x, y, z, ry = 0) { F.ajouter(M.foin, new THREE.BoxGeometry(1.1, 0.5, 0.6), x, y + 0.25, z, 0, ry, 0, 1, 1, 1, { monde: 1.1 }); }
export function tasFoin(F, M, x, z, r = 1.2, h = 1.0) { F.ajouter(M.foin, new THREE.SphereGeometry(r, 14, 8, 0, PI * 2, 0, PI / 2), x, 0, z, 0, 0, 0, 1, h / r, 1, { monde: 1.2 }); }
export function roue(F, M, x, y, z, r = 0.6, ry = 0, rx = 0) {
  F.ajouter(M.boisSombre, new THREE.TorusGeometry(r, 0.06, 6, 22), x, y, z, rx, ry, 0);
  F.ajouter(M.boisSombre, new THREE.CylinderGeometry(0.12, 0.12, 0.2, 10), x, y, z, PI / 2 + rx, ry, 0, 1, 1, 1);
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * PI * 2;
    const g = new THREE.BoxGeometry(0.05, r, 0.05); g.translate(0, r / 2, 0); g.rotateZ(a);
    F.ajouter(M.boisSombre, g, x, y, z, rx, ry, 0);
  }
}
function plessis(F, M, x0, z0, x1, z1, h = 1.1) {
  const L = Math.hypot(x1 - x0, z1 - z0), ry = Math.atan2(-(z1 - z0), x1 - x0);
  const g = new THREE.PlaneGeometry(L, h);
  const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * L / 1.6, uv.getY(i) * h / 1.6);
  F.ajouter(M.osier, g, (x0 + x1) / 2, h / 2, (z0 + z1) / 2, 0, ry, 0, 1, 1, 1, { aucun: true });
}
function poteau(F, M, x, z, h, r = 0.08) { F.ajouter(M.boisGris || M.bois, new THREE.CylinderGeometry(r, r * 1.1, h, 7), x, h / 2, z); }

// ── La baliste ──
// repère : pointe vers +x, roues au sol ; la machine est volontairement énorme (plus haute que l'arche de la Grande Porte)
export const ECHELLE_BALISTE = 1.35;   // ≈ 7,5 m de haut, bras écartés sur ≈ 11 m : trop large et trop haute pour l'arche (4,8 × 7 m)
function construireBaliste(M, articulee = false) {
  const g = new THREE.Group();
  const etapes = [];
  const etape = () => { const s = { f: new Fusion(), groupe: new THREE.Group() }; g.add(s.groupe); etapes.push(s); return s.f; };
  const B = M.bois, BS = M.boisBaliste, FE = M.fer, CO = M.corde;
  // 1 — châssis : longerons, traverses, glissière, bâti avant et grand mantelet
  let f = etape();
  for (const s of [-1, 1]) {
    f.boite(BS, 7.2, 0.4, 0.4, 0, 1.25, s * 1.15);
    f.boite(BS, 0.4, 3.5, 0.4, 2.3, 2.95, s * 1.0);                 // montants du bâti avant
    f.ajouter(BS, new THREE.BoxGeometry(0.3, 2.6, 0.3), 1.4, 2.4, s * 1.0, 0, 0, -0.6);  // jambes de force
  }
  for (const x of [-3.2, -1.2, 0.8, 2.8]) f.boite(BS, 0.32, 0.32, 2.7, x, 1.25, 0);
  f.ajouter(B, new THREE.BoxGeometry(8.0, 0.3, 0.5), -0.2, 1.85, 0, 0, 0, 0.09);           // glissière, un peu relevée vers l'avant
  f.boite(BS, 0.45, 0.4, 2.6, 2.3, 4.7, 0);                         // traverse haute
  f.boite(BS, 0.45, 0.35, 2.6, 2.3, 2.2, 0);
  // 2 — roues et essieux
  f = etape();
  for (const x of [-2.6, 2.4]) {
    f.ajouter(FE, new THREE.CylinderGeometry(0.09, 0.09, 3.3, 8), x, 1.0, 0, PI / 2);
    for (const s of [-1, 1]) roue(f, { boisSombre: BS }, x, 1.0, s * 1.55, 0.95, 0);
  }
  // 3 — les bras : écheveaux de torsion et deux grands bras qui s'écartent vers l'arrière et vers le haut
  f = etape();
  for (const s of [-1, 1]) {
    f.ajouter(CO, new THREE.CylinderGeometry(0.28, 0.28, 2.5, 12), 2.3, 3.45, s * 0.62);
    f.ajouter(FE, new THREE.TorusGeometry(0.3, 0.06, 6, 14), 2.3, 4.72, s * 0.62, PI / 2);
    f.ajouter(FE, new THREE.TorusGeometry(0.3, 0.06, 6, 14), 2.3, 2.2, s * 0.62, PI / 2);
    const bras = new THREE.BoxGeometry(0.3, 4.6, 0.34); bras.translate(0, 2.3, 0);
    if (!articulee) f.ajouter(B, bras, 2.3, 3.6, s * 0.62, s * 1.05, 0, 0.55);
  }
  // 4 — corde et treuil
  f = etape();
  {
    const bout = (s) => {                                 // bout du bras (même transformation que ci-dessus)
      const o = new THREE.Object3D(); o.position.set(2.3, 3.6, s * 0.62); o.rotation.set(s * 1.05, 0, 0.55); o.updateMatrix();
      return new THREE.Vector3(0, 4.6, 0).applyMatrix4(o.matrix);
    };
    const noix = new THREE.Vector3(-1.6, 2.15, 0);
    if (!articulee) for (const s of [-1, 1]) {
      const a = bout(s), d = noix.clone().sub(a), L = d.length();
      const c = new THREE.CylinderGeometry(0.03, 0.03, L, 5);
      c.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()));
      f.ajouter(CO, c, (a.x + noix.x) / 2, (a.y + noix.y) / 2, (a.z + noix.z) / 2);
    }
    f.ajouter(FE, new THREE.BoxGeometry(0.4, 0.3, 0.45), -1.6, 2.1, 0);
    f.ajouter(BS, new THREE.CylinderGeometry(0.28, 0.28, 2.0, 12), -3.3, 1.75, 0, PI / 2);
    for (const s of [-1, 1]) for (let k = 0; k < 4; k++) {
      const a = (k / 4) * PI * 2;
      f.ajouter(B, new THREE.BoxGeometry(0.08, 1.4, 0.08), -3.3, 1.75, s * 1.05, a, 0, 0);
    }
    f.ajouter(CO, new THREE.CylinderGeometry(0.31, 0.31, 1.2, 12), -3.3, 1.75, 0, PI / 2);
  }
  // 5 — le trait (prêt à tirer)
  f = etape();
  f.ajouter(B, new THREE.CylinderGeometry(0.07, 0.07, 3.6, 8), 0.3, 2.25, 0, 0, 0, PI / 2 + 0.09);
  f.ajouter(FE, new THREE.ConeGeometry(0.16, 0.55, 6), 2.35, 2.43, 0, 0, 0, -PI / 2 + 0.09);
  for (const s of [-1, 1]) f.ajouter(M.linge, new THREE.BoxGeometry(0.5, 0.02, 0.18), -1.2, 2.12, s * 0.09, s * 0.6, 0, 0.09);
  for (const s of etapes) s.f.vers(s.groupe);
  g.scale.setScalar(ECHELLE_BALISTE);
  // le 24, elle tire : bras et corde mobiles (tir : 0 bandée → 1 détendue)
  let tirer = null;
  if (articulee) {
    const bras = [-1, 1].map((s) => { const p = new THREE.Group(), geo = new THREE.BoxGeometry(0.3, 4.6, 0.34); geo.translate(0, 2.3, 0); p.position.set(2.3, 3.6, s * 0.62); p.add(new THREE.Mesh(geo, B)); g.add(p); return { p, s }; });
    const cordes = [-1, 1].map(() => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 5), CO); g.add(m); return m; });
    const haut = new THREE.Vector3(0, 1, 0), a = new THREE.Vector3(), d = new THREE.Vector3(), noix = new THREE.Vector3();
    tirer = (k) => {
      for (const { p, s } of bras) p.rotation.set(s * 1.05, 0, 0.55 - 0.95 * k);
      bras.forEach(({ p }, i) => {
        p.updateMatrix(); a.set(0, 4.6, 0).applyMatrix4(p.matrix);
        if (!i) noix.set(-1.6 + (a.x + 1.9) * k, 2.15 + 0.35 * k, 0);
        d.copy(noix).sub(a); const L = d.length();
        cordes[i].position.copy(a).add(noix).multiplyScalar(0.5); cordes[i].scale.set(1, L, 1); cordes[i].quaternion.setFromUnitVectors(haut, d.normalize());
      });
      etapes[4].groupe.visible = k <= 0;
    };
    tirer(0);
  }
  return {
    groupe: g, tirer,
    montrer(n) { etapes.forEach((s, i) => { s.groupe.visible = i < n; }); }
  };
}

// Tas de poutres du chantier (il diminue à mesure que la baliste se construit)
function tasDePoutres(M, n) {
  const f = new Fusion(), g = new THREE.Group();
  const r = rng(7);
  for (let k = 0; k < n; k++) {
    const rang = Math.floor(k / 3), i = k % 3;
    f.ajouter(M.boisSombre, new THREE.BoxGeometry(5.5 - r() * 1.2, 0.36, 0.36), (r() - 0.5) * 0.4, 0.18 + rang * 0.36, (i - 1) * 0.42 + rang * 0.2, 0, (r() - 0.5) * 0.08, 0);
  }
  for (const s of [-1, 1]) f.ajouter(M.bois, new THREE.BoxGeometry(0.25, 0.25, 1.6), s * 1.8, 0.12, 0.2);
  f.vers(g);
  return g;
}

// Fumée colorée qui sort de la cheminée du labo (on la voit dépasser de la grosse tour : c'est l'indice)
function creerFumee(bouche) {
  const tex = CT.fumee();
  const couleurs = [0x3fb85a, 0x8a4ad0, 0x3a8ae0, 0x48c0a0, 0xb050c0];
  const n = 34, parts = [];
  const g = new THREE.Group();
  for (let i = 0; i < n; i++) {
    const m = new THREE.SpriteMaterial({ map: tex, color: couleurs[i % couleurs.length], transparent: true, depthWrite: false, opacity: 0 });
    const s = new THREE.Sprite(m); s.renderOrder = 3; g.add(s);
    parts.push({ s, m, vie: (i / n) * 11, duree: 10 + (i % 4), c: i % couleurs.length });
  }
  let force = 1;
  return {
    groupe: g,
    set force(v) { force = v; },
    animer(t, dt) {
      for (const p of parts) {
        p.vie += dt;
        if (p.vie > p.duree) { p.vie = 0; p.m.color.setHex(couleurs[(p.c = (p.c + 2) % couleurs.length)]); }
        const k = p.vie / p.duree;
        // monte, s'élargit, dérive vers l'est (le vent pousse la fumée au-dessus de la tour, vers la cour)
        const y = bouche.y + (1 - (1 - k) * (1 - k)) * 30, d = k * k * 12;
        p.s.position.set(bouche.x + d + Math.sin(t * 0.3 + p.c) * k * 1.5, y, bouche.z + Math.sin(t * 0.2 + p.c * 2) * k * 2);
        p.s.scale.setScalar((1.8 + k * 11) * (force > 1 ? 1.3 : 1));
        p.m.opacity = Math.min(1, k * 5) * Math.pow(1 - k, 0.8) * (0.8 + 0.2 * force);
        p.m.rotation = t * 0.05 + p.c;
      }
    }
  };
}

export function construireObjets({ F, M, add, jour, labo }) {
  // matériaux des objets
  M.boisTonneau = (() => { const m = new THREE.MeshStandardMaterial({ map: CT.planches([110, 74, 44], 11, 8), roughness: 0.8 }); m.userData.uvMonde = 1; return m; })();
  M.fer = MATERIAUX.FER;
  M.gres = new THREE.MeshStandardMaterial({ color: 0x9a7a5a, roughness: 0.75 });
  M.linge = new THREE.MeshStandardMaterial({ color: 0xd8ccb0, roughness: 1 });
  M.foin = (() => { const m = new THREE.MeshStandardMaterial({ map: CT.paille(), roughness: 1, color: 0xe0d0a8 }); m.userData.uvMonde = 1.1; return m; })();
  M.osier = new THREE.MeshStandardMaterial({ map: CT.osier(), transparent: false, alphaTest: 0.1, roughness: 1, side: THREE.DoubleSide });
  M.corde = new THREE.MeshStandardMaterial({ color: 0x9a8058, roughness: 1 });
  M.boisBaliste = (() => { const m = new THREE.MeshStandardMaterial({ map: CT.planches([176, 136, 92], 41, 4), roughness: 0.8 }); m.userData.uvMonde = 1.4; return m; })();   // bois frais du chantier
  M.boisGris = (() => { const m = new THREE.MeshStandardMaterial({ map: CT.planches([150, 124, 96], 47, 3), roughness: 0.9 }); m.userData.uvMonde = 1.2; return m; })();   // bois grisé par les intempéries
  M.ecuRouge = new THREE.MeshStandardMaterial({ color: 0x8a1e1a, roughness: 0.7 });
  M.ecuBleu = new THREE.MeshStandardMaterial({ color: 0x24407a, roughness: 0.7 });
  M.acier = new THREE.MeshStandardMaterial({ color: 0xb8bcc0, metalness: 0.85, roughness: 0.35 });
  M.planches = (() => { const m = new THREE.MeshStandardMaterial({ map: CT.planches([96, 70, 48], 5, 6), roughness: 0.85 }); m.userData.uvMonde = 2.0; return m; })();
  // (l'osier a besoin de transparence par endroits : on fabrique sa couche alpha à partir du dessin)
  M.osier.alphaMap = M.osier.map; M.osier.alphaTest = 0.05;

  const O = new Fusion();
  const rectangles = [], obstacles = [];

  // ── Le puits ──
  {
    const { x, z } = P.PUITS;
    O.ajouter(M.pierre, new THREE.CylinderGeometry(1.05, 1.12, 0.95, 20, 1, true), x, 0.47, z, 0, 0, 0, 1, 1, 1, { cylindre: [x, z], taille: 2 });
    O.ajouter(M.pierre, new THREE.TorusGeometry(1.05, 0.13, 6, 24), x, 0.95, z, PI / 2);
    O.ajouter(M.sombre, new THREE.CircleGeometry(0.95, 20), x, 0.5, z, -PI / 2);
    for (const s of [-1, 1]) O.ajouter(M.boisSombre, new THREE.BoxGeometry(0.16, 2.4, 0.16), x + s * 1.0, 1.2, z);
    O.ajouter(M.boisSombre, new THREE.CylinderGeometry(0.1, 0.1, 2.3, 8), x, 2.0, z, 0, 0, PI / 2);
    O.ajouter(M.planches, new THREE.BoxGeometry(2.6, 0.08, 1.0), x, 2.55, z - 0.42, 0.55);
    O.ajouter(M.planches, new THREE.BoxGeometry(2.6, 0.08, 1.0), x, 2.55, z + 0.42, -0.55);
    O.ajouter(M.corde, new THREE.CylinderGeometry(0.015, 0.015, 1.0, 4), x, 1.5, z);
    O.ajouter(M.boisTonneau, new THREE.CylinderGeometry(0.18, 0.15, 0.3, 10), x + 1.25, 0.15, z + 0.4);
    O.ajouter(M.boisSombre, new THREE.BoxGeometry(0.06, 0.5, 0.06), x + 1.2, 2.0, z, 0, 0, PI / 2);
  }

  // ── L'appentis contre le rempart nord : foin, tonneaux, outils ──
  {
    const A = P.APPENTIS, zf = A.z1, xs = [A.x0 + 0.2, (A.x0 + A.x1) / 2, A.x1 - 0.2];
    for (const x of xs) poteau(O, M, x, zf, 2.9, 0.1);
    O.ajouter(M.boisSombre, new THREE.BoxGeometry(A.x1 - A.x0 + 0.4, 0.2, 0.2), (A.x0 + A.x1) / 2, 2.9, zf);
    const prof = zf - P.ZN, pente = Math.hypot(prof + 0.6, 1.4);
    O.ajouter(M.planches, new THREE.BoxGeometry(A.x1 - A.x0 + 0.8, 0.1, pente), (A.x0 + A.x1) / 2, 3.55, (zf + P.ZN) / 2 + 0.3, Math.atan2(1.4, prof + 0.6));
    tasFoin(O, M, A.x0 + 2.0, P.ZN + 1.4, 1.5, 1.4);
    for (const [x, y, z, ry] of [[A.x0 + 4.2, 0, P.ZN + 0.8, 0], [A.x0 + 4.2, 0.5, P.ZN + 0.8, 0.05], [A.x0 + 5.4, 0, P.ZN + 0.9, 0], [A.x0 + 4.8, 0, P.ZN + 1.6, 0.1]]) botte(O, M, x, y, z, ry);
    for (const [x, z] of [[A.x1 - 1.0, P.ZN + 0.8], [A.x1 - 1.8, P.ZN + 0.9], [A.x1 - 1.4, P.ZN + 1.7]]) tonneau(O, M, x, z);
    tonneau(O, M, A.x1 - 3.2, P.ZN + 1.6, { couche: true, ry: 0.3 });
    roue(O, M, A.x0 + 7.0, 0.62, zf - 0.2, 0.62, 0, -0.15);
    // une échelle appuyée au poteau
    for (const s of [-1, 1]) O.ajouter(M.bois, new THREE.BoxGeometry(0.07, 3.2, 0.07), A.x1 + 0.4 + s * 0.22, 1.55, zf + 0.4, -0.18);
    for (let k = 0; k < 9; k++) O.ajouter(M.bois, new THREE.BoxGeometry(0.44, 0.05, 0.05), A.x1 + 0.4, 0.3 + k * 0.33, zf + 0.4 + 0.18 - k * 0.06);
  }

  // ── Bric-à-brac ici et là ──
  // près de la chapelle : tonneaux, jarre couverte d'un linge, armes appuyées
  {
    const C = P.CHAPELLE;
    tonneau(O, M, C.x1 + 1.0, C.z1 - 0.8); tonneau(O, M, C.x1 + 1.7, C.z1 - 0.3, { k: 0.85 });
    jarre(O, M, C.x1 + 1.2, C.z1 + 0.25, 1.1, true);
    jarre(O, M, C.x0 - 0.9, C.z1 - 1.6, 0.9);
    for (let k = 0; k < 3; k++) O.ajouter(M.bois, new THREE.CylinderGeometry(0.03, 0.03, 2.0, 5), C.x1 + 0.45, 1.0, C.z1 - 2.4 + k * 0.25, 0.08, 0, -0.18);
    rectangles.push({ x0: C.x1 + 0.4, x1: C.x1 + 2.3, z0: C.z1 - 1.4, z1: C.z1 + 0.7 });
  }
  // contre la façade, au nord de la porte : fagots, tonneaux, un établi
  {
    const x = P.XF + 0.9;
    for (let k = 0; k < 6; k++) O.ajouter(M.boisSombre, new THREE.CylinderGeometry(0.22, 0.22, 1.6, 8), x, 0.22 + (k % 2) * 0.36, -2.4 - Math.floor(k / 2) * 0.42 + (k % 2) * 0.2, PI / 2);
    tonneau(O, M, x + 0.1, -4.4); tonneau(O, M, x + 0.2, 10.5); jarre(O, M, x + 0.1, 11.3, 0.9);
    O.ajouter(M.planches, new THREE.BoxGeometry(0.9, 0.1, 2.2), x + 0.3, 0.85, 7.0);
    for (const s of [-1, 1]) O.ajouter(M.boisSombre, new THREE.BoxGeometry(0.7, 0.8, 0.1), x + 0.3, 0.4, 7.0 + s * 0.9);
    jarre(O, M, x + 0.3, 6.5, 0.6); O.ajouter(M.gres, new THREE.CylinderGeometry(0.12, 0.1, 0.24, 10), x + 0.3, 1.02, 7.5);
    rectangles.push({ x0: P.XF, x1: P.XF + 1.6, z0: -5.0, z1: -1.6 }, { x0: P.XF, x1: P.XF + 1.5, z0: 5.6, z1: 11.9 });
  }
  // la charrette, contre le rempart sud
  {
    const x = 9.5, z = P.ZS - 1.6, ry = 0.12;
    const cart = new Fusion();
    cart.ajouter(M.planches, new THREE.BoxGeometry(2.8, 0.12, 1.5), 0, 0.95, 0);
    for (const s of [-1, 1]) cart.ajouter(M.planches, new THREE.BoxGeometry(2.8, 0.45, 0.07), 0, 1.22, s * 0.74);
    cart.ajouter(M.planches, new THREE.BoxGeometry(0.07, 0.45, 1.5), -1.38, 1.22, 0);
    for (const s of [-1, 1]) { roue(cart, M, 0.2, 0.62, s * 0.85, 0.62, 0); cart.ajouter(M.boisSombre, new THREE.BoxGeometry(2.4, 0.08, 0.08), 2.4, 0.55, s * 0.4, 0, 0, 0.35); }
    tasFoin(cart, M, 0.1, 0, 0.8, 0.5);
    const gc = new THREE.Group(); cart.vers(gc);
    const tf = new THREE.Group(); tf.position.set(x, 0, z); tf.rotation.y = ry; tf.add(gc); add(tf);
    gc.children.forEach((m) => { if (m.material === M.foin) m.position.y = 1.0; });
    obstacles.push({ x: x - 0.3, z, r: 1.4 }, { x: x + 1.4, z, r: 1.0 });
  }
  // près de la Grande Porte : quelques tonneaux et du foin
  tonneau(O, M, 15.5, 8.5); tonneau(O, M, 16.2, 9.1); tonneau(O, M, 15.6, 9.5, { k: 0.8 });
  botte(O, M, 16.4, 0, 11.0, 0.3); botte(O, M, 16.5, 0.5, 11.1, 0.25);
  obstacles.push({ x: 15.9, z: 9.0, r: 1.0 }, { x: 16.4, z: 11.0, r: 0.9 });

  // ── La lice du maître d'armes : barrière, râtelier d'armes, bottes de foin ──
  {
    const L = P.LICE;
    for (let x = L.x0; x <= L.x1 + 0.01; x += 1.8) poteau(O, M, x, L.z0, 1.15, 0.07);
    for (let z = L.z0; z <= L.z1; z += 1.8) poteau(O, M, L.x1, z, 1.15, 0.07);
    for (const y of [0.55, 1.0]) {
      O.ajouter(M.boisGris, new THREE.BoxGeometry(L.x1 - L.x0 - 2.2, 0.08, 0.08), (L.x0 + L.x1) / 2 + 1.1, y, L.z0);
      O.ajouter(M.boisGris, new THREE.BoxGeometry(0.08, 0.08, L.z1 - L.z0 - 2.0), L.x1, y, (L.z0 + L.z1) / 2 + 1.0);
    }
    // râtelier contre le rempart sud
    const xr = -4.5, zr = P.ZS - 0.45;
    for (const y of [0.45, 2.3]) O.ajouter(M.boisGris, new THREE.BoxGeometry(2.4, 0.1, 0.12), xr, y, zr);
    for (const s2 of [-1, 1]) O.ajouter(M.boisGris, new THREE.BoxGeometry(0.12, 2.5, 0.12), xr + s2 * 1.15, 1.25, zr);
    for (let k = 0; k < 5; k++) {
      // lances, hallebardes et une hache, appuyées en biais
      const x = xr - 0.85 + k * 0.42, inc = (k % 2 ? 0.06 : -0.05);
      O.ajouter(M.boisGris, new THREE.CylinderGeometry(0.025, 0.025, 2.7, 5), x, 1.35, zr + 0.14, -0.06, 0, inc);
      if (k === 1 || k === 3) O.ajouter(M.acier, new THREE.BoxGeometry(0.02, 0.32, 0.22), x - inc * 2.6, 2.5, zr + 0.09);
      O.ajouter(M.acier, new THREE.ConeGeometry(0.045, 0.3, 4), x - inc * 2.8, 2.82, zr + 0.06);
    }
    for (let k = 0; k < 2; k++) O.ajouter(k ? M.ecuBleu : M.ecuRouge, new THREE.CylinderGeometry(0.38, 0.38, 0.06, 14), xr + 1.6 + k * 0.55, 0.75, zr - 0.05, PI / 2 - 0.15);
    botte(O, M, L.x0 + 1.3, 0, L.z1 - 1.0, 0.2); botte(O, M, L.x0 + 1.6, 0, L.z1 - 1.8, -0.4);
    rectangles.push({ x0: xr - 1.4, x1: xr + 2.3, z0: zr - 0.6, z1: P.ZS });
  }

  // ── Basse-cour du labo : palissade d'osier, fagots, jarres, une échelle ──
  {
    const Lb = P.LABO;
    plessis(O, M, Lb.x1 + 0.4, P.ZCH - 0.2, Lb.x1 + 4.2, P.ZCH - 0.2, 1.15);
    plessis(O, M, P.XO + 0.3, P.ZN + 0.4, Lb.x0 + 0.2, P.ZN + 0.4, 1.0);
    for (const [x, z, k] of [[Lb.x1 + 0.5, Lb.z1 + 0.9, 1], [Lb.x1 + 0.9, Lb.z1 + 1.2, 0.8], [Lb.x1 + 0.4, Lb.z0 + 0.5, 1.1]]) jarre(O, M, x, z, k);
    for (let k = 0; k < 7; k++) O.ajouter(M.bois, new THREE.CylinderGeometry(0.02, 0.02, 1.9, 4), Lb.x1 + 0.35 + (k % 3) * 0.06, 0.95, Lb.z0 + 1.0 + k * 0.05, 0, 0, 0.25 + (k % 2) * 0.05);
    for (const s of [-1, 1]) O.ajouter(M.bois, new THREE.BoxGeometry(0.07, 3.0, 0.07), Lb.x1 + 0.45, 1.45, Lb.z1 + 0.25 + s * 0.22, 0, 0, -0.15);
    for (let k = 0; k < 8; k++) O.ajouter(M.bois, new THREE.BoxGeometry(0.05, 0.05, 0.44), Lb.x1 + 0.27 + k * 0.05, 0.3 + k * 0.33, Lb.z1 + 0.25);
    rectangles.push({ x0: Lb.x1 - 0.2, x1: Lb.x1 + 1.3, z0: Lb.z1 - 0.1, z1: Lb.z1 + 1.6 });
  }

  // ── La baliste de Léodagan ──
  // du 14 au 19 : en chantier (une étape de plus chaque jour), à l'écart ; à partir du 20 : finie, poussée devant
  // la Grande Porte… et coincée (elle est bien trop haute pour l'arche), on doit la contourner
  const bal = construireBaliste(M, jour >= 24);
  const etape = Math.max(0, Math.min(5, jour - 14));            // 14 : les poutres seules ; 15 châssis, 16 roues, 17 bras, 18 corde et treuil, 19 le trait
  const finie = jour >= 19;
  const coincee = jour >= 20;
  bal.montrer(coincee || finie ? 5 : etape);
  const posBal = coincee ? { x: 10.8, z: -2.6, ry: 0 } : { x: 8.2, z: 3.6, ry: -0.15 };   // coincée : plantée devant la moitié sud de l'arche ; on se faufile par le nord
  bal.groupe.position.set(posBal.x, 0, posBal.z); bal.groupe.rotation.y = posBal.ry; add(bal.groupe);
  {
    const cs = Math.cos(posBal.ry), sn = Math.sin(posBal.ry);
    for (const d of [-4.3, -2.1, 0.1, 2.3, 4.3]) obstacles.push({ x: posBal.x + d * cs, z: posBal.z - d * sn, r: 2.15, baliste: d });
  }
  // tas de poutres (il diminue) — jusqu'au 18
  let poutres = null;
  if (!finie) {
    poutres = tasDePoutres({ ...M, boisSombre: M.boisBaliste }, Math.max(1, 7 - etape));
    poutres.position.set(12.2, 0, 10.6); poutres.rotation.y = 0.5; add(poutres);
    obstacles.push({ x: 12.2, z: 10.6, r: 2.4 });
  }

  // ── Fumée colorée du labo ──
  const fumee = creerFumee(labo.bouche);
  add(fumee.groupe);

  O.vers(add(new THREE.Group()));
  return {
    rectangles, obstacles, baliste: bal, posBaliste: posBal, finie, coincee, fumee, etapeBaliste: etape,
    animer(t, dt) { fumee.animer(t, dt); }
  };
}
