// Objets de la taverne : étain, grès, charcuterie, meubles, artichauts, poulets, dés, coupes du bonneteau, cage, dague.
// Les fonctions (F, M, x, y, z…) ajoutent leurs pièces à une fusion ; les creer… renvoient un objet à animer.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Fusion } from './fusion.js';
import * as CT from './courTextures.js';
import { MATERIAUX } from '../elements.js';
import { rng } from '../textures.js';

const PI = Math.PI;
const std = (color, roughness = 0.8, metalness = 0, plus = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...plus });
const tour = (pts, seg = 14) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);

export function materiaux() {
  const cerclage = new THREE.MeshStandardMaterial({ map: CT.planches([120, 84, 52], 17, 8), roughness: 0.8 }); cerclage.userData.uvMonde = 1;
  return {
    etain: std(0x9a9890, 0.42, 0.8), gres: std(0x8a6a4c, 0.6), gresSombre: std(0x4c3a2e, 0.5), verre: std(0x1c2a1c, 0.12, 0.1), cire: std(0xf0e2c2, 0.6, 0, { emissive: 0x3a2408 }),
    saucisson: std(0x8e4a38, 0.7), farine: std(0xd8c8b0, 0.95), jambon: std(0xa0603a, 0.6), ail: std(0xe8dec8, 0.85), corde: std(0x9a8058, 1), noir: new THREE.MeshBasicMaterial({ color: 0x080504 }),
    buche: std(0x54402e, 1), pain: std(0xb0713a, 0.85), fromage: std(0xd8b25a, 0.6), paille: std(0xc0a060, 1), osier: cerclage, linge: std(0xd8ccb0, 1)
  };
}

