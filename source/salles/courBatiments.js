// Les bâtiments de la cour : façade du château (avec la grande porte et la case 24), grosse tour ronde,
// donjon, remparts crénelés et leurs tours, échauguettes, Grande Porte (châtelet, herse, vantaux),
// chapelle rustique, extérieur du laboratoire de Merlin.
// Pierre dorée du Beaujolais (comme les extérieurs de la série, tournés à Montmelas).
import * as THREE from 'three';
import { transformer } from './fusion.js';
import * as P from './courPlan.js';
import * as CT from './courTextures.js';
import { creerBanniere } from './bannieres.js';
import { MATERIAUX } from '../elements.js';
import { passage } from '../textures.js';

const PI = Math.PI;

// Arc brisé (ogive) : demi-largeur dw, naissance dh ; renvoie une forme (pour un trou ou un contour)
export function ogive(dw, dh, { cx = 0, y0 = 0, decal = 0, rayon = 1.27 } = {}) {
  const dr = dw * rayon + decal, dc = dw * rayon - dw, w = dw + decal;
  const a = Math.acos(-dc / dr);
  const s = new THREE.Shape();
  s.moveTo(cx - w, y0); s.lineTo(cx + w, y0); s.lineTo(cx + w, y0 + dh);
  s.absarc(cx - dc, y0 + dh, dr, 0, PI - a, false);
  s.absarc(cx + dc, y0 + dh, dr, a, PI, false);
  s.closePath();
  return s;
}
export const sommetOgive = (dw, dh, rayon = 1.27) => { const dr = dw * rayon, dc = dr - dw; return dh + Math.sqrt(dr * dr - dc * dc); };
// Plein cintre
export function arcRond(dw, dh, { cx = 0, y0 = 0, decal = 0 } = {}) {
  const w = dw + decal, s = new THREE.Shape();
  s.moveTo(cx - w, y0); s.lineTo(cx + w, y0); s.lineTo(cx + w, y0 + dh); s.absarc(cx, y0 + dh, w, 0, PI, false); s.closePath();
  return s;
}
// Le haut d'une porte en ogive : entre le rectangle (naissance → sommet) et l'arc
function tympan(dw, dh, rayon = 1.27) {
  const dr = dw * rayon, dc = dr - dw, a = Math.acos(-dc / dr), apex = sommetOgive(dw, dh, rayon);
  const s = new THREE.Shape();
  s.moveTo(dw, dh); s.lineTo(dw, apex); s.lineTo(-dw, apex); s.lineTo(-dw, dh);
  s.absarc(dc, dh, dr, PI, a, true);
  s.absarc(-dc, dh, dr, PI - a, 0, true);
  s.closePath();
  return s;
}
function rect(w, h, cx = 0, y0 = 0) { const s = new THREE.Shape(); s.moveTo(cx - w / 2, y0); s.lineTo(cx + w / 2, y0); s.lineTo(cx + w / 2, y0 + h); s.lineTo(cx - w / 2, y0 + h); s.closePath(); return s; }

// Mur plat percé : forme dans le plan (u, y) puis tournée (ry) et posée en (x, 0, z) ; la face regarde +z local
function murPlat(F, mat, contour, trous, x, y, z, ry) {
  for (const t of trous) contour.holes.push(t);
  F.ajouter(mat, new THREE.ShapeGeometry(contour, 16), x, y, z, 0, ry, 0);
}
// Encadrement en saillie autour d'une forme (pierre taillée), profondeur d
function encadrement(F, mat, forme, formePlus, d, x, y, z, ry) {
  formePlus.holes.push(forme);
  const g = new THREE.ExtrudeGeometry(formePlus, { depth: d, bevelEnabled: false, curveSegments: 14 });
  F.ajouter(mat, g, x, y, z, 0, ry, 0);
}

// Merlons le long d'un segment (au sommet d'un rempart), alignés sur l'arête extérieure
function merlons(F, mat, x0, z0, x1, z1, y, { pas = 2.3, larg = 1.15, haut = 1.25, ep = 0.6, parapet = 1.05 } = {}) {
  const L = Math.hypot(x1 - x0, z1 - z0), ry = Math.atan2(-(z1 - z0), x1 - x0);
  const ux = (x1 - x0) / L, uz = (z1 - z0) / L;
  F.ajouter(mat, new THREE.BoxGeometry(L, parapet, ep), (x0 + x1) / 2, y + parapet / 2, (z0 + z1) / 2, 0, ry, 0);
  const n = Math.max(1, Math.floor(L / pas));
  const reste = (L - n * pas) / 2;
  for (let k = 0; k < n; k++) {
    const d = reste + pas * (k + 0.5);
    F.ajouter(mat, new THREE.BoxGeometry(larg, haut, ep), x0 + ux * d, y + parapet + haut / 2, z0 + uz * d, 0, ry, 0);
  }
}
// Couronne de merlons au sommet d'une tour ronde
function merlonsRonds(F, mat, cx, cz, r, y, n = 12) {
  F.ajouter(mat, new THREE.CylinderGeometry(r, r, 1.0, 28, 1, true), cx, y + 0.5, cz, 0, 0, 0, 1, 1, 1, { cylindre: [cx, cz], taille: 3 });
  for (let k = 0; k < n; k++) {
    const a = (k / n) * PI * 2;
    F.ajouter(mat, new THREE.BoxGeometry(0.95, 1.2, 0.55), cx + Math.cos(a) * (r - 0.27), y + 1.6, cz + Math.sin(a) * (r - 0.27), 0, -a + PI / 2, 0);
  }
}
// Rangée de consoles (mâchicoulis / arcature sous le parapet) le long d'un segment
function consoles(F, mat, x0, z0, x1, z1, y, saillie = 0.45, pas = 1.2) {
  const L = Math.hypot(x1 - x0, z1 - z0), ry = Math.atan2(-(z1 - z0), x1 - x0);
  const ux = (x1 - x0) / L, uz = (z1 - z0) / L, nx = uz, nz = -ux;           // normale à gauche du segment
  const n = Math.floor(L / pas);
  for (let k = 0; k <= n; k++) {
    const d = (L - n * pas) / 2 + k * pas;
    for (const [h, s] of [[0.32, saillie], [0.28, saillie * 0.7], [0.24, saillie * 0.4]]) {
      const yy = y - [0.32, 0.28, 0.24].indexOf(h) * 0.3;
      F.ajouter(mat, new THREE.BoxGeometry(0.34, h, s), x0 + ux * d + nx * s / 2, yy, z0 + uz * d + nz * s / 2, 0, ry, 0);
    }
  }
  F.ajouter(mat, new THREE.BoxGeometry(L, 0.3, saillie + 0.05), (x0 + x1) / 2 + nx * (saillie + 0.05) / 2, y + 0.3, (z0 + z1) / 2 + nz * (saillie + 0.05) / 2, 0, ry, 0);
}

