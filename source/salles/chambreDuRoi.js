// Salle 3 — La chambre du roi (cases 11 à 13)
// D'après les scènes de lit de la série (plans fixes, le reste est improvisé) : gros blocs de pierre grise,
// grand lit à tête de lit en planches sombres contre le mur nord, draps de lin blanc, gros oreillers,
// fourrures rousses et sombres, petite table de chevet nappée de rouge, torche au mur à côté, la nuit.
// La table de chevet luit doucement tous les jours : c'est le premier objet du décor qu'on peut toucher
// (on y lit la liste du roi), il faut que ça se voie.
// Le roi et la reine (personnages originaux, en tenue de nuit simple) sont au lit : il lit un parchemin,
// elle boude, bras croisés. Cheminée au mur ouest, fenêtre et clair de lune au mur est, armoire, coffre,
// tapis, et dans le coin sud-ouest une statue du Discobole (clin d'œil à l'épisode « Le Discobole »).
// Pièce assez petite (8 m × 7 m) : le lit est d'abord au milieu du mur nord, et une fois poussé il se retrouve
// contre le mur est, juste sous la fenêtre (comme dans « L'Abstinent », où la reine est ravie d'être à côté de la fenêtre).
//
// On arrive par le haut de l'escalier en colimaçon (porte du mur sud, côté est).
// Passage secret vers la salle du trône (clin d'œil à « L'Abstinent », où Arthur déplace le lit) :
// derrière la tête de lit, une petite porte basse dans le mur nord. À partir du jour de la salle du trône,
// toucher le lit le fait glisser vers l'est jusque sous la fenêtre (roi et reine dedans), la porte s'ouvre et un
// escalier secret descend jusqu'à une petite arcade fermée par deux bannières rouges, vues de dos et éclairées par
// derrière : ce sont celles qui cachent le passage, à gauche du trône. Avant ce jour, le lit ne bouge pas. Indices le jour venu, tant que personne n'a trouvé
// (le temps compté est celui passé dans tout le château ce jour-là, hors livre et épisodes) :
//   - tout de suite : la table de chevet luit (comme tous les jours), la liste du roi a une ligne de plus
//     (déplacer le lit), et des traces de frottement apparaissent au sol ;
//   - après 1 min 15 : le côté du lit se met à luire doucement ;
//   - après 2 min 30 : il luit plus fort, le lit grince et tremble de temps en temps, un peu de poussière tombe du mur.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rng, passage as texPassage } from '../textures.js';
import { creerConvive } from './convives.js';
import { creerBanniere } from './bannieres.js';
import { creerCase, creerPorte, creerParchemin, creerFlamme, creerBraises, creerPoussiere, vaciller, MATERIAUX } from '../elements.js';

const L = 4.0, P = 3.5, H = 4.3;          // demi-largeur (x), demi-profondeur (z), hauteur
const OEIL = 1.65;
const XL = 0.87;                           // axe du lit (et de la porte secrète derrière lui)
const GLISSE = 1.95;                       // de combien le lit glisse vers l'est (il finit contre le mur, sous la fenêtre)
const Z_FENETRE = -2.3;                    // fenêtre du mur est, au-dessus du lit une fois poussé

// ── La liste du roi, posée sur la table de chevet (à modifier librement) ──
// barre : ligne rayée ; note : petite précision en dessous ; dernière ligne : n'apparaît que le jour du passage secret.
export const LISTE = [
  { texte: 'Apprendre à Perceval à tirer à l\'arc.', note: 'Penser à mettre un casque.' },
  { texte: 'Trouver une excuse pour ne pas aller à la Fête de l\'Hiver.' },
  { texte: 'Récupérer 884 charrettes de bouse pour l\'anniversaire de Merlin.' }
];
export const LIGNE_DU_LIT = { texte: 'Déplacer le lit avant de partir en voyage\u2011campagne.', note: 'Elle insiste.' };
const SEUILS = { lit: 75, grincement: 150 };            // secondes passées dans le château ce jour-là
const CLE_TROUVE = 'kaamelott-avent-chambre-passage-trouve';

export const ressources = { textures: ['mur', 'sol', 'bois', 'bois-sombre'] };

// ── Petites textures dessinées ──
function toile(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
function tex(c, rep) {
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
}
const borne = (v) => Math.max(0, Math.min(255, Math.round(v)));

// Fourrure : poils dessinés trait par trait (renard roux tacheté, ou peau sombre)
function texFourrure(base, seed, taches = null) {
  const r = rng(seed), W = 512, H = 256;
  const [c, g] = toile(W, H);
  g.fillStyle = `rgb(${base.join(',')})`; g.fillRect(0, 0, W, H);
  if (taches) for (let i = 0; i < 14; i++) {
    const x = r() * W, y = r() * H, rr = 30 + r() * 50;
    const gr = g.createRadialGradient(x, y, 4, x, y, rr);
    gr.addColorStop(0, `rgba(${taches.join(',')},0.65)`); gr.addColorStop(1, `rgba(${taches.join(',')},0)`);
    g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2);
  }
  for (let i = 0; i < 9000; i++) {
    const x = r() * W, y = r() * H, l = 6 + r() * 14, k = (r() - 0.5) * 80;
    g.strokeStyle = `rgba(${base.map((v) => borne(v + k)).join(',')},0.5)`;
    g.lineWidth = 1 + r() * 1.4;
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + (r() - 0.5) * 6, y + l / 2, x + (r() - 0.5) * 9, y + l); g.stroke();
  }
  return tex(c);
}

// Lin écru : trame fine, plis doux
function texLin(seed = 4) {
  const r = rng(seed), W = 256, H = 256;
  const [c, g] = toile(W, H);
  g.fillStyle = '#ece6da'; g.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += 2) { g.fillStyle = `rgba(120,105,80,${0.03 + r() * 0.04})`; g.fillRect(0, y, W, 1); }
  for (let x = 0; x < W; x += 2) { g.fillStyle = `rgba(120,105,80,${0.02 + r() * 0.03})`; g.fillRect(x, 0, 1, H); }
  for (let i = 0; i < 9; i++) {
    const x = r() * W, w = 10 + r() * 30;
    const gr = g.createLinearGradient(x - w, 0, x + w, 0);
    gr.addColorStop(0, 'rgba(90,75,55,0)'); gr.addColorStop(0.5, 'rgba(90,75,55,0.10)'); gr.addColorStop(1, 'rgba(90,75,55,0)');
    g.fillStyle = gr; g.fillRect(x - w, 0, 2 * w, H);
  }
  return tex(c);
}

// Nappe rouge de la table de chevet (lourde étoffe, galon doré en bas)
function texNappe() {
  const r = rng(29), W = 256, H = 256;
  const [c, g] = toile(W, H);
  g.fillStyle = '#7e1418'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,200,180'},${r() * 0.06})`; g.fillRect(r() * W, r() * H, 2, 2); }
  for (let i = 0; i < 7; i++) {
    const x = (i + 0.5) * (W / 7) + (r() - 0.5) * 10, w = 14;
    const gr = g.createLinearGradient(x - w, 0, x + w, 0);
    gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.5, 'rgba(0,0,0,0.25)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(x - w, H * 0.45, 2 * w, H);
  }
  g.fillStyle = '#b8902f'; g.fillRect(0, H - 14, W, 6);
  return tex(c);
}

// Tapis de laine aux motifs simples (bordure, losanges)
function texTapis() {
  const r = rng(61), W = 512, H = 384;
  const [c, g] = toile(W, H);
  g.fillStyle = '#5a1c16'; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#c09048'; g.lineWidth = 10; g.strokeRect(22, 22, W - 44, H - 44);
  g.strokeStyle = '#1f2c48'; g.lineWidth = 14; g.strokeRect(44, 44, W - 88, H - 88);
  g.fillStyle = '#2a3a5a';
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
    const cx = 120 + i * 92, cy = 120 + j * 72;
    g.beginPath(); g.moveTo(cx, cy - 26); g.lineTo(cx + 34, cy); g.lineTo(cx, cy + 26); g.lineTo(cx - 34, cy); g.closePath(); g.fill();
    g.fillStyle = '#c09048'; g.fillRect(cx - 4, cy - 4, 8, 8); g.fillStyle = '#2a3a5a';
  }
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,230,200'},${r() * 0.08})`; g.fillRect(r() * W, r() * H, 2, 2); }
  return tex(c);
}

