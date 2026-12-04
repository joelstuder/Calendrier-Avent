// Fusion des pièces fixes par matériau (moins d'appels de dessin sur iPad), avec des coordonnées de texture
// « au monde » : la pierre garde la même taille de bloc sur un mur de 30 m, une tour ou un petit pilier.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const tmp = new THREE.Object3D();
const n = new THREE.Vector3();

// Coordonnées de texture d'après la position (en mètres) : la face prend le plan qui lui correspond.
// taille : taille en mètres d'une répétition de la texture.
export function uvMonde(geo, taille = 3) {
  const p = geo.attributes.position, nr = geo.attributes.normal;
  const uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    n.fromBufferAttribute(nr, i);
    const ax = Math.abs(n.x), ay = Math.abs(n.y), az = Math.abs(n.z);
    let u, v;
    if (ay > ax && ay > az) { u = p.getX(i); v = p.getZ(i); }
    else if (ax > az) { u = p.getZ(i) * Math.sign(n.x || 1); v = p.getY(i); }
    else { u = -p.getX(i) * Math.sign(n.z || 1); v = p.getY(i); }
    uv[i * 2] = u / taille; uv[i * 2 + 1] = v / taille;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geo;
}

// Coordonnées de texture d'un cylindre (tour) : tout autour, sans couture visible à chaque changement de face
export function uvCylindre(geo, cx, cz, taille = 3) {
  const p = geo.attributes.position, nr = geo.attributes.normal;
  const uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) - cx, z = p.getZ(i) - cz, r = Math.hypot(x, z);
    n.fromBufferAttribute(nr, i);
    if (Math.abs(n.y) > 0.8) { uv[i * 2] = p.getX(i) / taille; uv[i * 2 + 1] = p.getZ(i) / taille; continue; }
    uv[i * 2] = (Math.atan2(z, x) * Math.max(r, 0.5)) / taille;
    uv[i * 2 + 1] = p.getY(i) / taille;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geo;
}

export function transformer(geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  tmp.position.set(x, y, z); tmp.rotation.set(rx, ry, rz); tmp.scale.set(sx, sy, sz); tmp.updateMatrix();
  return geo.applyMatrix4(tmp.matrix);
}

export class Fusion {
  constructor() { this.lots = new Map(); }
  // mat.userData.uvMonde = taille (m) → coordonnées au monde ; mat.userData.uvCylindre = { cx, cz, taille } pour une tour
  ajouter(mat, geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1, uv = null) {
    let g = geo.index ? geo.toNonIndexed() : geo;
    transformer(g, x, y, z, rx, ry, rz, sx, sy, sz);
    g.clearGroups();
    if (uv?.cylindre) uvCylindre(g, uv.cylindre[0], uv.cylindre[1], uv.taille ?? mat.userData.uvMonde ?? 3);
    else if (uv?.monde ?? mat.userData.uvMonde) uvMonde(g, uv?.monde ?? mat.userData.uvMonde);
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    if (!this.lots.has(mat)) this.lots.set(mat, []);
    this.lots.get(mat).push(g);
    return g;
  }
  boite(mat, w, h, d, x, y, z, ry = 0, uv = null) { return this.ajouter(mat, new THREE.BoxGeometry(w, h, d), x, y, z, 0, ry, 0, 1, 1, 1, uv); }
  // crée les maillages fusionnés ; marque : userData à poser sur chacun (ex. { mur: true })
  vers(groupe, marque = null) {
    const out = [];
    for (const [mat, geos] of this.lots) {
      if (!geos.length) continue;
      const m = new THREE.Mesh(mergeGeometries(geos), mat);
      if (marque) Object.assign(m.userData, marque);
      groupe.add(m); out.push(m);
    }
    this.lots.clear();
    return out;
  }
}