// Fenêtre étroite (meurtrière ou petite fenêtre) : un rectangle sombre et son encadrement
function fenetreSombre(F, M, w, h, x, y, z, ry, arc = false) {
  const forme = arc ? arcRond(w / 2, h - w / 2) : rect(w, h);
  F.ajouter(M.sombre, new THREE.ShapeGeometry(forme, 8), x, y, z, 0, ry, 0);
  const autour = arc ? arcRond(w / 2 + 0.16, h - w / 2, { y0: -0.16 }) : rect(w + 0.32, h + 0.32, 0, -0.16);
  encadrement(F, M.pierre, arc ? arcRond(w / 2, h - w / 2) : rect(w, h), autour, 0.14, x, y, z, ry);
}

// Toit conique (tours, échauguettes)
function toitConique(F, mat, cx, cz, r, y, h, seg = 20) {
  F.ajouter(mat, new THREE.ConeGeometry(r, h, seg, 1, false), cx, y + h / 2, cz, 0, 0, 0, 1, 1, 1, { cylindre: [cx, cz], taille: 2.4 });
  F.ajouter(MATERIAUX.FER, new THREE.ConeGeometry(0.06, 1.0, 6), cx, y + h + 0.4, cz);
}

// Tour ronde complète : fût, cordon, petites fenêtres, couronne crénelée ou toit
function tourRonde(F, M, cx, cz, r, h, { toit = true, fenetres = [], merl = false } = {}) {
  F.ajouter(M.mur, new THREE.CylinderGeometry(r, r * 1.04, h, 32, 1, true), cx, h / 2, cz, 0, 0, 0, 1, 1, 1, { cylindre: [cx, cz], taille: 3.2 });
  F.ajouter(M.pierre, new THREE.CylinderGeometry(r * 1.06, r * 1.08, 0.7, 32), cx, 0.35, cz, 0, 0, 0, 1, 1, 1, { cylindre: [cx, cz], taille: 2.4 });
  F.ajouter(M.pierre, new THREE.TorusGeometry(r + 0.05, 0.12, 6, 36), cx, h * 0.62, cz, PI / 2);
  for (const [a, y, w, hh] of fenetres) {
    const rr = r * (1.04 - 0.04 * y / h) + 0.04, x = cx + Math.cos(a) * rr, z = cz + Math.sin(a) * rr;
    fenetreSombre(F, M, w, hh, x, y, z, -a + PI / 2);
  }
  if (merl) {
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * PI * 2;
      for (const [s, yy] of [[0.5, h - 0.25], [0.32, h - 0.55]]) F.ajouter(M.pierre, new THREE.BoxGeometry(0.32, 0.26, s), cx + Math.cos(a) * (r + s / 2), yy, cz + Math.sin(a) * (r + s / 2), 0, -a + PI / 2, 0);
    }
    F.ajouter(M.mur, new THREE.CylinderGeometry(r + 0.55, r + 0.55, 0.3, 32), cx, h + 0.15, cz, 0, 0, 0, 1, 1, 1, { cylindre: [cx, cz], taille: 3 });
    merlonsRonds(F, M.mur, cx, cz, r + 0.5, h + 0.3, 14);
  }
  if (toit) toitConique(F, M.tuiles, cx, cz, r + (merl ? 0.3 : 0.55), h + (merl ? 0.3 : 0), r * 2.3);
  else if (!merl) F.ajouter(M.mur, new THREE.CylinderGeometry(r, r, 0.3, 32), cx, h, cz);
}

// Deux vantaux en arc brisé (planches et pentures de fer) qui pivotent vers la cour
function vantauxOgive(M, dw, dh, rayon, couleur = 0xb89a80) {
  const g = new THREE.Group();
  const matVantail = new THREE.MeshStandardMaterial({ map: CT.planches([120, 84, 54], 19, 8), roughness: 0.82, color: couleur });
  const dr = dw * rayon, dc = dr - dw, a = Math.acos(-dc / dr), apex = sommetOgive(dw, dh, rayon);
  const vantaux = [];
  for (const s of [-1, 1]) {
    const f = new THREE.Shape();
    if (s < 0) { f.moveTo(-dw, 0); f.lineTo(0, 0); f.lineTo(0, apex - 0.01); f.absarc(dc, dh, dr, a, PI, false); }
    else { f.moveTo(0, 0); f.lineTo(dw, 0); f.lineTo(dw, dh); f.absarc(-dc, dh, dr, 0, PI - a, false); f.lineTo(0, apex - 0.01); }
    f.closePath();
    const geo = new THREE.ExtrudeGeometry(f, { depth: 0.12, bevelEnabled: false, curveSegments: 14 });
    // coordonnées de texture à l'échelle (planches de ~20 cm)
    { const uv = geo.attributes.uv, pos = geo.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 1.6, pos.getY(i) / 3.2); }
    geo.translate(-s * dw, 0, 0);
    const pivot = new THREE.Group(); pivot.position.set(s * dw, 0, 0); g.add(pivot);
    const m = new THREE.Mesh(geo, matVantail); pivot.add(m);
    // pentures et clous
    const geos = [];
    const dir = -s;
    for (const y of [0.6, dh * 0.5, dh - 0.3]) {
      const b = new THREE.BoxGeometry(dw * 0.92, 0.1, 0.03); b.translate(dir * dw * 0.46, y, 0.135); geos.push(b.toNonIndexed());
      for (let k = 1; k < 7; k++) { const cl = new THREE.SphereGeometry(0.025, 6, 4); cl.translate(dir * dw * 0.13 * k, y, 0.15); geos.push(cl.toNonIndexed()); }
    }
    const anneau = new THREE.TorusGeometry(0.13, 0.025, 8, 16); anneau.translate(dir * (dw - 0.3), 1.4, 0.16); geos.push(anneau.toNonIndexed());
    for (const q of geos) { q.clearGroups(); for (const k of Object.keys(q.attributes)) if (!['position', 'normal', 'uv'].includes(k)) q.deleteAttribute(k); }
    const ferMesh = new THREE.Mesh(mergeSimple(geos), MATERIAUX.FER); pivot.add(ferMesh);
    vantaux.push({ pivot, s, meshes: [m, ferMesh] });
  }
  return { groupe: g, vantaux };
}
function mergeSimple(geos) {
  let n = 0; for (const q of geos) n += q.attributes.position.count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2);
  let o = 0;
  for (const q of geos) {
    pos.set(q.attributes.position.array, o * 3); nor.set(q.attributes.normal.array, o * 3);
    if (q.attributes.uv) uv.set(q.attributes.uv.array, o * 2);
    o += q.attributes.position.count;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}

