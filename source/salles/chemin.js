// Le chemin de la taverne : une petite scène à part, sans case, entre la Grande Porte de la cour et la taverne.
// On passe le pont, la caméra suit le chemin dans la forêt (une vingtaine de secondes), et la taverne n'apparaît qu'au
// dernier virage, fenêtres allumées. Fin d'après-midi du 20 au 23 ; à partir du 24, tout est enneigé, au crépuscule,
// et des lanternes guident vers le château.
// Même repère que la cour (courPlan.js) : la face extérieure de la Grande Porte est en x = 27, z = 0.
// Dans l'autre sens, en sortant de la taverne, le chemin se parcourt tout seul jusqu'à la cour.
import * as THREE from 'three';
import { Fusion } from './fusion.js';
import * as P from './courPlan.js';
import * as CT from './courTextures.js';
import * as X from './cheminTextures.js';
import { planterArbres, semerTouffes } from './cheminArbres.js';
import { construireChateau, construireRemparts, construireGrandePorte } from './courBatiments.js';
import { tonneau, jarre, roue } from './courObjets.js';
import { enneiger, creerFlocons } from './neige.js';
import { creerFlamme, vaciller, MATERIAUX } from '../elements.js';
import { rng } from '../textures.js';

export const ressources = { textures: ['cour-mur', 'cour-pierre', 'cour-sol', 'cour-herbe', 'bois', 'bois-sombre'] };

const PI = Math.PI, OEIL = 1.65;
// Le tracé, de la Grande Porte à la taverne (x, z)
const TRACE = [[25.5, 0], [30, 0], [35.5, 0.4], [42, 4], [47, 10.5], [48, 18.5], [44, 25.5], [38, 31], [36, 38], [39.2, 43.8], [44.6, 46.4]];
const DUREE = 20;
const vu = { aller: false, retour: false };          // déjà parcouru depuis le chargement de la page (on peut alors abréger)

