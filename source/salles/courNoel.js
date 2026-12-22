// Le 24 (et après) : Noël dans la cour. Neige, crépuscule, lanternes, sapins, grand feu ; puis, au premier toucher de
// la case 24, la case résiste, le moine sonne la cloche et toute la cour se rassemble (environ une minute, qu'on peut
// passer) ; alors la case s'ouvre toute seule : les deux épisodes. À la fermeture : le roi raye sa liste, la baliste tire, et le feu
// d'artifice écrit « Joyeux Noël ». Ensuite, toucher la baliste relance le feu d'artifice.
// Scène originale, sans voix ni extrait de la série ; tous les sons sont fabriqués (noelSons.js).
import * as THREE from 'three';
import * as P from './courPlan.js';
import * as S from './noelSons.js';
import * as X from './cheminTextures.js';
import * as CT from './courTextures.js';
import { Fusion } from './fusion.js';
import { enneiger, creerFlocons } from './neige.js';
import { creerFeu, TEINTES } from './feuArtifice.js';
import { creerTroupe } from './troupe.js';
import { acteur, cap, angleVers, entre, GROS, MAIGRE, ROI, ELEVE } from './courScenes.js';
import { LISTE, LIGNE_DU_LIT } from './chambreDuRoi.js';
import { creerFlamme, vaciller, MATERIAUX } from '../elements.js';
import { POLICE_TITRE, POLICE_TEXTE, rng } from '../textures.js';

const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z);
const FEU = { x: -0.6, z: -4.9 };                                    // le grand feu
const CASE = { x: P.XF + 0.3, y: 8.5, z: P.ZD };
const VISITEUR = { x: -5.4, z: P.ZD, yaw: PI / 2, pitch: 0.52 };     // face à la case
const BAL = { x: 6.6, z: 3.4, tilt: 0.3 };                           // la baliste reculée pour tirer
const LANTERNES = [[16.2, 4.9], [10.5, 5.2], [5.2, 5.0], [0.6, 0.0], [-3.2, 5.0], [-4.4, -1.0], [-13.6, -2.4], [-13.6, 6.6]];

// ── Ciel, lumière, brouillard du crépuscule ──
export const cielDeNoel = () => X.ciel(true);
export const AMBIANCE = { brouillard: 0x7f8bab, brouillardPres: 34, brouillardLoin: 150 };

// ── Décor : lanternes, sapins, guirlandes, grand feu, chemin foulé ──
function construireDecor({ add, M, obstacles }) {
  const F = new Fusion(), r = rng(24), flammes = [];
  const sapinMat = new THREE.MeshStandardMaterial({ color: 0x25482f, roughness: 1 }), rouge = new THREE.MeshStandardMaterial({ color: 0xb01f1a, roughness: 0.45 }), ruban = new THREE.MeshStandardMaterial({ color: 0x9a1c1e, roughness: 0.8 });
  const fer = MATERIAUX.FER, or = MATERIAUX.OR;
  for (const [x, z] of LANTERNES) {
    F.ajouter(M.boisSombre, new THREE.CylinderGeometry(0.045, 0.06, 2.0, 7), x, 1.0, z); F.boite(fer, 0.36, 0.04, 0.04, x + 0.13, 2.02, z);
    for (const y of [1.55, 1.9]) F.boite(fer, 0.22, 0.03, 0.22, x + 0.26, y, z);
    for (const a of [-1, 1]) for (const b of [-1, 1]) F.boite(fer, 0.016, 0.35, 0.016, x + 0.26 + a * 0.09, 1.72, z + b * 0.09);
    // un petit bouquet de sapin et un ruban
    for (let k = 0; k < 5; k++) F.ajouter(sapinMat, new THREE.ConeGeometry(0.05, 0.3, 5), x, 1.45, z, 1.9 + r() * 0.5, k * 1.26, 0); F.ajouter(ruban, new THREE.SphereGeometry(0.055, 8, 6), x, 1.5, z);
    const f = creerFlamme(0.75); f.position.set(x + 0.26, 1.72, z); add(f); flammes.push(f);
    obstacles.push({ x, z, r: 0.35 });
  }
  // deux sapins de part et d'autre du perron, avec des bougies et des pommes rouges
  for (const s of [-1, 1]) {
    const x = P.XF + 1.15, z = P.ZD + s * 4.25;
    F.ajouter(M.boisSombre, new THREE.CylinderGeometry(0.12, 0.16, 0.6, 8), x, 0.3, z);
    for (let k = 0; k < 6; k++) F.ajouter(sapinMat, new THREE.ConeGeometry(1.0 - k * 0.15, 0.95, 11), x, 0.85 + k * 0.52, z, 0, k * 0.5, 0);
    F.ajouter(or, new THREE.OctahedronGeometry(0.16), x, 4.15, z);
    for (let k = 0; k < 20; k++) { const u = k / 20, a = k * 2.4, rr = (1.0 - u * 0.8) * 0.86, y = 0.7 + u * 3.0; if (k % 2) F.ajouter(rouge, new THREE.SphereGeometry(0.065, 9, 7), x + Math.cos(a) * rr, y, z + Math.sin(a) * rr); else if (Math.cos(a) > -0.3) { const f = creerFlamme(0.26); f.position.set(x + Math.cos(a) * rr, y + 0.08, z + Math.sin(a) * rr); add(f); flammes.push(f); } }
    obstacles.push({ x, z, r: 1.2 });
  }
  // guirlandes de branches : au-dessus de la porte du château, sur la chapelle, sur la Grande Porte
  const guirlande = (a, b, creux, n) => {
    for (let k = 0; k <= n; k++) {
      const u = k / n, p = a.clone().lerp(b, u); p.y -= Math.sin(u * PI) * creux;
      for (let q = 0; q < 3; q++) F.ajouter(sapinMat, new THREE.ConeGeometry(0.075, 0.34, 5), p.x, p.y, p.z, r() * 6, r() * 6, r() * 6);
      if (k % 4 === 2) F.ajouter(rouge, new THREE.SphereGeometry(0.05, 7, 6), p.x, p.y - 0.09, p.z);
    }
    for (const p of [a, b]) { F.ajouter(ruban, new THREE.SphereGeometry(0.12, 9, 7), p.x, p.y, p.z); F.boite(ruban, 0.05, 0.5, 0.1, p.x, p.y - 0.3, p.z); }
  };
  const xF = P.XF + 0.55, xG = P.PORTE_G.x - 0.5, zC = P.CHAPELLE.z1 + 0.5;
  guirlande(V(xF, 7.3, P.ZD - 4.6), V(xF, 7.3, P.ZD), 0.7, 26); guirlande(V(xF, 7.3, P.ZD), V(xF, 7.3, P.ZD + 4.6), 0.7, 26);
  guirlande(V(xG, 8.6, -3.6), V(xG, 8.6, 0), 0.6, 20); guirlande(V(xG, 8.6, 0), V(xG, 8.6, 3.6), 0.6, 20);
  guirlande(V(P.CHAPELLE.x0 + 0.6, 4.3, zC), V(P.CHAPELLE.xPorte, 4.7, zC), 0.5, 20); guirlande(V(P.CHAPELLE.xPorte, 4.7, zC), V(P.CHAPELLE.x1 - 0.6, 4.3, zC), 0.5, 20);
  // le grand feu
  for (let k = 0; k < 9; k++) { const a = (k / 9) * PI * 2; F.ajouter(M.boisSombre, new THREE.CylinderGeometry(0.09, 0.11, 1.7, 7), FEU.x + Math.cos(a) * 0.42, 0.62, FEU.z + Math.sin(a) * 0.42, Math.sin(a) * 0.62, 0, -Math.cos(a) * -0.62); }
  for (let k = 0; k < 12; k++) { const a = (k / 12) * PI * 2; F.ajouter(M.pierre, new THREE.DodecahedronGeometry(0.2, 0), FEU.x + Math.cos(a) * 1.15, 0.1, FEU.z + Math.sin(a) * 1.15, k, k * 2, 0); }
  const feu = []; for (let k = 0; k < 9; k++) { const f = creerFlamme(1.3 + r() * 1.0); f.position.set(FEU.x + (r() - 0.5) * 0.7, 0.7 + r() * 1.0, FEU.z + (r() - 0.5) * 0.7); add(f); flammes.push(f); feu.push(f); }
  obstacles.push({ x: FEU.x, z: FEU.z, r: 1.7 });
  const g = new THREE.Group(); F.vers(g); add(g);
  // le chemin foulé, de la Grande Porte au perron
  { const c = document.createElement('canvas'); c.width = 512; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 512, 128);
    for (let k = 0; k < 620; k++) { const u = r(), y = 64 + (r() + r() - 1) * 46, a = 0.1 + r() * 0.3; x.fillStyle = `rgba(255,255,255,${a})`; x.beginPath(); x.ellipse(u * 512, y, 3 + r() * 9, 2 + r() * 5, r() * 3, 0, 7); x.fill(); }
    const m = new THREE.MeshStandardMaterial({ color: 0x8b8a90, roughness: 1, transparent: true, depthWrite: false, alphaMap: new THREE.CanvasTexture(c), opacity: 0.85, polygonOffset: true, polygonOffsetFactor: -3 }); m.userData.sansNeige = true;
    const p = new THREE.Mesh(new THREE.PlaneGeometry(33, 4.2), m); p.rotation.x = -PI / 2; p.position.set(2.2, 0.03, 2.6); p.renderOrder = 2; p.userData.sol = true; add(p); }
  return { flammes };
}