// ─────────────────────────────────────────────────────────────
//  Façade du château, toit, grosse tour, donjon ; la grande porte du château
// ─────────────────────────────────────────────────────────────
export function construireChateau({ F, M, add, bannieres }) {
  const x = P.XF, ry = PI / 2;                       // la façade regarde l'est (+x)
  const z0 = P.TOUR.z, z1 = P.ZS, L = z1 - z0, zc = (z0 + z1) / 2, H = P.H_FACADE;
  const u = (z) => zc - z;                             // abscisse sur la façade (la face regarde l'est : le sud est à gauche)
  // la porte : arc brisé
  const DW = 1.75, DH = 3.7;
  const porteForme = () => ogive(DW, DH, { cx: u(P.ZD) });
  // fenêtres hautes en lancette (la salle du trône) et petites fenêtres basses
  const hautes = [-4.6, 8.5, 12.6], basses = [-4.6, 7.2, 12.2];
  const lancette = (z) => ogive(0.5, 1.9, { cx: u(z), y0: 8.6 });
  const petite = (z) => arcRond(0.36, 0.7, { cx: u(z), y0: 2.6 });
  const contour = rect(L, H, 0, 0);
  murPlat(F, M.mur, contour, [porteForme(), ...hautes.map(lancette), ...basses.map(petite)], x, 0, zc, ry);
  // vitres sombres (un peu en retrait) et encadrements de pierre taillée
  for (const z of hautes) {
    F.ajouter(M.vitre, new THREE.ShapeGeometry(lancette(z), 10), x - 0.22, 0, zc, 0, ry, 0);
    encadrement(F, M.pierre, lancette(z), ogive(0.5, 1.9, { cx: u(z), y0: 8.45, decal: 0.24 }), 0.28, x - 0.12, 0, zc, ry);
    F.ajouter(M.pierre, new THREE.BoxGeometry(1.6, 0.14, 0.5), x + 0.12, 8.5, z, 0, ry, 0);
  }
  for (const z of basses) {
    F.ajouter(M.vitre, new THREE.ShapeGeometry(petite(z), 8), x - 0.2, 0, zc, 0, ry, 0);
    encadrement(F, M.pierre, petite(z), arcRond(0.36, 0.7, { cx: u(z), y0: 2.45, decal: 0.18 }), 0.22, x - 0.08, 0, zc, ry);
  }
  // soubassement, cordon et corniche à consoles sous le toit
  F.boite(M.pierre, 0.45, 0.6, L, x + 0.2, 0.3, zc);
  F.boite(M.pierre, 0.32, 0.22, L, x + 0.14, 7.6, zc);
  consoles(F, M.pierre, x, z0, x, z1, H - 0.35, 0.5, 1.15);
  // encadrement de la grande porte : claveaux en saillie, et l'écu au K au-dessus
  encadrement(F, M.pierre, porteForme(), ogive(DW, DH, { cx: u(P.ZD), decal: 0.5 }), 0.42, x - 0.1, 0, zc, ry);
  // perron : deux marches de pierre
  F.boite(M.pierre, 2.2, 0.13, 6.2, x + 1.1, 0.065, P.ZD);
  F.boite(M.pierre, 1.2, 0.13, 5.4, x + 0.6, 0.195, P.ZD);
  // toit à deux pans (seul le pan est se voit), égout débordant, pignon nord (côté basse-cour)
  {
    const xr = P.XF - 7, hR = 6.2, ax = x + 0.7, pente = Math.hypot(xr - ax, hR + 0.5);
    const g = new THREE.BoxGeometry(pente, 0.25, (z1 - P.ZCH) + 0.8);
    F.ajouter(M.tuiles, g, (ax + xr) / 2, H + hR / 2 - 0.25, (P.ZCH + z1) / 2, 0, 0, -Math.atan2(hR + 0.5, ax - xr));
    // faîtage
    F.ajouter(M.tuiles, new THREE.CylinderGeometry(0.2, 0.2, z1 - P.ZCH + 0.8, 8), xr, H + hR + 0.05, (P.ZCH + z1) / 2, PI / 2);
    // pan ouest (pour le pignon et la silhouette vue de la basse-cour)
    F.ajouter(M.tuiles, new THREE.BoxGeometry(Math.hypot(7, hR), 0.25, z1 - P.ZCH + 0.8), xr - 3.5, H + hR / 2, (P.ZCH + z1) / 2, 0, 0, Math.atan2(hR, 7));
    // mur du château côté basse-cour (nord) avec son pignon
    const pg = new THREE.Shape(); pg.moveTo(-7, 0); pg.lineTo(7, 0); pg.lineTo(7, H); pg.lineTo(0, H + hR); pg.lineTo(-7, H); pg.closePath();
    pg.holes.push(ogive(0.45, 1.6, { cx: -2.5, y0: 8.2 }), ogive(0.45, 1.6, { cx: 3.0, y0: 8.2 }), arcRond(0.3, 0.6, { cx: 0.5, y0: 2.4 }));
    F.ajouter(M.mur, new THREE.ShapeGeometry(pg, 10), P.XF - 7, 0, P.ZCH, 0, PI, 0);
    for (const cx of [-2.5, 3.0]) F.ajouter(M.vitre, new THREE.ShapeGeometry(ogive(0.45, 1.6, { cx, y0: 8.2 }), 8), P.XF - 7, 0, P.ZCH + 0.18, 0, PI, 0);
    F.ajouter(M.vitre, new THREE.ShapeGeometry(arcRond(0.3, 0.6, { cx: 0.5, y0: 2.4 }), 8), P.XF - 7, 0, P.ZCH + 0.18, 0, PI, 0);
    F.boite(M.pierre, 14, 0.6, 0.45, P.XF - 7, 0.3, P.ZCH - 0.2);
  }
  // la grosse tour ronde au toit pointu (elle cache la basse-cour du labo)
  const T = P.TOUR;
  tourRonde(F, M, T.x, T.z, T.r, T.h, {
    fenetres: [[0.3, 3.2, 0.5, 1.1], [-0.6, 7.8, 0.6, 1.5], [0.9, 12.5, 0.6, 1.5], [-1.4, 12.5, 0.5, 1.2], [-2.3, 5.2, 0.24, 1.3]]
  });
  // le donjon, carré, qui dépasse du toit
  const D = P.DONJON, c = D.c;
  F.boite(M.mur, c, D.h, c, D.x, D.h / 2, D.z);
  for (const [dx, dz, ryy] of [[c / 2 + 0.01, 0, PI / 2], [0, -c / 2 - 0.01, PI], [0, c / 2 + 0.01, 0]]) {
    for (const [uu, y, w, h] of [[-1.5, 18.5, 0.7, 1.7], [1.6, 21.5, 0.7, 1.7], [0, 24.2, 0.35, 1.2]]) fenetreSombre(F, M, w, h, D.x + dx + (ryy === PI / 2 ? 0 : uu), y, D.z + dz + (ryy === PI / 2 ? uu : 0), ryy, w > 0.5);
  }
  for (const [ax, az, bx, bz] of [[D.x + c / 2, D.z - c / 2, D.x + c / 2, D.z + c / 2], [D.x - c / 2, D.z - c / 2, D.x + c / 2, D.z - c / 2], [D.x + c / 2, D.z + c / 2, D.x - c / 2, D.z + c / 2]]) consoles(F, M.pierre, ax, az, bx, bz, D.h - 0.4, 0.55, 1.15);
  F.boite(M.mur, c + 1.1, 0.3, c + 1.1, D.x, D.h + 0.15, D.z);
  for (const [ax, az, bx, bz] of [[D.x + c / 2 + 0.55, D.z + c / 2 + 0.55, D.x + c / 2 + 0.55, D.z - c / 2 - 0.55], [D.x + c / 2 + 0.55, D.z - c / 2 - 0.55, D.x - c / 2 - 0.55, D.z - c / 2 - 0.55], [D.x - c / 2 - 0.55, D.z + c / 2 + 0.55, D.x + c / 2 + 0.55, D.z + c / 2 + 0.55], [D.x - c / 2 - 0.55, D.z - c / 2 - 0.55, D.x - c / 2 - 0.55, D.z + c / 2 + 0.55]]) merlons(F, M.mur, ax, az, bx, bz, D.h + 0.3, { parapet: 0.9 });
  // une tourelle d'escalier accolée au donjon (silhouette)
  tourRonde(F, M, D.x + c / 2, D.z - c / 2, 1.6, D.h + 4, { fenetres: [[0.8, 22, 0.24, 1.0]] });

  // bannières au K de part et d'autre de la grande porte
  for (const s of [-1, 1]) {
    const b = creerBanniere({ largeur: 1.1, hauteur: 3.8, yHaut: 6.6, ancre: s, phase: s * 1.3 });
    b.groupe.position.set(x + 0.08, 6.6, P.ZD + s * 3.1); b.groupe.rotation.y = ry; add(b.groupe); bannieres.push(b);
    F.boite(MATERIAUX.FER, 0.3, 0.05, 1.4, x + 0.15, 6.62, P.ZD + s * 3.1);
  }

  // ── la grande porte du château : deux vantaux de chêne, l'intérieur chaud de la salle du trône derrière ──
  const porte = (() => {
    const g = new THREE.Group(); g.position.set(x, 0, P.ZD); g.rotation.y = ry; add(g);
    const v = vantauxOgive(M, DW, DH, 1.27);
    v.groupe.position.z = -0.25; g.add(v.groupe);
    // derrière : la lueur chaude de l'intérieur
    const fond = new THREE.Mesh(new THREE.ShapeGeometry(ogive(DW, DH), 14), new THREE.MeshBasicMaterial({ map: passage(), fog: false }));
    { const uv = fond.geometry.attributes.uv, pos = fond.geometry.attributes.position, hT = sommetOgive(DW, DH); for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) + DW) / (2 * DW), pos.getY(i) / hT); }
    fond.position.z = -1.6; g.add(fond);
    for (const sx of [-1, 1]) { const jou = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 6), M.murSombre); jou.position.set(sx * DW, 3, -0.9); jou.rotation.y = -sx * PI / 2; g.add(jou); }
    const action = { type: 'porte' };
    const p = {
      groupe: g, action, ouverture: 0, cible: 0, vers: 'salle-du-trone',
      arret: { x: x + 3.4, z: P.ZD, yaw: PI / 2, pitch: 0.12 },
      traversee: { x: x - 1.3, z: P.ZD, yaw: PI / 2, pitch: 0.02 },
      seuil: { x: x + 0.9, z: P.ZD },
      delaiOuverture: 1500,
      animer(dt) {
        this.ouverture += (this.cible - this.ouverture) * Math.min(1, dt * 1.3);
        for (const w of v.vantaux) w.pivot.rotation.y = (w.s < 0 ? 1 : -1) * this.ouverture * 1.35;
      }
    };
    action.porte = p;
    for (const w of v.vantaux) for (const m of w.meshes) m.userData.action = action;
    return p;
  })();
  return { porte, DW, DH };
}