const courbe = new THREE.CatmullRomCurve3(TRACE.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
const NB = 220, ECH = courbe.getSpacedPoints(NB);
// hauteur du chemin : il monte un peu dans le bois, redescend vers la taverne
const pente = (u) => { const k = Math.min(1, Math.max(0, (u - 0.14) / 0.86)); return Math.sin(k * PI) * 1.1 + k * 0.5; };
function proche(x, z) {
  let d = 1e9, u = 0;
  for (let i = 0; i <= NB; i++) { const dx = x - ECH[i].x, dz = z - ECH[i].z, q = dx * dx + dz * dz; if (q < d) { d = q; u = i / NB; } }
  return { d: Math.sqrt(d), u };
}
const doux = (k) => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
const bruit = (x, z) => Math.sin(x * 0.21 + 1.3) * Math.cos(z * 0.17 - 0.6) + 0.5 * Math.sin(x * 0.47 - z * 0.39) + 0.25 * Math.sin(x * 1.1 + z * 0.9);

// la taverne au bout du chemin
const FIN = ECH[NB], DIR = courbe.getTangentAt(1), CLAIR = { x: FIN.x + DIR.x * 1.2, z: FIN.z + DIR.z * 1.2 };
const TAV = { x: FIN.x + DIR.x * 6.4, z: FIN.z + DIR.z * 6.4, ry: Math.atan2(-DIR.x, -DIR.z) };
const FOSSE = { x0: 28.4, x1: 33.6 };

function sol(x, z) {
  const { d, u } = proche(x, z);
  let y = pente(u) + (bruit(x, z) * 0.9 + 1.0) * doux((d - 1.9) / 8) * 1.15 + 0.07 * bruit(x * 3, z * 3) * doux((d - 1) / 2);
  // la clairière devant la taverne est plate
  const c = Math.hypot(x - TAV.x, z - TAV.z), yt = pente(1);
  y = yt + (y - yt) * doux((c - 7.5) / 7);
  // devant les murs du château, le terrain est plat, puis le fossé
  { const k = doux((x - 34) / 8); y *= Math.max(k, doux((z - 22) / 8)); }
  if (x > FOSSE.x0 - 1.4 && x < FOSSE.x1 + 1.4 && z < 25) y -= 2.7 * doux((24.5 - z) / 5) * Math.min(doux((x - FOSSE.x0 + 1.4) / 1.6), doux((FOSSE.x1 + 1.4 - x) / 1.6));
  return y;
}

// ── La façade de la taverne : un bâtiment pauvre, bas, de guingois ──
function construireFacade({ res, M, neige, flammes, add }) {
  const g = new THREE.Group(); g.position.set(TAV.x, pente(1), TAV.z); g.rotation.y = TAV.ry; add(g);
  const F = new Fusion(), LX = 5.0, HM = 2.75, PR = 5.5;         // demi-largeur, hauteur du mur, profondeur
  const matT = new THREE.MeshStandardMaterial({ map: X.torchis(), roughness: 1 }); matT.userData.uvMonde = 3.4;
  const matC = new THREE.MeshStandardMaterial({ map: X.chaume(), roughness: 1, side: THREE.DoubleSide }); matC.userData.uvMonde = 2.4; matC.userData.neige = { seuil: 0.16, accroche: 0.3 };
  const B = M.boisSombre;
  const xP = -0.9;                                                // axe de la porte
  // mur de torchis sur un soubassement de pierre, flancs
  F.boite(matT, 2 * LX, HM, 0.3, 0, HM / 2, -0.15);
  for (const s of [-1, 1]) F.boite(matT, 0.3, HM, PR, s * LX, HM / 2, -PR / 2);
  F.boite(M.mur, 2 * LX + 0.2, 0.55, 0.5, 0, 0.2, -0.12);
  for (const s of [-1, 1]) F.boite(M.mur, 0.45, 0.55, PR, s * LX, 0.2, -PR / 2);
  // pans de bois, aucun tout à fait droit
  const poutre = (x0, y0, x1, y1, e = 0.2) => { const L = Math.hypot(x1 - x0, y1 - y0); F.ajouter(B, new THREE.BoxGeometry(e, L, 0.16), (x0 + x1) / 2, (y0 + y1) / 2, 0.04, 0, 0, -Math.atan2(x1 - x0, y1 - y0)); };
  for (const [x, i] of [[-LX + 0.1, 0.03], [-3.0, -0.07], [xP - 0.82, 0.02], [xP + 0.82, -0.03], [1.9, 0.06], [3.5, -0.05], [LX - 0.1, 0.04]]) poutre(x, 0.45, x + i, HM);
  poutre(-LX, 0.52, LX, 0.5, 0.2); poutre(-LX, HM - 0.06, LX, HM - 0.16, 0.24);
  poutre(-LX, 1.42, -3.0, 1.36, 0.16); poutre(3.5, 1.4, LX, 1.5, 0.16);
  poutre(-4.8, 0.55, -3.1, 1.3, 0.15); poutre(3.6, 2.6, 4.85, 1.5, 0.15); poutre(3.6, 0.6, 4.85, 1.4, 0.15); poutre(-4.8, 2.6, -3.1, 1.45, 0.15);
  // le toit de chaume : grand, épais, il descend bas et fait le gros dos
  {
    const hR = 3.7, av = 1.05, n = 14, rang = 7, geo = new THREE.BufferGeometry(), pos = [], uv = [];
    const pt = (i, j) => {
      const u = i / n, v = j / rang, x = (u * 2 - 1) * (LX + 0.65), creux = 0.28 * Math.sin(u * PI) + 0.1 * Math.sin(u * 9);
      return [x, HM - 0.35 + (hR + 0.35) * Math.pow(v, 0.9) - creux * v + 0.05 * Math.sin(u * 23 + j), av - (av + PR / 2) * v + 0.06 * Math.sin(u * 17 + j * 2)];
    };
    for (let i = 0; i < n; i++) for (let j = 0; j < rang; j++) for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 0], [1, 1], [0, 1]]) { const q = pt(i + a, j + b); pos.push(...q); uv.push(q[0] / 2.4, (j + b) / rang * 2.1); }
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, matC.clone()); g.add(m);
    // l'épaisseur du chaume au bord, et le pan arrière
    for (let i = 0; i < n; i++) { const a = pt(i, 0), b = pt(i + 1, 0); F.ajouter(matC, new THREE.BoxGeometry(Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.04, 0.34, 0.3), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.16, a[2] - 0.12, 0.35, 0, Math.atan2(b[1] - a[1], b[0] - a[0])); }
    F.ajouter(matC, new THREE.PlaneGeometry(2 * LX + 1.2, 5.2), 0, HM + hR / 2 - 0.1, -PR / 2 - 1.9, -0.82 + PI);
    F.ajouter(matC, new THREE.CylinderGeometry(0.22, 0.22, 2 * LX + 1.1, 8), 0, HM + hR - 0.2, -PR / 2, 0, 0, PI / 2);
    // pignons
    const pg = new THREE.Shape(); pg.moveTo(0.2, 0); pg.lineTo(-PR, 0); pg.lineTo(-PR / 2, hR - 0.2); pg.closePath();
    for (const s of [-1, 1]) F.ajouter(matT, new THREE.ShapeGeometry(pg), s * (LX + 0.16 * s * s), HM, 0, 0, -PI / 2, 0);
  }
  matT.side = THREE.DoubleSide;
  // cheminée de moellons
  F.boite(M.mur, 1.0, 3.2, 0.9, 3.1, HM + 2.5, -1.7); F.boite(M.pierre, 1.2, 0.18, 1.1, 3.1, HM + 4.15, -1.7);
  // fenêtres éclairées : une large à gauche, une étroite à droite
  const matF = new THREE.MeshStandardMaterial({ map: X.fenetreChaude(), emissive: 0xffffff, emissiveMap: X.fenetreChaude(), emissiveIntensity: neige ? 1.25 : 0.95, roughness: 0.5 });
  matF.userData.sansNeige = true;
  for (const [x, y, w, h] of [[1.32 - 0.02, 1.6, 0.78, 0.95], [2.72, 1.6, 1.1, 0.95], [-2.35, 1.62, 0.72, 0.9]]) {
    const f = new THREE.Mesh(new THREE.PlaneGeometry(w, h), matF); f.position.set(x, y, 0.06); g.add(f);
    F.boite(B, w + 0.22, 0.1, 0.22, x, y - h / 2 - 0.05, 0.1); F.boite(B, w + 0.2, 0.09, 0.16, x, y + h / 2 + 0.04, 0.08);
    for (const s of [-1, 1]) F.boite(B, 0.09, h + 0.1, 0.16, x + s * (w / 2 + 0.04), y, 0.08);
  }
  // un volet qui pend de travers
  F.ajouter(M.planches, new THREE.BoxGeometry(0.42, 0.95, 0.05), 3.58, 1.54, 0.16, 0, -0.3, 0.07);
  // la porte : basse, en planches, dans un cadre épais ; un linteau gravé de coups de couteau
  F.boite(B, 1.5, 0.26, 0.3, xP, 2.26, 0.1);
  for (const s of [-1, 1]) F.boite(B, 0.2, 2.14, 0.26, xP + s * 0.67, 1.07, 0.1);
  F.boite(M.pierre, 1.7, 0.14, 0.75, xP, 0.05, 0.4);
  const pivot = new THREE.Group(); pivot.position.set(xP - 0.57, 0.12, 0.08); g.add(pivot);
  const matP = new THREE.MeshStandardMaterial({ map: CT.planches([104, 70, 42], 23, 5), roughness: 0.85 });
  const bat = new THREE.Mesh(new THREE.BoxGeometry(1.14, 2.02, 0.07), matP); bat.position.set(0.57, 1.01, 0); pivot.add(bat);
  for (const y of [0.4, 1.6]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.07, 0.03), MATERIAUX.FER); b.position.set(0.47, y, 0.05); pivot.add(b); }
  const anneau = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.015, 6, 16), MATERIAUX.FER); anneau.position.set(0.98, 1.02, 0.07); pivot.add(anneau);
  // derrière la porte : la chaleur de la salle
  const fond = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 2.05), new THREE.MeshBasicMaterial({ color: 0xffa648 })); fond.position.set(xP, 1.1, 0.02); g.add(fond);
  // l'enseigne, sur un mât planté devant la maison (sous le chaume, on ne la verrait pas)
  const xE = xP - 2.75, zE = 2.5;
  F.ajouter(B, new THREE.BoxGeometry(0.16, 3.5, 0.16), xE, 1.7, zE, 0, 0, 0.035); F.boite(B, 1.35, 0.11, 0.11, xE + 0.5, 3.22, zE);
  F.ajouter(B, new THREE.BoxGeometry(0.08, 0.8, 0.08), xE + 0.3, 2.95, zE, 0, 0, -0.85);
  const ens = new THREE.Group(); ens.position.set(xE + 0.65, 3.16, zE); g.add(ens);
  const matE = new THREE.MeshStandardMaterial({ map: X.enseigne(), roughness: 0.8 });
  const pan = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.82, 0.05), [M.boisSombre, M.boisSombre, M.boisSombre, M.boisSombre, matE, matE]); pan.position.y = -0.58; ens.add(pan);
  for (const s of [-1, 1]) { const ch = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.2, 4), MATERIAUX.FER); ch.position.set(s * 0.36, -0.09, 0); ens.add(ch); }
  // lanterne au-dessus de la porte
  const lant = new THREE.Group(); lant.position.set(xP - 1.1, 2.15, 0.4); g.add(lant);
  for (const [w, h, y] of [[0.2, 0.03, 0.16], [0.2, 0.03, -0.16]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), MATERIAUX.FER); m.position.y = y; lant.add(m); }
  for (const a of [-1, 1]) for (const b of [-1, 1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.32, 0.015), MATERIAUX.FER); m.position.set(a * 0.085, 0, b * 0.085); lant.add(m); }
  const fl = creerFlamme(0.55); lant.add(fl); flammes.push(fl);
  F.boite(MATERIAUX.FER, 0.03, 0.03, 0.42, xP - 1.1, 2.36, 0.2);
  // bric-à-brac : tonneaux empilés, banc, jarre, roue, bûches
  const G2 = new Fusion();
  for (const [x, z, k] of [[4.25, 0.75, 1], [3.45, 0.8, 1]]) tonneau(G2, M, x, z, { k });
  { const H = new Fusion(); tonneau(H, M, 0, 0, { k: 0.95 }); const h = new THREE.Group(); H.vers(h); h.position.set(3.86, 0.8, 0.72); g.add(h); }
  tonneau(G2, M, 2.3, 1.35, { couche: true, ry: 0.5 });
  jarre(G2, M, -4.1, 0.55, 1.0, true); jarre(G2, M, -4.5, 0.95, 0.75);
  roue(G2, M, -4.75, 0.6, 0.35, 0.6, 0.15, -0.2);
  G2.boite(M.boisGris, 1.5, 0.07, 0.34, -2.6, 0.46, 0.6); for (const s of [-1, 1]) G2.boite(M.boisGris, 0.08, 0.44, 0.3, -2.6 + s * 0.6, 0.22, 0.6);
  for (let k = 0; k < 15; k++) { const r = Math.floor(k / 5); G2.ajouter(M.bois, new THREE.CylinderGeometry(0.11, 0.11, 0.8, 7), 5.65, 0.12 + r * 0.2, -0.6 - (k % 5) * 0.24 - (r % 2) * 0.12, 0, 0, PI / 2); }
  F.vers(g, { mur: true }); G2.vers(g);
  // lumières : la lanterne et les fenêtres éclairent la clairière
  const l1 = new THREE.PointLight(0xff9a40, neige ? 26 : 11, 11, 1.7); l1.position.set(xP - 1.0, 2.0, 1.2); g.add(l1);
  const l2 = new THREE.PointLight(0xffa850, neige ? 16 : 6, 9, 1.8); l2.position.set(2.3, 1.5, 1.3); g.add(l2);
  return { groupe: g, pivot, battant: bat, enseigne: ens, xP, lumieres: [l1, l2], bouche: new THREE.Vector3(3.1, HM + 4.4, -1.7) };
}

