// Salle 2 — La salle à manger (cases 8 à 10)
// D'après les scènes de repas de la série : pierre grise un peu froide, longue table de chêne sombre,
// grand fauteuil du roi à dossier gothique (deux lancettes) en bout de table devant la cheminée,
// vitrail à losanges rouges, verts, violets et bleus, cheminée, peaux et toisons suspendues,
// étain, pichets de grès, pain, verdure, rôti, tarte aux fruits rouges, chandeliers de fer.
// On arrive de la Table ronde par la porte du mur ouest ; la porte du mur sud ouvre sur
// l'escalier en colimaçon qui monte à la chambre du roi (la montée est jouée par le moteur : porte.parcours).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rng } from '../textures.js';
import { creerConvive } from './convives.js';
import { creerCase, creerPorte, creerParchemin, creerFlamme, creerBraises, creerPoussiere, vaciller, MATERIAUX } from '../elements.js';

const L = 7.5, P = 5, H = 5.6;          // demi-largeur (x), demi-profondeur (z), hauteur
const OEIL = 1.65;

export const ressources = { textures: ['mur', 'sol', 'bois', 'bois-sombre'] };

// ── Petites textures dessinées ──
function toile(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
function tex(c, rep) {
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
}

// Vitrail de la salle à manger : petits losanges très saturés, sertis de plomb noir
function texVitrail() {
  const r = rng(41), W = 256, H = 512;
  const [c, g] = toile(W, H);
  g.fillStyle = '#111'; g.fillRect(0, 0, W, H);
  const couleurs = ['#d0202c', '#e0482a', '#1f9a3a', '#3cc04a', '#7a2fc0', '#9b4ad8', '#2a4cc8', '#d0202c', '#c81e6e', '#e89a22'];
  const s = 42;
  for (let j = -1; j < H / (s / 2) + 2; j++) for (let i = -1; i < W / s + 2; i++) {
    const cx = i * s + (j % 2 ? s / 2 : 0), cy = j * s / 2;
    const col = couleurs[Math.floor(r() * couleurs.length)];
    const gr = g.createRadialGradient(cx, cy, 2, cx, cy, s / 2);
    gr.addColorStop(0, '#fff6e0'); gr.addColorStop(0.25, col); gr.addColorStop(1, col);
    g.fillStyle = gr;
    g.beginPath(); g.moveTo(cx, cy - s / 2); g.lineTo(cx + s / 2, cy); g.lineTo(cx, cy + s / 2); g.lineTo(cx - s / 2, cy); g.closePath(); g.fill();
    g.fillStyle = `rgba(0,0,0,${r() * 0.25})`; g.fill();
  }
  g.strokeStyle = '#141210'; g.lineWidth = 4;
  for (let k = -H; k < W + H; k += s) {
    g.beginPath(); g.moveTo(k, 0); g.lineTo(k + H, H); g.stroke();
    g.beginPath(); g.moveTo(k, H); g.lineTo(k + H, 0); g.stroke();
  }
  g.lineWidth = 12; g.strokeRect(0, 0, W, H);
  return tex(c);
}

// Peau suspendue : contour irrégulier de peau tannée et poils dessinés trait par trait
export function texPeau(base, seed, longue = true) {
  const r = rng(seed), W = 256, H = 384;
  const [c, g] = toile(W, H);
  const pts = [];
  for (let k = 0; k < 28; k++) {
    const a = (k / 28) * Math.PI * 2;
    const rx = W * 0.44 * (0.82 + r() * 0.2), ry = H * 0.46 * (0.85 + r() * 0.15);
    const pince = longue ? 1 - 0.25 * Math.max(0, Math.cos(a * 2)) : 1;
    pts.push([W / 2 + Math.sin(a) * rx * pince, H / 2 - Math.cos(a) * ry]);
  }
  g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
  g.fillStyle = `rgb(${base.join(',')})`; g.fill();
  g.save(); g.clip();
  for (let i = 0; i < 3800; i++) {
    const x = r() * W, y = r() * H, l = 6 + r() * 16, k = (r() - 0.5) * 70;
    g.strokeStyle = `rgba(${base.map((v) => Math.max(0, Math.min(255, Math.round(v + k)))).join(',')},0.55)`;
    g.lineWidth = 1 + r() * 1.5;
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + (r() - 0.5) * 6, y + l / 2, x + (r() - 0.5) * 8, y + l); g.stroke();
  }
  const ombre = g.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, H * 0.55);
  ombre.addColorStop(0, 'rgba(0,0,0,0)'); ombre.addColorStop(1, 'rgba(0,0,0,0.45)');
  g.fillStyle = ombre; g.fillRect(0, 0, W, H);
  g.restore();
  return tex(c);
}

// Osier tressé (corbeille)
function texOsier() {
  const r = rng(13), W = 128, H = 64;
  const [c, g] = toile(W, H);
  g.fillStyle = '#5a3c1c'; g.fillRect(0, 0, W, H);
  for (let j = 0; j < 8; j++) for (let i = 0; i < 16; i++) {
    const v = 150 + r() * 50;
    g.fillStyle = `rgb(${v},${v * 0.72},${v * 0.4})`;
    const dec = (i + j) % 2 ? 0 : 4;
    g.fillRect(i * 8 + 1, j * 8 + dec / 2, 6, 6);
  }
  return tex(c, [3, 1]);
}