// ─────────────────────────────────────────────────────────────
//  Remparts, tours d'angle, échauguettes
// ─────────────────────────────────────────────────────────────
export function construireRemparts({ F, M }) {
  const H = P.H_MUR, E = P.EP;
  const pan = (x0, z0, x1, z1) => {          // un tronçon : bloc plein, chemin de ronde, parapet crénelé à l'extérieur
    const L = Math.hypot(x1 - x0, z1 - z0), ry = Math.atan2(-(z1 - z0), x1 - x0);
    const ux = (x1 - x0) / L, uz = (z1 - z0) / L, nx = uz, nz = -ux;     // normale vers l'extérieur (à gauche du sens)
    F.ajouter(M.mur, new THREE.BoxGeometry(L, H, E), (x0 + x1) / 2 + nx * E / 2, H / 2, (z0 + z1) / 2 + nz * E / 2, 0, ry, 0);
    F.ajouter(M.pierre, new THREE.BoxGeometry(L, 0.6, 0.35), (x0 + x1) / 2 - nx * 0.12, 0.3, (z0 + z1) / 2 - nz * 0.12, 0, ry, 0);
    merlons(F, M.mur, x0 + nx * (E - 0.3), z0 + nz * (E - 0.3), x1 + nx * (E - 0.3), z1 + nz * (E - 0.3), H);
    // petit parapet côté cour
    F.ajouter(M.mur, new THREE.BoxGeometry(L, 0.55, 0.4), (x0 + x1) / 2 + nx * 0.2, H + 0.27, (z0 + z1) / 2 + nz * 0.2, 0, ry, 0);
  };
  // nord (de la basse-cour du labo jusqu'à la tour nord-est), est (en deux parties autour du châtelet), sud
  pan(P.XO, P.ZN, 20, P.ZN);
  pan(P.XE, P.PORTE_G.W, P.XE, P.ZS);
  pan(P.XE, P.ZN, P.XE, -P.PORTE_G.W);
  pan(P.XE, P.ZS, P.XF, P.ZS);
  pan(P.XO, P.ZCH, P.XO, P.ZN);
  // tours d'angle à toit pointu
  tourRonde(F, M, P.XE + 1.3, P.ZN - 1.3, 4.0, 13.5, { merl: false, fenetres: [[2.4, 4.5, 0.24, 1.3], [2.0, 9.5, 0.6, 1.4]] });
  tourRonde(F, M, P.XE + 1.3, P.ZS + 1.3, 4.0, 13.5, { merl: false, fenetres: [[-2.4, 4.5, 0.24, 1.3], [-2.0, 9.5, 0.6, 1.4]] });
  tourRonde(F, M, P.XO - 1.0, P.ZN - 1.0, 3.0, 12, { fenetres: [[0.9, 6, 0.24, 1.2]] });
  // échauguettes : tourelles en encorbellement au sommet des remparts
  const echauguette = (cx, cz) => {
    F.ajouter(M.pierre, new THREE.ConeGeometry(1.15, 1.8, 16, 1, true), cx, H - 0.6, cz, PI, 0, 0, 1, 1, 1, { cylindre: [cx, cz], taille: 2 });
    F.ajouter(M.mur, new THREE.CylinderGeometry(1.15, 1.15, 3.0, 18, 1, true), cx, H + 1.2, cz, 0, 0, 0, 1, 1, 1, { cylindre: [cx, cz], taille: 3 });
    toitConique(F, M.tuiles, cx, cz, 1.45, H + 2.7, 2.6, 14);
  };
  echauguette(-2.5, P.ZN - P.EP - 0.2);
  echauguette(11.5, P.ZN - P.EP - 0.2);
  echauguette(4.5, P.ZS + P.EP + 0.2);
  echauguette(P.XE + P.EP + 0.2, 11.5);
}