// Fenêtre de nuit : petits carreaux sertis de plomb, ciel bleu nuit, lune en haut
function texFenetre() {
  const r = rng(73), W = 256, H = 512;
  const [c, g] = toile(W, H);
  const ciel = g.createLinearGradient(0, 0, 0, H);
  ciel.addColorStop(0, '#30436e'); ciel.addColorStop(1, '#151d33');
  g.fillStyle = ciel; g.fillRect(0, 0, W, H);
  const lune = g.createRadialGradient(170, 110, 4, 170, 110, 70);
  lune.addColorStop(0, '#f4f2e6'); lune.addColorStop(0.25, '#d8dcec'); lune.addColorStop(1, 'rgba(120,140,190,0)');
  g.fillStyle = lune; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.6})`; g.fillRect(r() * W, r() * H * 0.6, 2, 2); }
  for (let j = 0; j < 16; j++) for (let i = 0; i < 8; i++) { g.fillStyle = `rgba(255,255,255,${r() * 0.06})`; g.fillRect(i * 32 + 2, j * 32 + 2, 28, 28); }
  g.strokeStyle = '#121010'; g.lineWidth = 4;
  for (let x = 0; x <= W; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
  for (let y = 0; y <= H; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  g.lineWidth = 14; g.strokeRect(0, 0, W, H);
  return tex(c);
}

// Traces de frottement au sol, là où le lit a déjà été poussé (pieds du lit, du côté est)
function texTraces() {
  const r = rng(91), W = 512, H = 256;
  const [c, g] = toile(W, H);
  g.clearRect(0, 0, W, H);
  for (const yb of [18, H - 22]) {                    // une bande pour les pieds de la tête, une pour ceux du pied
    for (let k = 0; k < 12; k++) {
      const y = yb + (r() - 0.5) * 26;
      g.strokeStyle = `rgba(225,215,195,${0.1 + r() * 0.18})`;
      g.lineWidth = 1 + r() * 2;
      g.beginPath(); g.moveTo(0, y);
      for (let x = 0; x <= W; x += 32) g.lineTo(x, y + (r() - 0.5) * 3);
      g.stroke();
    }
  }
  const gr = g.createLinearGradient(0, 0, W, 0);
  gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.12, 'rgba(0,0,0,1)'); gr.addColorStop(0.8, 'rgba(0,0,0,0.85)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.globalCompositeOperation = 'destination-in'; g.fillStyle = gr; g.fillRect(0, 0, W, H);
  return tex(c);
}

// Feuille couverte d'une écriture serrée (illisible de loin) : la liste du roi
function texFeuille(seed) {
  const r = rng(seed), W = 256, H = 320;
  const [c, g] = toile(W, H);
  const gr = g.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, W);
  gr.addColorStop(0, '#f2e6c6'); gr.addColorStop(1, '#cdb07a');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(70,40,15,0.8)'; g.lineWidth = 2;
  for (let y = 40; y < H - 30; y += 24) {
    let x = 26 + r() * 10;
    const fin = W - 30 - r() * 70;
    while (x < fin) { const l = 8 + r() * 26; g.beginPath(); g.moveTo(x, y + (r() - 0.5) * 2); g.lineTo(x + l, y + (r() - 0.5) * 2); g.stroke(); x += l + 6; }
  }
  return tex(c);
}

export function construireChambreDuRoi({ decor = [], res, moteur }) {
  const groupe = new THREE.Group();
  const flammes = [];
  const add = (m, parent = groupe) => { parent.add(m); return m; };
  const boite = (w, h, d, mat, x, y, z, ry = 0, parent = groupe) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z); m.rotation.y = ry; return add(m, parent);
  };
  const tour = (profil, mat, seg = 18) => new THREE.Mesh(new THREE.LatheGeometry(profil.map(([r, y]) => new THREE.Vector2(r, y)), seg), mat);

  // ── Matériaux : gros blocs de pierre grise, bois très sombre, lin blanc, fer ──
  const pierre = (rx, ry, teinte = 0xa3a09a, relief = 1.6) => res.materiau('mur', rx, ry, { color: teinte, roughness: 0.95, relief });
  const matBoisLit = res.materiau('bois-sombre', 1, 1, { color: 0x3e2a1e, roughness: 0.7 });
  const matPlanches = res.materiau('bois-sombre', 0.35, 1.2, { color: 0x4a3222, roughness: 0.72 });
  // le côté du lit qui luira le jour du passage secret (matériau à part)
  const matCoteLit = res.materiau('bois-sombre', 1.4, 0.4, { color: 0x3e2a1e, roughness: 0.7, emissive: 0xffb850, emissiveIntensity: 0 });
  matCoteLit.emissiveMap = matCoteLit.map;           // la lueur garde le grain du bois
  const matChene = res.materiau('bois-sombre', 1, 1, { color: 0x5a3c28, roughness: 0.75 });
  const matBoisClair = res.materiau('bois', 1, 1, { color: 0x8a6446, roughness: 0.8 });
  const fer = MATERIAUX.FER;
  const or = MATERIAUX.OR;
  const linTex = texLin();
  const matLin = new THREE.MeshStandardMaterial({ map: linTex, color: 0xf2eee6, roughness: 0.9 });
  const matCire = new THREE.MeshStandardMaterial({ color: 0xf0e2c2, roughness: 0.6, emissive: 0x2a1a08 });
  const etain = new THREE.MeshStandardMaterial({ color: 0x7c7b77, metalness: 0.75, roughness: 0.5 });

  // ── Lumières : nuit, bougies, cheminée, clair de lune ──
  add(new THREE.HemisphereLight(0xa9b4cc, 0x1a1512, 0.5));
  // lumière de plateau, douce, sur le lit (comme les plans fixes de la série)
  const plafonnier = add(new THREE.SpotLight(0xffe6cc, 34, 12, 0.72, 0.95, 1.2));
  plafonnier.position.set(XL - 0.6, H - 0.15, 0.3);
  plafonnier.target.position.set(XL + 0.6, 0.7, -P + 1.2); add(plafonnier.target);
  plafonnier.castShadow = true;
  plafonnier.shadow.mapSize.set(1024, 1024);
  plafonnier.shadow.bias = -0.0004; plafonnier.shadow.normalBias = 0.02;
  plafonnier.shadow.camera.near = 1; plafonnier.shadow.camera.far = 12;
  const feu = add(new THREE.PointLight(0xff9448, 30, 12, 1.5));
  feu.position.set(-L + 0.75, 0.85, 0.0);
  feu.castShadow = true;
  feu.shadow.mapSize.set(512, 512);
  feu.shadow.bias = -0.002; feu.shadow.normalBias = 0.03;
  feu.shadow.camera.near = 0.3; feu.shadow.camera.far = 12;
  // la torche au mur, entre la case 11 et la table de chevet : elle éclaire de haut et de côté,
  // pour que la table de chevet qui luit se remarque
  const X_TORCHE = -1.45, Y_TORCHE = 2.05;
  const chevet = add(new THREE.PointLight(0xffa860, 9, 6, 1.5));
  chevet.position.set(X_TORCHE, Y_TORCHE + 0.45, -P + 0.45);
  const lune = add(new THREE.SpotLight(0x9fb4e8, 20, 9, 0.55, 0.8, 1.4));
  lune.position.set(L - 0.2, 3.2, Z_FENETRE);
  lune.target.position.set(L - 1.9, 0, Z_FENETRE + 1.3); add(lune.target);
  const appliques = [];

  const bougie = (x, y, z, h = 0.22, parent = groupe, r = 0.035) => {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 10), matCire); b.position.set(x, y + h / 2, z); add(b, parent);
    const f = creerFlamme(0.2); f.position.set(x, y + h + 0.06, z); add(f, parent); flammes.push(f);
  };

  // ── Sol, murs, plafond ──
  const sol = new THREE.Mesh(new THREE.PlaneGeometry(2 * L, 2 * P), res.materiau('sol', 2 * L / 3.2, 2 * P / 3.2, { color: 0x77706a, roughness: 1, relief: 0.9 }));
  sol.rotation.x = -Math.PI / 2; sol.userData.sol = true; add(sol);
  const mur = (w, x, z, ry) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, H), pierre(w / 3.0, H / 3.0));
    m.position.set(x, H / 2, z); m.rotation.y = ry; m.userData.mur = true; return add(m);
  };
  mur(2 * L, 0, P, Math.PI); mur(2 * P, -L, 0, Math.PI / 2); mur(2 * P, L, 0, -Math.PI / 2);
  // mur nord percé de la petite porte secrète (cachée derrière la tête de lit)
  const wS = 0.45, hS = 1.45;                     // demi-largeur, hauteur des montants (plein cintre au-dessus)
  const formeNord = new THREE.Shape();
  formeNord.moveTo(-L, 0); formeNord.lineTo(L, 0); formeNord.lineTo(L, H); formeNord.lineTo(-L, H); formeNord.closePath();
  const trou = new THREE.Path();
  trou.moveTo(XL - wS, 0.001); trou.lineTo(XL - wS, hS); trou.absarc(XL, hS, wS, Math.PI, 0, true); trou.lineTo(XL + wS, 0.001); trou.closePath();
  formeNord.holes.push(trou);
  const geoNord = new THREE.ShapeGeometry(formeNord, 20);
  { const uv = geoNord.attributes.uv, pos = geoNord.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) + L) / (2 * L), pos.getY(i) / H); }
  const murNord = new THREE.Mesh(geoNord, pierre(2 * L / 3.0, H / 3.0));
  murNord.position.set(0, 0, -P); murNord.userData.mur = true; add(murNord);

  const plafond = new THREE.Mesh(new THREE.PlaneGeometry(2 * L, 2 * P), res.materiau('bois-sombre', 4, 3, { color: 0x2c2019 }));
  plafond.rotation.x = Math.PI / 2; plafond.position.y = H; plafond.userData.mur = true; add(plafond);
  const matPoutre = res.materiau('bois', 4, 1, { color: 0x45301f });
  for (let z = -P + 1.1; z < P; z += 2.2) boite(2 * L, 0.42, 0.34, matPoutre, 0, H - 0.21, z);
  const matPlinthe = pierre(4, 0.12, 0x8a847c, 1.2);
  boite(2 * L, 0.2, 0.1, matPlinthe, 0, 0.1, P - 0.05);
  boite(0.1, 0.2, 2 * P, matPlinthe, L - 0.05, 0.1, 0);

  // ── Le grand lit (tout ce qui glisse avec lui est dans ce groupe) ──
  const lit = new THREE.Group(); lit.position.set(XL, 0, 0); add(lit);
  const lW = 2.1, zTete = -P + 0.06, zPied = -P + 2.36, yMatelas = 0.66;
  const zMilieu = (zTete + zPied) / 2;
  const mLit = (w, h, d, mat, x, y, z) => boite(w, h, d, mat, x, y, z, 0, lit);
  // caisson du lit jusqu'au sol, côtés et pied (le côté est et le pied pourront luire)
  mLit(lW - 0.1, 0.46, zPied - zTete - 0.12, matBoisLit, 0, 0.26, zMilieu + 0.04);
  mLit(0.08, 0.5, zPied - zTete - 0.1, matBoisLit, -lW / 2 + 0.04, 0.28, zMilieu + 0.05);
  mLit(0.08, 0.5, zPied - zTete - 0.1, matCoteLit, lW / 2 - 0.04, 0.28, zMilieu + 0.05);
  // poteaux : hauts à la tête (avec pommeaux), plus courts au pied
  for (const sx of [-1, 1]) {
    mLit(0.13, 2.2, 0.13, matBoisLit, sx * (lW / 2 - 0.02), 1.1, zTete + 0.07);
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 8), matBoisLit); pom.position.set(sx * (lW / 2 - 0.02), 2.27, zTete + 0.07); add(pom, lit);
    mLit(0.13, 0.86, 0.13, sx > 0 ? matCoteLit : matBoisLit, sx * (lW / 2 - 0.02), 0.43, zPied - 0.06);
    const pp = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 8), matBoisLit); pp.position.set(sx * (lW / 2 - 0.02), 0.9, zPied - 0.06); add(pp, lit);
  }
  // tête de lit en planches verticales (assez haute pour cacher la petite porte)
  {
    const geos = [], n = 7, wP = (lW - 0.3) / n;
    for (let k = 0; k < n; k++) {
      const g = new THREE.BoxGeometry(wP - 0.012, 1.62, 0.07);
      g.translate(-lW / 2 + 0.15 + wP * (k + 0.5), 0.5 + 0.81, zTete + 0.06);
      geos.push(g);
    }
    add(new THREE.Mesh(mergeGeometries(geos), matPlanches), lit);
    mLit(lW - 0.1, 0.13, 0.12, matBoisLit, 0, 2.12, zTete + 0.07);
    mLit(lW - 0.1, 0.09, 0.1, matBoisLit, 0, 0.98, zTete + 0.1);
  }
  // pied de lit : panneau bas
  mLit(lW - 0.2, 0.24, 0.07, matBoisLit, 0, 0.6, zPied - 0.06);
  mLit(lW - 0.1, 0.07, 0.11, matBoisLit, 0, 0.74, zPied - 0.06);
  // matelas, draps et gros oreillers
  mLit(lW - 0.2, 0.16, zPied - zTete - 0.22, matLin, 0, yMatelas - 0.08, zMilieu + 0.02);
  for (const sx of [-1, 1]) {
    const o = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 12), matLin);
    o.scale.set(0.82, 0.36, 0.3); o.rotation.x = -0.5; o.position.set(sx * 0.45, yMatelas + 0.2, zTete + 0.33); add(o, lit);
    const o2 = new THREE.Mesh(new THREE.SphereGeometry(0.5, 18, 10), matLin);
    o2.scale.set(0.78, 0.28, 0.24); o2.rotation.x = -0.25; o2.position.set(sx * 0.45, yMatelas + 0.08, zTete + 0.42); add(o2, lit);
  }
  // drap de dessus remonté sur les jambes, avec son revers
  const zDrap = zTete + 0.85;
  mLit(lW - 0.12, 0.2, zPied - zDrap - 0.12, matLin, 0, yMatelas + 0.04, (zDrap + zPied) / 2 - 0.06);
  { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, lW - 0.1, 12), matLin); r.rotation.z = Math.PI / 2; r.position.set(0, yMatelas + 0.13, zDrap + 0.02); add(r, lit); }
  // fourrures : renard roux en travers des jambes, peau sombre pliée au pied, qui retombe sur le panneau
  const matRenard = new THREE.MeshStandardMaterial({ map: texFourrure([168, 82, 34], 5, [70, 30, 12]), roughness: 1 });
  const matPeauSombre = new THREE.MeshStandardMaterial({ map: texFourrure([58, 42, 32], 12), roughness: 1 });
  {
    const f = new THREE.Mesh(new THREE.BoxGeometry(lW + 0.02, 0.06, 0.62), matRenard);
    f.position.set(0, yMatelas + 0.165, zDrap + 0.8); f.rotation.x = 0.03; f.rotation.y = -0.03; add(f, lit);
    for (const sx of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.34, 0.6), matRenard); b.position.set(sx * (lW / 2 + 0.03), yMatelas, zDrap + 0.8); add(b, lit); }
    const p = new THREE.Mesh(new THREE.BoxGeometry(lW - 0.3, 0.07, 0.34), matPeauSombre);
    p.position.set(0.12, yMatelas + 0.17, zPied - 0.3); p.rotation.y = 0.06; add(p, lit);
  }
  // le roi (à gauche quand on regarde le lit) qui lit un parchemin ; la reine, bras croisés, qui le regarde
  const personnes = [];
  const coucher = (x, o) => {
    const p = creerConvive(o); p.groupe.position.set(x, 0, zTete + 0.8); p.groupe.rotation.y = Math.PI;
    add(p.groupe, lit); personnes.push(p); return p;
  };
  const roi = coucher(-0.47, {
    robe: 0x3a4660, garniture: 0x2e384e, peau: 0xd6a482, cheveux: 0x2e1d12, coiffure: 'court', barbe: 'courte',
    jupe: true, gauche: 'table', droit: 'table', penche: 0.26, assise: 0.66, phase: 0.8, regard: 0.25
  });
  coucher(0.47, {
    robe: 0xeee8dc, garniture: 0xe2dccd, peau: 0xe2b79a, cheveux: 0x5a3018, coiffure: 'long',
    jupe: true, carrure: 0.92, gauche: 'croise', droit: 'croise', penche: 0.3, assise: 0.66, phase: 2.6, regard: -0.75
  });
  // le parchemin que lit le roi, tenu à deux mains
  {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.26), new THREE.MeshStandardMaterial({ map: texFeuille(3), roughness: 0.9, side: THREE.DoubleSide }));
    m.position.set(0, 0.66 + 0.4, -0.6); m.rotation.x = Math.PI / 2 + 0.75; m.rotation.y = Math.PI;
    roi.groupe.add(m);
  }
  // halo doux sur le côté du lit, le jour du passage secret
  const haloLit = creerFlamme(1.6);
  haloLit.material.opacity = 0; haloLit.userData.ignorerOmbre = true;
  haloLit.position.set(lW / 2 + 0.1, 0.55, zMilieu + 0.2); haloLit.scale.set(1.2, 1.4, 1); add(haloLit, lit);
  const toucherLit = { type: 'objet', toucher: () => toucherLeLit() };
  lit.traverse((o) => { if (o.isMesh) o.userData.action = toucherLit; });

  // ── Table de chevet (côté du roi) : nappe rouge, couronne, la liste du roi, plume et encrier ──
  const tc = new THREE.Group(); tc.position.set(XL - 1.5, 0, -P + 0.78); add(tc);
  const yTc = 0.68;
  boite(0.56, 0.04, 0.5, matChene, 0, yTc, 0, 0, tc);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) boite(0.05, yTc, 0.05, matChene, sx * 0.23, yTc / 2, sz * 0.2, 0, tc);
  const texN = texNappe();
  const matNappe = new THREE.MeshStandardMaterial({ map: texN, roughness: 0.95, emissive: 0xffa060, emissiveMap: texN, emissiveIntensity: 0 });
  boite(0.62, 0.012, 0.56, matNappe, 0, yTc + 0.026, 0, 0, tc);
  for (const [w, d, x, z, ry] of [[0.62, 0.012, 0, 0.28, 0], [0.62, 0.012, 0, -0.28, 0], [0.56, 0.012, 0.31, 0, Math.PI / 2], [0.56, 0.012, -0.31, 0, Math.PI / 2]]) {
    const n = boite(w, 0.3, d, matNappe, x, yTc - 0.12, z, ry, tc); n.rotation.y = ry;
  }
  // couronne posée pour la nuit
  {
    const c = new THREE.Group(); c.position.set(0.14, yTc + 0.035, -0.1); c.rotation.z = 0.05;
    const anneau = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.08, 0.04, 22, 1, true), or); anneau.position.y = 0.02; c.add(anneau);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      const fl = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.05, 4), or); fl.position.set(Math.sin(a) * 0.083, 0.06, Math.cos(a) * 0.083); c.add(fl);
      const pe = new THREE.Mesh(new THREE.SphereGeometry(0.01, 6, 4), or); pe.position.set(Math.sin(a) * 0.083, 0.09, Math.cos(a) * 0.083); c.add(pe);
    }
    tc.add(c);
  }
  // la liste du roi : une feuille posée à plat, la plume dans l'encrier
  const texL = texFeuille(8);
  const matListe = new THREE.MeshStandardMaterial({ map: texL, roughness: 0.9, emissive: 0xffd080, emissiveMap: texL, emissiveIntensity: 0 });
  const liste = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.25), matListe);
  liste.rotation.x = -Math.PI / 2; liste.rotation.z = 0.25; liste.position.set(0.06, yTc + 0.036, 0.12); tc.add(liste);
  {
    const encrier = tour([[0, 0], [0.035, 0], [0.04, 0.03], [0.03, 0.05], [0.015, 0.055], [0.018, 0.062], [0, 0.06]], new THREE.MeshStandardMaterial({ color: 0x1c1a18, roughness: 0.3 }), 14);
    encrier.position.set(0.2, yTc + 0.035, 0.14); tc.add(encrier);
    const plume = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.26, 6), new THREE.MeshStandardMaterial({ color: 0xe8e2d4, roughness: 0.8 }));
    plume.scale.z = 0.25; plume.position.set(0.17, yTc + 0.17, 0.12); plume.rotation.z = 0.45; tc.add(plume);
  }
  // halo doré au-dessus de la table : elle luit tous les jours, pour qu'on ait envie de la toucher
  // (un petit sur la table, un grand plus haut, qu'on aperçoit par-dessus le lit depuis l'entrée)
  const haloTable = creerFlamme(1.1);
  haloTable.material.opacity = 0; haloTable.position.set(0, yTc + 0.1, 0.05); haloTable.scale.set(1.2, 0.7, 1); tc.add(haloTable);
  const haloHaut = creerFlamme(2.2);
  haloHaut.material.opacity = 0; haloHaut.position.set(0, yTc + 0.55, 0.05); haloHaut.scale.set(1.0, 1.25, 1); tc.add(haloHaut);
  // toute la table se touche (plus une zone invisible un peu plus grande, pour le doigt sur un téléphone)
  const zoneListe = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.95, 0.7), new THREE.MeshBasicMaterial());
  zoneListe.visible = false; zoneListe.position.set(0, 0.48, 0.03); tc.add(zoneListe);
  const toucherListe = { type: 'objet', toucher: () => lireLaListe() };
  tc.traverse((o) => { if (o.isMesh) o.userData.action = toucherListe; });

  // ── Applique au-dessus du lit (côté de la reine) ──
  const applique = (x, y, z, ry, portee = 6) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry;
    boite(0.07, 0.5, 0.03, fer, 0, 0, 0.015, 0, g);
    boite(0.04, 0.04, 0.28, fer, 0, -0.12, 0.15, 0, g);
    const plat = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.1, 0.03, 16), fer); plat.position.set(0, -0.1, 0.3); g.add(plat);
    for (const [dx, dz, h] of [[-0.07, 0, 0.18], [0.07, 0, 0.23]]) bougie(dx, -0.085, 0.3 + dz, h, g, 0.024);
    add(g);
    const l = add(new THREE.PointLight(0xffcf98, 7, portee, 1.5));
    l.position.set(x + Math.sin(ry) * 0.55, y + 0.4, z + Math.cos(ry) * 0.55); appliques.push(l);
  };
  applique(L, 2.5, -0.4, -Math.PI / 2, 5);

  // ── Torche au mur nord, entre la case 11 et la table de chevet ──
  {
    const g = new THREE.Group(); g.position.set(X_TORCHE, Y_TORCHE, -P); add(g);
    boite(0.1, 0.32, 0.03, fer, 0, 0, 0.015, 0, g);                       // platine
    boite(0.05, 0.05, 0.26, fer, 0, -0.05, 0.15, 0, g);                    // bras
    const bague = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.012, 6, 14), fer);
    bague.rotation.x = Math.PI / 2 - 0.35; bague.position.set(0, -0.03, 0.27); g.add(bague);
    const manche = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.026, 0.55, 8), new THREE.MeshStandardMaterial({ color: 0x3e2614, roughness: 0.9 }));
    manche.rotation.x = 0.35; manche.position.set(0, 0.05, 0.3); g.add(manche);
    const tete = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.045, 0.12, 10), new THREE.MeshStandardMaterial({ color: 0x241a12, roughness: 1 }));
    tete.rotation.x = 0.35; tete.position.set(0, 0.32, 0.4); g.add(tete);
    for (const [s0, dy] of [[0.75, 0.5], [0.45, 0.62]]) { const f = creerFlamme(s0); f.position.set(0, dy, 0.44); g.add(f); flammes.push(f); }
  }

  // ── Cheminée (mur ouest) ──
  const ch = new THREE.Group(); ch.position.set(-L, 0, 0.0); ch.rotation.y = Math.PI / 2; add(ch);
  const matJambage = pierre(0.2, 0.6, 0xb5ada1);
  for (const sx of [-1, 1]) {
    boite(0.42, 1.7, 0.7, matJambage, sx * 1.1, 0.85, 0.35, 0, ch);
    boite(0.52, 0.14, 0.8, matJambage, sx * 1.1, 1.7, 0.4, 0, ch);
  }
  const fondFoyer = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.75), new THREE.MeshStandardMaterial({ color: 0x150d08, roughness: 1 }));
  fondFoyer.position.set(0, 0.875, 0.02); add(fondFoyer, ch);
  boite(2.7, 0.36, 0.85, pierre(1, 0.15, 0xbdb4a6), 0, 1.95, 0.42, 0, ch);
  const profilHotte = new THREE.Shape();
  profilHotte.moveTo(0, 0); profilHotte.lineTo(0.84, 0); profilHotte.lineTo(0.42, H - 2.13); profilHotte.lineTo(0, H - 2.13); profilHotte.closePath();
  const geoHotte = new THREE.ExtrudeGeometry(profilHotte, { depth: 2.5, bevelEnabled: false });
  geoHotte.rotateY(-Math.PI / 2); geoHotte.translate(1.25, 2.13, 0);
  add(new THREE.Mesh(geoHotte, pierre(0.8, 0.8, 0xc9c0b2)), ch);
  boite(2.9, 0.09, 0.96, pierre(1, 0.1, 0x9a9287), 0, 2.17, 0.48, 0, ch);
  boite(2.4, 0.07, 1.2, pierre(1, 0.45, 0x7e766c), 0, 0.035, 0.72, 0, ch);
  for (const dx of [-0.32, 0, 0.32]) {
    const buche = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.8, 8), matChene);
    buche.rotation.z = Math.PI / 2; buche.rotation.y = dx * 0.6; buche.position.set(dx * 0.3, 0.17 + Math.abs(dx) * 0.05, 0.5); add(buche, ch);
  }
  for (const sx of [-0.55, 0.55]) boite(0.045, 0.4, 0.5, fer, sx, 0.22, 0.5, 0, ch);
  for (const [dx, s, y] of [[0, 0.9, 0.45], [-0.32, 0.65, 0.38], [0.32, 0.7, 0.38], [0.1, 0.45, 0.72]]) {
    const f = creerFlamme(s); f.position.set(dx, y, 0.5); add(f, ch); flammes.push(f);
  }
  for (const [x, h] of [[-1.05, 0.2], [1.0, 0.26]]) bougie(x, 2.22, 0.75, h, ch);
  { const p = tour([[0, 0], [0.06, 0], [0.075, 0.08], [0.06, 0.17], [0.04, 0.2], [0.045, 0.22], [0, 0.2]], new THREE.MeshStandardMaterial({ color: 0x6e4c34, roughness: 0.55 })); p.position.set(-0.6, 2.22, 0.7); add(p, ch); }

  // ── Fenêtre et clair de lune (mur est) ──
  {
    const w = 0.92, h = 1.7, y0 = 1.45, z = Z_FENETRE;
    const forme = new THREE.Shape();
    forme.moveTo(-w / 2, 0); forme.lineTo(w / 2, 0); forme.lineTo(w / 2, h); forme.absarc(0, h, w / 2, 0, Math.PI, false); forme.closePath();
    const geo = new THREE.ShapeGeometry(forme, 16);
    { const uv = geo.attributes.uv, pos = geo.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) + w / 2) / w, pos.getY(i) / (h + w / 2)); }
    const vitre = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: texFenetre(), color: 0xb8c0d8 }));
    vitre.position.set(L - 0.02, y0, z); vitre.rotation.y = -Math.PI / 2; add(vitre);
    const cadre = new THREE.Shape();
    cadre.moveTo(-w / 2 - 0.2, -0.1); cadre.lineTo(w / 2 + 0.2, -0.1); cadre.lineTo(w / 2 + 0.2, h); cadre.absarc(0, h, w / 2 + 0.2, 0, Math.PI, false); cadre.closePath();
    cadre.holes.push(forme);
    const ebr = new THREE.Mesh(new THREE.ExtrudeGeometry(cadre, { depth: 0.22, bevelEnabled: false, curveSegments: 16 }), pierre(1 / 1.5, 1 / 1.5, 0xb4ada2));
    ebr.position.set(L - 0.22, y0, z); ebr.rotation.y = -Math.PI / 2; add(ebr);
    boite(0.36, 0.1, w + 0.5, pierre(1, 0.1, 0xb4ada2), L - 0.16, y0 - 0.05, z);
  }

  // ── Armoire (mur sud), coffre (mur est), tapis ──
  {
    const a = new THREE.Group(); a.position.set(-1.7, 0, P - 0.3); a.rotation.y = Math.PI; add(a);
    boite(1.35, 2.1, 0.55, matChene, 0, 1.15, 0, 0, a);
    boite(1.45, 0.1, 0.62, matChene, 0, 2.25, 0, 0, a);
    boite(1.45, 0.1, 0.6, matChene, 0, 0.05, 0, 0, a);
    const matPanneau = res.materiau('bois-sombre', 0.4, 1, { color: 0x3a281c });
    for (const sx of [-1, 1]) {
      boite(0.58, 1.75, 0.03, matPanneau, sx * 0.32, 1.17, 0.28, 0, a);
      for (const y of [0.55, 1.75]) boite(0.32, 0.05, 0.02, fer, sx * 0.5, y, 0.3, 0, a);
      const anneau = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.008, 6, 12), fer); anneau.position.set(sx * 0.07, 1.2, 0.31); a.add(anneau);
    }
  }
  {
    const c = new THREE.Group(); c.position.set(L - 0.38, 0, 2.45); c.rotation.y = -Math.PI / 2; add(c);
    boite(1.15, 0.5, 0.55, matChene, 0, 0.3, 0, 0, c);
    const couv = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.17, 16, 1, false, -Math.PI / 2, Math.PI), matChene);
    couv.rotation.z = Math.PI / 2; couv.scale.set(1, 1, 0.98); couv.position.set(0, 0.55, 0); c.add(couv);
    for (const x of [-0.45, 0, 0.45]) {
      boite(0.06, 0.52, 0.57, fer, x, 0.3, 0, 0, c);
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.06, 16, 1, true, -Math.PI / 2, Math.PI), fer); b.rotation.z = Math.PI / 2; b.position.set(x, 0.55, 0); c.add(b);
    }
    for (const y of [0.08, 0.1]) boite(0.1, 0.1, 0.02, fer, 0, 0.45 + y, 0.29, 0, c);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) boite(0.08, 0.06, 0.08, matChene, sx * 0.52, 0.03, sz * 0.22, 0, c);
  }
  {
    const t = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.9), new THREE.MeshStandardMaterial({ map: texTapis(), roughness: 1 }));
    t.rotation.x = -Math.PI / 2; t.position.set(XL - 0.25, 0.006, -0.12); add(t);
    t.userData.sol = true;
  }
  // traces de frottement au sol, le long du mur, du côté où le lit glisse (visibles le jour du passage)
  const matTraces = new THREE.MeshStandardMaterial({ map: texTraces(), transparent: true, depthWrite: false, roughness: 1, opacity: 0 });
  const traces = new THREE.Mesh(new THREE.PlaneGeometry(GLISSE + 0.3, zPied - zTete), matTraces);
  traces.rotation.x = -Math.PI / 2; traces.position.set(XL + lW / 2 + (GLISSE + 0.3) / 2 - 0.25, 0.004, (zTete + zPied) / 2);
  traces.userData.ignorerOmbre = true; traces.renderOrder = 1; add(traces);

  // ── Le Discobole (coin sud-ouest), sur son socle de pierre ──
  {
    const statue = creerDiscobole();
    const g = new THREE.Group(); g.position.set(-3.22, 0, 2.62); g.rotation.y = 2.25; add(g);
    const matSocle = pierre(0.22, 0.22, 0xb9b2a6, 0.8);
    boite(0.9, 0.12, 0.62, matSocle, 0, 0.06, 0, 0, g);
    boite(0.78, 0.62, 0.5, matSocle, 0, 0.43, 0, 0, g);
    boite(0.9, 0.1, 0.62, matSocle, 0, 0.79, 0, 0, g);
    statue.position.y = 0.84; g.add(statue);
  }

  // ── Les trois cases ──
  const cases = {};
  for (const [jour, x, z, ry] of [[11, -2.6, -P, 0], [12, 0.35, P, Math.PI], [13, L, 0.85, -Math.PI / 2]]) {
    const c = creerCase(jour, x, z, ry);
    add(c.groupe);
    cases[jour] = c;
  }

  // ── Porte de l'escalier (retour vers la salle à manger), mur sud côté est ──
  const porteRetour = creerPorte(2.6, P, Math.PI, '', 'retour');
  add(porteRetour.groupe);

  // ── Passage secret : petite porte derrière la tête de lit, puis escalier qui descend vers la salle du trône ──
  const passage = construirePassage({ res, add, flammes });
  const pivotPorte = new THREE.Group(); pivotPorte.position.set(XL + wS, 0, -P - 0.03); add(pivotPorte);
  {
    const matPetitePorte = res.materiau('bois-sombre', 0.5, 1, { color: 0x3a281a, roughness: 0.85, side: THREE.DoubleSide });
    const b = new THREE.Mesh(new THREE.BoxGeometry(2 * wS, hS, 0.05), matPetitePorte); b.position.set(-wS, hS / 2, 0); pivotPorte.add(b);
    const h = new THREE.Mesh(new THREE.CylinderGeometry(wS, wS, 0.05, 16, 1, false, -Math.PI / 2, Math.PI), matPetitePorte);
    h.rotation.x = -Math.PI / 2; h.position.set(-wS, hS, 0); pivotPorte.add(h);
    for (const y of [0.35, 1.2]) { const pf = new THREE.Mesh(new THREE.BoxGeometry(2 * wS - 0.1, 0.05, 0.02), fer); pf.position.set(-wS, y, 0.035); pivotPorte.add(pf); }
  }
  const obstaclesLit = [{ x: XL - 0.5, z: -P + 1.05, r: 1.2 }, { x: XL + 0.5, z: -P + 1.05, r: 1.2 }];
  const porte = {
    // repère pour le moteur (retour depuis la salle du trône sans animation) : devant le lit, regard vers la salle
    groupe: (() => { const m = new THREE.Group(); m.position.set(XL, 0, -P + 1.4); return m; })(),
    ouverture: 0, cible: 0, _cible: 0, _depart: 0, _t0: 0,
    arret: { x: XL - 0.3, z: 0.55, yaw: -0.05, pitch: -0.07 },
    traversee: { x: XL, z: -P - 0.8, yaw: 0, pitch: 0 },
    parcours: { points: passage.points(XL - 0.3, 0.55), duree: 8 },
    delaiOuverture: 2900,                       // le lit glisse, puis la petite porte s'ouvre, puis on y va
    // réglé sur l'horloge réelle (et non sur les images) : le moteur lance la descente au bout de delaiOuverture,
    // même sur un appareil lent le lit doit avoir fini de glisser à ce moment-là
    animer() {
      const maintenant = performance.now() / 1000;
      if (this.cible !== this._cible) { this._cible = this.cible; this._depart = this.ouverture; this._t0 = maintenant; }
      const ouvre = this.cible > this._depart, d = (maintenant - this._t0) / (ouvre ? 2.8 : 2.2);
      this.ouverture = ouvre ? Math.min(this.cible, this._depart + d) : Math.max(this.cible, this._depart - d);
    }
  };
  const lisse = (k) => k * k * (3 - 2 * k);
  const pos01 = (v) => Math.max(0, Math.min(1, v));

  // ── Énigme : état du jour, indices, toucher ──
  let trouve = false;
  try { trouve = !!localStorage.getItem(CLE_TROUVE); } catch { /* stockage indisponible */ }
  const passageOuvert = () => !!porte.jour && moteur?.estOuverte(porte.jour);
  let secousse = 0, prochaineSecousse = 4;

  function toucherLeLit() {
    if (!passageOuvert()) { moteur?.toast('Chut ! Le roi lit.'); secousse = Math.max(secousse, 0.25); return; }
    trouve = true;
    try { localStorage.setItem(CLE_TROUVE, '1'); } catch { /* rien */ }
    moteur?.passer();
  }
  function lireLaListe() {
    const lignes = [...LISTE, ...(passageOuvert() ? [{ ...LIGNE_DU_LIT, ajout: true }] : [])];
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const html = `<h3>Choses à faire</h3><p class="de">— de la main du roi</p><ul>${lignes.map((l) => {
      const t = l.barre ? `<del>${esc(l.texte)}</del>` : esc(l.texte);
      return `<li${l.ajout ? ' class="ajout"' : ''}>${t}${l.note ? `<span class="note">${esc(l.note)}</span>` : ''}</li>`;
    }).join('')}</ul>`;
    moteur?.allerA({ x: tc.position.x + 0.3, z: tc.position.z + 1.35, yaw: 0.15, pitch: -0.62 }, () => moteur.lire(html, { bouton: 'Reposer le parchemin' }));
  }

  // poussière qui tombe du haut du mur, derrière la tête de lit, quand le lit tremble
  const nP = 40, posP = new Float32Array(nP * 3), vieP = new Float32Array(nP).fill(9);
  const geoP = new THREE.BufferGeometry(); geoP.setAttribute('position', new THREE.BufferAttribute(posP, 3));
  const poussiereLit = new THREE.Points(geoP, new THREE.PointsMaterial({ color: 0xd8cdb8, size: 0.03, transparent: true, opacity: 0.8, depthWrite: false }));
  poussiereLit.userData.ignorerOmbre = true; poussiereLit.frustumCulled = false; add(poussiereLit);
  const lacherPoussiere = () => {
    const r = Math.random;
    for (let i = 0; i < nP; i++) { posP[i * 3] = XL + (r() - 0.5) * 1.6; posP[i * 3 + 1] = 2.3 + r() * 0.5; posP[i * 3 + 2] = -P + 0.05 + r() * 0.12; vieP[i] = -r() * 0.8; }
  };

  // ── Parchemins de décor ──
  const emplacements = [[-L, 1.9, -2.3, Math.PI / 2]];
  decor.slice(0, emplacements.length).forEach((d, i) => {
    const [x, y, z, ry] = emplacements[i];
    add(creerParchemin(x, y, z, ry, d.replique, d.personnage));
  });

  // ── Braises et poussière ──
  const braises = creerBraises(0, 0.45, 0, 45);
  braises.objet.rotation.y = Math.PI / 2; braises.objet.position.set(-L + 0.55, 0, 0.0);
  add(braises.objet);
  const poussiere = creerPoussiere({ minX: -L + 1, maxX: L - 1, minY: 0.4, maxY: H - 1, minZ: -P + 1, maxZ: P - 1 }, 160);
  add(poussiere.objet);

  // ── Ombres ──
  groupe.traverse((o) => {
    if (!o.isMesh || o.userData.ignorerOmbre) return;
    o.receiveShadow = true;
    const basique = [].concat(o.material).every((m) => m.isMeshBasicMaterial);
    o.castShadow = !o.userData.mur && !o.userData.sol && !basique && o !== plafond;
  });
  passage.groupe.traverse((o) => { if (o.isMesh) o.castShadow = false; });
  sol.castShadow = false;

  let tPrec = 0;
  return {
    groupe, cases, porte, porteRetour, sol,
    entree: { x: 2.5, z: 1.4, yaw: 0.55, pitch: -0.03 },
    depart: { x: 1.9, z: 1.6, yaw: 0.42, pitch: -0.04 },
    lumieresOmbre: { fortes: [feu], legeres: [plafonnier] },
    limites: { minX: -L + 0.7, maxX: L - 0.7, minZ: -P + 0.7, maxZ: P - 0.7 },
    obstacles: [
      ...obstaclesLit,
      { x: XL - 1.5, z: -P + 0.78, r: 0.55 },     // table de chevet
      { x: -L + 0.5, z: 0.0, r: 1.3 },            // cheminée
      { x: -1.7, z: P - 0.3, r: 0.85 },           // armoire
      { x: L - 0.38, z: 2.45, r: 0.7 },           // coffre
      { x: -3.22, z: 2.62, r: 0.85 }              // Discobole
    ],
    brouillard: 0x08080a,
    animer(t) {
      const dt = Math.min(0.05, Math.max(0, t - tPrec)); tPrec = t;
      vaciller(flammes, t);
      braises.animer(dt, t);
      poussiere.animer(dt, t);
      feu.intensity = 30 + 6 * Math.sin(t * 11.7) + 4 * Math.sin(t * 5.3);
      chevet.intensity = 9 + 1.2 * Math.sin(t * 10.3) + 0.8 * Math.sin(t * 23.7);
      appliques.forEach((l, i) => { l.intensity = 7 + 1 * Math.sin(t * (9 + i) + i * 2) + 0.6 * Math.sin(t * 21 + i); });
      passage.animer(t);
      for (const p of personnes) p.animer(t);

      // le lit glisse, puis la petite porte s'ouvre (et l'inverse en refermant)
      const o = porte.ouverture;
      const dx = GLISSE * lisse(pos01(o / 0.72));
      const bouge = o > 0.001 && o < 0.72;
      lit.position.x = XL + dx + (bouge ? Math.sin(t * 47) * 0.006 : 0);
      pivotPorte.rotation.y = -1.45 * lisse(pos01((o - 0.72) / 0.28));
      obstaclesLit[0].x = XL - 0.5 + dx; obstaclesLit[1].x = XL + 0.5 + dx;

      // indices, le jour du passage secret
      const actif = passageOuvert();
      const cherche = actif && !trouve;
      const cumul = moteur?.tempsDuJour?.() || 0;
      const pulse = 0.5 + 0.5 * Math.sin(t * 2.6);
      // la table de chevet luit tous les jours (on peut la toucher)
      const lent = 0.5 + 0.5 * Math.sin(t * 2.2);
      matNappe.emissiveIntensity = 0.45 + 0.6 * lent;
      matListe.emissiveIntensity = 1.0 + 0.9 * lent;
      haloTable.material.opacity = 0.45 + 0.35 * lent;
      haloHaut.material.opacity = 0.2 + 0.2 * lent;
      // le lit ne luit que si l'on cherche depuis un moment
      const luitLit = cherche && cumul > SEUILS.lit;
      const fort = cherche && cumul > SEUILS.grincement ? 1.6 : 1;
      matCoteLit.emissiveIntensity = luitLit ? (0.18 + 0.4 * pulse) * fort : 0;
      haloLit.material.opacity = luitLit ? (0.06 + 0.1 * pulse) * fort : 0;
      matTraces.opacity += ((actif ? 0.85 : 0) - matTraces.opacity) * Math.min(1, dt * 2);
      // grincement : le lit tremble un instant, un peu de poussière tombe du mur
      if (cherche && cumul > SEUILS.grincement && o < 0.01) {
        prochaineSecousse -= dt;
        if (prochaineSecousse <= 0) { prochaineSecousse = 11 + Math.random() * 5; secousse = 0.7; lacherPoussiere(); }
      }
      if (secousse > 0) {
        secousse = Math.max(0, secousse - dt);
        lit.position.x += Math.sin(t * 61) * 0.012 * Math.min(1, secousse * 3);
        lit.rotation.y = Math.sin(t * 43) * 0.004 * Math.min(1, secousse * 3);
      } else lit.rotation.y = 0;
      for (let i = 0; i < nP; i++) {
        if (vieP[i] > 3) continue;
        vieP[i] += dt;
        if (vieP[i] < 0) { posP[i * 3 + 1] = 9; continue; }
        posP[i * 3 + 1] = Math.max(0.01, posP[i * 3 + 1] - dt * (0.5 + vieP[i] * 0.6));
        posP[i * 3] += Math.sin(t * 2 + i) * dt * 0.05;
        if (vieP[i] > 3) posP[i * 3 + 1] = -5;
      }
      geoP.attributes.position.needsUpdate = true;
    }
  };
}

// ── Le passage secret : un court couloir dans l'épaisseur du mur, puis un escalier droit et étroit
//    qui descend jusqu'à une petite arcade fermée par deux bannières rouges, vues de dos,
//    éclairées par la salle du trône qui est juste derrière ──
function construirePassage({ res, add, flammes }) {
  const g = new THREE.Group(); add(g);
  const x0 = XL, demi = 0.55, zMur = -P;
  const lCouloir = 1.0, nMarches = 14, giron = 0.3, hauteur = 0.2;
  const zEsc = zMur - lCouloir, zPalier = zEsc - nMarches * giron, zArc = zPalier - 1.7, zFond = zArc - 1.0, yPalier = -nMarches * hauteur;
  const matPierre = (rx, ry) => res.materiau('mur', rx, ry, { color: 0x8e8981, roughness: 0.95, relief: 1.6 });
  const matMarche = res.materiau('sol', 1 / 1.6, 1 / 1.6, { color: 0x8f877c, roughness: 1, relief: 0.9 });
  const yBas = yPalier - 0.2, yHaut = 2.2, longueur = zMur - zFond;
  for (const sx of [-1, 1]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(longueur, yHaut - yBas), matPierre(longueur / 2.6, (yHaut - yBas) / 2.6));
    m.position.set(x0 + sx * demi, (yHaut + yBas) / 2, (zMur + zFond) / 2); m.rotation.y = -sx * Math.PI / 2; g.add(m);
  }
  const fond = new THREE.Mesh(new THREE.PlaneGeometry(2 * demi, yHaut - yBas), new THREE.MeshBasicMaterial({ color: 0x0c0705 }));
  fond.position.set(x0, (yHaut + yBas) / 2, zFond); g.add(fond);
  // sol du couloir, marches, palier (une seule géométrie)
  const geos = [];
  const dalle = (z1, z2, yTop, ep = 0.3) => { const b = new THREE.BoxGeometry(2 * demi, ep, z1 - z2); b.translate(x0, yTop - ep / 2, (z1 + z2) / 2); geos.push(b); };
  dalle(zMur + 0.02, zEsc, 0.0);
  for (let k = 0; k < nMarches; k++) dalle(zEsc - k * giron, zEsc - (k + 1) * giron - 0.02, -(k + 1) * hauteur, hauteur + 0.05);
  dalle(zPalier, zFond, yPalier, 0.3);
  g.add(new THREE.Mesh(mergeGeometries(geos), matMarche));
  // plafond : plat sur le couloir, en pente au-dessus de l'escalier, plat au-dessus du palier
  const matPlafond = matPierre(0.6, 1.2);
  const plat = (z1, z2, y) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * demi, z1 - z2), matPlafond); m.rotation.x = Math.PI / 2; m.position.set(x0, y, (z1 + z2) / 2); g.add(m); };
  plat(zMur, zEsc, 2.05);
  const pente = new THREE.Mesh(new THREE.PlaneGeometry(2 * demi, Math.hypot(zEsc - zPalier, 2.05 - (yPalier + 2.05))), matPlafond);
  pente.position.set(x0, (2.05 + yPalier + 2.05) / 2, (zEsc + zPalier) / 2);
  pente.rotation.x = Math.PI / 2 - Math.atan2(-yPalier, zEsc - zPalier);
  g.add(pente);
  plat(zPalier, zFond, yPalier + 2.05);
  // au bout du palier, une petite arcade en plein cintre (la même que dans la salle du trône)…
  {
    const f = new THREE.Shape();
    f.moveTo(-demi, 0); f.lineTo(demi, 0); f.lineTo(demi, 2.05); f.lineTo(-demi, 2.05); f.closePath();
    const trou = new THREE.Path(); trou.moveTo(-demi, 0.001); trou.lineTo(-demi, 1.35); trou.absarc(0, 1.35, demi, Math.PI, 0, true); trou.lineTo(demi, 0.001); trou.closePath();
    f.holes.push(trou);
    const m = new THREE.Mesh(new THREE.ShapeGeometry(f, 16), matPierre(0.4, 0.8));
    m.position.set(x0, yPalier, zArc); g.add(m);
  }
  // …fermée par deux bannières rouges vues de dos, à contre-jour : la lumière de la salle du trône
  // passe entre elles et par-dessous, on devine le K en transparence
  const bannieres = [];
  for (const sx of [-1, 1]) {
    const b = creerBanniere({ largeur: 0.95, hauteur: 1.97, yHaut: 9, ancre: sx, lueur: 0.45, phase: sx * 1.3, portion: 1.97 / 6.2 });
    b.groupe.position.set(x0 + sx * 0.485, yPalier + 2.05, zArc - 0.12); b.groupe.rotation.y = Math.PI;
    g.add(b.groupe); bannieres.push(b);
  }
  const lueur = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.4), new THREE.MeshBasicMaterial({ map: texPassage() }));
  lueur.position.set(x0, yPalier + 1.1, zArc - 0.55); g.add(lueur);
  const lumBas = new THREE.PointLight(0xffb070, 3.2, 2.6, 1.5);
  lumBas.position.set(x0, yPalier + 0.18, zArc + 0.1); g.add(lumBas);
  // une torche à mi-pente, qui éclaire à peine
  const t = new THREE.Group(); t.position.set(x0 - demi + 0.02, -0.5 + 1.5, zEsc - 6 * giron); t.rotation.y = Math.PI / 2; g.add(t);
  const support = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.26), MATERIAUX.FER); support.position.set(0, 0, 0.13); t.add(support);
  const manche = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.028, 0.45, 8), new THREE.MeshStandardMaterial({ color: 0x3e2614, roughness: 0.9 }));
  manche.position.set(0, 0.13, 0.28); manche.rotation.x = 0.3; t.add(manche);
  const f = creerFlamme(0.5); f.position.set(0, 0.43, 0.35); t.add(f); flammes.push(f);
  const lumTorche = new THREE.PointLight(0xffb070, 4, 4.5, 1.5);
  lumTorche.position.set(x0 - demi + 0.5, 1.4, zEsc - 6 * giron); g.add(lumTorche);

  return {
    groupe: g,
    // chemin de la caméra : on se baisse sous la petite porte, on descend, et on avance jusqu'aux bannières
    points(xDepart, zDepart) {
      const pts = [
        { x: xDepart, y: OEIL, z: zDepart },
        { x: x0 + 0.05, y: OEIL - 0.03, z: zMur + 1.5 },
        { x: x0, y: 1.45, z: zMur + 0.25 },
        { x: x0, y: 1.45, z: zMur - 0.5 },
        { x: x0, y: 1.55, z: zEsc + 0.05 }
      ];
      for (const k of [4, 8, 12]) pts.push({ x: x0, y: -k * hauteur + 1.6, z: zEsc - k * giron - 0.15 });
      pts.push({ x: x0, y: yPalier + OEIL, z: zPalier - 0.2 });
      pts.push({ x: x0, y: yPalier + OEIL, z: zArc + 0.85 });
      return pts;
    },
    animer(t) {
      lumTorche.intensity = 4 + 0.6 * Math.sin(t * 10.3) + 0.5 * Math.sin(t * 23);
      lumBas.intensity = 3.2 + 0.4 * Math.sin(t * 7.1) + 0.3 * Math.sin(t * 17);
      for (const b of bannieres) b.deformer(t, 0, 1, 0.7);
    }
  };
}

// ── Le Discobole : l'athlète penché en avant, le buste tourné vers nous, le disque tenu bien en arrière
//    au bout du bras droit, la main gauche vers le genou droit, la jambe gauche qui traîne derrière. Marbre. ──
function creerDiscobole() {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const HAUT = V(0, 1, 0);
  const geos = [];
  const entre = (a, b, r1, r2, seg = 14) => {
    const d = b.clone().sub(a), l = d.length();
    const g = new THREE.CylinderGeometry(r2, r1, l, seg);
    g.applyMatrix4(new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(HAUT, d.normalize()), V(1, 1, 1)));
    geos.push(g);
  };
  const boule = (p, r, sx = 1, sy = 1, sz = 1) => {
    const g = new THREE.SphereGeometry(r, 16, 12); g.scale(sx, sy, sz); g.translate(p.x, p.y, p.z); geos.push(g);
  };
  // ellipsoïde orienté : largeur le long de « travers », hauteur le long de « axe »
  const masse = (p, travers, axe, rl, rh, rp) => {
    const Y = axe.clone().normalize(), X = travers.clone().sub(Y.clone().multiplyScalar(travers.dot(Y))).normalize(), Z = X.clone().cross(Y);
    const g = new THREE.SphereGeometry(1, 20, 14);
    g.applyMatrix4(new THREE.Matrix4().makeScale(rl, rh, rp));
    g.applyMatrix4(new THREE.Matrix4().makeBasis(X, Y, Z));
    g.translate(p.x, p.y, p.z); geos.push(g);
  };
  // articulations (jambes de profil, l'athlète regarde vers -x ; on le voit depuis +z)
  const hancheD = V(-0.02, 0.8, 0.08), hancheG = V(0.07, 0.8, -0.08);
  const genouD = V(-0.35, 0.52, 0.11), chevilleD = V(-0.27, 0.08, 0.12), orteilD = V(-0.43, 0.03, 0.14);
  const genouG = V(0.3, 0.37, -0.1), chevilleG = V(0.68, 0.17, -0.1), orteilG = V(0.76, 0.02, -0.1);
  const epauleD = V(-0.13, 1.22, 0.02), epauleG = V(-0.45, 1.05, 0.0);
  const coudeD = V(0.12, 1.33, -0.01), poignetD = V(0.39, 1.42, -0.03);
  const coudeG = V(-0.52, 0.83, 0.06), poignetG = V(-0.42, 0.6, 0.12);
  const nuque = V(-0.31, 1.22, 0.02), tete = V(-0.36, 1.32, 0.05);
  // jambes
  entre(hancheD, genouD, 0.09, 0.062); boule(genouD, 0.062); entre(genouD, chevilleD, 0.062, 0.036); boule(chevilleD, 0.037);
  entre(chevilleD, orteilD, 0.04, 0.03); boule(orteilD, 0.031, 1.3, 0.6, 1);
  entre(hancheG, genouG, 0.09, 0.062); boule(genouG, 0.062); entre(genouG, chevilleG, 0.06, 0.036); boule(chevilleG, 0.037);
  entre(chevilleG, orteilG, 0.04, 0.026); boule(orteilG, 0.027, 1.2, 0.6, 1);
  // tronc : bassin de profil, ventre puis poitrine tournés vers nous, penchés en avant
  const bassin = V(0.02, 0.81, 0);
  const milieuEpaules = epauleD.clone().add(epauleG).multiplyScalar(0.5);
  const dos = milieuEpaules.clone().sub(bassin);
  const largeur = epauleD.clone().sub(epauleG);
  masse(bassin, V(0, 0, 1), V(0.1, 1, 0), 0.15, 0.12, 0.13);
  masse(bassin.clone().lerp(milieuEpaules, 0.38), largeur, dos, 0.135, 0.15, 0.105);
  masse(bassin.clone().lerp(milieuEpaules, 0.72), largeur, dos, 0.175, 0.15, 0.115);
  entre(epauleD, epauleG, 0.07, 0.068); boule(epauleD, 0.07); boule(epauleG, 0.068);
  // cou et tête, tournée vers le disque ; cheveux courts en calotte
  entre(nuque, tete, 0.052, 0.046); boule(tete, 0.082, 0.95, 1.08, 0.92);
  boule(tete.clone().add(V(0.025, 0.03, -0.012)), 0.085, 0.98, 0.82, 0.97);
  // bras droit tendu en arrière, le disque au bout ; bras gauche vers le genou droit
  entre(epauleD, coudeD, 0.05, 0.042); boule(coudeD, 0.042); entre(coudeD, poignetD, 0.04, 0.03);
  boule(poignetD.clone().add(V(0.035, 0.015, 0)), 0.034, 1.2, 0.8, 1);
  entre(epauleG, coudeG, 0.05, 0.042); boule(coudeG, 0.042); entre(coudeG, poignetG, 0.04, 0.03);
  boule(poignetG.clone().add(V(0.015, -0.04, 0.01)), 0.034, 0.9, 1.25, 0.8);
  const disque = new THREE.CylinderGeometry(0.115, 0.115, 0.024, 28);
  disque.applyMatrix4(new THREE.Matrix4().compose(V(0.47, 1.45, -0.04), new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2 - 0.1, 0, 0.3)), V(1, 1, 1)));
  geos.push(disque);
  // tronc d'arbre d'appui sous la jambe droite, comme sur les copies en marbre
  entre(V(-0.1, 0, -0.02), V(-0.13, 0.4, 0.0), 0.075, 0.06, 10);
  const marbre = new THREE.MeshStandardMaterial({ color: 0xf2efe8, roughness: 0.5 });
  const m = new THREE.Mesh(mergeGeometries(geos.map((x) => (x.index ? x.toNonIndexed() : x))), marbre);
  const g = new THREE.Group(); g.add(m);
  g.scale.setScalar(1.15);
  return g;
}