// ── La liste du roi : un parchemin qu'on peut rayer ──
function creerListe() {
  const W = 640, H = 820, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const lignes = [...LISTE.map((l, i) => ({ ...l, raye: i === 1 ? 'k' : 0 })), { ...LIGNE_DU_LIT, raye: 1 }];
  let traits = [];
  const couper = (s, l) => { const L = []; let q = ''; for (const m of s.split(' ')) { const e = q ? q + ' ' + m : m; if (g.measureText(e).width > l && q) { L.push(q); q = m; } else q = e; } L.push(q); return L; };
  const dessiner = (k) => {
    const gr = g.createRadialGradient(W / 2, H * 0.4, 60, W / 2, H / 2, H * 0.72); gr.addColorStop(0, '#f3e6c4'); gr.addColorStop(1, '#cfae76'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.textAlign = 'center'; g.fillStyle = '#7a1418'; g.font = `50px ${POLICE_TITRE}`; g.fillText('Choses à faire', W / 2, 82);
    g.fillStyle = '#5a3a1c'; g.font = `italic 28px ${POLICE_TEXTE}`; g.fillText('de la main du roi', W / 2, 120);
    g.textAlign = 'left'; let y = 186; traits = [];
    for (const l of lignes) {
      g.font = `italic 600 37px ${POLICE_TEXTE}`; g.fillStyle = '#7a1418'; g.fillText('·', 44, y); g.fillStyle = l.raye === 1 ? '#8a6c48' : '#3b2410';
      const L = couper(l.texte, W - 122), fait = l.raye === 'k' ? k : l.raye;
      L.forEach((s, i) => {
        g.fillText(s, 68, y); const w = g.measureText(s).width, a = Math.max(0, Math.min(1, fait * L.length - i));
        if (l.raye === 'k') traits.push({ x0: 62, x1: 74 + w, y: y - 11 });
        if (a > 0) { g.strokeStyle = l.raye === 'k' ? '#26140a' : '#6a4a2a'; g.lineWidth = l.raye === 'k' ? 5 : 3.5; g.beginPath(); g.moveTo(62, y - 10); g.quadraticCurveTo(62 + (w + 12) * a * 0.5, y - 17, 62 + (w + 12) * a, y - 12); g.stroke(); }
        y += 42;
      });
      if (l.note) { g.font = `italic 27px ${POLICE_TEXTE}`; g.fillStyle = '#6a4a2a'; g.fillText(l.note, 86, y - 6); y += 32; }
      y += 20;
    }
    t.needsUpdate = true;
  };
  dessiner(0);
  const groupe = new THREE.Group(), LX = 0.4, LY = 0.5125;
  const face = new THREE.Mesh(new THREE.PlaneGeometry(LX, LY), new THREE.MeshStandardMaterial({ map: t, roughness: 0.95, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.22 }));
  const dos = new THREE.Mesh(new THREE.PlaneGeometry(LX, LY), new THREE.MeshStandardMaterial({ color: 0xcdb283, roughness: 1 })); dos.rotation.y = PI; dos.position.z = -0.002;
  groupe.add(face, dos);
  // la plume, dont la pointe suit le trait
  const plume = new THREE.Group(); { const m = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.24, 6), new THREE.MeshStandardMaterial({ color: 0xf4f0e6, roughness: 0.9 })); m.position.y = 0.15; m.scale.z = 0.25; const b = new THREE.Mesh(new THREE.ConeGeometry(0.004, 0.04, 5), new THREE.MeshStandardMaterial({ color: 0x2a1a10 })); b.rotation.x = PI; b.position.y = 0.018; plume.add(m, b); }
  plume.rotation.set(0.7, 0, -0.55); plume.visible = false; groupe.add(plume);
  return {
    groupe, LX, LY,
    rayer(k) {
      dessiner(k);
      if (!traits.length) return;
      const q = Math.min(traits.length - 1, Math.floor(k * traits.length)), a = Math.min(1, k * traits.length - q), l = traits[q], x = l.x0 + (l.x1 - l.x0) * a;
      plume.position.set((x / W - 0.5) * LX, (0.5 - l.y / H) * LY, 0.004);
    },
    set plume(v) { plume.visible = v; }
  };
}

// ── Le furet (même modèle simple que dans la taverne, en plus grand pour qu'on le suive) ──
function creerFuret() {
  const g = new THREE.Group(), std = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95 }), poil = std(0xe0b070), brun = std(0x4a2f1e), segs = [];
  for (let k = 0; k < 6; k++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.075 - Math.abs(k - 2.2) * 0.006, 10, 8), poil); m.position.set(0, 0.12, -0.16 + k * 0.075); m.scale.z = 1.25; g.add(m); segs.push(m); }
  const tete = new THREE.Group(); tete.position.set(0, 0.17, -0.27); g.add(tete);
  const c = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 8), poil); c.scale.z = 1.3; const m = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.08, 8), brun); m.rotation.x = -PI / 2; m.position.z = -0.1; tete.add(c, m);
  for (const s of [-1, 1]) { const o = new THREE.Mesh(new THREE.SphereGeometry(0.022, 7, 6), brun); o.position.set(s * 0.042, 0.05, 0.02); const y = new THREE.Mesh(new THREE.SphereGeometry(0.01, 6, 5), std(0x0c0806)); y.position.set(s * 0.036, 0.018, -0.062); tete.add(o, y); }
  const queue = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.3, 8), brun); queue.rotation.x = PI / 2 + 0.25; queue.position.set(0, 0.16, 0.38); g.add(queue);
  const pattes = [-1, 1].flatMap((s) => [-0.13, 0.17].map((z) => { const p = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.06, 3, 6), brun); p.position.set(s * 0.045, 0.05, z); g.add(p); return p; }));
  g.scale.setScalar(1.35);
  return { groupe: g, animer(t, v) { const k = Math.min(1, v / 3); segs.forEach((q, i) => { q.position.y = 0.12 + 0.045 * k * Math.sin(t * 17 - i * 0.9); }); tete.position.y = 0.17 + 0.03 * k * Math.sin(t * 17 + 0.9) + (1 - k) * 0.05; tete.rotation.y = (1 - k) * 0.7 * Math.sin(t * 2.3); pattes.forEach((p, i) => { p.rotation.x = k * Math.sin(t * 17 + (i % 2) * 2.4) * 0.9; }); queue.rotation.z = 0.3 * Math.sin(t * 6); } };
}

let dejaReunis = false, dejaTire = false;                            // pour ce chargement de la page (on peut sortir de la cour et revenir)