// ─────────────────────────────────────────────────────────────
//  La Grande Porte : châtelet plus haut que les remparts, arcature sous le parapet, arc brisé,
//  herse en grille de fer, vantaux de bois côté cour, bannières au K. Vue des deux côtés.
// ─────────────────────────────────────────────────────────────
// dehors : texture de ce qu'on voit au-delà depuis la cour (false : vue depuis le chemin, rien à cacher)
export function construireGrandePorte({ F, M, add, bannieres, dehors: vueDehors = CT.horsLesMurs() }) {
  const G = P.PORTE_G, xi = G.x, xo = G.x1, Hc = 11.5, W = G.W, dw = G.demi, dh = G.h;
  const xc = (xi + xo) / 2, prof = xo - xi;
  const apex = sommetOgive(dw, dh);
  // massif : deux piles et le dessus du passage
  for (const s of [-1, 1]) F.boite(M.mur, prof, Hc, W - dw, xc, Hc / 2, s * (dw + (W - dw) / 2));
  F.boite(M.mur, prof, Hc - apex, 2 * dw, xc, apex + (Hc - apex) / 2, 0);
  // remplissage autour de l'arc sur les deux faces (le haut de l'ogive)
  for (const [xf, ry] of [[xi - 0.01, -PI / 2], [xo + 0.01, PI / 2]]) {
    F.ajouter(M.mur, new THREE.ShapeGeometry(tympan(dw, dh), 14), xf, 0, 0, 0, ry, 0);
    encadrement(F, M.pierre, ogive(dw, dh), ogive(dw, dh, { decal: 0.55 }), 0.35, xf + (ry < 0 ? -0.0 : 0.0), 0, 0, ry);
    // arcature aveugle sous le parapet (petits arcs sur consoles), puis merlons
    const sx = ry < 0 ? -1 : 1;
    for (let k = -4; k <= 4; k++) {
      const z = k * 1.65;
      F.ajouter(M.pierre, new THREE.ShapeGeometry(arcRond(0.42, 0.35), 8), xf + sx * 0.36, Hc - 1.95, z, 0, ry, 0);
      F.ajouter(M.pierre, new THREE.BoxGeometry(0.35, 0.5, 0.25), xf + sx * 0.18, Hc - 2.1, z + 0.72, 0, ry, 0);
    }
    F.ajouter(M.pierre, new THREE.BoxGeometry(0.4, 0.35, 2 * W + 0.6), xf + sx * 0.2, Hc - 0.95, 0);
    F.ajouter(M.sombre, new THREE.BoxGeometry(0.05, 1.3, 2 * W - 0.4), xf + sx * 0.02, Hc - 1.5, 0);
  }
  F.boite(M.mur, prof + 0.9, 0.4, 2 * W + 0.7, xc, Hc - 0.6, 0);
  merlons(F, M.mur, xi - 0.4, W + 0.35, xi - 0.4, -W - 0.35, Hc - 0.4, { parapet: 0.8 });
  merlons(F, M.mur, xo + 0.4, -W - 0.35, xo + 0.4, W + 0.35, Hc - 0.4, { parapet: 0.8 });
  // le passage : parois, voûte, sol de terre
  for (const s of [-1, 1]) {
    const m = new THREE.PlaneGeometry(prof, dh + 0.4);
    F.ajouter(M.mur, m, xc, (dh + 0.4) / 2, s * dw, 0, s > 0 ? PI : 0, 0, 1, 1, 1, { monde: 3.2 });
  }
  F.ajouter(M.murDouble, new THREE.CylinderGeometry(dw, dw, prof, 16, 1, true, 0, PI), xc, dh + 0.4, 0, 0, 0, PI / 2, 1, 1, 1, { monde: 3.2 });
  // bannières au K, côté cour et côté dehors
  for (const [xf, ry] of [[xi - 0.15, -PI / 2], [xo + 0.15, PI / 2]]) for (const s of [-1, 1]) {
    const b = creerBanniere({ largeur: 1.1, hauteur: 5.0, yHaut: Hc - 2.6, ancre: s, phase: s * 2 + xf });
    b.groupe.position.set(xf, Hc - 2.6, s * 4.6); b.groupe.rotation.y = ry; add(b.groupe); bannieres.push(b);
    F.boite(MATERIAUX.FER, 0.3, 0.05, 1.4, xf, Hc - 2.58, s * 4.6);
  }

  // la herse : grille de fer qui remonte dans le massif
  const herse = new THREE.Group(); herse.position.set(xo - 1.0, 0, 0); add(herse);
  {
    const geos = [];
    for (let z = -dw + 0.15; z <= dw - 0.1; z += 0.32) {
      const b = new THREE.BoxGeometry(0.09, apex + 0.6, 0.09); b.translate(0, (apex + 0.6) / 2, z); geos.push(b.toNonIndexed());
      const pt = new THREE.ConeGeometry(0.07, 0.25, 4); pt.rotateX(PI); pt.translate(0, -0.12, z); geos.push(pt.toNonIndexed());
    }
    for (let y = 0.5; y < apex + 0.5; y += 0.42) { const b = new THREE.BoxGeometry(0.08, 0.08, 2 * dw); b.translate(0.02, y, 0); geos.push(b.toNonIndexed()); }
    for (const q of geos) { q.clearGroups(); for (const k of Object.keys(q.attributes)) if (!['position', 'normal', 'uv'].includes(k)) q.deleteAttribute(k); }
    herse.add(new THREE.Mesh(mergeSimple(geos), M.ferSombre));
  }
  // le jour au-delà (en attendant le chemin de la taverne)
  if (vueDehors?.chemin) {
    // le pont, et le chemin de la taverne (une vue prise dans la scène du chemin)
    const t = new THREE.TextureLoader().load(vueDehors.chemin); t.colorSpace = THREE.SRGBColorSpace;
    const d = 9.5, l = 2 * d * Math.tan(31 * PI / 180);
    const v = new THREE.Mesh(new THREE.PlaneGeometry(l, l), new THREE.MeshBasicMaterial({ map: t, fog: false, toneMapped: false }));
    v.position.set(xo + 0.2 + d, 1.9 + Math.tan(0.16) * d, 0); v.rotation.y = -PI / 2; v.userData.ignorerOmbre = true; add(v);
    const pl = new THREE.MeshStandardMaterial({ map: CT.planches([96, 70, 48], 5, 6), roughness: 0.85 }); pl.userData.uvMonde = 2;
    for (let k = 0; k < 16; k++) F.boite(pl, 0.55, 0.12, 4.3, xo + 0.3 + k * 0.58, -0.02 + (k % 3) * 0.006, 0);
  } else if (vueDehors) {
    const dehors = new THREE.Mesh(new THREE.PlaneGeometry(2 * dw + 0.4, 9), new THREE.MeshBasicMaterial({ map: vueDehors, fog: false }));
    dehors.position.set(xo + 0.6, 4.2, 0); dehors.rotation.y = -PI / 2; add(dehors);
  }

  // les vantaux, côté cour
  const v = vantauxOgive(M, dw - 0.02, dh, 1.27, 0xe8d0b8);
  const gv = new THREE.Group(); gv.position.set(xi + 0.35, 0, 0); gv.rotation.y = -PI / 2; gv.add(v.groupe); add(gv);
  const action = { type: 'porte' };
  const porte = {
    groupe: gv, action, ouverture: 0, cible: 0, vers: 'chemin', jour: 20,
    messageFerme: 'La Grande Porte s\'ouvrira le 20 décembre.',
    arret: { x: xi - 3.2, z: 2.2, yaw: -PI / 2 + 0.2, pitch: 0.1 },
    traversee: { x: xo + 0.4, z: 0, yaw: -PI / 2, pitch: 0.02 },
    seuil: { x: xi - 0.9, z: 0.6 },
    arrivee: { x: xi - 4.2, z: 2.6, yaw: PI / 2 - 0.15, pitch: 0.02 },
    delaiOuverture: 2600,
    animer(dt) {
      this.ouverture += (this.cible - this.ouverture) * Math.min(1, dt * 0.9);
      const k = this.ouverture;
      for (const w of v.vantaux) w.pivot.rotation.y = (w.s < 0 ? -1 : 1) * Math.min(1, k * 1.6) * 1.45;
      herse.position.y = Math.max(0, k * 1.2 - 0.2) * (apex + 0.3);
    }
  };
  action.porte = porte;
  for (const w of v.vantaux) for (const m of w.meshes) m.userData.action = action;
  return { porte, herse };
}

