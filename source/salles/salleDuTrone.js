// Salle 4 — La salle du trône (cases 14 à 16)
// D'après des images des scènes de la série (le trône et son contre-champ) : grande salle de pierre grise,
// le roi sur un haut trône de bois sombre à lancettes dorées, sur une estrade couverte d'un tapis rouge,
// deux chevaliers assis à ses côtés (sans armure), des tentures blanches derrière le trône, de grandes bannières
// rouges au K d'or. En face du roi, des paysans en haillons, fourche à la main, venus se plaindre : quand on passe
// tout près, ils lèvent leurs fourches et crient « Révolte ! » (son tiré de la série, medias/revolte.mp3).
// Au fond, derrière eux, un foyer discret flanqué de deux armures ; des gardes à hallebarde ; colonnes,
// hautes fenêtres et lustres de fer pour la majesté. Tous les personnages sont originaux (aucun acteur,
// aucun costume de la série).
//
// On arrive de la chambre du roi par le passage secret, qui débouche derrière les deux bannières à gauche du trône :
// on est dans un petit couloir étroit, les bannières s'écartent comme un drapé, on passe à côté du trône et on
// descend de l'estrade. Le chemin est rejoué à l'envers pour remonter vers la chambre (toucher ces bannières).
// La grande porte du mur est est la porte du château : elle donnera sur la cour.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rng, POLICE_TITRE } from '../textures.js';
import { creerConvive } from './convives.js';
import { creerPaysan, creerGarde, creerArmure } from './gens.js';
import { creerBanniere } from './bannieres.js';
import { creerCase, creerParchemin, creerFlamme, creerBraises, creerPoussiere, vaciller, MATERIAUX } from '../elements.js';

const L = 6.5, P = 10, H = 7.5;           // demi-largeur (x), demi-profondeur (z), hauteur
const OEIL = 1.65;
const YE = 0.28;                          // hauteur de l'estrade du trône
const XP = -2.75;                         // axe du passage secret (derrière les bannières de gauche)
const Z_TRONE = -8.75;
const Z_PORTE = 3.0;                      // grande porte du château (mur est)
const SON_REVOLTE = 'medias/revolte.mp3';
const RAYON_CRI = 2.8, RAYON_REARME = 4.4;

export const ressources = { textures: ['mur', 'sol', 'bois', 'bois-sombre'] };

// ── Petites textures dessinées ──
function toile(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
function tex(c, rep) {
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
}

// Tapis rouge de l'estrade et de l'allée : laine rouge, galons d'or et bordure bleu nuit
function texTapis() {
  const r = rng(23), W = 256, H = 512;
  const [c, g] = toile(W, H);
  g.fillStyle = '#7a1416'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,200,180'},${r() * 0.07})`; g.fillRect(r() * W, r() * H, 2, 2); }
  g.fillStyle = '#1e2644'; g.fillRect(0, 0, 22, H); g.fillRect(W - 22, 0, 22, H);
  g.fillStyle = '#c9a046'; g.fillRect(22, 0, 6, H); g.fillRect(W - 28, 0, 6, H);
  g.fillStyle = '#c9a046';
  for (let y = 0; y < H; y += 32) { g.fillRect(8, y + 10, 6, 6); g.fillRect(W - 14, y + 10, 6, 6); }
  // usure au milieu
  const gr = g.createLinearGradient(0, 0, W, 0);
  gr.addColorStop(0.3, 'rgba(0,0,0,0)'); gr.addColorStop(0.5, 'rgba(255,220,200,0.05)'); gr.addColorStop(0.7, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  return tex(c);
}
// Vitre de jour : petits losanges de verre clair un peu bleuté, sertis de plomb
function texVitreJour() {
  const r = rng(37), W = 256, H = 512;
  const [c, g] = toile(W, H);
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, '#e8f0ff'); gr.addColorStop(1, '#a8b8d4');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const s = 40;
  for (let j = -1; j < H / (s / 2) + 2; j++) for (let i = -1; i < W / s + 2; i++) {
    const cx = i * s + (j % 2 ? s / 2 : 0), cy = j * s / 2;
    g.fillStyle = `rgba(${r() < 0.15 ? '200,170,90' : '120,140,180'},${r() * 0.18})`;
    g.beginPath(); g.moveTo(cx, cy - s / 2); g.lineTo(cx + s / 2, cy); g.lineTo(cx, cy + s / 2); g.lineTo(cx - s / 2, cy); g.closePath(); g.fill();
  }
  g.strokeStyle = '#1a1a1e'; g.lineWidth = 3;
  for (let k = -H; k < W + H; k += s) {
    g.beginPath(); g.moveTo(k, 0); g.lineTo(k + H, H); g.stroke();
    g.beginPath(); g.moveTo(k, H); g.lineTo(k + H, 0); g.stroke();
  }
  g.lineWidth = 12; g.strokeRect(0, 0, W, H);
  return tex(c);
}
// Rai de lumière qui tombe des fenêtres (dégradé doux, plus fort côté fenêtre)
function texRayon() {
  const W = 64, H = 256;
  const [c, g] = toile(W, H);
  const gv = g.createLinearGradient(0, 0, 0, H);
  gv.addColorStop(0, 'rgba(255,255,255,0.9)'); gv.addColorStop(0.6, 'rgba(255,255,255,0.35)'); gv.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gv; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'destination-in';
  const gh = g.createLinearGradient(0, 0, W, 0);
  gh.addColorStop(0, 'rgba(0,0,0,0)'); gh.addColorStop(0.3, 'rgba(0,0,0,1)'); gh.addColorStop(0.7, 'rgba(0,0,0,1)'); gh.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gh; g.fillRect(0, 0, W, H);
  return tex(c);
}
// Grand jour derrière la porte du château (la cour)
function texJour() {
  const r = rng(5), W = 256, H = 512;
  const [c, g] = toile(W, H);
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, '#f4f6fa'); gr.addColorStop(0.55, '#dfe4ea'); gr.addColorStop(0.62, '#b8ae9c'); gr.addColorStop(1, '#8a7f6e');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(90,80,65,${0.1 + r() * 0.15})`; g.beginPath(); g.ellipse(r() * W, H * (0.66 + r() * 0.34), 8 + r() * 18, 3 + r() * 5, 0, 0, 7); g.fill(); }
  const halo = g.createRadialGradient(W / 2, H * 0.45, 10, W / 2, H * 0.45, H * 0.5);
  halo.addColorStop(0, 'rgba(255,255,255,0.8)'); halo.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = halo; g.fillRect(0, 0, W, H);
  return tex(c);
}
// Planches verticales des vantaux de la grande porte
function texPlanches() {
  const r = rng(19), W = 512, H = 512;
  const [c, g] = toile(W, H);
  const n = 8, s = W / n;
  for (let i = 0; i < n; i++) {
    const v = 70 + r() * 22;
    g.fillStyle = `rgb(${v + 10},${v * 0.66},${v * 0.38})`; g.fillRect(i * s, 0, s, H);
    for (let k = 0; k < 36; k++) {
      g.strokeStyle = `rgba(20,10,0,${0.06 + r() * 0.14})`;
      g.beginPath(); const x = i * s + r() * s; g.moveTo(x, 0); g.bezierCurveTo(x + (r() - .5) * 8, H / 3, x + (r() - .5) * 8, H * 2 / 3, x + (r() - .5) * 6, H); g.stroke();
    }
    g.fillStyle = 'rgba(0,0,0,0.6)'; g.fillRect(i * s, 0, 3, H);
  }
  return tex(c);
}
// Petit écu au K brodé sur le tabard des gardes
function texEcuTabard() {
  const [c, g] = toile(128, 160);
  const ecu = () => { g.beginPath(); g.moveTo(14, 10); g.lineTo(114, 10); g.lineTo(114, 70); g.quadraticCurveTo(110, 128, 64, 152); g.quadraticCurveTo(18, 128, 14, 70); g.closePath(); };
  ecu(); g.fillStyle = '#d4aa48'; g.fill();
  g.save(); g.translate(64, 80); g.scale(0.84, 0.86); g.translate(-64, -80); ecu(); g.fillStyle = '#5e0e12'; g.fill(); g.restore();
  g.fillStyle = '#e8c060'; g.font = `96px ${POLICE_TITRE}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('K', 64, 76);
  return tex(c);
}