// Fumée de la cheminée
function fumeeCheminee(p, neige) {
  const t = CT.fumee(), g = new THREE.Group(), L = [];
  for (let i = 0; i < 12; i++) { const m = new THREE.SpriteMaterial({ map: t, color: neige ? 0xa8b0c4 : 0xd8cbb8, transparent: true, depthWrite: false, opacity: 0 }), s = new THREE.Sprite(m); g.add(s); L.push({ s, m, v: (i / 12) * 8 }); }
  return { groupe: g, animer(dt, temps) { for (const q of L) { q.v += dt; if (q.v > 8) q.v = 0; const k = q.v / 8; q.s.position.set(p.x + k * k * 4 + Math.sin(temps * 0.4 + k * 5) * 0.3, p.y + k * 7, p.z + k * 1.2); q.s.scale.setScalar(0.7 + k * 3.6); q.m.opacity = Math.min(1, k * 6) * (1 - k) * 0.5; } } };
}

export function construireChemin({ res, moteur }) {
  const groupe = new THREE.Group();
  const add = (m, parent = groupe) => { parent.add(m); return m; };
  const jour = moteur?.jour ?? 20, neige = jour >= 24;
  const flammes = [], bannieres = [];
  const r = rng(101);

  // ── Matériaux ──
  const pierreMat = (nom, taille, couleur, relief) => { const m = res.materiau(nom, 1, 1, { color: couleur, roughness: 0.95, relief }); m.userData.uvMonde = taille; return m; };
  const planches = (b, s, n, u, c = 0xffffff) => { const m = new THREE.MeshStandardMaterial({ map: CT.planches(b, s, n), roughness: 0.85, color: c }); m.userData.uvMonde = u; return m; };
  const M = {
    mur: pierreMat('cour-mur', 3.8, 0xf4ece0, 1.5), pierre: pierreMat('cour-pierre', 2.6, 0xfff6ea, 1.3),
    tuiles: (() => { const m = new THREE.MeshStandardMaterial({ map: CT.tuiles(), roughness: 0.85 }); m.userData.uvMonde = 3.2; return m; })(),
    vitre: new THREE.MeshStandardMaterial({ color: 0x20262e, roughness: 0.25, metalness: 0.3 }), sombre: new THREE.MeshBasicMaterial({ color: 0x0d0a08 }),
    murSombre: new THREE.MeshStandardMaterial({ color: 0x4a3e30, roughness: 1 }),
    bois: res.materiau('bois', 1, 1, { color: 0xc49a74, roughness: 0.85 }), boisSombre: res.materiau('bois-sombre', 1, 1, { color: 0x8a6a4e, roughness: 0.85 }),
    ferSombre: new THREE.MeshStandardMaterial({ color: 0x24221f, metalness: 0.75, roughness: 0.5 }), fer: MATERIAUX.FER,
    planches: planches([96, 70, 48], 5, 6, 2), boisTonneau: planches([110, 74, 44], 11, 8, 1), boisGris: planches([140, 116, 90], 47, 3, 1.2),
    gres: new THREE.MeshStandardMaterial({ color: 0x9a7a5a, roughness: 0.75 }), linge: new THREE.MeshStandardMaterial({ color: 0xd8ccb0, roughness: 1 })
  };
  M.murDouble = M.mur.clone(); M.murDouble.side = THREE.DoubleSide; M.murDouble.userData.uvMonde = 3.2;
  M.bois.userData.uvMonde = M.boisSombre.userData.uvMonde = 1.6;

  // ── Lumière : soleil bas à l'ouest (il éclaire la façade de la taverne) ; crépuscule bleuté sous la neige ──
  add(neige ? new THREE.HemisphereLight(0x9db0de, 0x6a7698, 1.35) : new THREE.HemisphereLight(0xd6dcea, 0xb08c62, 2.5));
  const soleil = add(new THREE.DirectionalLight(neige ? 0xb9c4ea : 0xffc27c, neige ? 1.0 : 5.2));
  const DS = new THREE.Vector3(-0.8, neige ? 0.62 : 0.5, 0.42).normalize();
  soleil.castShadow = true; soleil.shadow.mapSize.set(1024, 1024);
  Object.assign(soleil.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 1, far: 70 });
  soleil.shadow.bias = -0.0008; soleil.shadow.normalBias = 0.05;
  add(soleil.target);

  // ── Le terrain ──
  {
    const x0 = -14, x1 = 90, z0 = -36, z1 = 84, nx = 88, nz = 100;
    const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0, nx, nz); g.rotateX(-PI / 2); g.translate((x0 + x1) / 2, 0, (z0 + z1) / 2);
    const p = g.attributes.position, col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i); p.setY(i, sol(x, z));
      const k = 0.5 + 0.5 * Math.sin(x * 0.6 + Math.cos(z * 0.5) * 2), q = 0.85 + 0.2 * Math.sin(x * 1.7 + z * 2.3);
      col[i * 3] = (0.95 + k * 0.1) * q; col[i * 3 + 1] = (0.84 + (1 - k) * 0.14) * q; col[i * 3 + 2] = (0.62 + (1 - k) * 0.06) * q;      // feuilles mortes par plaques
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
    const m = res.materiau('cour-herbe', 22, 25, { color: 0xf2dfba, roughness: 1, relief: 1, vertexColors: true });
    m.userData.neige = { seuil: 0.1, accroche: 0 };
    const t = add(new THREE.Mesh(g, m)); t.userData.sol = true; t.receiveShadow = true; t.userData.terrain = true;
    // le ruban du chemin, aux bords mangés par l'herbe
    const W = 64, H = 256, c = document.createElement('canvas'); c.width = W; c.height = H; const cx = c.getContext('2d'), rr = rng(9);
    const im = cx.createImageData(W, H);
    for (let y = 0; y < H; y++) { const b0 = 9 + 4 * Math.sin(y / H * 12.566) + 3 * Math.sin(y / H * 43.98), b1 = 9 + 4 * Math.sin(y / H * 18.85 + 2) + 3 * Math.sin(y / H * 31.4); for (let x = 0; x < W; x++) { const v = 255 * Math.min(1, Math.max(0, (Math.min(x - b0, W - b1 - x) + rr() * 7 - 2) / 9)), i = (y * W + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } }
    cx.putImageData(im, 0, 0);
    const alpha = new THREE.CanvasTexture(c); alpha.wrapT = THREE.RepeatWrapping;
    const pos = [], uv = [], N = 150, LR = 2.1, coupe = 6, idx = [];
    const L = courbe.getLength();
    for (let i = 0; i <= N; i++) {
      const u = 0.17 + (i / N) * 0.83, q = courbe.getPointAt(u), d = courbe.getTangentAt(u);
      for (let j = 0; j <= coupe; j++) { const s = (j / coupe) * 2 - 1, x = q.x - d.z * s * LR, z = q.z + d.x * s * LR; pos.push(x, sol(x, z) + 0.07 - 0.02 * Math.abs(s), z); uv.push(j / coupe, u * L / 7); }
    }
    for (let i = 0; i < N; i++) for (let j = 0; j < coupe; j++) { const a = i * (coupe + 1) + j, b = a + coupe + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
    const gr = new THREE.BufferGeometry(); gr.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); gr.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); gr.setIndex(idx); gr.computeVertexNormals();
    const mc = res.materiau('cour-sol', 1, 2, { color: 0xf6e2c4, roughness: 1, relief: 1.3, transparent: true, depthWrite: false, side: THREE.DoubleSide });
    mc.alphaMap = alpha; mc.polygonOffset = true; mc.polygonOffsetFactor = -2; mc.userData.neige = { force: 0.72, seuil: 0.3, accroche: 0, teinte: 0xd3dced };
    const ru = add(new THREE.Mesh(gr, mc)); ru.renderOrder = 1; ru.userData.sol = true; ru.receiveShadow = true; ru.userData.terrain = true;
    // la cour de la taverne : terre piétinée
    const cl = new THREE.Mesh(new THREE.CircleGeometry(5.4, 32), res.materiau('cour-sol', 3, 3, { color: 0xf0dabc, roughness: 1, transparent: true, depthWrite: false }));
    { const k = document.createElement('canvas'); k.width = k.height = 128; const kg = k.getContext('2d'), q = kg.createRadialGradient(64, 64, 20, 64, 64, 64); q.addColorStop(0, '#fff'); q.addColorStop(0.65, '#bbb'); q.addColorStop(1, '#000'); kg.fillStyle = q; kg.fillRect(0, 0, 128, 128); cl.material.alphaMap = new THREE.CanvasTexture(k); }
    cl.material.polygonOffset = true; cl.material.polygonOffsetFactor = -3; cl.material.userData.neige = { force: 0.7, seuil: 0.3, accroche: 0, teinte: 0xd3dced };
    cl.rotation.x = -PI / 2; cl.position.set(FIN.x + DIR.x * 3.6, pente(1) + 0.09, FIN.z + DIR.z * 3.6); cl.renderOrder = 2; cl.userData.sol = true; cl.receiveShadow = true; cl.userData.terrain = true; add(cl);
  }

  // ── Le château derrière nous : remparts, Grande Porte, toits et donjon ──
  const F = new Fusion();
  const muet = new THREE.Group();          // (la façade intérieure du château ne se voit pas d'ici)
  construireChateau({ F, M, add: (m) => { muet.add(m); return m; }, bannieres: [] });
  construireRemparts({ F, M });
  const { porte: porteG } = construireGrandePorte({ F, M, add, bannieres, dehors: false });
  const chateau = new THREE.Group(); F.vers(chateau, { mur: true }); add(chateau);

  // ── Le pont-levis sur le fossé ──
  {
    const B = new Fusion(), xa = 27.0, xb = FOSSE.x1 + 1.2, L = xb - xa;
    for (let k = 0; k < 17; k++) B.ajouter(M.planches, new THREE.BoxGeometry(L / 17 - 0.03, 0.12, 4.3), xa + (k + 0.5) * L / 17, -0.02 + (k % 3) * 0.006, 0, 0, (r() - 0.5) * 0.02, 0);
    for (const s of [-1, 1]) {
      B.boite(M.boisSombre, L, 0.3, 0.26, xa + L / 2, -0.2, s * 1.7);
      // chaînes du pont, tendues vers le châtelet
      const a = new THREE.Vector3(xb - 0.6, 0.05, s * 2.05), b = new THREE.Vector3(27.1, 6.4, s * 2.3), d = b.clone().sub(a), n = 34;
      for (let k = 0; k < n; k++) { const q = a.clone().addScaledVector(d, k / n); B.ajouter(M.ferSombre, new THREE.TorusGeometry(0.1, 0.028, 5, 9), q.x, q.y, q.z, 0, k % 2 ? PI / 2 : 0, 0.82); }
    }
    for (const x of [31]) for (const s of [-1, 1]) B.ajouter(M.boisSombre, new THREE.CylinderGeometry(0.16, 0.2, 2.6, 8), x, -1.5, s * 1.6);
    B.vers(groupe);
    const eau = new THREE.Mesh(new THREE.PlaneGeometry(8, 62), neige ? new THREE.MeshStandardMaterial({ color: 0xa8bad6, roughness: 0.35 }) : new THREE.MeshStandardMaterial({ color: 0x2c3230, roughness: 0.12, metalness: 0.35 }));
    eau.material.userData.sansNeige = true; eau.rotation.x = -PI / 2; eau.position.set(31, -1.75, -9); add(eau);
  }

  // ── La forêt ──
  const places = { sapins: [], nus: [] }, herbes = [], fougeres = [], prises = [];
  const trop = (x, z, e) => prises.some((q) => Math.hypot(q.x - x, q.z - z) < e);
  const interdit = (x, z, m) => {
    if (x < (z > 25 ? 8 : FOSSE.x1 + 2.5) || (z < 27 && x < 36)) return true;
    const ux = x - TAV.x, uz = z - TAV.z, cs = Math.cos(TAV.ry), sn = Math.sin(TAV.ry), lx = ux * cs - uz * sn, lz = ux * sn + uz * cs;   // repère de la taverne
    if (Math.abs(lx) < 6.4 + m && lz > -7 - m && lz < 2.5) return true;
    if (lz >= 2.5 && lz < 9 && Math.abs(lx) < 5.2) return true;
    return false;
  };
  const planter = (n, d0, d1, pSapin, k0, k1, filtre = () => true) => {
    for (let i = 0, e = 0; i < n && e < n * 40; e++) {
      const s = ECH[Math.floor(r() * NB)], a = r() * 6.283, q = d0 + r() * (d1 - d0), x = s.x + Math.cos(a) * q, z = s.z + Math.sin(a) * q;
      const { d } = proche(x, z);
      if (d < d0 || interdit(x, z, 0.5) || !filtre(x, z) || trop(x, z, d < 7 ? 1.9 : 2.5)) continue;
      const sap = r() < pSapin;
      if (sap && d < 3.5) continue;                                  // les branches ne mordent pas sur le chemin
      const p = { x, z, y: sol(x, z) - 0.1, a: r() * 6.283, k: k0 + r() * (k1 - k0) };
      (sap ? places.sapins : places.nus).push(p); prises.push(p); i++;
    }
  };
  // un bouquet serré de conifères cache la taverne jusqu'au dernier virage
  planter(26, 3.5, 9, 1, 0.85, 1.3, (x, z) => x > 39 && x < 53 && z > 28 && z < 43);
  planter(58, 2.5, 7.5, 0.42, 0.7, 1.15);
  planter(84, 7, 24, 0.66, 0.85, 1.4);
  // derrière la taverne
  for (let i = 0, e = 0; i < 16 && e < 400; e++) { const a = r() * 6.283, q = 8 + r() * 9, x = TAV.x + Math.cos(a) * q, z = TAV.z + Math.sin(a) * q; if (proche(x, z).d < 5 || interdit(x, z, 0.8) || trop(x, z, 2.4)) continue; const p = { x, z, y: sol(x, z) - 0.1, a: r() * 6.283, k: 0.95 + r() * 0.5 }; (i % 3 ? places.sapins : places.nus).push(p); prises.push(p); i++; }
  planterArbres({ add, places, neige });
  for (let i = 0; i < 520; i++) {
    const s = ECH[Math.floor(NB * (0.17 + r() * 0.83))], a = r() * 6.283, q = 1.5 + Math.pow(r(), 1.5) * 8, x = s.x + Math.cos(a) * q, z = s.z + Math.sin(a) * q;
    if (proche(x, z).d < 1.55 || interdit(x, z, -0.8)) continue;
    (r() < 0.36 ? fougeres : herbes).push({ x, z, y: sol(x, z), a: r() * 6.283, k: 0.5 + r() * 0.7 });
  }
  semerTouffes({ add, herbes, fougeres, neige });
  // rochers moussus, un tronc couché, souches
  {
    const B = new Fusion(), matR = new THREE.MeshStandardMaterial({ map: X.torchis([92, 90, 76], 77, 2.4), roughness: 1, color: neige ? 0xffffff : 0x9a9480 }); const matTr = new THREE.MeshStandardMaterial({ map: X.ecorce(), roughness: 1 });
    for (let i = 0, e = 0; i < 26 && e < 300; e++) {
      const s = ECH[Math.floor(NB * (0.2 + r() * 0.7))], a = r() * 6.283, q = 1.9 + r() * 5, x = s.x + Math.cos(a) * q, z = s.z + Math.sin(a) * q;
      if (proche(x, z).d < 1.9 || interdit(x, z, 0)) continue;
      const k = 0.2 + r() * 0.55; B.ajouter(matR, new THREE.DodecahedronGeometry(1, 1), x, sol(x, z) + k * 0.2, z, r() * 3, r() * 3, 0, k * 1.3, k * 0.8, k); i++;
    }
    { const q = courbe.getPointAt(0.52), d = courbe.getTangentAt(0.52), x = q.x - d.z * 3.4, z = q.z + d.x * 3.4; B.ajouter(matTr, new THREE.CylinderGeometry(0.28, 0.36, 5.2, 9), x, sol(x, z) + 0.22, z, PI / 2, 0.9, 0); }
    for (const [u, s] of [[0.36, 2.9], [0.7, -2.7]]) { const q = courbe.getPointAt(u), d = courbe.getTangentAt(u), x = q.x - d.z * s, z = q.z + d.x * s; B.ajouter(matTr, new THREE.CylinderGeometry(0.3, 0.42, 0.6, 9), x, sol(x, z) + 0.2, z); }
    B.vers(groupe);
  }
  // rideau de forêt au loin
  {
    const m = new THREE.MeshBasicMaterial({ map: X.rideau(neige), transparent: true, side: THREE.BackSide, fog: true, depthWrite: false }); m.map.repeat.set(3, 1);
    const c = add(new THREE.Mesh(new THREE.CylinderGeometry(54, 54, 15, 56, 1, true), m)); c.position.set(43, 6.2, 24); c.userData.ignorerOmbre = true; c.renderOrder = -1;
  }
  // poteau indicateur, au premier virage
  {
    const q = courbe.getPointAt(0.215), d = courbe.getTangentAt(0.215), x = q.x - d.z * 2.3, z = q.z + d.x * 2.3, y = sol(x, z), g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = Math.atan2(-d.x, -d.z) + 0.25; add(g);
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.2, 7), M.boisGris); p.position.y = 1.05; p.rotation.z = 0.04; g.add(p);
    for (const [t, ga, yy] of [['Taverne', false, 1.78], ['Kaamelott', true, 1.42]]) {
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.29), new THREE.MeshStandardMaterial({ map: X.indicateur(t, ga), alphaTest: 0.5, roughness: 0.9 }));
      pl.position.set(ga ? -0.3 : 0.3, yy, 0.09); pl.rotation.z = ga ? 0.05 : -0.04; g.add(pl);
      // l'envers se lit aussi (au retour)
      const dos = new THREE.Mesh(pl.geometry, new THREE.MeshStandardMaterial({ map: X.indicateur(t, !ga), alphaTest: 0.5, roughness: 0.9 }));
      dos.position.set(ga ? -0.3 : 0.3, yy, 0.075); dos.rotation.set(0, PI, ga ? -0.05 : 0.04); g.add(dos);
    }
  }
  // ── Les lanternes de Noël, le 24 : elles guident vers le château ──
  const guides = [];
  if (neige) {
    const L = new Fusion();
    for (let i = 0; i < 9; i++) {
      const u = 0.2 + i * 0.087, q = courbe.getPointAt(u), d = courbe.getTangentAt(u), s = i % 2 ? 2.0 : -2.0, x = q.x - d.z * s, z = q.z + d.x * s, y = sol(x, z);
      L.ajouter(M.boisSombre, new THREE.CylinderGeometry(0.035, 0.05, 1.5, 6), x, y + 0.7, z); L.boite(M.ferSombre, 0.17, 0.03, 0.17, x, y + 1.76, z); L.boite(M.ferSombre, 0.17, 0.03, 0.17, x, y + 1.46, z);
      for (const a of [-1, 1]) for (const b of [-1, 1]) L.boite(M.ferSombre, 0.014, 0.3, 0.014, x + a * 0.07, y + 1.61, z + b * 0.07);
      const f = creerFlamme(0.7); f.position.set(x, y + 1.6, z); add(f); flammes.push(f); guides.push({ x, y: y + 1.6, z });
    }
    L.vers(groupe);
  }
  const lumGuide = neige ? [0, 1].map(() => add(new THREE.PointLight(0xffa24a, 0, 8, 1.6))) : [];

  // ── La taverne ──
  const tav = construireFacade({ res, M, neige, flammes, add });
  const fumee = fumeeCheminee(tav.bouche, neige); tav.groupe.add(fumee.groupe);

  // ── Neige ──
  const flocons = neige ? creerFlocons({ n: 1100 }) : null;
  if (neige) {
    enneiger(groupe, { sauf: (o) => bannieres.some((b) => b.groupe === o.parent) || o.material === MATERIAUX.OR });
    add(flocons.objet);
  }

  // ── Ombres ──
  groupe.traverse((o) => {
    if (!o.isMesh || o.userData.ignorerOmbre) return;
    o.receiveShadow = true;
    o.castShadow = !o.userData.terrain && ![].concat(o.material).every((m) => m.isMeshBasicMaterial || m.transparent);
  });
  for (const b of bannieres) b.groupe.traverse((o) => { if (o.isMesh) o.castShadow = false; });
  chateau.traverse((o) => { o.castShadow = false; });

  // ── Les deux portes ──
  const arret = { x: FIN.x, z: FIN.z, yaw: Math.atan2(-DIR.x, -DIR.z), pitch: 0.06 };
  const monde = (lx, lz) => ({ x: TAV.x + lx * Math.cos(TAV.ry) + lz * Math.sin(TAV.ry), z: TAV.z - lx * Math.sin(TAV.ry) + lz * Math.cos(TAV.ry) });
  const seuilT = monde(tav.xP, 1.1), devantT = monde(tav.xP, 2.6), dedansT = monde(tav.xP, -0.2);
  const porte = {
    groupe: tav.groupe, ouverture: 0, cible: 0, vers: 'taverne', jour: 20,
    arret: { ...devantT, yaw: TAV.ry, pitch: 0 },
    traversee: { ...dedansT, yaw: TAV.ry, pitch: 0 },
    seuil: seuilT, delaiOuverture: 1100,
    // en sortant de la taverne, on fait quelques pas, puis le chemin se parcourt tout seul
    arrivee: { ...devantT, yaw: TAV.ry + PI, pitch: 0.02 },
    apresArrivee: () => setTimeout(() => moteur?.passerPorte?.(porteG), 250),
    animer(dt) { this.ouverture += (this.cible - this.ouverture) * Math.min(1, dt * 2.2); tav.pivot.rotation.y = -this.ouverture * 1.5; }
  };
  const actT = { type: 'porte', porte };
  tav.pivot.traverse((o) => { if (o.isMesh) o.userData.action = actT; });
  const zone = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.6, 0.5), new THREE.MeshBasicMaterial()); zone.visible = false; zone.position.set(tav.xP, 1.25, 0.2); zone.userData.action = actT; tav.groupe.add(zone);

  // la Grande Porte (vers la cour) : le chemin en sens inverse
  const pts = [];
  for (let i = 0; i <= 26; i++) { const u = 1 - i / 26, q = courbe.getPointAt(u); pts.push({ x: q.x, y: pente(u) * doux((q.x - 34) / 8) * 1 + OEIL, z: q.z }); }
  for (const q of pts) if (q.x > 35) q.y = sol(q.x, q.z) + OEIL;
  Object.assign(porteG, {
    vers: 'cour', jour: 20, arret: { x: FIN.x - DIR.x * 0.3, z: FIN.z - DIR.z * 0.3, yaw: Math.atan2(DIR.x, DIR.z), pitch: 0 },
    traversee: { x: FIN.x - DIR.x * 2, z: FIN.z - DIR.z * 2, yaw: Math.atan2(DIR.x, DIR.z), pitch: 0 }, arrivee: arret,
    delaiOuverture: 150,
    parcours: { points: pts, duree: DUREE, dureeArrivee: DUREE, regulier: true, abregerArrivee: () => vu.aller, abreger: () => { const v = vu.retour; vu.retour = true; return v; } },
    apresArrivee: () => { vu.aller = true; }
  });
  // le chemin lui-même ramène au château quand on le touche, depuis la clairière
  const retour = new THREE.Mesh(new THREE.BoxGeometry(6, 3.4, 0.4), new THREE.MeshBasicMaterial()); retour.visible = false;
  retour.position.set(FIN.x - DIR.x * 6.5, pente(1) + 1.6, FIN.z - DIR.z * 6.5); retour.rotation.y = TAV.ry; retour.userData.action = { type: 'porte', porte: porteG }; add(retour);

  let tp = 0;
  const cibleOmbre = new THREE.Vector3();
  return {
    groupe, cases: {}, porte, porteRetour: porteG,
    depart: arret, entree: arret,
    lumieresOmbre: { fortes: [], legeres: [soleil] },
    limites: { minX: CLAIR.x - 8, maxX: CLAIR.x + 8, minZ: CLAIR.z - 8, maxZ: CLAIR.z + 8 },
    obstacles: [],
    contraindre(x, z) {
      // on ne se promène que dans la clairière, devant la façade
      let ux = x - CLAIR.x, uz = z - CLAIR.z; const d = Math.hypot(ux, uz); if (d > 3.1) { ux *= 3.1 / d; uz *= 3.1 / d; }
      return { x: CLAIR.x + ux, z: CLAIR.z + uz };
    },
    relief: (x, z) => sol(x, z),
    brouillard: neige ? 0x8992ae : 0xd2b88f, brouillardPres: neige ? 7 : 12, brouillardLoin: neige ? 62 : 84, lointain: 170, fond: X.ciel(neige),
    animer(t) {
      const dt = Math.min(0.05, Math.max(0, t - tp)); tp = t;
      const v = moteur?.visiteur?.() || FIN;
      vaciller(flammes, t);
      for (const b of bannieres) b.deformer(t, 0, 1, 1.8);
      tav.enseigne.rotation.x = 0.07 * Math.sin(t * 1.3) + 0.03 * Math.sin(t * 2.9);
      for (const [i, l] of tav.lumieres.entries()) l.intensity = (neige ? [26, 16] : [11, 6])[i] * (1 + 0.08 * Math.sin(t * 9 + i) + 0.05 * Math.sin(t * 23));
      fumee.animer(dt, t);
      // l'ombre du soleil suit le visiteur (par pas, pour ne pas trembler)
      const pas = 34 / 1024 * 8;
      cibleOmbre.set(Math.round((v.x - Math.sin(v.yaw || 0) * 7) / pas) * pas, 0.5, Math.round((v.z - Math.cos(v.yaw || 0) * 7) / pas) * pas);
      soleil.target.position.copy(cibleOmbre); soleil.position.copy(cibleOmbre).addScaledVector(DS, 34);
      if (neige) {
        flocons.animer(t, v.x, v.z, -0.5);
        const pr = guides.map((q) => ({ q, d: Math.hypot(q.x - v.x, q.z - v.z) })).sort((a, b) => a.d - b.d);
        lumGuide.forEach((l, i) => { const { q, d } = pr[i]; l.position.set(q.x, q.y, q.z); l.intensity = 15 * Math.max(0, 1 - d / 13) * (1 + 0.1 * Math.sin(t * 11 + i * 3)); });
      }
    }
  };
}