// ─────────────────────────────────────────────────────────────
//  Chapelle rustique, contre le rempart nord, pignon au sud avec la porte et un clocheton
// ─────────────────────────────────────────────────────────────
export function construireChapelle({ F, M, add }) {
  const C = P.CHAPELLE, xc = (C.x0 + C.x1) / 2, w = C.x1 - C.x0, d = C.z1 - C.z0, H = 5.4, hP = 3.4;
  const zc = (C.z0 + C.z1) / 2;
  // murs est et ouest, contreforts
  F.boite(M.mur, 0.7, H, d, C.x0 + 0.35, H / 2, zc);
  F.boite(M.mur, 0.7, H, d, C.x1 - 0.35, H / 2, zc);
  for (const xx of [C.x0 - 0.25, C.x1 + 0.25]) for (const zz of [C.z1 - 0.4, zc - 0.6]) {
    F.boite(M.pierre, 0.6, 3.4, 0.8, xx, 1.7, zz);
    F.ajouter(M.pierre, new THREE.BoxGeometry(0.6, 0.8, 0.8), xx, 3.6, zz + 0.1, -0.5, 0, 0);
  }
  // pignon sud : mur percé (porte en plein cintre, oculus)
  const pg = new THREE.Shape(); pg.moveTo(-w / 2, 0); pg.lineTo(w / 2, 0); pg.lineTo(w / 2, H); pg.lineTo(0, H + hP); pg.lineTo(-w / 2, H); pg.closePath();
  const dw = 0.85, dh = 2.25;
  const trouPorte = arcRond(dw, dh), oculus = new THREE.Path().absarc(0, 6.0, 0.5, 0, PI * 2, true);
  pg.holes.push(trouPorte, oculus);
  F.ajouter(M.mur, new THREE.ShapeGeometry(pg, 16), xc, 0, C.z1, 0, 0, 0);
  F.ajouter(M.vitre, new THREE.CircleGeometry(0.5, 18), xc, 6.0, C.z1 - 0.15);
  F.ajouter(M.pierre, new THREE.TorusGeometry(0.58, 0.1, 6, 20), xc, 6.0, C.z1 + 0.05);
  // portail simple : piédroits à colonnettes, arc de gros blocs
  encadrement(F, M.bloc, arcRond(dw, dh), arcRond(dw, dh, { decal: 0.42 }), 0.35, xc, 0, C.z1, 0);
  for (const s of [-1, 1]) {
    F.ajouter(M.bloc, new THREE.CylinderGeometry(0.1, 0.1, dh - 0.1, 10), xc + s * (dw + 0.2), (dh - 0.1) / 2, C.z1 + 0.42);
    F.ajouter(M.bloc, new THREE.BoxGeometry(0.3, 0.18, 0.3), xc + s * (dw + 0.2), dh, C.z1 + 0.42);
  }
  // dans l'embrasure, du noir
  F.ajouter(M.sombre, new THREE.ShapeGeometry(arcRond(dw, dh), 12), xc, 0, C.z1 - 0.6);
  for (const s of [-1, 1]) F.ajouter(M.murSombre, new THREE.PlaneGeometry(0.6, dh + 0.5), xc + s * dw, (dh + 0.5) / 2, C.z1 - 0.3, 0, -s * PI / 2, 0);
  // fenêtre étroite sur le mur ouest
  F.ajouter(M.sombre, new THREE.ShapeGeometry(arcRond(0.22, 1.0), 8), C.x0 - 0.01, 2.2, zc + 0.6, 0, -PI / 2, 0);
  // toit
  const pente = Math.hypot(w / 2 + 0.5, hP + 0.35);
  for (const s of [-1, 1]) F.ajouter(M.tuiles, new THREE.BoxGeometry(pente, 0.22, d + 0.8), xc + s * (w / 4 + 0.1), H + hP / 2 - 0.05, zc + 0.3, 0, 0, -s * Math.atan2(hP + 0.35, w / 2 + 0.5));
  F.ajouter(M.tuiles, new THREE.CylinderGeometry(0.16, 0.16, d + 0.8, 8), xc, H + hP + 0.05, zc + 0.3, PI / 2);
  // clocheton sur le pignon
  const yb = H + hP - 0.4;
  for (const s of [-1, 1]) F.boite(M.pierre, 0.35, 1.7, 0.5, xc + s * 0.55, yb + 0.85, C.z1 - 0.1);
  F.ajouter(M.pierre, new THREE.ConeGeometry(0.95, 0.9, 4), xc, yb + 2.1, C.z1 - 0.1, 0, PI / 4, 0);
  const cloche = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.3, 0.42, 14, 1, true).translate(0, -0.3, 0), new THREE.MeshStandardMaterial({ color: 0x8a6a3a, metalness: 0.8, roughness: 0.4, side: THREE.DoubleSide }));
  cloche.position.set(xc, yb + 1.5, C.z1 - 0.1); add(cloche);        // (elle pivote autour de sa barre)
  F.ajouter(MATERIAUX.FER, new THREE.CylinderGeometry(0.03, 0.03, 1.2, 6), xc, yb + 1.5, C.z1 - 0.1, 0, 0, PI / 2);
  // croix de pierre au faîte nord… et la porte, qui s'ouvre quand le moine sort
  const porte = new THREE.Group(); porte.position.set(xc - dw, 0, C.z1 - 0.3); add(porte);
  const matP = new THREE.MeshStandardMaterial({ map: CT.planches([84, 64, 46], 23, 5), roughness: 0.85 });
  const fp = arcRond(dw - 0.02, dh); const gp = new THREE.ExtrudeGeometry(fp, { depth: 0.08, bevelEnabled: false, curveSegments: 12 });
  { const uv = gp.attributes.uv, pos = gp.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 1.7, pos.getY(i) / 3.1); }
  gp.translate(dw, 0, 0);
  porte.add(new THREE.Mesh(gp, matP));
  return {
    porte, cloche,
    devant: { x: xc, z: C.z1 + 1.0 },
    ouvrir(k) { porte.rotation.y = -k * 1.6; }
  };
}