// ── Vaisselle ──
export const gobelet = (F, M, x, y, z, k = 1) => F.ajouter(M.etain, tour([[0, 0], [0.04, 0], [0.04, 0.008], [0.01, 0.02], [0.01, 0.065], [0.03, 0.08], [0.042, 0.15], [0.037, 0.15], [0.026, 0.085], [0, 0.08]], 14), x, y, z, 0, 0, 0, k, k, k);
export function chope(F, M, x, y, z, k = 1, ry = x * 7) { F.ajouter(M.etain, tour([[0, 0], [0.05, 0], [0.046, 0.06], [0.044, 0.13], [0.039, 0.13], [0.04, 0.02], [0, 0.02]], 14), x, y, z, 0, 0, 0, k, k, k); F.ajouter(M.etain, new THREE.TorusGeometry(0.035, 0.008, 6, 12, PI * 1.1), x + Math.cos(ry) * 0.048, y + 0.065, z - Math.sin(ry) * 0.048, 0, ry, -PI / 2 - 0.1); }
export function cruche(F, M, x, y, z, k = 1) { F.ajouter(M.gres, tour([[0, 0], [0.07, 0], [0.1, 0.07], [0.095, 0.14], [0.05, 0.2], [0.045, 0.24], [0.058, 0.27], [0.048, 0.27], [0.036, 0.23], [0, 0.22]], 14), x, y, z, 0, 0, 0, k, k, k); F.ajouter(M.gres, new THREE.TorusGeometry(0.055, 0.011, 6, 12, PI), x + 0.07 * k, y + 0.18 * k, z, 0, 0, -PI / 2, k, k, k); }
export const assiette = (F, M, x, y, z, debout = false) => F.ajouter(M.etain, tour([[0, 0], [0.08, 0], [0.125, 0.015], [0.125, 0.022], [0.078, 0.008], [0, 0.008]], 20), x, y, z, 0, 0, debout ? -PI / 2 + 0.12 : 0);
export function dameJeanne(F, M, x, y, z, k = 1) { F.ajouter(M.verre, tour([[0, 0], [0.12, 0], [0.16, 0.06], [0.165, 0.15], [0.12, 0.24], [0.035, 0.3], [0.03, 0.37], [0.04, 0.38], [0, 0.38]], 16), x, y, z, 0, 0, 0, k, k, k); F.ajouter(M.paille, tour([[0.125, 0], [0.168, 0.05], [0.172, 0.13], [0.168, 0.13]], 16), x, y, z, 0, 0, 0, k, k, k); }
export function fontaine(F, M, x, y, z) { F.ajouter(M.etain, tour([[0, 0.05], [0.09, 0.05], [0.12, 0.08], [0.12, 0.2], [0.13, 0.21], [0.13, 0.22], [0.1, 0.24], [0.1, 0.34], [0.11, 0.35], [0.06, 0.4], [0.02, 0.43], [0.02, 0.47], [0, 0.49]], 18), x, y, z); for (let a = 0; a < 3; a++) F.ajouter(M.etain, new THREE.SphereGeometry(0.02, 8, 6), x + Math.cos(a * 2.1) * 0.08, y + 0.03, z + Math.sin(a * 2.1) * 0.08); F.ajouter(M.etain, new THREE.CylinderGeometry(0.012, 0.012, 0.08, 6), x + 0.15, y + 0.11, z, 0, 0, PI / 2); }
export function lanterne(F, M, x, y, z) { const f = MATERIAUX.FER; F.boite(f, 0.16, 0.02, 0.16, x, y + 0.01, z); F.boite(f, 0.16, 0.02, 0.16, x, y + 0.28, z); for (const a of [-1, 1]) for (const b of [-1, 1]) F.boite(f, 0.012, 0.27, 0.012, x + a * 0.07, y + 0.145, z + b * 0.07); F.ajouter(f, new THREE.ConeGeometry(0.1, 0.09, 4), x, y + 0.33, z, 0, PI / 4, 0); F.ajouter(f, new THREE.TorusGeometry(0.035, 0.006, 5, 12), x, y + 0.41, z); }
export function marmite(F, M, x, y, z) { const f = MATERIAUX.FER; F.ajouter(f, tour([[0, 0], [0.13, 0.01], [0.19, 0.1], [0.17, 0.24], [0.19, 0.26], [0.16, 0.26], [0, 0.22]], 16), x, y, z); F.ajouter(f, new THREE.TorusGeometry(0.17, 0.01, 5, 18, PI), x, y + 0.25, z); F.boite(f, 0.015, 0.35, 0.015, x, y + 0.55, z); }
export function seau(F, M, x, y, z) { F.ajouter(M.tonneau, tour([[0, 0], [0.12, 0], [0.155, 0.28], [0.14, 0.28], [0.11, 0.02], [0, 0.02]], 14), x, y, z, 0, 0, 0, 1, 1, 1, { monde: 0.6 }); for (const h of [0.06, 0.22]) F.ajouter(MATERIAUX.FER, new THREE.TorusGeometry(0.125 + h * 0.11, 0.008, 5, 18), x, y + h, z, PI / 2); }