export function construireSalleDuTrone({ decor = [], res, moteur }) {
  const groupe = new THREE.Group();
  const flammes = [];
  const add = (m, parent = groupe) => { parent.add(m); return m; };
  const boite = (w, h, d, mat, x, y, z, ry = 0, parent = groupe) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z); m.rotation.y = ry; return add(m, parent);
  };

  // ── Fusion des pièces fixes par matériau (moins d'appels de dessin sur iPad) ──
  const lots = new Map();
  const tmp = new THREE.Object3D();
  const fondre = (mat, geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
    tmp.position.set(x, y, z); tmp.rotation.set(rx, ry, rz); tmp.scale.set(1, 1, 1); tmp.updateMatrix();
    let g = geo.index ? geo.toNonIndexed() : geo;
    g.applyMatrix4(tmp.matrix); g.clearGroups();
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    if (!lots.has(mat)) lots.set(mat, []);
    lots.get(mat).push(g);
  };
  const bloc = (mat, w, h, d, x, y, z, ry = 0) => fondre(mat, new THREE.BoxGeometry(w, h, d), x, y, z, 0, ry, 0);

  // ── Matériaux : pierre grise, bois sombre, fer, or ──
  const pierre = (rx, ry, teinte = 0xa6a198, relief = 1.6) => res.materiau('mur', rx, ry, { color: teinte, roughness: 0.95, relief });
  const fer = MATERIAUX.FER;
  const or = MATERIAUX.OR;
  const matBoisTrone = res.materiau('bois-sombre', 1, 1, { color: 0x3a281c, roughness: 0.65 });
  const matChene = res.materiau('bois-sombre', 1, 1, { color: 0x5a3c28, roughness: 0.75 });
  const matPoutre = res.materiau('bois', 4, 1, { color: 0x45301f });
  const matColonne = pierre(1, 2.4, 0xb4aea2, 1.2);
  const matPierreClaire = pierre(1, 1, 0xbab3a6, 1.2);
  const matCire = new THREE.MeshStandardMaterial({ color: 0xf0e2c2, roughness: 0.6, emissive: 0x2a1a08 });
  const matVelours = new THREE.MeshStandardMaterial({ color: 0x6e1216, roughness: 0.85 });

  // ── Lumières ──
  add(new THREE.HemisphereLight(0xb4bccb, 0x1c1713, 0.6));
  // lumière de plateau sur le trône et l'estrade (comme les plans fixes de la série)
  const plafonnier = add(new THREE.SpotLight(0xffe6cc, 70, 20, 0.62, 0.85, 1.1));
  plafonnier.position.set(0, H - 0.4, -4.2);
  plafonnier.target.position.set(0, 0.9, -8.4); add(plafonnier.target);
  plafonnier.castShadow = true;
  plafonnier.shadow.mapSize.set(1024, 1024);
  plafonnier.shadow.bias = -0.0004; plafonnier.shadow.normalBias = 0.02;
  plafonnier.shadow.camera.near = 1; plafonnier.shadow.camera.far = 16;
  // le foyer au fond, derrière les paysans
  const feu = add(new THREE.PointLight(0xff9448, 32, 13, 1.5));
  feu.position.set(0, 0.9, P - 0.8);
  feu.castShadow = true;
  feu.shadow.mapSize.set(512, 512);
  feu.shadow.bias = -0.002; feu.shadow.normalBias = 0.03;
  feu.shadow.camera.near = 0.3; feu.shadow.camera.far = 9;
  // jour froid qui tombe des hautes fenêtres du mur ouest
  const jour = add(new THREE.SpotLight(0xc8d6f2, 48, 24, 0.55, 0.75, 1.0));
  jour.position.set(-L + 0.3, 6.6, 0.5);
  jour.target.position.set(2.0, 0, 1.2); add(jour.target);
  const lustres = [], torches = [];

  const bougie = (x, y, z, h = 0.22, parent = groupe, r = 0.035) => {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 10), matCire); b.position.set(x, y + h / 2, z); add(b, parent);
    const f = creerFlamme(0.2); f.position.set(x, y + h + 0.06, z); add(f, parent); flammes.push(f);
  };

  // ── Sol, murs, plafond ──
  const sol = new THREE.Mesh(new THREE.PlaneGeometry(2 * L, 2 * P), res.materiau('sol', 2 * L / 3.2, 2 * P / 3.2, { color: 0x7a736c, roughness: 1, relief: 0.9 }));
  sol.rotation.x = -Math.PI / 2; sol.userData.sol = true; add(sol);
  // mur percé (forme + trous), u/v à l'échelle de la pierre
  const murTroue = (largeur, trous, x, z, ry) => {
    const f = new THREE.Shape();
    f.moveTo(-largeur / 2, 0); f.lineTo(largeur / 2, 0); f.lineTo(largeur / 2, H); f.lineTo(-largeur / 2, H); f.closePath();
    for (const t of trous) f.holes.push(t);
    const geo = new THREE.ShapeGeometry(f, 24);
    { const uv = geo.attributes.uv, pos = geo.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) + largeur / 2) / largeur, pos.getY(i) / H); }
    const m = new THREE.Mesh(geo, pierre(largeur / 3.0, H / 3.0));
    m.position.set(x, 0, z); m.rotation.y = ry; m.userData.mur = true; return add(m);
  };
  // passage secret (mur nord) : petite arcade en plein cintre, à la hauteur de l'estrade
  const WP = 0.55, HP = 1.35;               // demi-largeur, hauteur des montants (au-dessus de l'estrade)
  const arcade = (cx, y0, w, h) => {
    const p = new THREE.Path();
    p.moveTo(cx - w, y0); p.lineTo(cx - w, y0 + h); p.absarc(cx, y0 + h, w, Math.PI, 0, true); p.lineTo(cx + w, y0); p.closePath();
    return p;
  };
  // grande porte (mur est) : arc brisé
  const DW = 1.5, DH = 3.0, DR = 1.9, DC = 0.4;
  const aApex = Math.acos(-DC / DR);
  const formePorte = (cx, y0, decal = 0) => {
    const p = new THREE.Shape();
    p.moveTo(cx - DW - decal, y0); p.lineTo(cx + DW + decal, y0); p.lineTo(cx + DW + decal, y0 + DH);
    p.absarc(cx - DC, y0 + DH, DR + decal, 0, Math.PI - aApex, false);
    p.absarc(cx + DC, y0 + DH, DR + decal, aApex, Math.PI, false);
    p.closePath();
    return p;
  };
  murTroue(2 * L, [arcade(XP, YE, WP, HP)], 0, -P, 0);
  murTroue(2 * P, [formePorte(Z_PORTE, 0)], L, 0, -Math.PI / 2);
  murTroue(2 * P, [], -L, 0, Math.PI / 2);
  murTroue(2 * L, [], 0, P, Math.PI);

  const plafond = new THREE.Mesh(new THREE.PlaneGeometry(2 * L, 2 * P), res.materiau('bois-sombre', 4, 6, { color: 0x2a1f18 }));
  plafond.rotation.x = Math.PI / 2; plafond.position.y = H; plafond.userData.mur = true; add(plafond);
  // poutres maîtresses (sur les colonnes) et solives en travers
  for (const sx of [-1, 1]) bloc(matPoutre, 0.45, 0.5, 2 * P, sx * 4.5, 6.75, 0);
  for (let z = -P + 1.25; z < P; z += 2.5) bloc(matPoutre, 2 * L, 0.34, 0.3, 0, H - 0.17, z);
  const matPlinthe = pierre(4, 0.12, 0x8a847c, 1.2);
  for (const [w, x, z, ry] of [[2 * L, 0, P - 0.05, 0], [2 * P, -L + 0.05, 0, Math.PI / 2], [2 * P, L - 0.05, 0, Math.PI / 2]]) bloc(matPlinthe, w, 0.22, 0.1, x, 0.11, z, ry);

  // ── Colonnes (deux rangées de trois) ──
  const colonnes = [];
  for (const sx of [-1, 1]) for (const z of [-4.5, 0.5, 5.5]) {
    const x = sx * 4.5; colonnes.push({ x, z });
    fondre(matColonne, new THREE.BoxGeometry(1.0, 0.16, 1.0), x, 0.08, z);
    fondre(matColonne, new THREE.CylinderGeometry(0.44, 0.5, 0.24, 20), x, 0.28, z);
    fondre(matColonne, new THREE.TorusGeometry(0.42, 0.06, 8, 22), x, 0.42, z, Math.PI / 2);
    fondre(matColonne, new THREE.CylinderGeometry(0.34, 0.37, 5.5, 20), x, 3.2, z);
    fondre(matColonne, new THREE.TorusGeometry(0.36, 0.05, 8, 22), x, 5.92, z, Math.PI / 2);
    fondre(matColonne, new THREE.CylinderGeometry(0.56, 0.36, 0.42, 20), x, 6.17, z);
    fondre(matColonne, new THREE.BoxGeometry(1.2, 0.14, 1.2), x, 6.45, z);
  }

  // ── Estrade du trône : deux degrés de pierre ──
  const matEstrade = res.materiau('sol', 8.8 / 3.2, 3.1 / 3.2, { color: 0x8c8478, roughness: 0.95, relief: 0.9 });
  const estrade = boite(8.8, YE, 3.1, matEstrade, 0, YE / 2, -P + 1.55); estrade.userData.sol = true;
  const degre = boite(8.8, YE / 2, 0.36, matEstrade, 0, YE / 4, -P + 3.28); degre.userData.sol = true;
  bloc(matPierreClaire, 8.84, 0.05, 0.06, 0, YE - 0.02, -P + 3.1);

  // ── Tapis rouge : sur l'estrade, sur les degrés, et l'allée jusqu'au milieu de la salle ──
  const tT = texTapis();
  const tapis = (largeur, longueur, x, y, z, rx = -Math.PI / 2) => {
    const t = tT.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, longueur / (largeur * 2)); t.needsUpdate = true;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(largeur, longueur), new THREE.MeshStandardMaterial({ map: t, roughness: 1 }));
    m.rotation.x = rx; m.position.set(x, y, z); m.userData.sol = true; return add(m);
  };
  tapis(2.2, 1.85, 0, YE + 0.006, -7.85);
  tapis(2.2, 0.36, 0, YE / 2 + 0.006, -P + 3.28);
  tapis(2.2, YE / 2, 0, YE * 0.75, -P + 3.1 + 0.005, 0);
  tapis(2.2, YE / 2, 0, YE * 0.25, -P + 3.46 + 0.005, 0);
  tapis(2.2, 10.1, 0, 0.006, -1.5);

  // ── Le trône : haut dossier de bois sombre à trois lancettes dorées, pinacles, coussin et velours rouges ──
  const trone = new THREE.Group(); trone.position.set(0, YE, Z_TRONE); add(trone);
  {
    const T = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); trone.add(m); return m; };
    T(new THREE.BoxGeometry(1.4, 0.12, 1.0), matBoisTrone, 0, 0.06, 0);
    T(new THREE.BoxGeometry(1.18, 0.36, 0.78), matBoisTrone, 0, 0.3, 0.02);
    T(new THREE.BoxGeometry(1.24, 0.05, 0.84), matBoisTrone, 0, 0.47, 0.03);
    T(new THREE.BoxGeometry(1.02, 0.07, 0.68), matVelours, 0, 0.53, 0.06);
    for (const sx of [-1, 1]) {
      T(new THREE.BoxGeometry(0.1, 0.36, 0.1), matBoisTrone, sx * 0.56, 0.66, 0.36);
      T(new THREE.BoxGeometry(0.11, 0.07, 0.78), matBoisTrone, sx * 0.56, 0.86, 0.02);
      T(new THREE.SphereGeometry(0.06, 12, 8), or, sx * 0.56, 0.91, 0.4);
      // montants extérieurs du dossier et leurs pinacles dorés
      T(new THREE.BoxGeometry(0.15, 3.0, 0.15), matBoisTrone, sx * 0.64, 1.95, -0.33);
      T(new THREE.ConeGeometry(0.11, 0.55, 4), matBoisTrone, sx * 0.64, 3.72, -0.33, 0, Math.PI / 4);
      T(new THREE.SphereGeometry(0.045, 10, 8), or, sx * 0.64, 4.02, -0.33);
      T(new THREE.BoxGeometry(0.17, 0.04, 0.17), or, sx * 0.64, 3.45, -0.33);
      // petits pinacles intérieurs
      T(new THREE.BoxGeometry(0.09, 0.3, 0.09), matBoisTrone, sx * 0.29, 3.37, -0.33);
      T(new THREE.ConeGeometry(0.07, 0.36, 4), matBoisTrone, sx * 0.29, 3.7, -0.33, 0, Math.PI / 4);
      T(new THREE.SphereGeometry(0.032, 8, 6), or, sx * 0.29, 3.9, -0.33);
    }
    // dossier plein, et fronton en pignon au milieu
    T(new THREE.BoxGeometry(1.14, 2.75, 0.1), matBoisTrone, 0, 1.87, -0.36);
    const pignon = new THREE.Shape(); pignon.moveTo(-0.2, 0); pignon.lineTo(0.2, 0); pignon.lineTo(0, 0.62); pignon.closePath();
    T(new THREE.ExtrudeGeometry(pignon, { depth: 0.1, bevelEnabled: false }), matBoisTrone, 0, 3.24, -0.41);
    T(new THREE.SphereGeometry(0.04, 8, 6), or, 0, 3.88, -0.36);
    // trois lancettes : fond de velours rouge, cadre doré en arc brisé
    const lancette = (w, h) => {
      const s = new THREE.Shape();
      s.moveTo(-w, 0); s.lineTo(w, 0); s.lineTo(w, h);
      s.absarc(-w * 0.6, h, w * 1.6, 0, Math.acos(0.6 / 1.6), false);
      s.absarc(w * 0.6, h, w * 1.6, Math.PI - Math.acos(0.6 / 1.6), Math.PI, false);
      s.closePath();
      return s;
    };
    for (const [x, w, h] of [[-0.31, 0.13, 1.6], [0, 0.15, 1.85], [0.31, 0.13, 1.6]]) {
      const cadre = lancette(w + 0.035, h);
      cadre.holes.push(lancette(w, h));
      T(new THREE.ExtrudeGeometry(cadre, { depth: 0.03, bevelEnabled: false, curveSegments: 10 }), or, x, 0.95, -0.31);
      T(new THREE.ShapeGeometry(lancette(w, h), 10), matVelours, x, 0.95, -0.305);
    }
    T(new THREE.BoxGeometry(1.14, 0.035, 0.03), or, 0, 0.92, -0.3);
    T(new THREE.BoxGeometry(1.14, 0.035, 0.03), or, 0, 3.22, -0.3);
  }

  // ── Le roi sur son trône, un chevalier assis de chaque côté (personnages originaux, sans armure) ──
  const assis = [];
  const asseoir = (x, z, ry, o) => {
    const p = creerConvive(o); p.groupe.position.set(x, YE, z); p.groupe.rotation.y = ry;
    add(p.groupe); assis.push(p); return p;
  };
  asseoir(0, Z_TRONE + 0.04, Math.PI, {               // le roi : tunique bleu nuit, cape pourpre, couronne à fleurons
    robe: 0x24365e, garniture: 0xb8902f, manteau: 0x4a1f4a, peau: 0xd6a482, cheveux: 0x2e1d12,
    coiffure: 'court', barbe: 'courte', couronne: 'roi', gauche: 'cuisse', droit: 'cuisse', penche: 0.05, assise: 0.58, phase: 0.3, regard: 0.35
  });
  // bancs des chevaliers
  for (const sx of [-1, 1]) {
    const x = sx * 1.5, z = Z_TRONE + 0.25;
    bloc(matChene, 0.66, 0.06, 0.46, x, YE + 0.45, z);
    for (const dx of [-0.26, 0.26]) for (const dz of [-0.17, 0.17]) bloc(matChene, 0.06, 0.42, 0.06, x + dx, YE + 0.21, z + dz);
    bloc(matChene, 0.56, 0.04, 0.04, x, YE + 0.12, z);
    // l'épée au fourreau, appuyée contre le banc
    const e = new THREE.Group(); e.position.set(x + sx * 0.4, YE, z + 0.05); e.rotation.z = -sx * 0.16; add(e);
    boite(0.06, 0.86, 0.03, new THREE.MeshStandardMaterial({ color: 0x2e1e14, roughness: 0.7 }), 0, 0.43, 0, 0, e);
    boite(0.065, 0.06, 0.035, fer, 0, 0.06, 0, 0, e);
    boite(0.24, 0.035, 0.04, fer, 0, 0.89, 0, 0, e);
    boite(0.035, 0.17, 0.035, new THREE.MeshStandardMaterial({ color: 0x3a2618, roughness: 0.8 }), 0, 0.99, 0, 0, e);
    const pommeau = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), fer); pommeau.position.y = 1.09; e.add(pommeau);
  }
  asseoir(-1.5, Z_TRONE + 0.27, Math.PI - 0.14, {     // chevalier de gauche : cotte de cuir brun, cape bleu nuit
    robe: 0x5a3a22, garniture: 0x8a6a3a, manteau: 0x26314a, peau: 0xd2a080, cheveux: 0x3a2414, coiffure: 'court',
    gauche: 'cuisse', droit: 'cuisse', penche: 0.0, assise: 0.5, carrure: 1.08, phase: 1.7, regard: 0.55
  });
  asseoir(1.5, Z_TRONE + 0.27, Math.PI + 0.14, {      // chevalier de droite : cotte de cuir fauve, cape gris sombre, bras croisés
    robe: 0x7a5a30, garniture: 0x3a2a1a, manteau: 0x3a3a36, peau: 0xc89474, cheveux: 0x1e1610, coiffure: 'boucle', barbe: 'courte',
    gauche: 'croise', droit: 'croise', penche: 0.04, assise: 0.5, carrure: 1.12, phase: 3.9, regard: -0.5
  });

  // ── Tentures blanches derrière le trône ──
  {
    const w = 3.5, h = 5.5, n = 70;
    const geo = new THREE.PlaneGeometry(w, h, n, 1);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i);
      pos.setZ(i, 0.07 * Math.sin((x / w) * Math.PI * 22) * (0.8 + 0.2 * (y / h + 0.5)));
      pos.setX(i, x * (1 - 0.02 * (0.5 - y / h)));
    }
    geo.computeVertexNormals();
    const drape = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xe6dfcf, roughness: 1 }));
    drape.position.set(0, YE + h / 2, -P + 0.1); add(drape);
    bloc(fer, w + 0.3, 0.05, 0.05, 0, YE + h + 0.03, -P + 0.12, 0);
    for (const sx of [-1, 1]) fondre(or, new THREE.SphereGeometry(0.07, 12, 8), sx * (w / 2 + 0.18), YE + h + 0.03, -P + 0.12);
  }

  // ── Grandes bannières au K : deux à gauche du trône (elles cachent le passage secret), deux à droite ──
  const Y_TRINGLE = 6.5, LB = 0.95;
  const bannieres = [];
  const banniere = (x, ancre, lueur, phase) => {
    const b = creerBanniere({ largeur: LB, hauteur: Y_TRINGLE - YE - 0.02, yHaut: Y_TRINGLE, ancre, lueur, phase });
    b.groupe.position.set(x, Y_TRINGLE, -P + 0.17); add(b.groupe); bannieres.push(b); return b;
  };
  const bPassage = [banniere(XP - LB / 2 - 0.005, -1, 0.35, 0.3), banniere(XP + LB / 2 + 0.005, 1, 0.35, 1.9)];
  banniere(-XP - LB / 2 - 0.005, -1, 0, 3.1); banniere(-XP + LB / 2 + 0.005, 1, 0, 4.4);
  for (const x of [XP, -XP]) {
    bloc(fer, 2 * LB + 0.3, 0.05, 0.05, x, Y_TRINGLE + 0.02, -P + 0.17);
    for (const sx of [-1, 1]) {
      bloc(fer, 0.05, 0.05, 0.2, x + sx * (LB + 0.1), Y_TRINGLE + 0.02, -P + 0.08);
      fondre(fer, new THREE.ConeGeometry(0.045, 0.14, 8), x + sx * (LB + 0.2), Y_TRINGLE + 0.02, -P + 0.17, 0, 0, -sx * Math.PI / 2);
    }
  }

  // ── Le couloir du passage secret, derrière les bannières ──
  const couloir = construireCouloir({ res, add, flammes, WP, HP });

  // ── Chandeliers sur pied de part et d'autre de l'estrade ──
  for (const sx of [-1, 1]) {
    const x = sx * 4.1, z = -P + 0.75;
    fondre(fer, new THREE.CylinderGeometry(0.03, 0.035, 1.75, 6), x, YE + 0.88, z);
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2 + 0.4;
      fondre(fer, new THREE.BoxGeometry(0.04, 0.04, 0.42), x + Math.cos(a) * 0.16, YE + 0.06, z + Math.sin(a) * 0.16, 0, -a + Math.PI / 2, 0);
    }
    fondre(fer, new THREE.BoxGeometry(0.72, 0.04, 0.05), x, YE + 1.75, z);
    fondre(fer, new THREE.TorusGeometry(0.24, 0.015, 6, 18, Math.PI), x, YE + 1.75, z);
    for (const dx of [-0.32, -0.12, 0.12, 0.32]) bougie(x + dx, YE + 1.77, z, 0.18 + Math.abs(dx) * 0.25);
    bougie(x, YE + 2.0, z, 0.26);
  }

  // ── Hautes fenêtres en lancette (murs est et ouest), et rais de lumière ──
  const matVitre = new THREE.MeshBasicMaterial({ map: texVitreJour(), color: 0xc8d0e0 });
  const matEbrasement = pierre(1 / 1.5, 1 / 1.5, 0xb4ada2);
  const fenetre = (cote, z) => {
    const w = 0.92, h = 2.1, y0 = 3.9, x = cote * L, ry = -cote * Math.PI / 2;
    const forme = new THREE.Shape();
    forme.moveTo(-w / 2, 0); forme.lineTo(w / 2, 0); forme.lineTo(w / 2, h);
    forme.absarc(-w * 0.3, h, w * 0.8, 0, Math.acos(0.3 / 0.8), false);
    forme.absarc(w * 0.3, h, w * 0.8, Math.PI - Math.acos(0.3 / 0.8), Math.PI, false);
    forme.closePath();
    const geo = new THREE.ShapeGeometry(forme, 12);
    const hTot = h + Math.sqrt(0.8 * 0.8 - 0.3 * 0.3) * w;
    { const uv = geo.attributes.uv, pos = geo.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) + w / 2) / w, pos.getY(i) / hTot); }
    const vitre = new THREE.Mesh(geo, matVitre);
    vitre.position.set(x - cote * 0.02, y0, z); vitre.rotation.y = ry; add(vitre);
    const cadre = new THREE.Shape();
    cadre.moveTo(-w / 2 - 0.22, -0.12); cadre.lineTo(w / 2 + 0.22, -0.12); cadre.lineTo(w / 2 + 0.22, h);
    cadre.absarc(-w * 0.3, h, w * 0.8 + 0.22, 0, Math.acos(0.3 / (0.8 + 0.22 / w)), false);
    cadre.absarc(w * 0.3, h, w * 0.8 + 0.22, Math.PI - Math.acos(0.3 / (0.8 + 0.22 / w)), Math.PI, false);
    cadre.closePath();
    cadre.holes.push(forme);
    fondre(matEbrasement, new THREE.ExtrudeGeometry(cadre, { depth: 0.24, bevelEnabled: false, curveSegments: 12 }), x - cote * 0.24, y0, z, 0, ry, 0);
    bloc(matEbrasement, 0.4, 0.1, w + 0.5, x - cote * 0.18, y0 - 0.07, z);
  };
  for (const z of [-7, -2, 3, 8]) fenetre(-1, z);
  for (const z of [-7, -2, 8]) fenetre(1, z);
  {
    const mat = new THREE.MeshBasicMaterial({ map: texRayon(), color: 0xb8c8ec, transparent: true, opacity: 0.075, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    for (const z of [-2, 3]) {
      const a = new THREE.Vector3(-L + 0.1, 5.0, z), b = new THREE.Vector3(1.2, 0, z + 0.7);
      const d = b.clone().sub(a), l = d.length();
      for (const k of [0, 1]) {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(0.95, l), mat);
        m.position.copy(a).add(b).multiplyScalar(0.5);
        m.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), d.clone().normalize());
        m.rotateY(k * Math.PI / 2);
        m.userData.ignorerOmbre = true; m.renderOrder = 2; add(m);
      }
    }
  }

  // ── Lustres de fer (couronnes de bougies suspendues) ──
  const lustre = (z) => {
    const y = 4.7, r = 1.05;
    fondre(fer, new THREE.TorusGeometry(r, 0.035, 8, 40), 0, y, z, Math.PI / 2);
    fondre(fer, new THREE.TorusGeometry(r * 0.55, 0.025, 6, 28), 0, y + 0.05, z, Math.PI / 2);
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2;
      fondre(fer, new THREE.BoxGeometry(2 * r, 0.03, 0.03), 0, y, z, 0, a, 0);
      // chaînes jusqu'à la poutre
      const ax = Math.cos(a) * r * 0.9, az = Math.sin(a) * r * 0.9;
      const p0 = new THREE.Vector3(ax, y, z + az), p1 = new THREE.Vector3(0, y + 1.3, z);
      const d = p1.clone().sub(p0);
      const g = new THREE.CylinderGeometry(0.01, 0.01, d.length(), 4);
      g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()));
      fondre(fer, g, (p0.x + p1.x) / 2, (p0.y + p1.y) / 2, (p0.z + p1.z) / 2);
    }
    fondre(fer, new THREE.CylinderGeometry(0.014, 0.014, H - 0.34 - (4.7 + 1.3), 4), 0, (4.7 + 1.3 + H - 0.34) / 2, z);
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2;
      const x = Math.cos(a) * r, zz = z + Math.sin(a) * r;
      fondre(fer, new THREE.CylinderGeometry(0.05, 0.03, 0.04, 8), x, y + 0.04, zz);
      bougie(x, y + 0.06, zz, 0.16 + (k % 3) * 0.03, groupe, 0.028);
    }
    const l = add(new THREE.PointLight(0xffcf98, 10, 10, 1.5)); l.position.set(0, y - 0.1, z); lustres.push(l);
  };
  lustre(-2.4); lustre(4.0);

  // ── Torches en cage de fer (murs est et ouest) ──
  const torche = (x, y, z, ry, avecLumiere) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry;
    const geos = [];
    const p = (geo, px, py, pz, rx = 0, rz = 0) => { geo.rotateZ(rz); geo.rotateX(rx); geo.translate(px, py, pz); geos.push(geo.index ? geo.toNonIndexed() : geo); };
    p(new THREE.BoxGeometry(0.06, 0.06, 0.42), 0, -0.25, 0.2);
    p(new THREE.CylinderGeometry(0.03, 0.03, 0.4, 6), 0, -0.1, 0.42);
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * Math.PI * 2;
      p(new THREE.CylinderGeometry(0.012, 0.012, 0.5, 4), Math.cos(a) * 0.12, 0.3, 0.42 + Math.sin(a) * 0.12, Math.sin(a) * 0.28, -Math.cos(a) * 0.28);
    }
    const tor = new THREE.TorusGeometry(0.2, 0.015, 6, 20); tor.rotateX(Math.PI / 2); tor.translate(0, 0.52, 0.42); geos.push(tor.toNonIndexed());
    for (const q of geos) { q.clearGroups(); for (const k of Object.keys(q.attributes)) if (!['position', 'normal', 'uv'].includes(k)) q.deleteAttribute(k); }
    g.add(new THREE.Mesh(mergeGeometries(geos), fer));
    const braise = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff8a2a })); braise.position.set(0, 0.22, 0.42); g.add(braise);
    const f1 = creerFlamme(0.75); f1.position.set(0, 0.5, 0.42); g.add(f1); flammes.push(f1);
    const f2 = creerFlamme(0.45); f2.position.set(0.03, 0.72, 0.42); g.add(f2); flammes.push(f2);
    add(g);
    if (avecLumiere) {
      const n = new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry));
      const l = add(new THREE.PointLight(0xffb066, 12, 9, 1.5)); l.position.set(x + n.x * 0.7, y + 0.5, z + n.z * 0.7); torches.push(l);
    }
  };
  torche(-L, 3.0, -6.6, Math.PI / 2, true); torche(L, 3.0, -6.6, -Math.PI / 2, true);
  torche(-L, 3.0, 5.6, Math.PI / 2, false); torche(L, 3.0, 7.0, -Math.PI / 2, false);

  // ── Le foyer, discret, au fond (mur sud), entre deux armures exposées ──
  const ch = new THREE.Group(); ch.position.set(0, 0, P); ch.rotation.y = Math.PI; add(ch);
  {
    const matJambage = pierre(0.2, 0.6, 0xb5ada1);
    for (const sx of [-1, 1]) {
      boite(0.42, 1.6, 0.7, matJambage, sx * 1.05, 0.8, 0.35, 0, ch);
      boite(0.52, 0.14, 0.8, matJambage, sx * 1.05, 1.6, 0.4, 0, ch);
    }
    const fondFoyer = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.65), new THREE.MeshStandardMaterial({ color: 0x150d08, roughness: 1 }));
    fondFoyer.position.set(0, 0.825, 0.02); ch.add(fondFoyer);
    boite(2.6, 0.34, 0.85, pierre(1, 0.15, 0xbdb4a6), 0, 1.84, 0.42, 0, ch);
    const profilHotte = new THREE.Shape();
    profilHotte.moveTo(0, 0); profilHotte.lineTo(0.84, 0); profilHotte.lineTo(0.38, 2.6); profilHotte.lineTo(0, 2.6); profilHotte.closePath();
    const geoHotte = new THREE.ExtrudeGeometry(profilHotte, { depth: 2.4, bevelEnabled: false });
    geoHotte.rotateY(-Math.PI / 2); geoHotte.translate(1.2, 2.01, 0);
    ch.add(new THREE.Mesh(geoHotte, pierre(0.8, 0.8, 0xd8cfc0)));
    boite(2.8, 0.09, 0.96, pierre(1, 0.1, 0x9a9287), 0, 2.05, 0.48, 0, ch);
    boite(2.3, 0.07, 1.2, pierre(1, 0.45, 0x7e766c), 0, 0.035, 0.72, 0, ch);
    for (const dx of [-0.3, 0, 0.3]) {
      const buche = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.8, 8), matChene);
      buche.rotation.z = Math.PI / 2; buche.rotation.y = dx * 0.6; buche.position.set(dx * 0.3, 0.17 + Math.abs(dx) * 0.05, 0.5); ch.add(buche);
    }
    for (const sx of [-0.55, 0.55]) boite(0.045, 0.4, 0.5, fer, sx, 0.22, 0.5, 0, ch);
    for (const [dx, s, y] of [[0, 0.85, 0.45], [-0.3, 0.6, 0.38], [0.3, 0.65, 0.38], [0.1, 0.42, 0.7]]) {
      const f = creerFlamme(s); f.position.set(dx, y, 0.5); ch.add(f); flammes.push(f);
    }
    for (const [x, h] of [[-0.95, 0.2], [0.9, 0.24]]) bougie(x, 2.1, 0.75, h, ch);
  }
  const armures = [];
  for (const sx of [-1, 1]) {
    const a = creerArmure(); a.groupe.position.set(sx * 2.6, 0, P - 0.6); a.groupe.rotation.y = Math.PI; add(a.groupe); armures.push(a);
  }

  // ── Râtelier d'armes d'hast (mur ouest, côté sud) ──
  {
    const matHampe = res.materiau('bois', 0.2, 2, { color: 0x7a5a40 });
    const acier = new THREE.MeshStandardMaterial({ color: 0xb8bcc0, metalness: 0.85, roughness: 0.35 });
    bloc(matChene, 0.12, 0.1, 1.9, -L + 0.12, 2.5, 7.9);
    bloc(matChene, 0.12, 0.1, 1.9, -L + 0.12, 0.45, 7.9);
    [7.2, 7.65, 8.1, 8.55].forEach((z, i) => {
      fondre(matHampe, new THREE.CylinderGeometry(0.025, 0.025, 2.9, 6), -L + 0.26, 1.5, z);
      if (i % 2) fondre(acier, new THREE.BoxGeometry(0.02, 0.3, 0.26), -L + 0.26, 2.75, z + 0.12);
      fondre(acier, new THREE.ConeGeometry(0.05, 0.35, 4), -L + 0.26, 3.12, z);
    });
  }

  // ── Une bannière au K de chaque côté du foyer, au-dessus des armures ──
  for (const sx of [-1, 1]) {
    const b = creerBanniere({ largeur: 1.0, hauteur: 3.2, yHaut: 6.4, ancre: -1, phase: sx * 2 });
    b.groupe.position.set(sx * 2.6, 6.4, P - 0.12); b.groupe.rotation.y = Math.PI; add(b.groupe); bannieres.push(b);
    bloc(fer, 1.3, 0.05, 0.05, sx * 2.6, 6.42, P - 0.12);
  }

  // ── La grande porte du château (mur est), avec un garde de chaque côté ──
  const portail = construirePortail({ res, add, fondre, bloc, matPierreClaire, formePorte, DW, DH, DR, DC, aApex });

  // ── Les gardes (originaux : gambison, tabard aux armes du château, casque conique, hallebarde) ──
  const gardes = [];
  const ecuTabard = texEcuTabard();
  const poster = (x, y, z, ry, o) => {
    const g = creerGarde({ ...o, dessinTabard: ecuTabard }); g.groupe.position.set(x, y, z); g.groupe.rotation.y = ry; add(g.groupe); gardes.push(g);
  };
  poster(-4.1, YE, -7.75, Math.PI, { phase: 0.4, peau: 0xd4a684 });
  poster(4.1, YE, -7.75, Math.PI, { phase: 2.2, peau: 0xc49070, gambison: 0x80745c });
  poster(L - 0.7, 0, Z_PORTE - 2.2, Math.PI / 2, { phase: 3.3, peau: 0xd8aa88 });
  poster(L - 0.7, 0, Z_PORTE + 2.2, Math.PI / 2, { phase: 5.1, peau: 0xb8805e, gambison: 0x8a7a5a });

  // ── Les paysans, venus se plaindre au roi ──
  const paysans = [];
  const placer = (x, z, o, delai) => {
    const p = creerPaysan(o);
    const ry = Math.atan2(-(0 - x), -(Z_TRONE - z)) + (o.decalage || 0);
    p.groupe.position.set(x, 0, z); p.groupe.rotation.y = ry; add(p.groupe);
    paysans.push({ p, x, z, ry, delai });
  };
  placer(-1.5, -2.2, {                // chapeau de paille, barbe de trois jours
    vetement: 0x6e5638, jambe: 0x5a4a38, peau: 0xc89070, cheveux: 0x3a2416, coiffe: 'paille', barbe: 'chaume',
    pieces: [0x8a7454, 0x4a4030], carrure: 1.05, dents: 3, phase: 0.2, decalage: 0.1
  }, 0.0);
  placer(-0.5, -2.75, {               // béguin de lin, barbe brune, fourche de bois
    vetement: 0x5e5c44, jambe: 0x4c4234, peau: 0xd6a484, cheveux: 0x2e2218, coiffe: 'coif', barbe: 'courte',
    pieces: [0x7a6a4a], carrure: 1.0, dents: 2, fourcheEnBois: true, phase: 1.4
  }, 0.09);
  placer(0.55, -2.35, {               // une paysanne : fichu rouge passé, jupe longue, tablier sale
    vetement: 0x6a5a48, peau: 0xdcaa8c, cheveux: 0x4a2a16, coiffe: 'fichu', couleurCoiffe: 0x8a3a2a, femme: true, tablier: 0xaea48c,
    carrure: 0.9, taille: 0.94, dents: 2, fourcheEnBois: true, phase: 2.7, decalage: -0.08
  }, 0.04);
  placer(1.5, -2.9, {                 // crâne dégarni, ventru, tunique bleu-gris rapiécée
    vetement: 0x4c5560, jambe: 0x50463a, peau: 0xd09a78, cheveux: 0x2a1c12, coiffe: 'chauve', barbe: 'chaume',
    pieces: [0x6a5a44, 0x3c4048, 0x7a6a50], carrure: 1.12, ventre: 0.25, dents: 3, phase: 3.6, decalage: -0.12
  }, 0.14);
  placer(-0.05, -1.55, {              // le jeune, tignasse rousse en bataille
    vetement: 0x8a7444, jambe: 0x4a3e30, peau: 0xe0b090, cheveux: 0x7a3a1a, coiffe: 'hirsute',
    pieces: [0x5a4a34], carrure: 0.95, taille: 1.04, dents: 3, phase: 4.8
  }, 0.11);

  // ── Les trois cases ──
  const cases = {};
  for (const [jour, x, z, ry] of [[14, -L, -2.0, Math.PI / 2], [15, L, -2.0, -Math.PI / 2], [16, -4.6, P, Math.PI]]) {
    const c = creerCase(jour, x, z, ry);
    add(c.groupe);
    cases[jour] = c;
  }

  // ── Parchemins de décor ──
  const emplacements = [[-L, 1.9, 3.0, Math.PI / 2], [L, 1.9, -7.6, -Math.PI / 2]];
  decor.slice(0, emplacements.length).forEach((d, i) => {
    const [x, y, z, ry] = emplacements[i];
    add(creerParchemin(x, y, z, ry, d.replique, d.personnage));
  });

  // ── Braises et poussière dans la lumière ──
  const braises = creerBraises(0, 0.45, 0, 40);
  braises.objet.rotation.y = Math.PI; braises.objet.position.set(0, 0, P - 0.55);
  add(braises.objet);
  const poussiere = creerPoussiere({ minX: -L + 1, maxX: L - 1, minY: 0.5, maxY: H - 1.2, minZ: -P + 1, maxZ: P - 1 }, 260);
  add(poussiere.objet);

  // ── Fusion des pièces fixes ──
  for (const [mat, geos] of lots) add(new THREE.Mesh(mergeGeometries(geos), mat));

  // ── Ombres ──
  groupe.traverse((o) => {
    if (!o.isMesh || o.userData.ignorerOmbre) return;
    o.receiveShadow = true;
    const basique = [].concat(o.material).every((m) => m.isMeshBasicMaterial);
    o.castShadow = !o.userData.mur && !o.userData.sol && !basique && o !== plafond;
  });
  couloir.groupe.traverse((o) => { if (o.isMesh) o.castShadow = false; });
  sol.castShadow = false;
  for (const b of bannieres) b.groupe.traverse((o) => { if (o.isMesh) o.castShadow = false; });

  // ── Porte de retour : les bannières du passage secret ──
  //    (le chemin part de l'arrêt devant l'estrade, passe à côté du trône, traverse les bannières et entre dans le couloir ;
  //     à l'arrivée, le moteur le rejoue à l'envers : on sort du couloir, les bannières s'écartent, on descend de l'estrade)
  const arretPassage = { x: -3.0, z: -4.9 };
  const porteRetour = {
    groupe: (() => { const g = new THREE.Group(); g.position.set(XP, 0, -P + 0.17); return g; })(),
    ouverture: 0, cible: 0,
    arret: { x: arretPassage.x, z: arretPassage.z, yaw: -0.05, pitch: 0.04 },
    traversee: { x: XP, z: -P - 1.5, yaw: 0, pitch: 0 },
    delaiOuverture: 900,
    parcours: {
      duree: 4.4,
      points: [
        { x: arretPassage.x, y: OEIL, z: arretPassage.z },
        { x: -3.15, y: OEIL, z: -6.05 },
        { x: -2.95, y: OEIL + YE, z: -7.25 },
        { x: XP, y: OEIL + YE, z: -8.55 },
        { x: XP, y: OEIL + YE, z: -9.5 },
        { x: XP, y: OEIL + YE, z: -10.4 },
        { x: XP, y: OEIL + YE, z: -11.2 }
      ]
    },
    _k: 0, _pousse: -1, _vu: 0,
    animer(dt) {
      // le moteur met « ouverture » à 1 d'un coup quand on arrive par le passage : on vient alors de derrière
      if (this.cible > 0 && this._k < 0.02 && this._vu === 0) this._pousse = this.ouverture >= 1 ? 1 : -1;
      this._vu = this.cible;
      const v = this.cible > this._k ? dt / 0.7 : dt / 1.4;
      this._k = this.cible > this._k ? Math.min(this.cible, this._k + v) : Math.max(this.cible, this._k - v);
    }
  };
  for (const b of bPassage) for (const m of [b.face, b.dos]) m.userData.action = { type: 'retour' };

  // ── Paysans : « Révolte ! » quand on passe tout près ──
  let arme = true, dernierCri = -99;
  const visiteur = () => moteur?.visiteur?.() || null;

  let tPrec = 0, rebond = 0;
  return {
    groupe, cases, porte: portail.porte, porteRetour, sol,
    entree: { x: arretPassage.x, z: arretPassage.z, yaw: 3.25, pitch: 0.0 },
    depart: { x: 2.3, z: 6.6, yaw: 0.16, pitch: 0.02 },
    lumieresOmbre: { fortes: [feu], legeres: [plafonnier] },
    limites: { minX: -L + 0.7, maxX: L - 0.7, minZ: -P + 0.7, maxZ: P - 0.7 },
    obstacles: [
      { x: 0, z: Z_TRONE, r: 1.0 },                                     // trône
      { x: -1.5, z: Z_TRONE + 0.3, r: 0.6 }, { x: 1.5, z: Z_TRONE + 0.3, r: 0.6 },   // chevaliers
      { x: -4.1, z: -7.75, r: 0.5 }, { x: 4.1, z: -7.75, r: 0.5 },       // gardes de l'estrade
      { x: -4.1, z: -P + 0.75, r: 0.45 }, { x: 4.1, z: -P + 0.75, r: 0.45 },
      ...colonnes.map((c) => ({ x: c.x, z: c.z, r: 0.65 })),
      ...paysans.map((q) => ({ x: q.x, z: q.z, r: 0.45 })),
      { x: L - 0.7, z: Z_PORTE - 2.2, r: 0.5 }, { x: L - 0.7, z: Z_PORTE + 2.2, r: 0.5 },   // gardes de la porte
      { x: 0, z: P - 0.5, r: 1.5 },                                    // foyer
      { x: -2.6, z: P - 0.6, r: 0.6 }, { x: 2.6, z: P - 0.6, r: 0.6 },   // armures
      { x: -L + 0.3, z: 7.9, r: 0.6 }                                   // râtelier
    ],
    brouillard: 0x0a0909,
    animer(t) {
      const dt = Math.min(0.05, Math.max(0, t - tPrec)); tPrec = t;
      vaciller(flammes, t);
      braises.animer(dt, t);
      poussiere.animer(dt, t);
      feu.intensity = 32 + 6 * Math.sin(t * 11.7) + 4 * Math.sin(t * 5.3);
      lustres.forEach((l, i) => { l.intensity = 10 + 1.2 * Math.sin(t * (8 + i) + i * 2) + 0.7 * Math.sin(t * 19 + i); });
      torches.forEach((l, i) => { l.intensity = 12 + 1.6 * Math.sin(t * (9 + i) + i * 3) + Math.sin(t * 23 + i); });
      couloir.animer(t);
      portail.animer(t);
      for (const p of assis) p.animer(t);
      for (const g of gardes) g.animer(t);

      // bannières : le passage s'écarte comme un drapé, puis retombe avec un petit balancement
      const k = porteRetour._k;
      if (k < 0.01 && porteRetour._kPrec > 0.01) rebond = 1;
      porteRetour._kPrec = k;
      rebond = Math.max(0, rebond - dt * 0.6);
      const lisse = k * k * (3 - 2 * k);
      for (const b of bannieres) {
        const passage = bPassage.includes(b);
        b.deformer(t, passage ? lisse : 0, porteRetour._pousse, 1 + (passage ? rebond * 6 * Math.sin(t * 5) : 0));
      }

      // paysans : ils crient « Révolte ! » et brandissent leurs fourches quand on passe tout près
      const v = visiteur();
      let dMin = 99;
      if (v) for (const q of paysans) dMin = Math.min(dMin, Math.hypot(v.x - q.x, v.z - q.z));
      if (arme && dMin < RAYON_CRI && !moteur?.occupe?.()) {
        arme = false; dernierCri = t;
        for (const q of paysans) q.p.crier(t + q.delai);
        moteur?.jouer?.(SON_REVOLTE);
      }
      if (!arme && dMin > RAYON_REARME && t - dernierCri > 3.5) arme = true;
      for (const q of paysans) {
        let vers = null;
        if (v) {
          const a = Math.atan2(-(v.x - q.x), -(v.z - q.z)) - q.ry;
          vers = Math.atan2(Math.sin(a), Math.cos(a));
        }
        q.p.animer(t, vers);
      }
    }
  };
}