// ─────────────────────────────────────────────────────────────
//  Extérieur du laboratoire de Merlin (basse-cour au nord-ouest) : gros blocs dorés, porte de bois délavé,
//  herbes qui sèchent, corbeau pendu, champignons cloués, cornes, fourrure, églantier, lierre, cheminée tordue
// ─────────────────────────────────────────────────────────────
export function construireLabo({ F, M, add }) {
  const Lb = P.LABO, H = 4.6;
  const xc = (Lb.x0 + Lb.x1) / 2, zc = (Lb.z0 + Lb.z1) / 2, w = Lb.x1 - Lb.x0, d = Lb.z1 - Lb.z0;
  // mur est, percé de la porte
  const dw = 0.72, dh = 2.35, zP = Lb.zPorte;
  F.boite(M.bloc, 0.6, H, d, Lb.x1 - 0.3, H / 2, zc);
  // derrière la porte, du noir (l'intérieur du labo se fera dans sa propre salle)
  F.ajouter(M.sombre, new THREE.PlaneGeometry(2 * dw, dh), Lb.x1 + 0.005, dh / 2, zP, 0, PI / 2, 0);
  // mur sud (vers le château), toit en appentis
  F.boite(M.bloc, w, H, 0.6, xc, H / 2, Lb.z1 - 0.3);
  // linteau massif et piédroits
  F.boite(M.bloc, 0.5, 0.55, 2 * dw + 0.9, Lb.x1 + 0.2, dh + 0.27, zP);
  for (const s of [-1, 1]) F.boite(M.bloc, 0.45, dh, 0.45, Lb.x1 + 0.18, dh / 2, zP + s * (dw + 0.22));
  F.boite(M.pierre, 0.8, 0.14, 2 * dw + 0.4, Lb.x1 + 0.4, 0.07, zP);
  // toit à un pan, de lauzes brunes
  const pente = Math.hypot(w + 0.8, 1.8);
  F.ajouter(M.tuiles, new THREE.BoxGeometry(pente, 0.22, d + 0.9), xc + 0.15, H + 0.85, zc, 0, 0, -Math.atan2(1.8, w + 0.8));
  // cheminée tordue
  const cx = Lb.x0 + 1.5, cz = zc - 0.4;
  F.boite(M.bloc, 1.0, 2.6, 1.0, cx, H + 2.1, cz);
  F.ajouter(M.bloc, new THREE.BoxGeometry(0.8, 1.3, 0.8), cx + 0.12, H + 3.9, cz, 0, 0.2, -0.12);
  F.ajouter(M.bloc, new THREE.BoxGeometry(0.7, 0.9, 0.7), cx + 0.3, H + 4.9, cz, 0, -0.15, -0.2);
  const bouche = { x: cx + 0.45, y: H + 5.45, z: cz };
  // la porte : planches grises délavées
  const g = new THREE.Group(); g.position.set(Lb.x1 + 0.02, 0, zP + dw); g.rotation.y = PI / 2; add(g);
  const matP = new THREE.MeshStandardMaterial({ map: CT.planches([120, 116, 104], 37, 5), roughness: 0.9 });
  const battant = new THREE.Group(); g.add(battant);
  const geo = new THREE.BoxGeometry(2 * dw, dh, 0.08); geo.translate(dw, dh / 2, 0.04);
  const mb = new THREE.Mesh(geo, matP); battant.add(mb);
  for (const y of [0.4, dh - 0.45]) { const b = new THREE.Mesh(new THREE.BoxGeometry(2 * dw * 0.9, 0.09, 0.03), MATERIAUX.FER); b.position.set(dw * 0.9, y, 0.1); battant.add(b); }
  const anneau = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.018, 6, 14), MATERIAUX.FER); anneau.position.set(2 * dw - 0.25, 1.15, 0.12); battant.add(anneau);
  // suie autour de la porte (à partir du 17)
  const suie = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.6), new THREE.MeshStandardMaterial({ map: CT.suie(), transparent: true, depthWrite: false, roughness: 1 }));
  suie.position.set(Lb.x1 + 0.48, 2.2, zP); suie.rotation.y = PI / 2; suie.visible = false; suie.userData.ignorerOmbre = true; add(suie);

  // décor du seuil
  const deco = new THREE.Group(); add(deco);
  const x1 = Lb.x1 + 0.5;
  const matHerbe = new THREE.MeshStandardMaterial({ color: 0x5a6a3a, roughness: 1 });
  const matSec = new THREE.MeshStandardMaterial({ color: 0x8a7a4a, roughness: 1 });
  const matSapin = new THREE.MeshStandardMaterial({ color: 0x2f4a30, roughness: 1 });
  // perche au-dessus de la porte, bottes d'herbes qui pendent la tête en bas
  F.ajouter(M.bois, new THREE.CylinderGeometry(0.04, 0.04, 3.4, 6), x1 + 0.05, dh + 0.75, zP, PI / 2);
  [-1.35, -1.05, -0.75, -0.45, 0.45, 0.75, 1.05, 1.35].forEach((dz, i) => {
    // une botte : des tiges liées en haut, qui s'évasent vers le bas (pendue tête en bas)
    const m = [matHerbe, matSec, matSapin][i % 3], L = 0.5 + (i % 3) * 0.12;
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * PI * 2, ec = 0.05 + (i % 2) * 0.02;
      F.ajouter(m, new THREE.CylinderGeometry(0.012, 0.022, L, 4), x1 + 0.05 + Math.cos(a) * ec * 0.5, dh + 0.62 - L / 2, zP + dz + Math.sin(a) * ec * 0.5, Math.sin(a) * 0.12, 0, Math.cos(a) * 0.12);
    }
    F.ajouter(m, new THREE.SphereGeometry(0.07 + (i % 2) * 0.02, 7, 5), x1 + 0.05, dh + 0.62 - L + 0.05, zP + dz, 0, 0, 0, 1, 0.8, 1);
    F.ajouter(M.corne, new THREE.CylinderGeometry(0.03, 0.03, 0.05, 6), x1 + 0.05, dh + 0.6, zP + dz);
    F.ajouter(M.bois, new THREE.CylinderGeometry(0.008, 0.008, 0.18, 4), x1 + 0.05, dh + 0.68, zP + dz);
  });
  // corbeau pendu par les pattes (à gauche de la porte)
  {
    const matCorbeau = new THREE.MeshStandardMaterial({ color: 0x14141a, roughness: 0.5, metalness: 0.1 });
    const zc2 = zP - dw - 0.75;
    F.ajouter(matCorbeau, new THREE.SphereGeometry(0.13, 10, 8), x1, 1.65, zc2, 0, 0, 0, 1, 1.9, 0.8);
    F.ajouter(matCorbeau, new THREE.ConeGeometry(0.11, 0.35, 6), x1, 1.27, zc2, PI);
    F.ajouter(matCorbeau, new THREE.SphereGeometry(0.075, 8, 6), x1, 1.38, zc2);
    F.ajouter(M.sombre, new THREE.ConeGeometry(0.03, 0.12, 5), x1 + 0.05, 1.29, zc2, PI - 0.4, 0, 0.3);
    for (const s of [-1, 1]) F.ajouter(matCorbeau, new THREE.BoxGeometry(0.03, 0.42, 0.22), x1, 1.62, zc2 + s * 0.14, 0, 0, 0, 1, 1, 1);
    F.ajouter(M.bois, new THREE.CylinderGeometry(0.006, 0.006, 0.5, 4), x1, 2.13, zc2);
  }
  // champignons (amadouviers) cloués au mur, à droite de la porte
  for (const [y, dz, r] of [[1.0, 1.25, 0.2], [0.72, 1.45, 0.15], [1.35, 1.6, 0.13]]) {
    F.ajouter(M.champignon, new THREE.CylinderGeometry(r, r * 0.9, 0.06, 14, 1, false, 0, PI), Lb.x1 + 0.02, y, zP + dw + dz, 0, -PI / 2, 0, 1, 1, 1);
  }
  // cornes de bélier, de part et d'autre
  for (const [dz, y, s] of [[-dw - 0.55, 2.35, -1], [dw + 1.1, 2.1, 1]]) {
    F.ajouter(M.corne, new THREE.TorusGeometry(0.17, 0.05, 6, 16, PI * 1.6), Lb.x1 + 0.12, y, zP + dz, 0, PI / 2, s * 0.6);
  }
  // fourrure tendue
  const peau = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 1.0), new THREE.MeshStandardMaterial({ map: CT.fourrure([96, 72, 52], 9), transparent: true, alphaTest: 0.5, roughness: 1 }));
  peau.position.set(Lb.x1 + 0.03, 1.4, zP + dw + 0.6); peau.rotation.y = PI / 2; peau.rotation.z = 0.1; add(peau);
  // églantier à baies rouges qui grimpe au coin, et lierre
  const matBaie = new THREE.MeshStandardMaterial({ color: 0xb01a14, roughness: 0.4 });
  for (let k = 0; k < 18; k++) {
    const a = k * 1.7, y = 0.4 + k * 0.17, zz = zP - dw - 1.25 + Math.sin(a) * 0.25;
    F.ajouter(M.bois, new THREE.CylinderGeometry(0.012, 0.015, 0.4, 4), Lb.x1 + 0.12, y, zz, Math.sin(a) * 0.6, 0, Math.cos(a) * 0.5);
    if (k % 2) F.ajouter(matBaie, new THREE.SphereGeometry(0.035, 6, 5), Lb.x1 + 0.18, y + 0.12, zz + 0.06);
  }
  const lierre = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.6), new THREE.MeshStandardMaterial({ map: CT.lierre(3), transparent: true, alphaTest: 0.45, roughness: 0.9, side: THREE.DoubleSide }));
  lierre.position.set(Lb.x1 + 0.03, 3.3, zc + 1.1); lierre.rotation.y = PI / 2; add(lierre);
  return {
    porteGroupe: g, battant, mb, suie, bouche,
    arret: { x: Lb.x1 + 3.0, z: zP, yaw: PI / 2, pitch: 0.06 },
    dw, dh, zP
  };
}

export { transformer };