export function construireNoel({ add, groupe, moteur, jour, M, objets, scenes, chapelle, porteChateau, porteG, cases, bannieres, obstacles, lumieres }) {
  let porteLabo = { cible: 0 };                                     // (branchée une fois construite)
  const decor = construireDecor({ add, M, obstacles });
  // ── La neige : tout ce qui regarde le ciel blanchit, sauf les personnages, les bannières et les cases ──
  const horsNeige = new Set([...bannieres.map((b) => b.groupe), ...Object.values(cases).map((c) => c.groupe)]);
  M.tuiles.userData.neige = { seuil: 0.22, accroche: 0.2 };
  enneiger(groupe, { sauf: (o) => { for (let p = o; p; p = p.parent) if (p.userData.vivant || horsNeige.has(p)) return true; return o.material === MATERIAUX.OR; } });
  const flocons = creerFlocons({ n: 1300, cote: 26, hauteur: 13, taille: 0.085 }); add(flocons.objet);
  const lumFeu = add(new THREE.PointLight(0xff8a35, 60, 19, 1.5)); lumFeu.position.set(FEU.x, 1.7, FEU.z);
  const lumGuide = [0, 1].map(() => add(new THREE.PointLight(0xffa24a, 0, 9, 1.5)));
  const lumPorte = add(new THREE.PointLight(0xffb060, 0, 12, 1.4)); lumPorte.position.set(P.XF + 1.2, 2.6, P.ZD);
  const lumCase = add(new THREE.PointLight(0xffd080, 14, 12, 1.4)); lumCase.position.set(P.XF + 2.6, 8.3, P.ZD);
  const eclair = add(new THREE.DirectionalLight(0xffffff, 0)); eclair.position.set(60, 45, 0); eclair.target.position.set(0, 0, 0); add(eclair.target);

  // ── La troupe, sa place devant la case ──
  const troupe = creerTroupe({ GROS, MAIGRE, ROI, ELEVE }), par = {};
  const nord = [], sud = [];
  for (const [r, angles] of [[5.0, [30, 60]], [6.2, [27, 46, 63]], [7.5, [23, 37, 51, 64]], [8.8, [20, 32, 44, 56]], [10.0, [18, 28, 38]]]) for (const a of angles) { const q = a * PI / 180; for (const [L, s] of [[nord, -1], [sud, 1]]) L.push({ x: CASE.x + 0.7 + Math.cos(q) * r, z: P.ZD + s * Math.sin(q) * r }); }
  const cote = { sapin: nord, prune: nord, moine: nord, gros: nord, maigre: nord, charpentier1: nord, estoc: sud, eleve: sud, louche: sud, grande: sud, petit: sud, charpentier2: sud, reine: sud, mere: sud };
  const ordre = ['reine', 'sapin', 'mere', 'prune', 'louche', 'moine', 'petit', 'gros', 'paysanne', 'paysan2', 'grande', 'maigre', 'paysan1', 'paysan3', 'paysan4', 'trone1', 'trone2', 'eleve', 'charpentier1', 'charpentier2', 'estoc'];
  const rang = (p) => { const i = ordre.indexOf(p.cle); return i < 0 ? 99 : i; };
  let alt = 0;
  for (const p of [...troupe].sort((a, b) => rang(a) - rang(b))) {
    par[p.cle] = p;
    p.a = acteur(p.f, 0, 0, 0); p.visible = false; p.regard = null; p.retard = Math.random();
    p.f.groupe.userData.vivant = true; add(p.f.groupe);
    if (p.cle === 'roi') p.place = { x: CASE.x + 6.0, z: P.ZD + 1.75 }; else if (p.cle === 'boisfendu') p.place = { x: CASE.x + 6.6, z: P.ZD + 2.75 };
    else { let L = cote[p.cle] || (alt++ % 2 ? nord : sud); if (!L.length) L = L === nord ? sud : nord; p.place = L.shift(); }
  }
  const halos = troupe.filter((p) => p.halo).map((p) => p.halo);
  decor.flammes.push(...halos);
  const furet = creerFuret(); furet.groupe.userData.vivant = true; furet.groupe.visible = false; add(furet.groupe);
  const F = { x: 0, z: 0, ry: 0, v: 0, chemin: null };
  // la cage de l'aubergiste, d'où il s'échappe
  const cage = new THREE.Group(); { const q = new Fusion(); for (const y of [0.02, 0.42]) q.boite(M.bois, 0.6, 0.04, 0.42, 0, y, 0); for (let k = 0; k <= 6; k++) for (const s of [-1, 1]) q.ajouter(M.bois, new THREE.CylinderGeometry(0.012, 0.012, 0.4, 5), -0.27 + k * 0.09, 0.22, s * 0.19); q.vers(cage); } cage.visible = false; add(cage);
  // la corde de la cloche
  const corde = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1, 5), M.corde); corde.visible = false; add(corde);
  const tirerCorde = (y) => { const h = V(P.CHAPELLE.xPorte + 1.35, 9.3, P.CHAPELLE.z1 + 0.35), b = V(P.CHAPELLE.xPorte + 1.35, y, P.CHAPELLE.z1 + 0.62), d = b.clone().sub(h); corde.position.copy(h).add(b).multiplyScalar(0.5); corde.scale.y = d.length(); corde.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); };
  // nuages de couleur (les enchanteurs), plumes (les poules), vapeur
  const texF = CT.fumee(), bouffees = []; for (let k = 0; k < 26; k++) { const m = new THREE.SpriteMaterial({ map: texF, transparent: true, depthWrite: false, opacity: 0 }), s = new THREE.Sprite(m); s.visible = false; s.raycast = () => {}; add(s); bouffees.push({ s, m, t: 9 }); }
  let iB = 0; const bouffee = (x, y, z, c, n = 6, k = 1) => { for (let i = 0; i < n; i++) { const b = bouffees[iB = (iB + 1) % bouffees.length]; b.t = -i * 0.05; b.k = k; b.o = V(x, y, z); b.v = V((Math.random() - 0.5) * 1.4, 0.4 + Math.random() * 0.8, (Math.random() - 0.5) * 1.4).multiplyScalar(k); b.m.color.setHex(Array.isArray(c) ? c[i % c.length] : c); } };
  const plumes = []; { const m = new THREE.MeshStandardMaterial({ color: 0xf2e8d8, side: THREE.DoubleSide, roughness: 1 }), g = new THREE.CircleGeometry(0.06, 6); g.scale(0.4, 1, 1); for (let k = 0; k < 34; k++) { const q = new THREE.Mesh(g, m); q.visible = false; q.castShadow = false; add(q); plumes.push({ q, t: 99 }); } }
  const plumer = (x, z, n) => { let k = 0; for (const p of plumes) { if (p.t < 3 || k >= n) continue; k++; p.t = -Math.random() * 0.5; p.o = V(x + (Math.random() - 0.5) * 1.6, 0.4, z + (Math.random() - 0.5) * 1.6); p.v = V((Math.random() - 0.5) * 2, 2 + Math.random() * 1.6, (Math.random() - 0.5) * 2); p.r = Math.random() * 6; } };

  // ── Le feu d'artifice ──
  const feu = creerFeu(); feu.objet.frustumCulled = false; add(feu.objet);
  let tFeu = 0; const lueur = new THREE.Color();
  const son = (f) => moteur.synthe?.(f) || null;
  const tirerFusee = (o, options, force = 0.8) => { feu.eclater(tFeu, o, options); eclair.color.setHex(options.teinte || 0xffc45a).lerp(lueur.setHex(0xffffff), 0.35); eclair.intensity = Math.max(eclair.intensity, 2.6 * force); if (force > 0) son(S.eclat(force)); };
  const DIST = 74, centreCiel = (cam, elevation) => V(cam.x + Math.cos(elevation) * DIST, cam.y + Math.sin(elevation) * DIST, cam.z);

  // ── État : 0 la cour vaque à ses occupations, 1 tout le monde est réuni ──
  let reuni = false, regardTous = 'case', joie = 0, temps = 0, dtc = 0, chauffe = 3;
  const cible = { case: { x: CASE.x - 3, z: CASE.z }, est: { x: 40, z: 2 } };
  const montrer = (p, oui = true) => { p.visible = oui; p.f.groupe.visible = oui; };
  const poserA = (p, x, z, vers) => { p.a.chemin = null; p.a.x = x; p.a.z = z; p.a.ry = cap(vers.x - x, vers.z - z); montrer(p); p.a.placer(); };
  const envoyer = (p, pts, v = 1.5) => p.a.suivre([...pts, p.place], v);
  // devant la case, chacun à sa place, d'un coup (quand on passe la cinématique)
  function installer() {
    dejaReunis = true;
    if (!reuni) { reuni = true; scenes.suspendre(); obstacles.splice(0, obstacles.length, ...obstacles.filter((o) => !o.scenette)); for (const p of troupe) obstacles.push({ x: p.place.x, z: p.place.z, r: 0.48 }); }
    for (const p of troupe) { p.geste = null; p.colere = false; poserA(p, p.place.x, p.place.z, cible.case); }
    furet.groupe.visible = true; F.chemin = null; F.v = 0; F.x = -11.4; F.z = 1.15; F.ry = PI / 2; cage.visible = false; corde.visible = false; scenes.menace = null;
    chapelle.cloche.rotation.z = 0; porteChateau.cible = 0; porteG.cible = 0; porteLabo.cible = 0; joie = 0; regardTous = 'case'; lumPorte.intensity = 0;
  }
  // la baliste : reculée au milieu de la cour, le nez en l'air sur une cale de bois
  const support = new THREE.Group(); { const q = new Fusion(); for (let k = 0; k < 7; k++) q.boite(M.boisBaliste, 0.42, 0.42, 3.6, 2.4 + (k % 4) * 0.46 - (k > 3 ? -0.23 : 0), 0.21 + (k > 3 ? 0.42 : 0), 0); q.vers(support); } support.visible = false; support.position.set(BAL.x, 0, BAL.z); add(support); enneiger(support);
  let reculee = false;
  // la nuit tombe pendant l'épisode : le feu d'artifice se voit sur un ciel noir
  let nuit = 0; const L0 = { ciel: lumieres.ciel.intensity, soleil: lumieres.soleil.intensity }, brume = [new THREE.Color(AMBIANCE.brouillard), new THREE.Color(0x141a30)];
  function tomberNuit(k) { nuit = k; lumieres.ciel.intensity = L0.ciel * (1 - 0.62 * k); lumieres.soleil.intensity = L0.soleil * (1 - 0.6 * k); const s = groupe.parent; if (s?.isScene) { s.backgroundIntensity = 1 - 0.9 * k; s.fog?.color.lerpColors(brume[0], brume[1], k); } }
  function reculerBaliste() {
    if (reculee) return; reculee = true;
    const g = objets.baliste.groupe, xR = -3.5; g.rotation.set(0, 0, BAL.tilt); g.position.set(BAL.x + xR - xR * Math.cos(BAL.tilt), -xR * Math.sin(BAL.tilt), BAL.z); support.visible = true;
    for (const o of obstacles) if (o.baliste !== undefined) { o.x = BAL.x + o.baliste; o.z = BAL.z; o.r = 1.9; }
    // on peut la toucher : elle relance le feu d'artifice
    const action = { type: 'objet', toucher: () => { if (!moteur.occupe() && reuni) finale(true); } };
    g.traverse((o) => { if (o.isMesh) o.userData.action = action; });
  }

  // ── Cinématiques : une suite de plans { d, cam(k, e) → [position, point visé], debut, image } ──
  let film = null;
  const fini = V(0, 0, 0), pos = V(0, 0, 0), M4 = new THREE.Matrix4(), HAUT = V(0, 1, 0);
  function jouerFilm(plans, fin) { film = { plans, i: -1, e: 0, fin }; suivant(); moteur.cinematique({ image: imageFilm, passer: () => { const f = film; film = null; f?.fin(true); } }); }
  function suivant() { film.i++; film.e = 0; const p = film.plans[film.i]; if (p) p.debut?.(); return p; }
  function imageFilm(dt, t, camera) {
    if (!film) return;
    dtc = Math.min(dt, 0.12); film.e += dtc;
    let p = film.plans[film.i];
    if (film.e >= p.d) { const reste = film.e - p.d; p = suivant(); if (!p) { const f = film; film = null; f.fin(false); return; } film.e = reste; }
    p.image?.(film.e, dtc);
    const [q, v] = p.cam(Math.min(1, film.e / p.d), film.e), haut = moteur.portrait;
    fini.copy(v); pos.copy(q); if (haut && !p.fixe) pos.sub(fini).multiplyScalar(p.recul ?? 1.22).add(fini);
    pos.y = Math.max(0.35, pos.y);
    if (p.secousse) { const s = p.secousse(film.e); pos.x += (Math.random() - 0.5) * s; pos.y += (Math.random() - 0.5) * s; }
    camera.position.copy(pos); camera.quaternion.setFromRotationMatrix(M4.lookAt(pos, fini, HAUT));
    const val = (f) => (typeof f === 'function' ? f(film?.e ?? 0) : f), fov = val(haut ? p.fovH ?? 68 : p.fov ?? 48); if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); }
  }
  const glisser = (a, b, c, d) => { const A = V(...a), B = V(...b), C = V(...c), D = V(...d); return (k) => { const u = entre(k, 0, 1); return [A.clone().lerp(B, u), C.clone().lerp(D, u)]; }; };
  let musique = null;

  // d'où l'on regarde la case s'ouvrir (le même endroit que main.js quand on la touche)
  const devantCase = () => { const c = cases[24], r = c.reculOuverture * (moteur.portrait ? 1.5 : 1); return { x: c.position.x + r, z: c.position.z, yaw: PI / 2, pitch: Math.atan2(c.position.y - 1.65, r) }; };

  // ════ 1 — Le rassemblement ════
  function rassemblement() {
    reuni = true; scenes.suspendre(); obstacles.splice(0, obstacles.length, ...obstacles.filter((o) => !o.scenette));
    for (const p of troupe) { montrer(p, false); obstacles.push({ x: p.place.x, z: p.place.z, r: 0.48 }); }
    const c = cases[24], base = c.groupe.position.clone(), rot = c.groupe.rotation.y, K = P.CHAPELLE, L = P.LABO, fait = new Set(), une = (cle, f) => { if (!fait.has(cle)) { fait.add(cle); f(); } };
    const q = par, cour0 = { gros: [-12.15, -5.2], maigre: [-12.15, -6.35], estoc: [-5.6, 11.3], eleve: [-3.5, 11.0], roi: [8.8, 2.2], boisfendu: [8.9, 1.05], charpentier1: [2.4, 6.4], charpentier2: [3.4, 6.9] };
    for (const [n, [x, z]] of Object.entries(cour0)) poserA(q[n], x, z, { x: -16, z: 2 });
    poserA(q.maigre, -12.15, -6.35, { x: -12.15, z: -5 }); poserA(q.gros, -11.9, -4.4, { x: -4, z: -9 });
    const chateau = troupe.filter((p) => p.entree === 'chateau'), rangCh = (p) => (p.cle === 'reine' ? 0 : p.cle === 'mere' ? 0.6 : p.cle.startsWith('trone') ? 1.9 + 0.5 * (p.cle === 'trone2') : p.cle.startsWith('chevalier') ? 3.0 + 0.42 * chevaliers.indexOf(p) : 7.8 + 0.5 * paysans.indexOf(p));
    const chevaliers = chateau.filter((p) => p.cle.startsWith('chevalier')), paysans = chateau.filter((p) => p.cle.startsWith('paysan'));
    const sortir = (p) => { const s = p.place.z < P.ZD ? -1 : 1, i = p.cle.charCodeAt(p.cle.length - 1) % 2 ? 0.55 : -0.55; poserA(p, P.XF - 1.35, P.ZD + i, { x: 0, z: P.ZD + i }); p.colere = !!p.f.fourche; envoyer(p, [{ x: P.XF + 2.6, z: P.ZD + i }, { x: Math.min(p.place.x, P.XF + 4.4), z: P.ZD + s * 1.3 }], p.cle === 'mere' || p.cle === 'reine' ? 1.35 : 1.6); };
    const depuisPorte = [{ x: 14.0, z: 2.4 }, { x: 6, z: 4.0 }, { x: -2, z: 3.4 }];
    const cheminFuret = new THREE.CatmullRomCurve3([[17.0, 1.3], [12.5, 3.2], [7.5, 3.4], [2.8, 2.4], [1.0, -0.4], [2.6, -4.6], [5.6, -7.4], [8.6, -8.8], [7.0, -10.4], [3.4, -9.0], [1.4, -7.0], [-1.6, -2.4], [-6.5, 0.4], [-11.4, 1.15]].map(([x, z]) => V(x, 0, z)), false, 'centripetal'), LF = cheminFuret.getLength();
    const plans = [
      // la case résiste
      { d: 2.5, cam: glisser([-6.6, 1.8, 2], [-8.4, 2.6, 2], [CASE.x, 8.0, 2], [CASE.x, 8.3, 2]), debut: () => son(S.coupSourd(3, 0.6)),
        image: (e) => { const k = Math.max(0, 1 - ((e % 0.6) / 0.32)) * (e < 1.75 ? 1 : 0); c.groupe.position.set(base.x + 0.05 * k, base.y + 0.03 * k * Math.sin(e * 90), base.z + 0.05 * k * Math.sin(e * 70)); c.groupe.rotation.y = rot + 0.012 * k * Math.sin(e * 80); } },
      // la cloche : le moine tire si fort qu'il décolle
      { d: 7.4, debut: () => { c.groupe.position.copy(base); c.groupe.rotation.y = rot; son(S.cloche(5, 1.3)); poserA(q.moine, K.xPorte + 1.35, K.z1 + 1.0, { x: K.xPorte + 1.35, z: K.z1 - 3 }); corde.visible = true; q.moine.geste = 'sonner'; },
        cam: (k, e) => { const u = entre(e, 2.0, 4.2); return [V(-3.9, 9.5, -5.9).lerp(V(-5.6, 1.7, -4.7), u), V(K.xPorte + 0.1, 9.35, K.z1).lerp(V(K.xPorte + 1.25, 1.75, K.z1), u)]; },
        image: (e) => { const w = Math.sin((e / 1.3) * PI * 2); chapelle.cloche.rotation.z = 0.75 * w * Math.min(1, e * 2); q.moine.saut = Math.max(0, w) * 0.75; tirerCorde(1.95 + q.moine.saut); } },
      // le laboratoire : deux enchanteurs, un éternuement
      { d: 8.2, cam: glisser([-17.4, 1.75, -12.7], [-15.6, 2.0, -12.9], [L.x1, 1.5, -13.6], [-19.4, 1.4, -13.5]),
        debut: () => { chapelle.cloche.rotation.z = 0; q.moine.geste = null; q.moine.saut = 0; corde.visible = false; envoyer(q.moine, [{ x: -8.6, z: -7.2 }], 1.9); porteLabo.cible = 1; lumPorte.position.set(L.x1 + 2.4, 2.6, L.zPorte + 0.6); lumPorte.color.setHex(0xb8e8c8); lumPorte.intensity = 20; musique = son(S.noelNouvelet({ temps: 0.72, tours: 2, volume: 0.95 })); bouffee(L.x1 + 0.6, 1.2, L.zPorte, [0x5adf8a, 0xb06adf], 8); },
        image: (e) => {
          if (e > 0.7) une('sapin', () => { poserA(q.sapin, L.x1 + 0.1, L.zPorte, { x: 0, z: L.zPorte }); q.sapin.a.suivre([{ x: -19.3, z: -13.9 }], 1.25, () => { q.sapin.a.ry = cap(-1, 0.2); }); });
          if (e > 1.7) une('prune', () => { poserA(q.prune, L.x1 + 0.1, L.zPorte, { x: 0, z: L.zPorte }); q.prune.a.suivre([{ x: -20.6, z: -13.2 }], 1.15); });
          if (e > 4.1 && e < 5.0) q.prune.geste = 'inspirer';
          if (e > 5.0) une('pouf', () => { q.prune.geste = 'eternuer'; son(S.pouf()); bouffee(-20.2, 1.35, -13.2, [0xc05aff, 0xff7ad8, 0x8a5aff], 12, 1.3); });
          if (e > 5.1) q.sapin.geste = e < 6.6 ? 'sursaut' : null;
          if (e > 6.7) une('suite', () => { q.prune.geste = null; for (const p of [q.sapin, q.prune]) envoyer(p, [{ x: -17.5, z: -13.4 }, { x: -12.6, z: -12.4 }, { x: -11.6, z: -8.0 }], 1.9); });
        } },
      // les deux gaillards : une boule de neige se perd
      { d: 3.6, cam: glisser([-7.6, 1.5, -2.6], [-8.2, 1.4, -2.9], [-12.0, 1.35, -5.4], [-12.0, 1.3, -5.2]), debut: () => { porteLabo.cible = 0; lumPorte.intensity = 0; lumPorte.position.set(P.XF + 1.2, 2.6, P.ZD); lumPorte.color.setHex(0xffb060); q.maigre.geste = 'lancer'; },
        image: (e) => { if (e > 0.75) une('boule', () => bouffee(-11.9, 1.6, -4.55, 0xf4f8ff, 7, 0.5)); if (e > 0.75 && e < 2.0) q.gros.geste = 'sursaut'; if (e > 1.0) q.maigre.geste = null; if (e > 2.0) une('partent', () => { q.gros.geste = null; envoyer(q.gros, [], 2.8); envoyer(q.maigre, [], 3.0); }); } },
      // le roi et sire Boisfendu, qui se disputent en marchant
      { d: 6.0, debut: () => { for (const [p, z] of [[q.roi, 3.55], [q.boisfendu, 2.45]]) { poserA(p, 4.6, z, { x: -10, z }); p.a.suivre([{ x: -4.6, z }, p.place], 1.45); p.geste = p === q.roi ? 'excede' : 'argumenter'; } for (const n of ['charpentier1', 'charpentier2']) montrer(q[n], false); envoyer(q.estoc, [{ x: -9.6, z: 6.9 }], 1.6); envoyer(q.eleve, [{ x: -9.4, z: 7.2 }], 1.5); },
        cam: (k) => { const x = (q.roi.a.x + q.boisfendu.a.x) / 2; return [V(x - 3.5, 1.55 + 0.25 * k, 3.0 - 0.9 * k), V(x, 1.32, 3.0)]; } },
      // la porte du château : la reine, les chevaliers, les paysans
      { d: 14.5, cam: (k) => { const u = entre(k, 0, 1); return [V(-10.4, 1.35, 2.1).lerp(V(-7.2, 3.1, 4.4), u), V(P.XF, 2.1, 2.0).lerp(V(-13.4, 1.4, 2.0), u)]; }, debut: () => { q.roi.geste = q.boisfendu.geste = null; for (const p of [q.roi, q.boisfendu]) montrer(p, false); porteChateau.cible = 1; son(S.grincement()); },
        image: (e) => { lumPorte.intensity = 15 * entre(e, 0.3, 1.8); for (const p of chateau) if (e > 1.5 + rangCh(p)) une(p.cle, () => sortir(p)); } },
      // la Grande Porte : l'aubergiste et les fêtards ; la cage tombe
      { d: 7.6, cam: (k, e) => { const u = entre(e, 2.6, 5.4); return [V(8.4, 1.75, 1.3).lerp(V(12.6, 1.25, 2.6), u), V(P.PORTE_G.x + 2, 3.0, 0.2).lerp(V(16.8, 0.9, 1.1), u)]; }, debut: () => { porteG.cible = 1; lumPorte.position.set(P.PORTE_G.x + 0.5, 2.8, 0); lumPorte.intensity = 9; son(S.grincement()); cage.visible = true; },
        image: (e) => {
          for (const [n, d, z] of [['louche', 0.9, 0.35], ['grande', 1.5, -0.85], ['petit', 2.1, 1.25]]) if (e > d) une(n, () => { poserA(q[n], 24.4, z, { x: 0, z }); q[n].a.suivre([{ x: n === 'petit' ? 16.4 : 17.3, z: z + 0.2 }], 1.9); });
          const l = q.louche; if (e < 5.0) { l.geste = 'porter'; cage.position.set(l.a.x - 0.52, 0.86, l.a.z - 0.05); cage.rotation.set(0.05 * Math.sin(e * 19), PI / 2, 0.05 * Math.sin(e * 23)); }
          else { const k = Math.min(1, (e - 5.0) / 0.35); cage.position.set(l.a.x - 0.62 - 0.3 * k, 0.86 * (1 - k * k) + 0.03, l.a.z - 0.05); cage.rotation.set(0, PI / 2, 1.45 * k); l.geste = 'sursaut'; }
          if (e > 5.35) une('furet', () => { son(S.coupSourd(1)); bouffee(16.6, 0.2, 1.4, 0xf4f8ff, 6, 0.6); furet.groupe.visible = true; F.x = 17; F.z = 1.3; F.d = 0; F.chemin = cheminFuret; F.vit = 5.4; });
        } },
      // le furet dans la neige
      { d: 2.6, fov: 58, recul: 1, debut: () => { scenes.regrouper(6.6, -8.3); lumPorte.intensity = 0; q.louche.geste = null; for (const n of ['louche', 'grande', 'petit']) envoyer(q[n], depuisPorte, 2.7); },
        cam: () => { const d = V(-Math.sin(F.ry), 0, -Math.cos(F.ry)); return [V(F.x, 0.62, F.z).addScaledVector(d, -1.9), V(F.x, 0.35, F.z).addScaledVector(d, 1.8)]; } },
      // les poules
      { d: 3.8, fov: 58, recul: 1, cam: glisser([3.5, 0.95, -5.7], [3.2, 0.8, -6.3], [6.8, 0.5, -8.6], [6.2, 0.55, -8.8]), debut: () => { lumPorte.position.set(4.2, 2.4, -6.2); lumPorte.intensity = 16; son(S.caquets(3.0)); }, image: (e) => { if (Math.floor(e * 5) !== Math.floor((e - dtc) * 5) && e < 2.2) plumer(6.5, -8.4, 6); } },
      // tout le monde se réunit ; les volets s'ouvrent sous les yeux de la foule, la caméra s'approche, et l'épisode démarre
      { d: 12.6, fov: (e) => 54 + 10 * entre(e, 9.2, 12.4), fovH: (e) => 76 + 2 * entre(e, 9.2, 12.4), recul: 1, debut: () => { lumPorte.position.set(P.XF + 1.2, 2.6, P.ZD); lumPorte.intensity = 15; cage.visible = false; for (const p of [q.roi, q.boisfendu]) { poserA(p, -4.4, p.place.z + 1.2, p.place); envoyer(p, [], 1.2); } for (const p of troupe) if (!p.visible) poserA(p, p.place.x, p.place.z, cible.case); porteG.cible = 0; },
        cam: (k, e) => { const u = entre(e, 0, 7.4), w = entre(e, 9.4, 12.4), D = devantCase(), A = V(-1.6, 1.7, 7.4).lerp(V(0.6, 7.6, 2.6), u), B = V(-12.0, 1.2, 2.2).lerp(V(CASE.x, 5.0, 2.0), u); return [A.lerp(V(D.x, 1.65, D.z), w), B.lerp(c.position, w)]; },
        image: (e) => { scenes.menace = null; if (e > 1.5) for (const p of paysans) p.colere = false; if (e > 4) porteChateau.cible = 0; lumPorte.intensity *= e > 4 ? 0.985 : 1; if (e > 7.9) une('volets', () => { c.cible = 1; c.lumiereCible = 1; joie = 0.7; musique?.couper(3.2); musique = null; son(S.volets()); }); if (e > 7.9) lumCase.intensity = 14 + 40 * entre(e, 7.9, 8.8); } }
    ];
    jouerFilm(plans, () => { c.groupe.position.copy(base); c.groupe.rotation.y = rot; installer(); lumCase.intensity = 14; musique?.couper(0.8); musique = null; moteur.cinematique(null, devantCase()); moteur.ouvrirCase(24); });
  }

  // ════ 2 — Après les épisodes : la liste, la baliste, le feu d'artifice ════
  const liste = creerListe(); liste.groupe.visible = false; liste.groupe.userData.vivant = true; add(liste.groupe);
  let finaleVu = false, reste = 0;
  const trait = { p: V(0, 0, 0), v: V(0, 0, 0), vole: false };
  function finale(court = false) {
    const premiere = !finaleVu; finaleVu = dejaTire = true;
    if (!reuni || premiere) installer();
    reculerBaliste(); objets.baliste.tirer(0); tomberNuit(1);
    const R = par.roi, B = par.boisfendu; regardTous = 'case'; joie = 0;
    poserA(B, 1.6, 7.0, { x: 6, z: 5 }); poserA(par.charpentier1, 1.0, 4.9, { x: 6, z: 4.6 }); poserA(par.charpentier2, 1.0, 1.9, { x: 6, z: 2.2 });
    const face = PI * 0.5 + PI, f = V(-Math.sin(face), 0, -Math.cos(face));                                           // le roi se tourne vers l'est, face à nous
    const oeil = (k) => V(R.place.x, 1.5 + k, R.place.z), feuille = V(0, 0, 0), normale = V(0, 0, 0), une = (() => { const s = new Set(); return (c, g) => { if (!s.has(c)) { s.add(c); g(); } }; })();
    const volee = (e, dt, cam, cadence, elev, large, fort) => { if (Math.floor(e / cadence) === Math.floor((e - dt) / cadence)) return; const n = Math.floor(e / cadence), c = centreCiel(cam, elev + (Math.random() - 0.5) * 0.34), genre = ['boule', 'saule', 'anneau', 'boule'][n % 4]; c.z += (Math.random() - 0.5) * large; tirerFusee(c, { teinte: genre === 'saule' ? 0xffb84a : TEINTES[n % TEINTES.length], teinte2: TEINTES[(n * 3 + 1) % TEINTES.length], forme: genre, vitesse: 26 + Math.random() * 18, nb: genre === 'anneau' ? 150 : 330, duree: 2.9, taille: 1.0 }, fort); };
    const plansListe = [
      { d: 3.0, cam: () => [oeil(0.12).addScaledVector(f, 2.3).add(V(0, 0, -1.7)), oeil(-0.12)], debut: () => { R.a.ry = face; R.ryFixe = face; R.geste = 'lire'; liste.groupe.visible = true; liste.plume = false; liste.rayer(0); } },
      { d: 6.8, fixe: true, fov: 40, fovH: 58, debut: () => { liste.plume = true; montrer(R, false); },
        cam: (k, e) => { const h = moteur.portrait ? 58 : 40, t = Math.tan(h * PI / 360), a = innerWidth / innerHeight, d = Math.max(liste.LY / 2 / t, liste.LX / 2 / (t * a)) * ((moteur.portrait ? 1.12 : 1.34) - 0.08 * entre(e, 0, 5)); feuille.copy(liste.groupe.position); normale.set(0, 0, 1).applyQuaternion(liste.groupe.quaternion); return [feuille.clone().addScaledVector(normale, d), feuille]; },
        image: (e) => liste.rayer(entre(e, 2.1, 4.4)) },
      { d: 2.8, cam: () => [oeil(0.15).addScaledVector(f, 2.6).add(V(0, 0, -1.5)), oeil(-0.05)], debut: () => { montrer(R); liste.groupe.visible = false; liste.plume = false; R.geste = 'ordre'; regardTous = 'est'; } }
    ];
    const plansTir = [
      { d: 5.0, fov: 56, secousse: (e) => (e > 2.2 && e < 2.7 ? 0.16 * (1 - (e - 2.2) / 0.5) : 0), debut: () => { regardTous = 'est'; R.geste = null; R.ryFixe = null; B.geste = 'bras'; son(S.baliste(2.2)); trait.vole = false; par.charpentier1.geste = par.charpentier2.geste = 'treuil'; },
        cam: (k, e) => { const u = entre(e, 2.3, 4.6); return [V(-0.6, 1.5, 9.6).lerp(V(-1.2, 1.7, 7.6), u), V(5.6, 3.4, 3.4).lerp(V(26, 24, 3.4), u)]; },
        image: (e, dt) => {
          if (e > 2.0) B.geste = 'coup';
          if (e > 2.2) une('tir', () => { par.charpentier1.geste = par.charpentier2.geste = 'sursaut'; trait.p.set(BAL.x + 1.5, 4.0, BAL.z); trait.v.set(17, 19.5, 0); trait.vole = true; bouffee(BAL.x + 2, 1.0, BAL.z, 0xf4f8ff, 9, 1.4); });
          if (e < 2.2) objets.baliste.tirer(0); else { const a = e - 2.2; objets.baliste.tirer(Math.min(1, a / 0.09) + 0.16 * Math.exp(-a * 3.2) * Math.sin(a * 38)); }
          if (trait.vole) { trait.p.addScaledVector(trait.v, dt); trait.v.y -= 1.2 * dt; feu.trainee(tFeu, trait.p, 7); }
        } },
      // la cour, de dos, et la première gerbe
      { d: 8.0, fov: 58, fovH: 80, recul: 1, debut: () => { trait.vole = false; musique = son(S.noelNouvelet({ temps: 0.62, tours: 1, plein: true, volume: 1.1 })); }, cam: glisser([-13.4, 2.5, 2], [-12.2, 2.9, 2], [20, 18, 2], [20, 23, 2]),
        image: (e, dt) => { const cam = V(-12.6, 2.6, 2); if (e > 0.25) une('gerbe', () => { const c = centreCiel(cam, 0.6); tirerFusee(c, { teinte: 0xffb84a, forme: 'saule', nb: 800, vitesse: 58, duree: 3.6, taille: 1.3 }, 1.2); joie = 1; }); if (e > 1.9) volee(e, dt, cam, 0.55, 0.62, moteur.portrait ? 26 : 74, 0.6); } },
      // les visages éclairés
      { d: 4.8, fov: 44, recul: 1, debut: () => { joie = 1; }, cam: (moteur.portrait ? glisser([-4.6, 1.9, 0.6], [-4.6, 1.9, 3.6], [-10.6, 1.7, -2.4], [-10.6, 1.7, 6.6]) : glisser([-2.6, 2.3, 1.0], [-3.4, 2.1, 2.8], [-10.6, 1.5, 2.0], [-10.6, 1.6, 2.3])), image: (e, dt) => volee(e, dt, V(-6, 2, 2), 0.7, 0.5, 40, 0.5) },
      // le bouquet, et les lettres
      { d: 15.5, fov: 58, fovH: 80, recul: 1, cam: (k, e) => [V(-7.4, 1.8, 2).lerp(V(VISITEUR.x, 1.65, 2), entre(e, 11, 15.4)), V(20, 28, 2)],
        image: (e, dt) => {
          const cam = V(-7.0, 1.75, 2), elev = Math.atan2(26.3, 27), haut = V(-Math.sin(elev), Math.cos(elev), 0);
          if (e < 3.4) volee(e, dt, cam, 0.3, elev, moteur.portrait ? 24 : 70, 0.75);
          if (e > 3.9) une('voeux', () => {
            const c = centreCiel(cam, elev + 0.05), a = innerWidth / innerHeight, vue = 2 * DIST * Math.tan((moteur.portrait ? 80 : 58) * PI / 360) * a;
            for (const q of [-0.25, 0, 0.25]) tirerFusee(c.clone().add(V(0, 0, q * vue * 0.7)), { teinte: 0xffe0a0, nb: 130, vitesse: 20, duree: 1.4 }, q ? 0.5 : 1.1);
            feu.ecrire(tFeu, moteur.portrait ? ['Joyeux', 'Noël'] : ['Joyeux Noël'], c, V(0, 0, 1), vue * (moteur.portrait ? 0.84 : 0.74), haut, { duree: 13, taille: moteur.portrait ? 0.016 : 0.0105 });
          });
          if (e > 6.5 && e < 14) { const n = Math.floor(e / 0.85); if (n !== Math.floor((e - dt) / 0.85)) { const c = centreCiel(cam, elev + (n % 2 ? 0.36 : -0.3)); c.z += (Math.random() - 0.5) * (moteur.portrait ? 24 : 84); tirerFusee(c, { teinte: TEINTES[n % TEINTES.length], nb: 170, vitesse: 20, duree: 2.2, taille: 0.8 }, 0.35); } }
        } }
    ];
    if (moteur.mouvementReduit) { terminer(true); return; }
    jouerFilm(court ? plansTir : [...plansListe, ...plansTir], terminer);
    function terminer(passe) {
      R.geste = B.geste = par.charpentier1.geste = par.charpentier2.geste = null; R.ryFixe = null; liste.groupe.visible = false; trait.vole = false; objets.baliste.tirer(1); regardTous = 'est'; joie = passe ? 0 : 0.6; reste = passe ? 0 : 26;
      montrer(R); if (passe) { musique?.couper(0.8); const v = document.querySelector('#voeux'); if (v) { v.hidden = false; setTimeout(() => { v.hidden = true; }, 5000); } }
      musique = null; moteur.cinematique(null, { x: VISITEUR.x, z: VISITEUR.z, yaw: -PI / 2, pitch: passe ? 0.1 : 0.45 });
      setTimeout(() => moteur.toast('Touchez la baliste pour relancer le feu d\'artifice.', { bas: true }), passe ? 5200 : 6000);
    }
  }

  // ── Les gestes de la troupe ──
  const bras = (f, s, x, z = 0, c = 0.3) => { f.bras[s].epaule.rotation.x = x; f.bras[s].epaule.rotation.z = s * z; f.bras[s].coude.rotation.x = c; };
  const GESTES = {
    sonner: (f, t, p) => { const h = 2.75 - 0.5 * Math.sin((t * 2 * PI) / 1.3); bras(f, 1, h, -0.12, 0.25); bras(f, -1, h - 0.15, -0.12, 0.35); f.tete.rotation.x = 0.35; f.corps.position.y = p.saut || 0; for (const j of f.jambes) { j.hanche.rotation.x = (p.saut || 0) * 1.1 * Math.sin(t * 13 + j.s); j.genou.rotation.x = -(p.saut || 0) * 1.4; } },
    inspirer: (f) => { f.haut.rotation.x = 0.28; f.tete.rotation.x = 0.4; bras(f, 1, 1.9, -0.2, 1.7); f.bouche?.scale.set(1, 1.4, 0.45); },
    eternuer: (f) => { f.haut.rotation.x = -0.55; f.tete.rotation.x = -0.35; bras(f, 1, 1.4, 0, 1.6); bras(f, -1, 1.2, 0, 1.6); },
    sursaut: (f, t) => { f.corps.position.y = 0.05 + 0.03 * Math.abs(Math.sin(t * 16)); f.haut.rotation.x = 0.16; for (const s of [-1, 1]) bras(f, s, 1.5 + 0.1 * Math.sin(t * 19), 0.75, 0.9); f.bouche?.scale.set(1, 1.5, 0.45); },
    lancer: (f, t) => { bras(f, 1, 1.9, 0.1, 0.2); f.haut.rotation.x = -0.2; },
    excede: (f, t) => { const k = Math.sin(t * 2.1); f.tete.rotation.y = -0.75; f.parler(t, k > 0 ? 1 : 0); if (k > 0) for (const s of [-1, 1]) bras(f, s, 0.9 + 0.25 * Math.sin(t * 7), 0.55, 0.7); else { bras(f, 1, 2.0, -0.2, 2.0); f.tete.rotation.x = -0.25; } },
    argumenter: (f, t) => { const k = Math.sin(t * 2.1) <= 0.2; f.tete.rotation.y = 0.75; f.parler(t, k ? 1 : 0); bras(f, 1, k ? 1.3 + 0.35 * Math.sin(t * 8) : 0.4, 0.35, k ? 0.5 : 1.2); },
    porter: (f) => { for (const s of [-1, 1]) bras(f, s, 0.75, -0.06, 0.85); },
    lire: (f, t) => { for (const s of [-1, 1]) bras(f, s, 0.85, -0.12, 1.15); f.tete.rotation.x = -0.34; f.tete.rotation.y = 0.07 * Math.sin(t * 1.7); },
    ordre: (f, t) => { bras(f, -1, 0.3, 0.1, 1.2); bras(f, 1, 1.62, 0.05, 0.05); f.tete.rotation.x = 0.1; f.parler(t); },
    bras: (f) => { bras(f, 1, 2.9, 0.05, 0.05); f.tete.rotation.x = 0.1; },
    coup: (f) => { bras(f, 1, 1.15, 0.05, 0.05); f.haut.rotation.x = -0.18; },
    treuil: (f, t) => { for (const s of [-1, 1]) bras(f, s, 1.0 + 0.4 * Math.sin(t * 6 + s * 0.6), 0.05, 0.6); f.haut.rotation.x = -0.25 + 0.1 * Math.sin(t * 6); }
  };
  function animerTroupe(t, dt) {
    for (const p of troupe) {
      if (!p.visible) continue;
      const f = p.f, a = p.a; f.neutre();
      const marche = a.avancer(dt);
      if (marche) f.pas(a.ph, a.vitesse > 2.5 ? 2 : 1);
      else {
        const c = cible[regardTous]; a.ry = angleVers(a.ry, p.ryFixe ?? (p.geste === 'bras' || p.geste === 'coup' || p.geste === 'treuil' ? a.ry : cap(c.x - a.x, c.z - a.z)), Math.min(1, dt * (2 + p.retard * 2)));
        f.repos(t);
        // on attend : un coup d'œil au voisin, on se dandine pour se réchauffer
        const q = Math.sin(t * 0.31 + p.retard * 20); f.tete.rotation.y = 0.55 * Math.max(0, q - 0.5) * (p.retard > 0.5 ? 1 : -1) * 2; f.tete.rotation.x = regardTous === 'est' ? 0.32 : 0.24; f.haut.rotation.z = 0.025 * Math.sin(t * 1.9 + p.retard * 9);
        if (joie > 0 && !p.geste) { const j = joie * (0.6 + 0.4 * Math.sin(t * 0.9 + p.retard * 12)), w = Math.sin(t * (7 + p.retard * 2) + p.retard * 9); f.corps.position.y = Math.max(0, w) * 0.13 * j; if (p.retard > 0.25) for (const s of [-1, 1]) bras(f, s, 2.6 * j + 0.2 * w, 0.28, 0.25); f.bouche?.scale.set(1.1, 0.4 + 1.1 * j, 0.45); }
      }
      if (p.lanterne && !(joie > 0.5)) { bras(f, p.lanterne, 0.55 + 0.05 * Math.sin(t * 1.3 + p.retard * 5), 0.12, 0.75); }
      // les paysans gardent leur fourche : droite à côté d'eux, brandie en sortant du château et pendant le feu d'artifice
      if (f.fourche) {
        p.brandit = (p.brandit || 0) + ((p.colere || joie > 0.5 ? 1 : 0) - (p.brandit || 0)) * Math.min(1, dt * 4);
        const k = p.brandit, w = Math.sin(t * 12 + p.retard * 9) * k, e = f.bras[1].epaule.rotation, c = f.bras[1].coude.rotation;
        bras(f, 1, 0.4 + 2.15 * k + 0.2 * w, 0.14 + 0.14 * k, 0.75 - 0.5 * k);
        f.fourche.rotation.set(-(e.x + c.x + f.haut.rotation.x) + 0.1 * k, 0, -e.z);
        if (p.colere) { if (!p.lanterne) bras(f, -1, 2.5 - 0.22 * w, 0.3, 0.4); f.tete.rotation.x = 0.1; f.bouche?.scale.set(1.1, 1.0 + 0.4 * Math.abs(w), 0.45); }
      }
      if (p.geste) GESTES[p.geste]?.(f, t, p);
      if (f.bouche && !p.geste && !p.colere && !(joie > 0)) f.bouche.scale.set(1, 0.25, 0.45);
      a.placer();
    }
  }

  // ── Au toucher de la case ──
  cases[24].avantOuverture = () => {
    if (jour !== 24 || reuni) return false;
    if (moteur.mouvementReduit) { installer(); return false; }
    rassemblement(); return true;
  };
  cases[24].apresFermeture = () => { if (jour >= 24 && !finaleVu) setTimeout(() => finale(false), 250); };
  for (const p of troupe) { p.f.groupe.position.set(0, -40, 0); p.f.peau.frustumCulled = false; }          // (préparés d'avance, sous terre : pas de à-coup au premier plan)
  const q4 = new THREE.Quaternion(), e4 = new THREE.Euler(0, 0, 0, 'YXZ');
  return {
    brancher(p) { porteLabo = p; },
    // le 25 et après : tout le monde est déjà là, la baliste est prête
    ouvrirNoel() { installer(); reculerBaliste(); },
    // on revient dans la cour le même jour : tout est resté comme on l'avait laissé
    revenir() { if (dejaReunis) installer(); if (dejaTire) { reculerBaliste(); objets.baliste.tirer(1); finaleVu = true; nuit = 1; } },
    animer(t, dt) {
      const d = film ? dtc : dt; temps += d; tFeu = temps; feu.animer(temps);
      if (chauffe > 0) { if (--chauffe === 0) { for (const p of troupe) { p.f.peau.frustumCulled = true; if (!p.visible) p.f.groupe.visible = false; else p.a.placer(); } } return; }
      const v = moteur.visiteur();
      flocons.animer(t, v.x, v.z, 0); vaciller(decor.flammes, t);
      lumFeu.intensity = 60 * (1 + 0.12 * Math.sin(t * 9) + 0.08 * Math.sin(t * 23));
      const pr = LANTERNES.map(([x, z]) => ({ x, z, d: Math.hypot(x - v.x, z - v.z) })).sort((a, b) => a.d - b.d);
      lumGuide.forEach((l, i) => { l.position.set(pr[i].x + 0.26, 1.8, pr[i].z); l.intensity = 16 * Math.max(0, 1 - pr[i].d / 17) * (1 + 0.1 * Math.sin(t * 11 + i * 3)); });
      eclair.intensity *= Math.exp(-d * 2.4);
      if (nuit > 0 && groupe.parent?.backgroundIntensity > 0.2) tomberNuit(nuit);
      animerTroupe(temps, d);
      // la liste, tenue devant le roi
      if (liste.groupe.visible) { const R = par.roi.a, k = 0.43; liste.groupe.position.set(R.x - Math.sin(R.ry) * k, 1.3, R.z - Math.cos(R.ry) * k); e4.set(-0.62, R.ry, 0); liste.groupe.quaternion.copy(q4.setFromEuler(e4)); }
      if (furet.groupe.visible) {
        if (F.chemin) { F.d += F.vit * d; const L = F.chemin.getLength(), u = Math.min(1, F.d / L), p = F.chemin.getPointAt(u), g = F.chemin.getTangentAt(Math.min(0.999, u)); F.x = p.x; F.z = p.z; F.ry = angleVers(F.ry, cap(g.x, g.z), Math.min(1, d * 14)); F.v = F.vit; scenes.menace = { x: F.x, z: F.z }; if (u >= 1) { F.chemin = null; F.v = 0; F.ry = PI / 2; scenes.menace = null; } }
        furet.groupe.position.set(F.x, 0, F.z); furet.groupe.rotation.y = F.ry; furet.animer(temps, F.v);
      }
      for (const b of bouffees) { b.t += d; const k = b.t / 2.4; b.s.visible = b.t > 0 && k < 1; if (!b.s.visible) continue; b.s.position.copy(b.o).addScaledVector(b.v, 1 - Math.exp(-b.t * 1.6)); b.s.scale.setScalar((0.35 + b.t * 0.75) * b.k); b.m.opacity = 0.8 * Math.pow(1 - k, 1.5); }
      for (const p of plumes) { p.t += d; p.q.visible = p.t > 0 && p.t < 3; if (!p.q.visible) continue; const u = 1 - Math.exp(-p.t * 2); p.q.position.set(p.o.x + p.v.x * u + 0.15 * Math.sin(p.t * 5 + p.r), Math.max(0.05, p.o.y + p.v.y * u * 0.5 - 0.32 * p.t), p.o.z + p.v.z * u); p.q.rotation.set(p.t * 2 + p.r, p.t * 3, p.r); }
      // quelques fusées encore, au loin, une fois la main rendue
      if (reste > 0 && !film) { const n = Math.floor(reste / 1.7); reste -= d; if (Math.floor(reste / 1.7) !== n) { const c = V(-5 + 60, 34 + Math.random() * 18, 2 + (Math.random() - 0.5) * 60); tirerFusee(c, { teinte: TEINTES[Math.floor(Math.random() * 7)], nb: 200, vitesse: 24, taille: 0.9 }, moteur.occupe() ? 0 : 0.22); } if (reste <= 0) joie = 0; }
    }
  };
}