export function construireSalleAManger({ decor = [], res }) {
  const groupe = new THREE.Group();
  const flammes = [];
  const add = (m, parent = groupe) => { parent.add(m); return m; };
  const boite = (w, h, d, mat, x, y, z, ry = 0, parent = groupe) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z); m.rotation.y = ry; return add(m, parent);
  };
  const tour = (profil, mat, seg = 18) => new THREE.Mesh(new THREE.LatheGeometry(profil.map(([r, y]) => new THREE.Vector2(r, y)), seg), mat);

  // ── Matériaux : pierre grise un peu froide, chêne très sombre, étain, grès ──
  const pierre = (rx, ry, teinte = 0xa9a59f, relief = 1.5) => res.materiau('mur', rx, ry, { color: teinte, roughness: 0.95, relief });
  const matChene = res.materiau('bois-sombre', 1, 1, { color: 0x5a3c28, roughness: 0.72 });
  const matPlateau = res.materiau('bois-sombre', 3, 0.5, { color: 0x4f3322, roughness: 0.6 });
  const matBoisClair = res.materiau('bois', 1, 1, { color: 0x8a6446, roughness: 0.8 });
  const fer = MATERIAUX.FER;
  const etain = new THREE.MeshStandardMaterial({ color: 0x7c7b77, metalness: 0.75, roughness: 0.5 });
  const gres = new THREE.MeshStandardMaterial({ color: 0x6e4c34, roughness: 0.55 });
  const gresClair = new THREE.MeshStandardMaterial({ color: 0xa88a66, roughness: 0.6 });
  const matCire = new THREE.MeshStandardMaterial({ color: 0xf0e2c2, roughness: 0.6, emissive: 0x2a1a08 });

  // ── Lumières : bougies, appliques et cheminée ──
  add(new THREE.HemisphereLight(0xd6d8dc, 0x1e1a16, 0.55));
  // lumière de plateau au-dessus de la table, comme sur le tournage
  const plafonnier = add(new THREE.SpotLight(0xffeedd, 46, 13, 0.78, 0.95, 1.2));
  plafonnier.position.set(0, 5.4, 0.9);
  plafonnier.target.position.set(0, 0.8, 0); add(plafonnier.target);
  plafonnier.castShadow = true;
  plafonnier.shadow.mapSize.set(1024, 1024);
  plafonnier.shadow.bias = -0.0004; plafonnier.shadow.normalBias = 0.02;
  plafonnier.shadow.camera.near = 1; plafonnier.shadow.camera.far = 12;
  const feu = add(new THREE.PointLight(0xff9448, 40, 14, 1.5));
  feu.position.set(L - 0.75, 0.9, 0);
  feu.castShadow = true;
  feu.shadow.mapSize.set(512, 512);
  feu.shadow.bias = -0.002; feu.shadow.normalBias = 0.03;
  feu.shadow.camera.near = 0.3; feu.shadow.camera.far = 14;
  const bougiesTable = add(new THREE.PointLight(0xffb066, 7, 6, 1.6));
  bougiesTable.position.set(0, 1.45, 0);
  const appliques = [];

  const bougie = (x, y, z, h = 0.22, parent = groupe, r = 0.035) => {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 10), matCire); b.position.set(x, y + h / 2, z); add(b, parent);
    const f = creerFlamme(0.2); f.position.set(x, y + h + 0.06, z); add(f, parent); flammes.push(f);
  };

  // ── Sol, murs, plafond ──
  const sol = new THREE.Mesh(new THREE.PlaneGeometry(2 * L, 2 * P), res.materiau('sol', 2 * L / 3.2, 2 * P / 3.2, { color: 0x7c746b, roughness: 1, relief: 0.9 }));
  sol.rotation.x = -Math.PI / 2; sol.userData.sol = true; add(sol);
  const mur = (w, x, z, ry) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, H), pierre(w / 3.4, H / 3.4));
    m.position.set(x, H / 2, z); m.rotation.y = ry; m.userData.mur = true; return add(m);
  };
  mur(2 * L, 0, -P, 0); mur(2 * P, -L, 0, Math.PI / 2); mur(2 * P, L, 0, -Math.PI / 2);

  // mur sud percé pour la porte de l'escalier (forme exacte du battant : rectangle + plein cintre)
  const XE = 4.6;                                     // abscisse de la porte de l'escalier
  const formeMurSud = new THREE.Shape();
  formeMurSud.moveTo(-L, 0); formeMurSud.lineTo(L, 0); formeMurSud.lineTo(L, H); formeMurSud.lineTo(-L, H); formeMurSud.closePath();
  const trou = new THREE.Path();
  const xs = -XE;                                     // le mur est tourné d'un demi-tour : x local = -x monde
  trou.moveTo(xs - 0.95, 0.001); trou.lineTo(xs - 0.95, 2.5); trou.absarc(xs, 2.5, 0.95, Math.PI, 0, true); trou.lineTo(xs + 0.95, 0.001); trou.closePath();
  formeMurSud.holes.push(trou);
  const murSud = new THREE.Mesh(new THREE.ShapeGeometry(formeMurSud, 24), pierre(1 / 3.4, 1 / 3.4));
  murSud.position.set(0, 0, P); murSud.rotation.y = Math.PI; murSud.userData.mur = true; add(murSud);
  murSud.userData.ombrePorteuse = true;               // arrête la lumière du feu côté escalier

  const plafond = new THREE.Mesh(new THREE.PlaneGeometry(2 * L, 2 * P), res.materiau('bois-sombre', 4, 3, { color: 0x30221a }));
  plafond.rotation.x = Math.PI / 2; plafond.position.y = H; plafond.userData.mur = true; add(plafond);
  const matPoutre = res.materiau('bois', 1, 4, { color: 0x4a3426 });
  for (let x = -L + 1.25; x < L; x += 2.5) boite(0.38, 0.48, 2 * P, matPoutre, x, H - 0.24, 0);
  // plinthe de grosses pierres au pied des murs
  const matPlinthe = pierre(4, 0.12, 0x8f877d, 1.2);
  boite(2 * L, 0.24, 0.12, matPlinthe, 0, 0.12, -P + 0.06);
  boite(0.12, 0.24, 2 * P, matPlinthe, L - 0.06, 0.12, 0);

  // ── Deux vitraux en lancette (mur nord, de part et d'autre du grand fauteuil) ──
  const wV = 0.92, hV = 1.75, y0V = 2.15;
  const lancette = (w, h) => {
    const s = new THREE.Shape();
    s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h);
    s.absarc(-w / 2, h, w, 0, Math.PI / 3, false);
    s.absarc(w / 2, h, w, (2 * Math.PI) / 3, Math.PI, false);
    s.closePath();
    return s;
  };
  const geoV = new THREE.ShapeGeometry(lancette(wV, hV), 16);
  {
    const uv = geoV.attributes.uv, pos = geoV.attributes.position, hT = hV + wV * 0.866;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) + wV / 2) / wV, pos.getY(i) / hT);
  }
  const matVitre = new THREE.MeshBasicMaterial({ map: texVitrail(), color: 0xe8e8e8 });
  const cadre = lancette(wV + 0.36, hV);
  cadre.holes.push(lancette(wV, hV));
  const geoCadre = new THREE.ExtrudeGeometry(cadre, { depth: 0.24, bevelEnabled: false, curveSegments: 16 });
  const matCadre = pierre(1 / 1.6, 1 / 1.6, 0xbab4a8);
  for (const xv of [-1.3, 1.3]) {
    const vitre = new THREE.Mesh(geoV, matVitre); vitre.position.set(xv, y0V, -P + 0.03); add(vitre);
    const ebrasement = new THREE.Mesh(geoCadre, matCadre); ebrasement.position.set(xv, y0V, -P); add(ebrasement);
    boite(wV + 0.6, 0.14, 0.34, matCadre, xv, y0V - 0.07, -P + 0.17);
  }
  // lumière froide qui tombe des vitraux sur le grand fauteuil
  const lumVitrail = add(new THREE.SpotLight(0xc4ccff, 14, 8, 0.75, 0.9, 1.5));
  lumVitrail.position.set(0, 3.6, -P + 0.25); lumVitrail.target.position.set(0, 0.6, -0.6); add(lumVitrail.target);

  // ── Cheminée à hotte (mur est) ──
  const ch = new THREE.Group(); ch.position.set(L, 0, 0); ch.rotation.y = -Math.PI / 2; add(ch);
  const matJambage = pierre(0.2, 0.6, 0xbab1a4);
  for (const sx of [-1, 1]) {
    boite(0.5, 1.95, 0.85, matJambage, sx * 1.35, 0.975, 0.42, 0, ch);
    boite(0.62, 0.16, 0.95, matJambage, sx * 1.35, 1.95, 0.47, 0, ch);
  }
  const fondFoyer = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 2.0), new THREE.MeshStandardMaterial({ color: 0x150d08, roughness: 1 }));
  fondFoyer.position.set(0, 1.0, 0.02); add(fondFoyer, ch);
  boite(3.3, 0.42, 1.0, pierre(1, 0.15, 0xc2b9ab), 0, 2.24, 0.5, 0, ch);          // linteau
  const profilHotte = new THREE.Shape();
  profilHotte.moveTo(0, 0); profilHotte.lineTo(0.98, 0); profilHotte.lineTo(0.5, H - 2.45); profilHotte.lineTo(0, H - 2.45); profilHotte.closePath();
  const geoHotte = new THREE.ExtrudeGeometry(profilHotte, { depth: 3.0, bevelEnabled: false });
  geoHotte.rotateY(-Math.PI / 2); geoHotte.translate(1.5, 2.45, 0);
  add(new THREE.Mesh(geoHotte, pierre(0.9, 0.9, 0xcfc6b8)), ch);
  boite(3.5, 0.1, 1.12, pierre(1, 0.1, 0x9e968b), 0, 2.5, 0.56, 0, ch);           // tablette
  boite(2.9, 0.08, 1.4, pierre(1, 0.45, 0x837a70), 0, 0.04, 0.85, 0, ch);         // âtre
  for (const dx of [-0.42, 0, 0.42]) {
    const buche = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.95, 8), matChene);
    buche.rotation.z = Math.PI / 2; buche.rotation.y = dx * 0.6; buche.position.set(dx * 0.3, 0.2 + Math.abs(dx) * 0.05, 0.6); add(buche, ch);
  }
  for (const sx of [-0.65, 0.65]) boite(0.05, 0.45, 0.6, fer, sx, 0.25, 0.6, 0, ch);
  for (const [dx, s, y] of [[0, 1.1, 0.55], [-0.42, 0.8, 0.45], [0.42, 0.85, 0.45], [0.12, 0.55, 0.85]]) {
    const f = creerFlamme(s); f.position.set(dx, y, 0.6); add(f, ch); flammes.push(f);
  }
  // pichets et bougies sur la tablette de la hotte
  for (const [x, h] of [[-1.25, 0.2], [1.2, 0.26]]) bougie(x, 2.55, 0.75, h, ch);
  { const p = tour([[0, 0], [0.06, 0], [0.075, 0.08], [0.06, 0.17], [0.04, 0.2], [0.045, 0.22], [0, 0.2]], gres); p.position.set(-0.8, 2.55, 0.7); add(p, ch); }

  // ── Appliques de fer à trois bougies ──
  const applique = (x, z, ry, avecLumiere = true, portee = 7.5) => {
    const g = new THREE.Group(); g.position.set(x, 2.35, z); g.rotation.y = ry;
    boite(0.07, 0.55, 0.03, fer, 0, 0, 0.015, 0, g);
    boite(0.04, 0.04, 0.32, fer, 0, -0.12, 0.17, 0, g);
    const plat = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.03, 16), fer); plat.position.set(0, -0.1, 0.34); g.add(plat);
    for (const [dx, dz, h] of [[-0.09, 0, 0.2], [0.09, 0, 0.26], [0, 0.08, 0.16]]) bougie(dx, -0.085, 0.34 + dz, h, g, 0.025);
    add(g);
    if (avecLumiere) {
      const l = add(new THREE.PointLight(0xffcf98, 11, portee, 1.5));
      l.position.set(x + Math.sin(ry) * 0.6, 2.75, z + Math.cos(ry) * 0.6); appliques.push(l);
    }
  };
  applique(-2.55, -P, 0); applique(2.55, -P, 0);
  // (côté sud, la lumière reste loin de l'escalier : elle traverserait le mur)
  applique(-2.3, P, Math.PI, true, 5.5); applique(2.2, P, Math.PI, false); applique(-L, -1.9, Math.PI / 2, false);
  applique(-L, 1.9, Math.PI / 2, false); applique(-5.6, P, Math.PI, false);

  // ── Peaux et toisons suspendues ──
  const peau = (x, y, z, ry, w, h, t) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 1, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.rotation.y = ry; m.position.addScaledVector(new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry)), 0.06);
    m.rotation.z = (x % 1) * 0.05; return add(m);
  };
  // deux toisons claires au-dessus de la desserte (mur sud), pendues à une perche
  const perche = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.2, 8), matBoisClair);
  perche.rotation.z = Math.PI / 2; perche.position.set(-4.0, 3.15, P - 0.14); add(perche);
  for (const sx of [-1, 1]) boite(0.05, 0.2, 0.15, fer, -4.0 + sx * 0.95, 3.2, P - 0.08);
  peau(-4.5, 2.45, P, Math.PI, 0.85, 1.4, texPeau([214, 196, 160], 3));
  peau(-3.55, 2.5, P, Math.PI, 0.8, 1.3, texPeau([190, 168, 130], 8));
  // grande fourrure sombre à côté de la cheminée
  peau(L, 2.55, -3.3, -Math.PI / 2, 1.35, 1.9, texPeau([72, 52, 38], 21, false));

  // ── Desserte sous les toisons ──
  const desserte = new THREE.Group(); desserte.position.set(-4.0, 0, P - 0.36); add(desserte);
  boite(1.7, 0.08, 0.6, matChene, 0, 0.86, 0, 0, desserte);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) boite(0.09, 0.82, 0.09, matChene, sx * 0.76, 0.41, sz * 0.23, 0, desserte);
  boite(1.5, 0.06, 0.4, matChene, 0, 0.2, 0, 0, desserte);
  { const p = tour([[0, 0], [0.07, 0], [0.09, 0.06], [0.1, 0.15], [0.085, 0.24], [0.05, 0.3], [0.045, 0.34], [0.058, 0.36], [0, 0.33]], gres); p.position.set(-0.45, 0.9, 0); desserte.add(p); }
  { const b = tour([[0, 0], [0.09, 0], [0.16, 0.05], [0.19, 0.1], [0.17, 0.1], [0.14, 0.06], [0, 0.03]], etain); b.position.set(0.15, 0.9, 0); desserte.add(b); }
  const candelabre = (x, y, z, n, parent, ecart = 0.13) => {
    const pied = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.09, 0.04, 14), fer); pied.position.set(x, y + 0.02, z); add(pied, parent);
    const tige = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.26, 6), fer); tige.position.set(x, y + 0.15, z); add(tige, parent);
    boite(ecart * (n - 1) + 0.05, 0.025, 0.025, fer, x, y + 0.28, z, 0, parent);
    for (let k = 0; k < n; k++) {
      const dx = (k - (n - 1) / 2) * ecart;
      const coupelle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.02, 0.03, 10), fer); coupelle.position.set(x + dx, y + 0.3, z); add(coupelle, parent);
      bougie(x + dx, y + 0.31, z, 0.16 + ((k * 7) % 3) * 0.05, parent, 0.022);
    }
  };
  candelabre(0.6, 0.9, 0.05, 2, desserte);

  // ── Vaisselier (mur ouest, côté nord) ──
  const vs = new THREE.Group(); vs.position.set(-L + 0.3, 0, -3.3); vs.rotation.y = Math.PI / 2; add(vs);
  boite(1.7, 0.95, 0.55, matChene, 0, 0.475, 0, 0, vs);
  for (const sx of [-0.42, 0.42]) {
    boite(0.74, 0.7, 0.02, res.materiau('bois-sombre', 0.5, 0.5, { color: 0x3e2a1c }), sx, 0.5, 0.28, 0, vs);
    const anneau = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.008, 6, 12), fer); anneau.position.set(sx * 0.35, 0.55, 0.3); vs.add(anneau);
  }
  boite(1.76, 0.05, 0.6, matChene, 0, 0.97, 0, 0, vs);
  for (const sx of [-1, 1]) boite(0.07, 1.3, 0.3, matChene, sx * 0.83, 1.65, -0.12, 0, vs);
  boite(1.72, 1.3, 0.03, matChene, 0, 1.65, -0.27, 0, vs);
  for (const y of [1.45, 2.0]) boite(1.6, 0.04, 0.3, matChene, 0, y, -0.12, 0, vs);
  boite(1.85, 0.1, 0.36, matChene, 0, 2.33, -0.1, 0, vs);
  for (const [x, y] of [[-0.55, 1.47], [-0.15, 1.47], [0.25, 1.47], [-0.4, 2.02], [0.0, 2.02]]) {
    const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.015, 24), etain);
    pl.rotation.x = Math.PI / 2 - 0.22; pl.position.set(x, y + 0.18, -0.2); vs.add(pl);
  }
  { const p = tour([[0, 0], [0.06, 0], [0.075, 0.08], [0.06, 0.17], [0.04, 0.2], [0.045, 0.22], [0, 0.2]], gresClair); p.position.set(0.55, 1.47, -0.1); vs.add(p); }
  { const p = tour([[0, 0], [0.05, 0], [0.06, 0.06], [0.05, 0.13], [0.03, 0.16], [0, 0.15]], gres); p.position.set(0.45, 2.02, -0.1); vs.add(p); }
  { const b = tour([[0, 0], [0.08, 0], [0.13, 0.05], [0.15, 0.09], [0.13, 0.09], [0, 0.03]], matBoisClair); b.position.set(0.3, 0.99, 0.02); vs.add(b); }

  // ── La longue table de chêne ──
  const yT = 0.8, yS = yT + 0.045;
  const rT = rng(17);
  for (let k = 0; k < 5; k++) {
    const z = -0.56 + k * 0.28;
    boite(6.4, 0.09, 0.274, matPlateau, 0, yT + (rT() - 0.5) * 0.006, z);
  }
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) boite(0.16, yT - 0.045, 0.16, matChene, sx * 2.75, (yT - 0.045) / 2, sz * 0.5);
    boite(0.12, 0.1, 1.1, matChene, sx * 2.75, 0.2, 0);
  }
  boite(5.5, 0.12, 0.1, matChene, 0, 0.2, 0);
  boite(6.3, 0.1, 0.06, matChene, 0, yT - 0.09, -0.62); boite(6.3, 0.1, 0.06, matChene, 0, yT - 0.09, 0.62);

  // ── Sièges : le fauteuil du roi (dossier gothique) en bout de table, chaises à dossier bas ailleurs ──
  const ogive = (w, h) => {
    const s = new THREE.Shape();
    const r = w * 0.9;
    s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h);
    const a = Math.acos((r - w / 2) / r);
    s.absarc(w / 2 - r, h, r, 0, a, false);
    s.absarc(-w / 2 + r, h, r, Math.PI - a, Math.PI, false);
    s.closePath();
    return new THREE.ExtrudeGeometry(s, { depth: 0.025, bevelEnabled: false, curveSegments: 10 });
  };
  const matCreux = res.materiau('bois-sombre', 0.5, 1, { color: 0x2a1c12, roughness: 0.85 });
  const fauteuil = (x, z, ry, haut = 2.15) => {
    const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = ry;
    const l = 0.78, ys = 0.5;
    const part = (w, h, d, px, py, pz, m = matChene) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(px, py, pz); c.add(o); return o; };
    part(l, 0.08, 0.6, 0, ys, 0);
    part(l - 0.1, haut, 0.06, 0, ys + haut / 2, 0.28);
    for (const sx of [-1, 1]) {
      part(0.1, ys + haut + 0.05, 0.1, sx * l / 2, (ys + haut + 0.05) / 2, 0.28);
      part(0.09, ys, 0.09, sx * (l / 2 - 0.03), ys / 2, -0.26);
      part(0.07, 0.07, 0.6, sx * l / 2, ys + 0.32, 0);
      part(0.08, 0.32, 0.08, sx * l / 2, ys + 0.16, -0.26);
      // pinacles
      const pin = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.3, 4), matChene);
      pin.position.set(sx * l / 2, ys + haut + 0.2, 0.28); pin.rotation.y = Math.PI / 4; c.add(pin);
      // les deux lancettes sculptées du dossier
      const o = new THREE.Mesh(ogive(0.22, haut * 0.55), matCreux);
      o.position.set(sx * 0.15, ys + 0.28, 0.245); o.rotation.y = Math.PI; c.add(o);
    }
    // fronton en pignon, crête et fleuron
    const pg = new THREE.Shape(); pg.moveTo(-l / 2 + 0.05, 0); pg.lineTo(l / 2 - 0.05, 0); pg.lineTo(0, 0.42); pg.closePath();
    const fr = new THREE.Mesh(new THREE.ExtrudeGeometry(pg, { depth: 0.08, bevelEnabled: false }), matChene);
    fr.position.set(0, ys + haut, 0.24); c.add(fr);
    const fl = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.18, 4), matChene); fl.position.set(0, ys + haut + 0.5, 0.28); c.add(fl);
    part(l - 0.1, 0.06, 0.1, 0, ys + haut * 0.62, 0.25);
    add(c); return c;
  };
  const chaise = (x, z, ry) => {
    const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = ry;
    const l = 0.56, ys = 0.48, hd = 0.62;
    const part = (w, h, d, px, py, pz) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matChene); o.position.set(px, py, pz); c.add(o); };
    part(l, 0.06, 0.5, 0, ys, 0);
    for (const sx of [-1, 1]) {
      part(0.07, ys + hd, 0.07, sx * (l / 2 - 0.03), (ys + hd) / 2, 0.22);
      part(0.06, ys, 0.06, sx * (l / 2 - 0.03), ys / 2, -0.21);
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), matChene); b.position.set(sx * (l / 2 - 0.03), ys + hd + 0.04, 0.22); c.add(b);
    }
    part(l - 0.06, 0.14, 0.04, 0, ys + hd - 0.1, 0.22);
    part(l - 0.06, 0.1, 0.04, 0, ys + hd * 0.45, 0.22);
    part(l - 0.06, 0.05, 0.05, 0, 0.14, -0.21);
    add(c); return c;
  };
  fauteuil(3.85, 0, Math.PI / 2, 1.85);                // fauteuil du roi, en bout de table devant la cheminée
  chaise(-1.9, -1.2, Math.PI + 0.06); chaise(0, -1.22, Math.PI); chaise(1.9, -1.2, Math.PI - 0.08);
  chaise(-1.9, 1.2, -0.05); chaise(0, 1.25, 0.1); chaise(1.9, 1.2, 0.03);
  chaise(-3.75, 0.05, -Math.PI / 2 + 0.1);

  // ── Les convives (personnages originaux en habits de repas) : le roi en bout de table,
  //    la reine à sa droite, et les parents de la reine ──
  const convives = [];
  const asseoir = (x, z, ry, o) => {
    const p = creerConvive(o); p.groupe.position.set(x, 0, z); p.groupe.rotation.y = ry;
    add(p.groupe); convives.push(p); return p;
  };
  asseoir(3.85, 0, Math.PI / 2, {                     // le roi : tunique bleu nuit, cape pourpre, couronne à fleurons
    robe: 0x24365e, garniture: 0xb8902f, manteau: 0x4a1f4a, peau: 0xd6a482, cheveux: 0x2e1d12,
    coiffure: 'court', barbe: 'courte', couronne: 'roi', gauche: 'table', droit: 'coupe', penche: -0.04, assise: 0.58, phase: 0.3, regard: 0.5
  });
  asseoir(1.9, -1.2, Math.PI - 0.08, {                // la reine : robe vert sauge, longue chevelure, fin diadème
    robe: 0x56704a, garniture: 0xc8a050, peau: 0xe2b79a, cheveux: 0x6a3a1e, coiffure: 'long', couronne: 'reine',
    jupe: true, carrure: 0.92, gauche: 'table', droit: 'table', penche: -0.06, phase: 2.1, regard: -0.6
  });
  asseoir(1.9, 1.2, 0.03, {                           // le père de la reine : surcot bleu, cheveux noirs bouclés, sans barbe
    robe: 0x34558a, garniture: 0x8a6a3a, peau: 0xcf9c7c, cheveux: 0x141010, coiffure: 'boucle',
    carrure: 1.12, gauche: 'cuisse', droit: 'pain', penche: 0.04, phase: 4.0, regard: 0.6
  });
  asseoir(0, -1.22, Math.PI, {                        // la mère de la reine : robe prune, guimpe blanche et voile sombre
    robe: 0x5a2436, garniture: 0x9a7a40, peau: 0xd6a688, cheveux: 0x2a2024, coiffure: 'guimpe',
    jupe: true, carrure: 0.98, gauche: 'croise', droit: 'croise', penche: 0.02, phase: 5.3, regard: -0.7
  });

  // ── Le repas ──
  const sur = (o, x, z, ry = 0) => { o.position.set(x, yS, z); o.rotation.y = ry; return add(o); };
  const profilGobelet = [[0, 0], [0.035, 0], [0.036, 0.008], [0.01, 0.02], [0.008, 0.09], [0.022, 0.1], [0.036, 0.13], [0.04, 0.17], [0.036, 0.17], [0.032, 0.13], [0, 0.112]];
  const profilAssiette = [[0, 0], [0.11, 0], [0.15, 0.018], [0.14, 0.02], [0.105, 0.007], [0, 0.007]];
  // assiette, gobelet (côté centre de la table) et couteau ; ry : orientation du convive
  const couvert = (x, z, ry) => {
    const g = new THREE.Group();
    g.add(tour(profilAssiette, etain, 24));
    const gob = tour(profilGobelet, etain, 14); gob.position.set(0.2, 0, 0.15); g.add(gob);
    const couteau = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.006, 0.2), etain); couteau.position.set(-0.19, 0.003, 0); couteau.rotation.y = 0.1; g.add(couteau);
    sur(g, x, z, ry);
  };
  for (const x of [-1.9, 0, 1.9]) { couvert(x, -0.42, 0); couvert(x, 0.42, Math.PI); }
  couvert(2.9, 0, Math.PI / 2); couvert(-2.9, 0, -Math.PI / 2);

  // pichets de grès
  const pichet = (x, z, ry, mat = gres) => {
    const g = new THREE.Group();
    g.add(tour([[0, 0], [0.07, 0], [0.085, 0.05], [0.095, 0.13], [0.085, 0.2], [0.052, 0.26], [0.046, 0.3], [0.058, 0.33], [0.048, 0.33], [0.036, 0.29], [0, 0.28]], mat));
    const anse = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.013, 6, 12, Math.PI), mat);
    anse.rotation.z = -Math.PI / 2; anse.position.set(0.085, 0.2, 0); g.add(anse);
    return sur(g, x, z, ry);
  };
  pichet(-0.35, 0.12, 0.4); pichet(-2.35, -0.18, 2.2, gresClair); pichet(2.45, 0.2, -0.6);
  // gobelets en plus, posés en désordre
  sur(tour(profilGobelet, etain, 14), -0.15, -0.05); sur(tour(profilGobelet, etain, 14), 1.35, 0.15);

  // chandeliers de table (fer, trois bougies)
  candelabre(-1.5, yS, 0.02, 3, groupe, 0.15);
  candelabre(1.55, yS, -0.03, 3, groupe, 0.15);

  // pains : une miche et des pains longs sur une planche, des petits pains dans la corbeille
  const matPain = new THREE.MeshStandardMaterial({ color: 0xa86a32, roughness: 0.85 });
  const matMie = new THREE.MeshStandardMaterial({ color: 0xe0c08a, roughness: 0.9 });
  const pain = (sx, sy, sz) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 10), matPain); m.scale.set(sx, sy, sz); return m; };
  const planche = new THREE.Group();
  const bp = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.03, 0.3), matBoisClair); bp.position.y = 0.015; planche.add(bp);
  const miche = pain(1.25, 0.6, 1.25); miche.position.set(-0.1, 0.07, 0); planche.add(miche);
  const long = pain(1.9, 0.5, 0.7); long.position.set(0.12, 0.06, 0.06); long.rotation.y = 0.4; planche.add(long);
  const tranche = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.025, 14), matMie); tranche.rotation.x = Math.PI / 2 - 0.3; tranche.position.set(0.18, 0.07, -0.08); planche.add(tranche);
  sur(planche, -2.35, 0.2, 0.15);
  const corbeille = new THREE.Group();
  const paroi = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.14, 0.13, 22, 1, true), new THREE.MeshStandardMaterial({ map: texOsier(), roughness: 0.9, side: THREE.DoubleSide }));
  paroi.position.y = 0.065; corbeille.add(paroi);
  const fondC = new THREE.Mesh(new THREE.CircleGeometry(0.14, 18), new THREE.MeshStandardMaterial({ color: 0x6a4a26 })); fondC.rotation.x = -Math.PI / 2; fondC.position.y = 0.005; corbeille.add(fondC);
  const anseC = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.014, 6, 20, Math.PI), new THREE.MeshStandardMaterial({ color: 0x8a6436, roughness: 0.9 })); anseC.position.y = 0.13; corbeille.add(anseC);
  for (const [x, z, r] of [[-0.06, 0.02, 0.3], [0.07, -0.03, 1.2], [0, 0.08, 2.1]]) { const p = pain(0.8, 0.6, 0.65); p.position.set(x, 0.12, z); p.rotation.y = r; corbeille.add(p); }
  sur(corbeille, 0.95, 0.16, 0.3);

  // écuelles de verdure
  const matFeuille = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75 });
  const verdure = (n, rayon, seed) => {
    const r = rng(seed), geos = [];
    for (let i = 0; i < n; i++) {
      const g = new THREE.IcosahedronGeometry(0.045 + r() * 0.03, 0);
      g.scale(1.3, 0.35, 0.8); g.rotateY(r() * 6); g.rotateX((r() - 0.5) * 1.2);
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * rayon;
      g.translate(Math.cos(a) * d, 0.03 + r() * 0.06 * (1 - d / rayon), Math.sin(a) * d);
      const col = new THREE.Color().setHSL(0.25 + r() * 0.06, 0.6, 0.1 + r() * 0.1);
      const cols = new Float32Array(g.attributes.position.count * 3);
      for (let k = 0; k < cols.length; k += 3) { cols[k] = col.r; cols[k + 1] = col.g; cols[k + 2] = col.b; }
      g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
      geos.push(g);
    }
    return new THREE.Mesh(mergeGeometries(geos.map((g) => (g.index ? g.toNonIndexed() : g))), matFeuille);
  };
  const ecuelle = (x, z, seed) => {
    const g = new THREE.Group();
    g.add(tour([[0, 0], [0.08, 0], [0.14, 0.04], [0.17, 0.085], [0.155, 0.085], [0.13, 0.05], [0, 0.03]], matBoisClair));
    const v = verdure(26, 0.13, seed); v.position.y = 0.04; g.add(v);
    return sur(g, x, z);
  };
  ecuelle(-0.95, -0.12, 3); ecuelle(1.95, 0.05, 9);

  // le rôti sur son plat d'étain, garni de verdure
  {
    const g = new THREE.Group();
    const plat = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.31, 0.025, 30), etain); plat.scale.z = 0.66; plat.position.y = 0.012; g.add(plat);
    const geo = new THREE.SphereGeometry(0.16, 20, 14);
    const pos = geo.attributes.position, r = rng(5);
    for (let i = 0; i < pos.count; i++) { const k = 1 + (r() - 0.5) * 0.12; pos.setXYZ(i, pos.getX(i) * k, pos.getY(i) * k, pos.getZ(i) * k); }
    geo.computeVertexNormals();
    const roti = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x6b3a20, roughness: 0.5 }));
    roti.scale.set(1.35, 0.62, 0.85); roti.position.set(0.04, 0.09, 0); g.add(roti);
    const os = new THREE.MeshStandardMaterial({ color: 0xe8dcc0, roughness: 0.6 });
    for (let k = 0; k < 4; k++) {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.2, 6), os);
      b.rotation.z = Math.PI / 2 + 0.5; b.position.set(-0.2 - k * 0.005, 0.12, -0.08 + k * 0.055); g.add(b);
    }
    const v = verdure(30, 0.26, 12); v.scale.z = 0.6; v.position.y = 0.02; g.add(v);
    sur(g, 0.25, -0.05, 0.1);
  }

  // tarte aux fruits rouges
  {
    const g = new THREE.Group();
    g.add(tour(profilAssiette.map(([r, y]) => [r * 1.35, y]), etain, 24));
    const pate = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.155, 0.045, 28), new THREE.MeshStandardMaterial({ color: 0xc09058, roughness: 0.85 }));
    pate.position.y = 0.03; g.add(pate);
    const garniture = new THREE.Mesh(new THREE.CircleGeometry(0.155, 28), new THREE.MeshStandardMaterial({ color: 0x5a0c18, roughness: 0.3 }));
    garniture.rotation.x = -Math.PI / 2; garniture.position.y = 0.0535; g.add(garniture);
    const bord = new THREE.Mesh(new THREE.TorusGeometry(0.158, 0.016, 6, 28), new THREE.MeshStandardMaterial({ color: 0xcf9d60, roughness: 0.85 }));
    bord.rotation.x = Math.PI / 2; bord.position.y = 0.054; g.add(bord);
    sur(g, 2.25, -0.2);
  }
  // fromage entamé et pommes
  {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 22, 1, false, 0, 5.2), new THREE.MeshStandardMaterial({ color: 0xd8b25e, roughness: 0.7 }));
    f.position.y = 0.04; const g = new THREE.Group(); g.add(f); sur(g, -2.0, -0.28, 0.6);
    const b = new THREE.Group();
    b.add(tour([[0, 0], [0.07, 0], [0.12, 0.04], [0.14, 0.07], [0.125, 0.07], [0, 0.025]], matBoisClair));
    const rp = rng(8);
    for (let k = 0; k < 5; k++) {
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.038, 12, 8), new THREE.MeshStandardMaterial({ color: k % 2 ? 0x8a1a14 : 0xa8862a, roughness: 0.45 }));
      const a = k * 1.3; p.position.set(Math.cos(a) * 0.06 * (k > 0), 0.06 + (k === 0) * 0.03, Math.sin(a) * 0.06 * (k > 0)); b.add(p);
      p.rotation.set(rp(), rp(), 0);
    }
    sur(b, -0.75, 0.3);
  }

  // ── Les trois cases, contre les murs (la 8 bien en vue quand on arrive de la Table ronde) ──
  const cases = {};
  for (const [jour, x, z, ry] of [[8, -0.7, P, Math.PI], [9, 4.6, -P, 0], [10, -4.5, -P, 0]]) {
    const c = creerCase(jour, x, z, ry);
    add(c.groupe);
    cases[jour] = c;
  }

  // ── Portes : retour vers la Table ronde (ouest), escalier de la chambre du roi (sud) ──
  const porteRetour = creerPorte(-L, 0, Math.PI / 2, '', 'retour');
  add(porteRetour.groupe);
  const porte = creerPorte(XE, P, Math.PI, '', 'porte', { voirAuTravers: true });
  add(porte.groupe);

  // ── L'escalier en colimaçon, derrière la porte sud ──
  const esc = construireEscalier({ res, xPorte: XE, zMur: P, flammes, add, bougie });
  porte.parcours = esc.parcours;

  // ── Parchemins de décor ──
  const emplacements = [[-L, 1.9, 3.4, Math.PI / 2], [L, 1.9, 3.3, -Math.PI / 2]];
  decor.slice(0, emplacements.length).forEach((d, i) => {
    const [x, y, z, ry] = emplacements[i];
    add(creerParchemin(x, y, z, ry, d.replique, d.personnage));
  });

  // ── Braises et poussière ──
  const braises = creerBraises(L - 0.6, 0.5, 0, 60);
  // les braises du foyer montent vers la salle (x négatif) : on fait pivoter leur nuage
  braises.objet.rotation.y = -Math.PI / 2; braises.objet.position.set(L - 0.6 + 0, 0, -(L - 0.6));
  add(braises.objet);
  const poussiere = creerPoussiere({ minX: -L + 1, maxX: L - 1, minY: 0.4, maxY: H - 1, minZ: -P + 1, maxZ: P - 1 }, 200);
  add(poussiere.objet);

  // ── Ombres ──
  groupe.traverse((o) => {
    if (!o.isMesh || o.userData.ignorerOmbre) return;
    o.receiveShadow = true;
    const basique = [].concat(o.material).every((m) => m.isMeshBasicMaterial);
    o.castShadow = (!o.userData.mur || o.userData.ombrePorteuse) && !o.userData.sol && !basique && o !== plafond;
  });
  sol.castShadow = false;

  let tPrec = 0;
  return {
    groupe, cases, porte, porteRetour, sol,
    entree: { x: -5.4, z: 0, yaw: -Math.PI / 2 - 0.24, pitch: 0.0 },
    depart: { x: -5.6, z: -0.4, yaw: -Math.PI / 2 - 0.3, pitch: 0.0 },
    lumieresOmbre: { fortes: [feu], legeres: [plafonnier] },
    limites: { minX: -L + 0.8, maxX: L - 0.8, minZ: -P + 0.8, maxZ: P - 0.8 },
    obstacles: [
      { x: -2.2, z: 0, r: 2.0 }, { x: 0, z: 0, r: 2.0 }, { x: 2.2, z: 0, r: 2.0 },
      { x: L - 0.6, z: 0, r: 1.5 }, { x: -L + 0.4, z: -3.3, r: 0.95 }, { x: -4.0, z: P - 0.4, r: 0.95 }
    ],
    brouillard: 0x0b0908,
    animer(t) {
      const dt = Math.min(0.05, Math.max(0, t - tPrec)); tPrec = t;
      vaciller(flammes, t);
      braises.animer(dt, t);
      poussiere.animer(dt, t);
      feu.intensity = 40 + 8 * Math.sin(t * 11.7) + 5 * Math.sin(t * 5.3);
      bougiesTable.intensity = 7 + 0.8 * Math.sin(t * 13.1) + 0.5 * Math.sin(t * 7.7);
      appliques.forEach((l, i) => { l.intensity = 11 + 1.5 * Math.sin(t * (9 + i) + i * 2) + Math.sin(t * 21 + i); });
      esc.animer(t);
      for (const p of convives) p.animer(t);
    }
  };
}