// ── Le couloir étroit derrière les bannières : bas de l'escalier secret qui descend de la chambre du roi ──
function construireCouloir({ res, add, flammes, WP, HP }) {
  const g = new THREE.Group(); add(g);
  const x0 = XP, zMur = -P, y0 = YE;
  const lPlat = 2.6, nMarches = 6, giron = 0.3, hauteur = 0.2;
  const zEsc = zMur - lPlat, zFond = zEsc - nMarches * giron - 0.4;
  const matPierre = (rx, ry) => res.materiau('mur', rx, ry, { color: 0x8e8981, roughness: 0.95, relief: 1.6 });
  const yHaut = y0 + 2.3, yTop = y0 + nMarches * hauteur + 2.3;
  for (const sx of [-1, 1]) {
    const lg = zMur - zFond;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(lg, yTop - y0 + 0.2), matPierre(lg / 2.6, (yTop - y0) / 2.6));
    m.position.set(x0 + sx * WP, (yTop + y0 - 0.2) / 2, (zMur + zFond) / 2); m.rotation.y = -sx * Math.PI / 2; g.add(m);
  }
  const fond = new THREE.Mesh(new THREE.PlaneGeometry(2 * WP, yTop - y0), matPierre(0.5, 2));
  fond.position.set(x0, (yTop + y0) / 2, zFond); g.add(fond);
  // sol et marches (une seule géométrie)
  const matMarche = res.materiau('sol', 1 / 1.6, 1 / 1.6, { color: 0x8f877c, roughness: 1, relief: 0.9 });
  const geos = [];
  const dalle = (z1, z2, yTopD, ep) => { const b = new THREE.BoxGeometry(2 * WP, ep, z1 - z2); b.translate(x0, yTopD - ep / 2, (z1 + z2) / 2); geos.push(b); };
  dalle(zMur + 0.02, zEsc, y0, 0.3);
  for (let k = 0; k < nMarches; k++) dalle(zEsc - k * giron, zEsc - (k + 1) * giron - 0.02, y0 + (k + 1) * hauteur, (k + 1) * hauteur + 0.3);
  dalle(zEsc - nMarches * giron, zFond, y0 + nMarches * hauteur, nMarches * hauteur + 0.3);
  g.add(new THREE.Mesh(mergeGeometries(geos), matMarche));
  // plafond : plat, puis en pente au-dessus des marches
  const matPlafond = matPierre(0.6, 1.2);
  const plat = new THREE.Mesh(new THREE.PlaneGeometry(2 * WP, lPlat), matPlafond); plat.rotation.x = Math.PI / 2; plat.position.set(x0, yHaut, (zMur + zEsc) / 2); g.add(plat);
  const lp = zEsc - zFond, dh = nMarches * hauteur;
  const pente = new THREE.Mesh(new THREE.PlaneGeometry(2 * WP, Math.hypot(lp, dh)), matPlafond);
  pente.position.set(x0, yHaut + dh / 2, (zEsc + zFond) / 2);
  pente.rotation.x = Math.PI / 2 - Math.atan2(dh, lp);
  g.add(pente);
  // dos du mur autour de l'arcade (vu depuis le couloir)
  {
    const f = new THREE.Shape();
    f.moveTo(-WP, 0); f.lineTo(WP, 0); f.lineTo(WP, 2.3); f.lineTo(-WP, 2.3); f.closePath();
    const trou = new THREE.Path(); trou.moveTo(-WP, 0.001); trou.lineTo(-WP, HP); trou.absarc(0, HP, WP, Math.PI, 0, true); trou.lineTo(WP, 0.001); trou.closePath();
    f.holes.push(trou);
    const m = new THREE.Mesh(new THREE.ShapeGeometry(f, 16), matPierre(0.4, 0.8));
    m.position.set(x0, y0, zMur - 0.01); m.rotation.y = Math.PI; g.add(m);
  }
  // une torche au mur du couloir, qui éclaire à peine
  const t = new THREE.Group(); t.position.set(x0 - WP + 0.02, y0 + 1.5, zMur - 1.7); t.rotation.y = Math.PI / 2; g.add(t);
  const support = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.26), MATERIAUX.FER); support.position.set(0, 0, 0.13); t.add(support);
  const manche = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.028, 0.45, 8), new THREE.MeshStandardMaterial({ color: 0x3e2614, roughness: 0.9 }));
  manche.position.set(0, 0.13, 0.28); manche.rotation.x = 0.3; t.add(manche);
  const f = creerFlamme(0.5); f.position.set(0, 0.43, 0.35); t.add(f); flammes.push(f);
  const lum = new THREE.PointLight(0xffb070, 3.5, 4.5, 1.5);
  lum.position.set(x0, y0 + 1.6, zMur - 1.6); g.add(lum);
  return { groupe: g, animer(tt) { lum.intensity = 3.5 + 0.5 * Math.sin(tt * 10.3) + 0.4 * Math.sin(tt * 23); } };
}

