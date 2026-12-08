// Les arbres du chemin de la taverne : conifères (couronnes de branches en cartes découpées) et arbres nus (troncs et
// branches modélisés, ramilles en cartes). Quelques modèles, répétés par instances : léger à afficher.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rng } from '../textures.js';
import * as X from './cheminTextures.js';

const PI = Math.PI, HAUT = new THREE.Vector3(0, 1, 0);
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const nu = (g) => { const q = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(q.attributes)) if (!['position', 'normal', 'uv'].includes(k)) q.deleteAttribute(k); q.clearGroups(); return q; };
function tronc(a, b, r1, r2, seg) {
  const d = b.clone().sub(a), L = d.length();
  const g = new THREE.CylinderGeometry(r2, r1, L, seg, 1, true);
  const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * Math.max(1, Math.round(r1 * 8)), uv.getY(i) * L / 1.6);
  g.applyMatrix4(new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(HAUT, d.normalize()), V(1, 1, 1)));
  return nu(g);
}

// Conifère : h mètres de haut ; renvoie { bois, feuilles }
function sapin(seed, h) {
  const r = rng(seed), bois = [tronc(V(0, -0.4, 0), V(0, h * 0.97, 0), 0.028 * h, 0.02, 6)], feuilles = [];
  const etages = 10, y0 = h * 0.1;
  for (let e = 0; e < etages; e++) {
    const u = e / (etages - 1), y = y0 + (h * 0.9 - y0) * Math.pow(u, 0.92), L = h * (0.3 * (1 - u) + 0.045), n = u > 0.75 ? 4 : 6;
    for (let k = 0; k < n; k++) {
      const a = (k / n) * PI * 2 + e * 0.7 + (r() - 0.5) * 0.3, chute = 0.32 + 0.22 * (1 - u) + (r() - 0.5) * 0.12, l = L * (0.85 + r() * 0.3);
      // une carte pliée en deux dans sa longueur (en « toit »), qui retombe vers la pointe
      const w = l * 0.62, g = new THREE.BufferGeometry();
      const P = [[-w, -0.22 * w, 0], [0, 0, 0], [w, -0.22 * w, 0], [-w * 0.9, -0.2 * w - l * 0.1, l], [0, -l * 0.1, l], [w * 0.9, -0.2 * w - l * 0.1, l]];
      const U = [[0, 0], [0.5, 0], [1, 0], [0, 1], [0.5, 1], [1, 1]];
      const idx = [0, 3, 1, 1, 3, 4, 1, 4, 2, 2, 4, 5], pos = [], uv = [], nor = [];
      const rot = new THREE.Matrix4().makeRotationY(a).multiply(new THREE.Matrix4().makeRotationX(chute)).setPosition(0, y, 0);
      const v = V(0, 0, 0);
      for (const i of idx) { v.set(...P[i]).applyMatrix4(rot); pos.push(v.x, v.y, v.z); uv.push(...U[i]); const q = V(v.x, h * 0.06 + (v.y - y) * 0.2 + 0.5 * l, v.z).normalize(); nor.push(q.x, q.y, q.z); }
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      feuilles.push(g);
    }
  }
  return { bois: mergeGeometries(bois), feuilles: mergeGeometries(feuilles) };
}

// Arbre nu
function feuillu(seed, h) {
  const r = rng(seed), bois = [], cartes = [];
  const carte = (p, d, t) => {
    const g = new THREE.PlaneGeometry(t, t); g.translate(0, t * 0.46, 0); g.rotateY(r() * PI);
    g.applyMatrix4(new THREE.Matrix4().compose(p, new THREE.Quaternion().setFromUnitVectors(HAUT, d), V(1, 1, 1)));
    cartes.push(nu(g));
  };
  const pousse = (p, d, l, e, n) => {
    const seg = n === 0 ? 8 : n === 1 ? 6 : n === 2 ? 4 : 3;
    // deux tronçons, légèrement coudés
    const d2 = d.clone().add(V((r() - 0.5) * 0.35, 0.05, (r() - 0.5) * 0.35)).normalize();
    const m = p.clone().addScaledVector(d, l * 0.5), q = m.clone().addScaledVector(d2, l * 0.5);
    bois.push(tronc(p, m, e, e * 0.85, seg));
    bois.push(tronc(m, q, e * 0.85, e * 0.66, seg));
    if (n >= 3) { carte(q, d2, l * 1.7); if (r() < 0.6) carte(m, d2, l * 1.2); return; }
    const k = n === 0 ? 4 : 3, dep = r() * 6.3;
    for (let i = 0; i < k; i++) {
      const a = dep + (i / k) * PI * 2 + (r() - 0.5) * 0.7, o = 0.45 + r() * 0.5;
      const lat = Math.abs(d2.y) > 0.95 ? V(1, 0, 0) : V(0, 1, 0), u = lat.clone().cross(d2).normalize(), w = d2.clone().cross(u);
      const nd = d2.clone().multiplyScalar(Math.cos(o)).addScaledVector(u, Math.sin(o) * Math.cos(a)).addScaledVector(w, Math.sin(o) * Math.sin(a));
      nd.y += 0.16; nd.normalize();
      pousse(i === 0 ? q : m.clone().lerp(q, 0.35 + 0.65 * r()), nd, l * (0.58 + r() * 0.18), e * 0.52, n + 1);
    }
  };
  pousse(V(0, -0.3, 0), V((r() - 0.5) * 0.14, 1, (r() - 0.5) * 0.14).normalize(), h * 0.42, h * 0.026, 0);
  return { bois: mergeGeometries(bois), feuilles: mergeGeometries(cartes) };
}