// ── Charcuterie et chapelets pendus (y = la perche) ──
const ficelle = (F, M, x, y, z, l) => F.ajouter(M.corde, new THREE.CylinderGeometry(0.004, 0.004, l, 4), x, y - l / 2, z);
export function saucisson(F, M, x, y, z) { const l = 0.36 + ((z * 13) % 1 + 1) % 1 * 0.12; ficelle(F, M, x, y, z, 0.12); F.ajouter(M.farine, new THREE.CapsuleGeometry(0.038, l, 4, 10), x, y - 0.14 - l / 2, z, 0, 0, 0.03); for (let k = 0; k < 4; k++) F.ajouter(M.corde, new THREE.TorusGeometry(0.039, 0.003, 4, 12), x, y - 0.2 - k * l / 4, z, PI / 2); }
export function jambon(F, M, x, y, z) { ficelle(F, M, x, y, z, 0.1); F.ajouter(M.jambon, tour([[0, 0], [0.07, 0.02], [0.105, 0.12], [0.085, 0.25], [0.035, 0.36], [0.028, 0.45], [0, 0.46]], 12), x, y - 0.56, z, 0, 0, 0, 1, 1, 0.72); }
export function couronne(F, M, x, y, z) { ficelle(F, M, x, y, z, 0.1); F.ajouter(M.saucisson, new THREE.TorusGeometry(0.095, 0.03, 8, 18), x, y - 0.22, z, 0, PI / 2, 0, 1, 1.25, 1); }
export function ail(F, M, x, y, z, k = 1) { const r = rng(Math.round((x + 20) * 31 + z * 7)); F.ajouter(M.corde, new THREE.CylinderGeometry(0.014 * k, 0.01 * k, 0.8 * k, 5), x, y - 0.4 * k, z); for (let i = 0; i < 13; i++) { const a = i * 2.4; F.ajouter(M.ail, tour([[0, 0], [0.03, 0.008], [0.04, 0.03], [0.022, 0.055], [0.006, 0.08], [0, 0.08]], 8), x + Math.cos(a) * 0.04 * k, y - (0.14 + i * 0.052) * k, z + Math.sin(a) * 0.04 * k, (r() - 0.5) * 1.4, a, 0.9, k, k, k); } }
export function corde(F, M, x, y, z, ry = PI / 2) { for (let k = 0; k < 5; k++) F.ajouter(M.corde, new THREE.TorusGeometry(0.15 + (k % 3) * 0.012, 0.014, 5, 22), x, y - k * 0.012, z, 0.03 * k, ry + (k - 2) * 0.05, 0, 0.8, 1.5, 1); }