// ── Tour d'escalier en colimaçon ──
// Un petit couloir voûté derrière la porte, puis une tour ronde : marches en éventail autour d'un noyau,
// meurtrières, une torche, et tout en haut la porte de la chambre du roi, entrouverte sur une lueur chaude.
// Renvoie aussi le parcours de la caméra (montée tournant à droite, comme dans les châteaux).
function construireEscalier({ res, xPorte, zMur, flammes, add, bougie }) {
  const R = 2.0, cx = xPorte, cz = zMur + 2.25;          // rayon intérieur et centre de la tour
  const marches = 27, parTour = 18, montee = 0.18;
  const D = (Math.PI * 2) / parTour, phiDebut = 0.45;
  const rMarche = 1.05;                                  // rayon où l'on marche
  const hTour = 9;
  const pt = (phi, r) => ({ x: cx - r * Math.sin(phi), z: cz - r * Math.cos(phi) });
  const matPierre = res.materiau('mur', (2 * Math.PI * R) / 3.4, hTour / 3.4, { color: 0x9e978c, roughness: 0.95, relief: 1.5, side: THREE.BackSide });
  const matMarche = res.materiau('sol', 1 / 1.6, 1 / 1.6, { color: 0xa69d90, roughness: 1, relief: 0.9 });

  // couloir entre la porte et la tour
  const lCouloir = 0.95;
  const zFin = cz - Math.sqrt(R * R - lCouloir * lCouloir) + 0.08;
  const pierreC = res.materiau('mur', 0.4, 1.1, { color: 0x9e978c, roughness: 0.95, relief: 1.5 });
  for (const sx of [-1, 1]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(zFin - zMur, 3.6), pierreC);
    m.position.set(cx + sx * lCouloir, 1.8, (zMur + zFin) / 2); m.rotation.y = -sx * Math.PI / 2; add(m);
  }
  const plafC = new THREE.Mesh(new THREE.PlaneGeometry(2 * lCouloir, zFin - zMur), pierreC);
  plafC.rotation.x = Math.PI / 2; plafC.position.set(cx, 3.6, (zMur + zFin) / 2); add(plafC);
  const solC = new THREE.Mesh(new THREE.PlaneGeometry(2 * lCouloir, zFin - zMur + 0.1), matMarche);
  solC.rotation.x = -Math.PI / 2; solC.position.set(cx, 0.001, (zMur + zFin) / 2); add(solC);

  // murs de la tour : en bas, ouverture côté couloir ; au-dessus, mur plein
  const ouverture = Math.asin(lCouloir / R) + 0.02;
  const bas = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 3.6, 40, 1, true, Math.PI + ouverture, Math.PI * 2 - 2 * ouverture), matPierre);
  bas.position.set(cx, 1.8, cz); add(bas);
  const matHaut = matPierre.clone(); matHaut.map = matPierre.map.clone(); matHaut.map.repeat.set((2 * Math.PI * R) / 3.4, (hTour - 3.6) / 3.4); matHaut.map.needsUpdate = true;
  const haut = new THREE.Mesh(new THREE.CylinderGeometry(R, R, hTour - 3.6, 40, 1, true), matHaut);
  haut.position.set(cx, 3.6 + (hTour - 3.6) / 2, cz); add(haut);
  const fondTour = new THREE.Mesh(new THREE.CircleGeometry(R, 32), matMarche);
  fondTour.rotation.x = -Math.PI / 2; fondTour.position.set(cx, 0.002, cz); add(fondTour);
  const voute = new THREE.Mesh(new THREE.CircleGeometry(R, 32), res.materiau('bois-sombre', 1, 1, { color: 0x2a1e16 }));
  voute.rotation.x = Math.PI / 2; voute.position.set(cx, hTour - 0.6, cz); add(voute);
  const noyau = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, hTour, 16), res.materiau('mur', 0.4, 2.6, { color: 0xa69e92, roughness: 0.95 }));
  noyau.position.set(cx, hTour / 2, cz); add(noyau);

  // marches en éventail (une seule géométrie)
  const geos = [];
  const secteur = (a0, a1, r0, r1) => {
    const s = new THREE.Shape(), n = 4;
    const p = (a, r) => { const q = pt(a, r); return [q.x - cx, -(q.z - cz)]; };
    s.moveTo(...p(a0, r0));
    for (let k = 0; k <= n; k++) s.lineTo(...p(a0 + (a1 - a0) * (k / n), r1));
    s.lineTo(...p(a1, r0)); s.closePath();
    return s;
  };
  const ajouterDalle = (a0, a1, yHaut, ep, r0 = 0.18, r1 = R) => {
    const g = new THREE.ExtrudeGeometry(secteur(a0, a1, r0, r1), { depth: ep, bevelEnabled: false });
    g.rotateX(-Math.PI / 2); g.translate(cx, yHaut - ep, cz);
    geos.push(g);
  };
  for (let k = 0; k < marches; k++) {
    const a0 = phiDebut + k * D;
    ajouterDalle(a0, a0 + D + 0.01, (k + 1) * montee, 0.34);
  }
  const phiFin = phiDebut + marches * D, yPalier = marches * montee;
  ajouterDalle(phiFin, phiFin + 1.7, yPalier, 0.4);
  const marchesMesh = new THREE.Mesh(mergeGeometries(geos), matMarche);
  add(marchesMesh);

  // meurtrières (lueur froide de la nuit)
  const matMeurtriere = new THREE.MeshBasicMaterial({ color: 0x5d6f96 });
  for (const [phi, y] of [[2.4, 2.2], [5.6, 4.0], [8.6, 5.9]]) {
    const q = pt(phi, R - 0.02);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.85), matMeurtriere);
    m.position.set(q.x, y, q.z); m.lookAt(cx, y, cz); add(m);
    const ebr = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 1.15), new THREE.MeshStandardMaterial({ color: 0x2a2622, roughness: 1 }));
    const q2 = pt(phi, R - 0.01); ebr.position.set(q2.x, y, q2.z); ebr.lookAt(cx, y, cz); add(ebr);
    ebr.renderOrder = -1; m.position.addScaledVector(new THREE.Vector3(cx - q.x, 0, cz - q.z).normalize(), 0.004);
  }

  // torche à mi-hauteur (la seule lumière de la tour)
  const fer = MATERIAUX.FER;
  const torche = (phi, y, avecLumiere) => {
    const q = pt(phi, R - 0.05), dir = new THREE.Vector3(cx - q.x, 0, cz - q.z).normalize();
    const g = new THREE.Group(); g.position.set(q.x, y, q.z); g.lookAt(cx, y, cz);
    const support = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.28), fer); support.position.set(0, 0, 0.14); g.add(support);
    const manche = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.028, 0.5, 8), new THREE.MeshStandardMaterial({ color: 0x3e2614, roughness: 0.9 }));
    manche.position.set(0, 0.14, 0.3); manche.rotation.x = 0.3; g.add(manche);
    const f = creerFlamme(0.55); f.position.set(0, 0.48, 0.38); g.add(f); flammes.push(f);
    const f2 = creerFlamme(0.32); f2.position.set(0.02, 0.62, 0.38); g.add(f2); flammes.push(f2);
    add(g);
    if (avecLumiere) {
      const l = new THREE.PointLight(0xffb070, 6, 6, 1.5);
      l.position.set(q.x + dir.x * 0.6, y + 0.45, q.z + dir.z * 0.6); add(l);
      return l;
    }
    return null;
  };
  const lumTorche = torche(4.7, 3.6, true);
  torche(1.9, 2.1, false); torche(phiFin - 1.4, yPalier + 1.9, false);

  // porte de la chambre du roi, en haut, entrouverte sur une lueur chaude
  const phiPorte = phiFin + 0.95;
  const qP = pt(phiPorte, R - 0.17);
  const gp = new THREE.Group(); gp.position.set(qP.x, yPalier, qP.z); gp.lookAt(cx, yPalier, cz); add(gp);
  const formeP = new THREE.Shape();
  formeP.moveTo(-0.5, 0); formeP.lineTo(0.5, 0); formeP.lineTo(0.5, 1.9); formeP.absarc(0, 1.9, 0.5, 0, Math.PI, false); formeP.closePath();
  const lueur = new THREE.Mesh(new THREE.ShapeGeometry(formeP, 12), new THREE.MeshBasicMaterial({ color: 0xffc27a }));
  lueur.position.z = 0.01; gp.add(lueur);
  const matPorteHaut = new THREE.MeshStandardMaterial({ color: 0x5a3a22, roughness: 0.85 });
  const battant = new THREE.Group(); battant.position.set(-0.5, 0, 0.03); battant.rotation.y = -0.45; gp.add(battant);
  const bb = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.9, 0.06), matPorteHaut); bb.position.set(0.5, 0.95, 0); battant.add(bb);
  const bh = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.06, 16, 1, false, -Math.PI / 2, Math.PI), matPorteHaut);
  bh.rotation.x = -Math.PI / 2; bh.position.set(0.5, 1.9, 0); battant.add(bh);
  for (const y of [0.4, 1.5]) { const pf = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.06, 0.02), fer); pf.position.set(0.5, y, 0.04); battant.add(pf); }
  const pierreP = new THREE.MeshStandardMaterial({ color: 0x857a6a, roughness: 0.95 });
  for (const sx of [-1, 1]) { const j = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.9, 0.2), pierreP); j.position.set(sx * 0.59, 0.95, 0.06); gp.add(j); }
  const arcP = new THREE.Mesh(new THREE.TorusGeometry(0.59, 0.1, 6, 16, Math.PI), pierreP); arcP.position.set(0, 1.9, 0.06); gp.add(arcP);
  const halo = creerFlamme(1.6); halo.material.opacity = 0.35; halo.position.set(0, 1.1, 0.4); gp.add(halo);

  // parcours de la caméra : on franchit la porte, on tourne à droite et on monte un tour et demi
  const points = [
    { x: xPorte, y: OEIL, z: zMur - 2.4 },
    { x: xPorte, y: OEIL, z: zMur - 1.0 },
    { x: xPorte, y: OEIL, z: zMur + 0.45 },
    { x: xPorte - 0.12, y: OEIL, z: cz - rMarche - 0.05 }
  ];
  const hauteur = (phi) => (phi < phiDebut ? 0 : Math.min(yPalier, ((phi - phiDebut) / D + 0.5) * montee));
  for (let phi = 0.45; phi <= phiFin + 0.35; phi += 0.32) {
    const q = pt(phi, rMarche);
    points.push({ x: q.x, y: OEIL + hauteur(phi), z: q.z });
  }
  // sur le palier, on se tourne vers la porte de la chambre
  for (const [phi, r] of [[phiPorte - 0.3, 0.62], [phiPorte, 0.5], [phiPorte, 0.68]]) {
    const q = pt(phi, r);
    points.push({ x: q.x, y: OEIL + yPalier, z: q.z });
  }

  return {
    parcours: { points, duree: 8.5 },
    animer(t) { if (lumTorche) lumTorche.intensity = 6 + 0.9 * Math.sin(t * 10.3) + 0.8 * Math.sin(t * 23); }
  };
}