// places : { sapins: [{x, y, z, k}], nus: […] }
export function planterArbres({ add, places, neige }) {
  const matBois = new THREE.MeshStandardMaterial({ map: X.ecorce(), roughness: 1, color: neige ? 0xc4bcc0 : 0xffeeda });
  const matSapin = new THREE.MeshStandardMaterial({ map: X.brancheSapin(neige), alphaTest: 0.42, side: THREE.DoubleSide, roughness: 1, color: neige ? 0xffffff : 0xfbffe6 });
  const matRam = new THREE.MeshStandardMaterial({ map: X.ramilles(neige), alphaTest: 0.35, side: THREE.DoubleSide, roughness: 1, color: 0xffffff });
  matSapin.userData.sansNeige = matRam.userData.sansNeige = true;
  matBois.userData.neige = { accroche: 0.5, seuil: 0.2 };
  const o = new THREE.Object3D(), c = new THREE.Color();
  const semer = (modeles, liste, matF) => {
    const groupes = modeles.map(() => []);
    liste.forEach((p, i) => groupes[i % modeles.length].push(p));
    modeles.forEach((m, i) => {
      const L = groupes[i];
      if (!L.length) return;
      for (const [geo, mat] of [[m.bois, matBois], [m.feuilles, matF]]) {
        const im = new THREE.InstancedMesh(geo, mat, L.length);
        L.forEach((p, j) => {
          o.position.set(p.x, p.y, p.z); o.rotation.set((p.a % 0.06) - 0.03, p.a, ((p.a * 3) % 0.06) - 0.03); o.scale.set(p.k * (p.l || 1), p.k, p.k * (p.l || 1)); o.updateMatrix();
          im.setMatrixAt(j, o.matrix);
          const v = 0.78 + ((p.a * 7.3) % 1) * 0.35; im.setColorAt(j, c.setRGB(v, v * (0.97 + ((p.a * 3.1) % 1) * 0.05), v * 0.96));
        });
        im.computeBoundingSphere();
        add(im);
      }
    });
  };
  semer([sapin(3, 9), sapin(8, 10.5), sapin(15, 7.5)], places.sapins, matSapin);
  semer([feuillu(5, 9), feuillu(12, 10), feuillu(27, 8.5), feuillu(33, 11)], places.nus, matRam);
}

// Touffes d'herbe et fougères (deux cartes croisées), par instances
export function semerTouffes({ add, herbes, fougeres, neige }) {
  const carte = () => { const a = new THREE.PlaneGeometry(1, 0.5), b = new THREE.PlaneGeometry(1, 0.5); b.rotateY(PI / 2); const g = mergeGeometries([a, b]); g.translate(0, 0.24, 0); const n = g.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0); return g; };
  const o = new THREE.Object3D();
  for (const [liste, f] of [[herbes, false], [fougeres, true]]) {
    if (!liste.length) continue;
    const m = new THREE.MeshStandardMaterial({ map: X.touffe(f, neige), alphaTest: 0.35, side: THREE.DoubleSide, roughness: 1 });
    m.userData.sansNeige = true;
    const im = new THREE.InstancedMesh(carte(), m, liste.length);
    liste.forEach((p, i) => { o.position.set(p.x, p.y, p.z); o.rotation.set(0, p.a, 0); o.scale.setScalar(p.k); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
    im.computeBoundingSphere(); im.userData.ignorerOmbre = true; im.receiveShadow = true;
    add(im);
  }
}