// ── Meubles ──
export function table(F, M, x, z, l, p, h = 0.8) {
  F.boite(M.meuble, l, 0.085, p, x, h - 0.042, z); for (const s of [-1, 1]) F.boite(M.poutre, l - 0.2, 0.1, 0.06, x, h - 0.13, z + s * (p / 2 - 0.12));
  for (const s of [-1, 1]) { F.boite(M.meuble, 0.12, h - 0.08, p * 0.6, x + s * (l / 2 - 0.2), (h - 0.08) / 2, z); F.boite(M.meuble, 0.15, 0.1, p * 0.86, x + s * (l / 2 - 0.2), 0.05, z); }
  F.boite(M.meuble, l - 0.4, 0.09, 0.07, x, 0.24, z);
}
export function tabouret(F, M, x, y, z, n = 0, retourne = false) {
  const g = []; const s = new THREE.CylinderGeometry(0.17, 0.16, 0.05, 12); s.translate(0, 0.455, 0); g.push(s.toNonIndexed());
  for (let k = 0; k < 3; k++) { const a = k * 2.094 + n, c = new THREE.CylinderGeometry(0.02, 0.026, 0.46, 6); c.translate(0, -0.23, 0); c.rotateZ(0.2); c.translate(0.09, 0.45, 0); c.rotateY(a); g.push(c.toNonIndexed()); }
  const t = mergeGeometries(g);
  if (retourne) { t.rotateX(PI); t.translate(0, 0.48, 0); t.rotateY(n); }
  F.ajouter(M.clair, t, x, y, z);
}
export function banc(F, M, x, z, l, retourne = false) {
  if (retourne) { F.boite(M.clair, l, 0.06, 0.28, x, 0.83, z); for (const s of [-1, 1]) F.boite(M.clair, 0.07, 0.42, 0.25, x + s * (l / 2 - 0.22), 1.07, z); return; }
  F.boite(M.clair, l, 0.06, 0.3, x, 0.45, z); for (const s of [-1, 1]) F.boite(M.clair, 0.07, 0.42, 0.27, x + s * (l / 2 - 0.22), 0.21, z);
}
const PT = [[0, 0], [0.3, 0], [0.34, 0.12], [0.37, 0.4], [0.34, 0.68], [0.3, 0.8], [0, 0.8]];
export function tonneau(F, M, x, y, z, k = 1) { F.ajouter(M.tonneau, tour(PT, 16), x, y, z, 0, 0, 0, k, k, k, { monde: 1 }); for (const [h, r] of [[0.14, 0.348], [0.3, 0.366], [0.5, 0.366], [0.66, 0.348]]) F.ajouter(MATERIAUX.FER, new THREE.TorusGeometry(r * k, 0.013, 5, 20), x, y + h * k, z, PI / 2); }
export function tonneauCouche(F, M, x, y, z) { const k = 0.95, g = tour(PT, 16); g.translate(0, -0.4, 0); F.ajouter(M.tonneau, g, x, y, z, 0, 0, PI / 2, k, k, k, { monde: 1 }); for (const d of [-0.26, -0.1, 0.1, 0.26]) F.ajouter(MATERIAUX.FER, new THREE.TorusGeometry((Math.abs(d) > 0.2 ? 0.348 : 0.366) * k, 0.013, 5, 20), x + d * k, y, z, 0, PI / 2, 0); F.ajouter(M.clair, new THREE.CylinderGeometry(0.02, 0.02, 0.14, 6), x + 0.42, y - 0.2, z, 0, 0, PI / 2); }
export function cageot(F, M, x, y, z, ry = 0) { for (const h of [0.07, 0.2, 0.33]) for (const s of [-1, 1]) { const a = new THREE.BoxGeometry(0.6, 0.09, 0.02); a.translate(0, 0, s * 0.2); F.ajouter(M.clair, a, x, y + h, z, 0, ry, 0); const b = new THREE.BoxGeometry(0.02, 0.09, 0.4); b.translate(s * 0.3, 0, 0); F.ajouter(M.clair, b, x, y + h, z, 0, ry, 0); } F.ajouter(M.clair, new THREE.BoxGeometry(0.58, 0.02, 0.38), x, y + 0.03, z, 0, ry, 0); }
// ── À manger ──
export function pain(F, M, x, y, z, ry = 0) { F.ajouter(M.pain, new THREE.SphereGeometry(0.12, 14, 8), x, y + 0.045, z, 0, ry, 0, 1.5, 0.55, 0.8); for (let k = -1; k <= 1; k++) F.ajouter(M.farine, new THREE.BoxGeometry(0.012, 0.01, 0.12), x + Math.cos(ry) * k * 0.08, y + 0.11 - Math.abs(k) * 0.012, z - Math.sin(ry) * k * 0.08, 0, ry + 0.5, 0); }
export function planche(F, M, x, y, z) { F.boite(M.clair, 0.36, 0.025, 0.24, x, y + 0.012, z); F.ajouter(M.saucisson, new THREE.CapsuleGeometry(0.03, 0.14, 4, 10), x - 0.04, y + 0.055, z + 0.04, 0, 0.3, PI / 2); for (let k = 0; k < 5; k++) F.ajouter(M.saucisson, new THREE.CylinderGeometry(0.03, 0.03, 0.006, 12), x + 0.06 + k * 0.016, y + 0.03 + k * 0.003, z - 0.05, 0, 0, 0.2); F.ajouter(M.fromage, new THREE.CylinderGeometry(0.07, 0.07, 0.045, 14, 1, false, 0, 1.2), x + 0.06, y + 0.048, z + 0.07); }