// ── La grande porte du château : deux vantaux de chêne bardés de fer, sous un arc brisé à claveaux ;
//    derrière, le jour de la cour ──
function construirePortail({ res, add, fondre, bloc, matPierreClaire, formePorte, DW, DH, DR, DC, aApex }) {
  const g = new THREE.Group(); g.position.set(L, 0, Z_PORTE); g.rotation.y = -Math.PI / 2; add(g);
  const fer = MATERIAUX.FER;
  // encadrement : arc de claveaux en saillie, piédroits
  const cadre = formePorte(0, 0, 0.42);
  cadre.holes.push(formePorte(0, 0, 0));
  const geoCadre = new THREE.ExtrudeGeometry(cadre, { depth: 0.36, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 1, curveSegments: 20 });
  const matCadre = res.materiau('mur', 1 / 1.2, 1 / 1.2, { color: 0xc0b8aa, roughness: 0.95, relief: 1.4 });
  const mCadre = new THREE.Mesh(geoCadre, matCadre); mCadre.position.z = -0.12; g.add(mCadre);
  // écu au K au-dessus de la porte
  {
    const apex = DH + Math.sqrt(DR * DR - DC * DC);
    const ecu = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.875), new THREE.MeshStandardMaterial({ map: texEcuTabard(), transparent: true, alphaTest: 0.3, roughness: 0.6, metalness: 0.2 }));
    ecu.position.set(0, apex + 0.75, 0.05); g.add(ecu);
  }
  // le jour derrière : un court porche, le sol de la cour, la lumière
  const prof = 1.6;
  const jour = new THREE.Mesh(new THREE.PlaneGeometry(2 * DW + 0.6, 6), new THREE.MeshBasicMaterial({ map: texJour(), fog: false }));
  jour.position.set(0, 3, -prof); g.add(jour);
  for (const sx of [-1, 1]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(prof, 6), res.materiau('mur', prof / 3, 2, { color: 0xb8b2a8, roughness: 0.95 }));
    m.position.set(sx * DW, 3, -prof / 2); m.rotation.y = -sx * Math.PI / 2; g.add(m);
  }
  const solPorche = new THREE.Mesh(new THREE.PlaneGeometry(2 * DW, prof), res.materiau('sol', 1, 0.5, { color: 0x9a9286, roughness: 1 }));
  solPorche.rotation.x = -Math.PI / 2; solPorche.position.set(0, 0.002, -prof / 2); g.add(solPorche);
  // seuil
  const seuil = new THREE.Mesh(new THREE.BoxGeometry(2 * DW + 0.2, 0.08, 0.5), matPierreClaire); seuil.position.set(0, 0.04, 0); g.add(seuil);

  // les deux vantaux : demi-arc brisé, planches verticales, pentures de fer, clous, anneaux
  const matVantail = new THREE.MeshStandardMaterial({ map: texPlanches(), roughness: 0.82, color: 0xb89a80 });
  matVantail.map.wrapS = matVantail.map.wrapT = THREE.RepeatWrapping; matVantail.map.repeat.set(0.33, 0.2);
  const vantaux = [];
  const apex = DH + Math.sqrt(DR * DR - DC * DC);
  for (const s of [-1, 1]) {
    // forme d'un vantail dans le repère de la porte, puis ramenée à sa charnière (x = s·DW)
    const f = new THREE.Shape();
    if (s < 0) {
      f.moveTo(-DW, 0); f.lineTo(0, 0); f.lineTo(0, apex - 0.01);
      f.absarc(DC, DH, DR, aApex, Math.PI, false);
    } else {
      f.moveTo(0, 0); f.lineTo(DW, 0); f.lineTo(DW, DH);
      f.absarc(-DC, DH, DR, 0, Math.PI - aApex, false);
      f.lineTo(0, apex - 0.01);
    }
    f.closePath();
    const geo = new THREE.ExtrudeGeometry(f, { depth: 0.1, bevelEnabled: false, curveSegments: 14 });
    geo.translate(-s * DW, 0, 0);
    const pivot = new THREE.Group(); pivot.position.set(s * DW, 0, -0.05); g.add(pivot);
    pivot.add(new THREE.Mesh(geo, matVantail));
    // pentures (bandes de fer qui partent de la charnière) et clous
    const geos = [];
    const pousser = (q) => { const qq = q.index ? q.toNonIndexed() : q; qq.clearGroups(); for (const k of Object.keys(qq.attributes)) if (!['position', 'normal', 'uv'].includes(k)) qq.deleteAttribute(k); geos.push(qq); };
    const dir = -s;                                         // vers le milieu de la porte
    for (const y of [0.55, 1.75, 2.95]) {
      const b = new THREE.BoxGeometry(DW * 0.92, 0.09, 0.025); b.translate(dir * DW * 0.46, y, 0.115); pousser(b);
      const c = new THREE.TorusGeometry(0.07, 0.018, 6, 12, Math.PI * 1.5); c.translate(dir * DW * 0.93, y + 0.02, 0.115); pousser(c);
      for (let k = 1; k < 7; k++) { const cl = new THREE.SphereGeometry(0.022, 6, 4); cl.translate(dir * DW * 0.13 * k, y, 0.13); pousser(cl); }
    }
    for (let y = 0.25; y < DH + 0.8; y += 0.4) for (let k = 1; k <= 3; k++) {
      if (Math.abs(((y - 0.55) % 1.2)) < 0.15) continue;
      const cl = new THREE.SphereGeometry(0.018, 6, 4); cl.translate(dir * DW * (0.25 * k), y, 0.11); pousser(cl);
    }
    const anneau = new THREE.TorusGeometry(0.11, 0.022, 8, 18); anneau.translate(dir * (DW - 0.25), 1.35, 0.14); pousser(anneau);
    const plaque = new THREE.CylinderGeometry(0.07, 0.07, 0.02, 12); plaque.rotateX(Math.PI / 2); plaque.translate(dir * (DW - 0.25), 1.47, 0.115); pousser(plaque);
    pivot.add(new THREE.Mesh(mergeGeometries(geos), fer));
    vantaux.push({ pivot, s });
  }
  const action = { type: 'porte' };
  g.traverse((o) => { if (o.isMesh && vantaux.some((v) => o.parent === v.pivot)) o.userData.action = action; });

  const porte = {
    groupe: g, action,
    ouverture: 0, cible: 0,
    arret: { x: L - 3.4, z: Z_PORTE, yaw: -Math.PI / 2, pitch: 0.08 },
    traversee: { x: L + 1.2, z: Z_PORTE, yaw: -Math.PI / 2, pitch: 0.02 },
    delaiOuverture: 1800,
    animer(dt) {
      this.ouverture += (this.cible - this.ouverture) * Math.min(1, dt * 1.3);
      const a = this.ouverture * 1.35;
      for (const v of vantaux) v.pivot.rotation.y = v.s < 0 ? -a : a;
    }
  };
  return { porte, animer() {} };
}