// ── Textures de fenêtres ──
function toile(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
function tex(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
export function texVitrailEtroit() {
  const r = rng(21), W = 96, H = 320; const [c, g] = toile(W, H);
  const C = ['#c8301c', '#f0b848', '#b82818', '#f4c860', '#e08a2c'];
  for (let j = 0; j < 8; j++) { const n = j % 3 === 1 ? 2 : 1; for (let i = 0; i < n; i++) { const b = C[(j * 2 + i * 3) % 5], x = i * W / n, y = j * H / 8, q = g.createRadialGradient(x + W / n / 2, y + 20, 2, x + W / n / 2, y + 20, 60); q.addColorStop(0, '#fff0c0'); q.addColorStop(0.45, b); q.addColorStop(1, b); g.fillStyle = q; g.fillRect(x, y, W / n, H / 8); g.fillStyle = `rgba(0,0,0,${r() * 0.25})`; g.fillRect(x, y, W / n, H / 8); g.strokeStyle = '#140c08'; g.lineWidth = 6; g.strokeRect(x, y, W / n, H / 8); } }
  return tex(c);
}
export function texFenetreLosange() {
  const r = rng(22), W = 256, H = 320; const [c, g] = toile(W, H);
  const q = g.createRadialGradient(W / 2, H * 0.45, 10, W / 2, H / 2, H * 0.7); q.addColorStop(0, '#ffeab0'); q.addColorStop(0.6, '#eec070'); q.addColorStop(1, '#a87838'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '120,70,20' : '255,250,220'},${r() * 0.16})`; g.fillRect(Math.floor(r() * 6) * W / 6, Math.floor(r() * 8) * H / 8, W / 6, H / 8); }
  g.strokeStyle = '#22160c'; g.lineWidth = 4;
  const L = (a, b, d, e) => { g.beginPath(); g.moveTo(a * W, b * H); g.lineTo(d * W, e * H); g.stroke(); };
  for (const x of [0.14, 0.86]) L(x, 0, x, 1); for (const y of [0.11, 0.23, 0.77, 0.89]) L(0, y, 1, y); for (const y of [0.4, 0.6]) { L(0, y, 0.28, y); L(0.72, y, 1, y); } for (const x of [0.28, 0.72]) L(x, 0.11, x, 0.89); for (const x of [0.42, 0.58]) { L(x, 0, x, 0.23); L(x, 0.77, x, 1); }
  g.beginPath(); g.moveTo(W / 2, H * 0.3); g.lineTo(W * 0.69, H / 2); g.lineTo(W / 2, H * 0.7); g.lineTo(W * 0.31, H / 2); g.closePath(); g.stroke(); L(0.5, 0.23, 0.5, 0.3); L(0.5, 0.7, 0.5, 0.77);
  g.lineWidth = 12; g.strokeRect(0, 0, W, H);
  return tex(c);
}

// ── Artichauts : une pomme d'écailles qui se recouvrent, répétée par instances et entassée ──
export function geoArtichaut() {
  const g = [], col = [], c = new THREE.Color();
  const ajoute = (q, coul) => { const n = q.index ? q.toNonIndexed() : q, k = n.attributes.position.count, a = new Float32Array(k * 3); c.set(coul); for (let i = 0; i < k; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } n.setAttribute('color', new THREE.BufferAttribute(a, 3)); n.deleteAttribute('uv'); g.push(n); };
  ajoute(new THREE.SphereGeometry(0.052, 8, 6).translate(0, 0.07, 0), 0x56703a);
  for (let e = 0; e < 5; e++) { const n = [8, 8, 7, 5, 3][e], y = 0.03 + e * 0.024, R = [0.05, 0.06, 0.055, 0.038, 0.016][e];
    for (let k = 0; k < n; k++) { const a = (k / n) * PI * 2 + e * 0.4, s = new THREE.ConeGeometry(0.026, 0.06, 4, 1, true); s.scale(1, 1, 0.45); s.rotateX(0.42 - e * 0.2); s.translate(0, y + 0.022, R); s.rotateY(a); ajoute(s, [0x6f8a4a, 0x7c9852, 0x86a05a, 0x8e9a62, 0x9a7f7a][e]); } }
  ajoute(new THREE.CylinderGeometry(0.014, 0.018, 0.08, 6).translate(0, -0.01, 0), 0x6a7a44);
  return mergeGeometries(g);
}
export function artichauts(n, cx, cz) {
  const m = new THREE.InstancedMesh(geoArtichaut(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, side: THREE.DoubleSide }), n), o = new THREE.Object3D(), r = rng(13);
  // entassés en cône : on pose chaque artichaut sur ce qu'il y a déjà dessous
  const pos = [], R = 0.2 + Math.cbrt(n) * 0.2, s = 0.14;
  for (let i = 0; i < n; i++) {
    let best = null;
    for (let e = 0; e < 14; e++) { const a = r() * 6.283, d = Math.sqrt(r()) * R, x = Math.cos(a) * d * 1.15, z = Math.sin(a) * d; let y = 0.03; for (const p of pos) { const q = Math.hypot(p.x - x, p.z - z); if (q < s) y = Math.max(y, p.y + Math.sqrt(s * s - q * q) * 0.92); } const cout = y + d * 0.55; if (!best || cout < best.cout) best = { x, y, z, cout }; }
    pos.push(best); o.position.set(cx + best.x, best.y, cz + best.z); o.rotation.set((r() - 0.5) * 2.4, r() * 6.3, (r() - 0.5) * 2.4); o.scale.setScalar(1.2 + r() * 0.35); o.updateMatrix(); m.setMatrixAt(i, o.matrix);
  }
  m.computeBoundingSphere();
  return m;
}

// ── Un poulet rôti sur son plat ──
export function creerPoulet() {
  const g = new THREE.Group(), F = new Fusion(), peau = std(0xa8642a, 0.42), os = std(0xe8dcc0, 0.7), etain = std(0x9a9890, 0.42, 0.8);
  F.ajouter(etain, tour([[0, 0], [0.12, 0], [0.18, 0.02], [0.18, 0.028], [0.118, 0.01], [0, 0.01]], 22), 0, 0, 0);
  F.ajouter(peau, new THREE.SphereGeometry(0.085, 16, 12), 0, 0.085, 0, 0, 0, 0, 1, 0.86, 1.28); F.ajouter(peau, new THREE.SphereGeometry(0.06, 12, 9), 0, 0.115, -0.045, 0, 0, 0, 1.15, 0.8, 1.1);
  for (const s of [-1, 1]) { F.ajouter(peau, new THREE.SphereGeometry(0.042, 10, 8), s * 0.072, 0.075, 0.05, 0.4, 0, 0, 0.85, 1, 1.5); F.ajouter(peau, new THREE.ConeGeometry(0.026, 0.08, 8), s * 0.055, 0.1, 0.12, 1.25, 0, 0); F.ajouter(os, new THREE.CapsuleGeometry(0.008, 0.03, 3, 6), s * 0.052, 0.112, 0.165, 1.25, 0, 0); F.ajouter(peau, new THREE.SphereGeometry(0.026, 8, 6), s * 0.092, 0.09, -0.035, 0, 0, 0, 0.6, 0.8, 1.7); }
  F.vers(g); return g;
}

// ── Un dé d'os, gravé (faces : +x 1, -x 6, +y 2, -y 5, +z 3, -z 4) ──
export function creerDe(k = 0.075) {
  const face = (n) => { const [c, g] = toile(96, 96), q = g.createRadialGradient(48, 48, 10, 48, 48, 70); q.addColorStop(0, '#f4ead0'); q.addColorStop(1, '#cdb88c'); g.fillStyle = q; g.fillRect(0, 0, 96, 96); g.strokeStyle = 'rgba(90,60,30,0.5)'; g.lineWidth = 4; g.strokeRect(2, 2, 92, 92); const P = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]] }[n]; for (const [a, b] of P) { g.fillStyle = '#2a1a10'; g.beginPath(); g.arc(22 + a * 26, 22 + b * 26, 9.5, 0, 7); g.fill(); g.strokeStyle = '#6a4a2c'; g.lineWidth = 2; g.stroke(); } return new THREE.MeshStandardMaterial({ map: tex(c), roughness: 0.55 }); };
  return new THREE.Mesh(new THREE.BoxGeometry(k, k, k), [1, 6, 2, 5, 3, 4].map(face));
}
// rotation qui met la face n au-dessus
export const FACE_HAUT = { 1: [0, 0, PI / 2], 6: [0, 0, -PI / 2], 2: [0, 0, 0], 5: [PI, 0, 0], 3: [-PI / 2, 0, 0], 4: [PI / 2, 0, 0] };

// ── Une coupe du bonneteau, retournée ──
export function creerCoupe() { const m = new THREE.Mesh(tour([[0, 0.15], [0.034, 0.15], [0.038, 0.145], [0.05, 0.02], [0.055, 0], [0.049, 0], [0.034, 0.138], [0, 0.138]], 20), std(0x8d8b84, 0.4, 0.8, { side: THREE.DoubleSide })); const a = new THREE.Mesh(new THREE.TorusGeometry(0.0475, 0.004, 5, 22), m.material); a.rotation.x = PI / 2; a.position.y = 0.055; m.add(a); return m; }
// ── La dague du tricheur (la pointe en bas, à l'origine) ──
export function creerDague() { const g = new THREE.Group(), F = new Fusion(), ac = std(0xc4c8cc, 0.28, 0.9); F.ajouter(ac, new THREE.ConeGeometry(0.018, 0.2, 4), 0, 0.1, 0, PI, PI / 4, 0, 1, 1, 0.4); F.ajouter(MATERIAUX.FER, new THREE.BoxGeometry(0.1, 0.014, 0.02), 0, 0.205, 0); F.ajouter(std(0x3e2a1a, 0.8), new THREE.CylinderGeometry(0.012, 0.012, 0.1, 8), 0, 0.26, 0); F.ajouter(MATERIAUX.OR, new THREE.SphereGeometry(0.018, 10, 8), 0, 0.32, 0); F.vers(g); return g; }

// ── La cage du « champion » : des barreaux, un tissu qui remue… et un furet ──
export function creerCage() {
  const g = new THREE.Group(), F = new Fusion(), bois = std(0x7a5a3a, 0.85), L = 0.44, P = 0.32, H = 0.3;
  F.boite(bois, L, 0.03, P, 0, 0.015, 0); F.boite(bois, L, 0.025, P, 0, H, 0);
  for (let k = 0; k <= 8; k++) for (const s of [-1, 1]) F.ajouter(bois, new THREE.CylinderGeometry(0.006, 0.006, H, 5), -L / 2 + 0.015 + k * (L - 0.03) / 8, H / 2, s * (P / 2 - 0.012));
  for (let k = 1; k < 6; k++) for (const s of [-1, 1]) F.ajouter(bois, new THREE.CylinderGeometry(0.006, 0.006, H, 5), s * (L / 2 - 0.012), H / 2, -P / 2 + k * P / 6);
  F.ajouter(std(0xc0a060, 1), new THREE.BoxGeometry(L - 0.04, 0.02, P - 0.04), 0, 0.04, 0); F.vers(g);
  // le furet
  const fur = new THREE.Group(); g.add(fur); const poil = std(0xd8c49a, 0.95), brun = std(0x4a3222, 0.95);
  const corps = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.13, 5, 12), poil); corps.rotation.z = PI / 2; corps.position.set(-0.02, 0.085, 0); fur.add(corps);
  const queue = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.13, 8), brun); queue.rotation.z = PI / 2 + 0.3; queue.position.set(-0.16, 0.09, 0); fur.add(queue);
  const tete = new THREE.Group(); tete.position.set(0.09, 0.105, 0); fur.add(tete);
  const cr = new THREE.Mesh(new THREE.SphereGeometry(0.034, 12, 9), poil); cr.scale.set(1.2, 0.95, 0.95); tete.add(cr);
  const mas = new THREE.Mesh(new THREE.SphereGeometry(0.029, 12, 8), brun); mas.position.set(0.014, 0.008, 0); mas.scale.set(0.95, 0.55, 1.1); tete.add(mas);
  const mus = new THREE.Mesh(new THREE.ConeGeometry(0.019, 0.04, 10), std(0xf0e4cc, 0.9)); mus.rotation.z = -PI / 2; mus.position.set(0.045, -0.005, 0); tete.add(mus);
  const nez = new THREE.Mesh(new THREE.SphereGeometry(0.0065, 8, 6), std(0xc07070, 0.4)); nez.position.set(0.066, -0.004, 0); tete.add(nez);
  for (const s of [-1, 1]) { const o = new THREE.Mesh(new THREE.SphereGeometry(0.0115, 8, 6), poil); o.position.set(-0.008, 0.032, s * 0.021); tete.add(o); const oe = new THREE.Mesh(new THREE.SphereGeometry(0.005, 8, 6), std(0x0c0806, 0.15)); oe.position.set(0.033, 0.011, s * 0.017); tete.add(oe); }
  for (const [x, s] of [[0.05, -1], [0.05, 1], [-0.07, -1], [-0.07, 1]]) { const p = new THREE.Mesh(new THREE.CapsuleGeometry(0.01, 0.03, 3, 6), brun); p.position.set(x, 0.055, s * 0.025); fur.add(p); }
  // le tissu : une housse souple, accrochée par le haut
  const gt = new THREE.BoxGeometry(L + 0.06, H + 0.03, P + 0.06, 10, 5, 8); gt.translate(0, (H + 0.03) / 2 + 0.005, 0);
  const tissu = new THREE.Mesh(gt, std(0x8a2a24, 1, 0, { side: THREE.DoubleSide })); const base = gt.attributes.position.array.slice();
  { // sans fond
    const ix = gt.index.array, n = gt.attributes.normal, garde = []; for (let i = 0; i < ix.length; i += 3) if (n.getY(ix[i]) > -0.5) garde.push(ix[i], ix[i + 1], ix[i + 2]); gt.setIndex(garde); gt.clearGroups(); }
  const gT = new THREE.Group(); gT.add(tissu); g.add(gT);
  return {
    groupe: g, tissu, furet: fur,
    // remue : 0 → 1 ; leve : 0 (couvert) → 1 (tissu relevé) ; regard : angle de la tête
    animer(t, { remue = 0, leve = 0, regard = 0 }) {
      const p = gt.attributes.position, h = H + 0.03;
      for (let i = 0; i < p.count; i++) { const x = base[i * 3], y = base[i * 3 + 1], z = base[i * 3 + 2], b = 1 - y / h, pli = 0.012 * Math.sin(x * 38 + z * 31) * b, bosse = remue * 0.035 * b * Math.max(0, Math.sin(x * 9 + t * 11) * Math.sin(z * 8 + t * 7.3)); const k = 1 + (pli + bosse) / 0.2; p.setXYZ(i, x * k, h - (h - y) * (1 - leve * 0.93) + leve * 0.02 * Math.sin(x * 25), z * k); }
      p.needsUpdate = true; gt.computeVertexNormals();
      g.rotation.y = g.userData.ry + remue * 0.02 * Math.sin(t * 23);
      tete.rotation.y = regard + 0.35 * Math.sin(t * 1.7) * (1 - leve * 0.3); tete.rotation.z = 0.12 * Math.sin(t * 2.9); nez.position.y = -0.004 + 0.0015 * Math.sin(t * 22); corps.scale.y = 1 + 0.03 * Math.sin(t * 5);
      queue.rotation.y = 0.4 * Math.sin(t * 2.3); fur.position.x = 0.03 * Math.sin(t * 0.7);
    }
  };
}
