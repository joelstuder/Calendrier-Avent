// Grandes bannières rouges aux armes du château (un K d'or sur un écu), en étoffe souple :
// elles ondulent un peu, et celles qui cachent le passage secret de la salle du trône s'écartent
// comme un drapé quand on les traverse. Servent aussi au bas du passage secret, dans la chambre du roi
// (on les voit alors de dos, éclairées par derrière).
import * as THREE from 'three';
import { POLICE_TITRE, rng } from '../textures.js';

let texFace = null;
// Face de la bannière : fond de gueules, filets d'or, couronne, écu au K, pal d'or, frange
export function texBanniereK() {
  if (texFace) return texFace;
  const W = 256, H = 1536;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  dessiner(c, W, H);
  texFace = new THREE.CanvasTexture(c);
  texFace.colorSpace = THREE.SRGBColorSpace; texFace.anisotropy = 4;
  // la police du K n'est peut-être pas encore chargée : on redessine dès qu'elle l'est
  try {
    if (!document.fonts.check(`150px ${POLICE_TITRE}`)) {
      document.fonts.load(`150px ${POLICE_TITRE}`).then(() => { dessiner(c, W, H); texFace.needsUpdate = true; }).catch(() => {});
    }
  } catch { /* API des polices indisponible */ }
  return texFace;
}
function dessiner(c, W, H) {
  const g = c.getContext('2d');
  const r = rng(53);
  g.fillStyle = '#7c1418'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,190,170'},${r() * 0.05})`; g.fillRect(r() * W, r() * H, 2, 2); }
  // filets d'or le long des bords
  g.fillStyle = '#c9a046'; g.fillRect(10, 0, 8, H - 60); g.fillRect(W - 18, 0, 8, H - 60);
  g.fillStyle = '#e2bb5a'; g.fillRect(24, 0, 3, H - 60); g.fillRect(W - 27, 0, 3, H - 60);
  // couronne
  const cy = 250;
  g.fillStyle = '#e2b74e';
  g.beginPath();
  g.moveTo(62, cy + 34); g.lineTo(62, cy - 8); g.lineTo(92, cy + 14); g.lineTo(W / 2, cy - 34);
  g.lineTo(W - 92, cy + 14); g.lineTo(W - 62, cy - 8); g.lineTo(W - 62, cy + 34); g.closePath(); g.fill();
  g.fillRect(58, cy + 34, W - 116, 14);
  for (const x of [62, W / 2, W - 62]) { g.beginPath(); g.arc(x, x === W / 2 ? cy - 40 : cy - 14, 8, 0, 7); g.fill(); }
  // écu au K
  const ex = W / 2, ey = 470, ew = 170, eh = 210;
  const ecu = () => {
    g.beginPath(); g.moveTo(ex - ew / 2, ey - eh / 2); g.lineTo(ex + ew / 2, ey - eh / 2); g.lineTo(ex + ew / 2, ey);
    g.quadraticCurveTo(ex + ew / 2 - 6, ey + eh * 0.38, ex, ey + eh / 2); g.quadraticCurveTo(ex - ew / 2 + 6, ey + eh * 0.38, ex - ew / 2, ey); g.closePath();
  };
  ecu(); g.fillStyle = '#e2b74e'; g.fill();
  g.save(); g.translate(ex, ey); g.scale(0.88, 0.88); g.translate(-ex, -ey); ecu(); g.fillStyle = '#6a1014'; g.fill(); g.restore();
  g.fillStyle = '#ecc35c';
  g.font = `150px ${POLICE_TITRE}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('K', ex, ey - 4);
  // pal d'or, losanges
  g.fillStyle = '#c9a046'; g.fillRect(W / 2 - 5, 610, 10, H - 720);
  for (let y = 700; y < H - 140; y += 150) {
    g.fillStyle = '#e2b74e';
    g.beginPath(); g.moveTo(W / 2, y - 22); g.lineTo(W / 2 + 18, y); g.lineTo(W / 2, y + 22); g.lineTo(W / 2 - 18, y); g.closePath(); g.fill();
  }
  // galon et frange en bas
  g.fillStyle = '#c9a046'; g.fillRect(0, H - 64, W, 14);
  for (let x = 2; x < W; x += 6) { g.fillStyle = x % 12 ? '#b8903a' : '#e2bb5a'; g.fillRect(x, H - 50, 3, 50); }
  // plis doux
  for (let x = 0; x < W; x += 43) {
    const gr = g.createLinearGradient(x, 0, x + 43, 0);
    gr.addColorStop(0, 'rgba(0,0,0,0.18)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.04)'); gr.addColorStop(1, 'rgba(0,0,0,0.18)');
    g.fillStyle = gr; g.fillRect(x, 0, 43, H);
  }
}

// Une bannière suspendue par le haut (origine du groupe = milieu du bord haut ; elle pend vers -y, face vers +z).
//  largeur, hauteur : en mètres ; yHaut : hauteur du bord haut au-dessus du sol (pour savoir quelle partie s'écarte)
//  ancre : côté qui reste en place quand on l'écarte (-1 : bord gauche, +1 : bord droit)
//  lueur : la doublure s'éclaire comme une étoffe vue à contre-jour (0 = pas de lueur)
//  portion : part de l'étoffe (en partant du bas) que l'on montre, si l'on n'en voit que le bas (passage de la chambre)
export function creerBanniere({ largeur = 0.95, hauteur = 6, yHaut = 6.3, ancre = -1, lueur = 0, phase = 0, portion = 1 } = {}) {
  const sx = 10, sy = 30;
  const geo = new THREE.PlaneGeometry(largeur, hauteur, sx, sy);
  geo.translate(0, -hauteur / 2, 0);
  if (portion !== 1) { const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * portion); }
  const pos = geo.attributes.position;
  const base = Float32Array.from(pos.array);
  const tex = texBanniereK();
  const face = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95, side: THREE.FrontSide }));
  // doublure : la même étoffe vue de dos, plus sombre ; à contre-jour on devine l'écu en transparence
  const dos = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
    map: tex, color: 0x5a3030, roughness: 1, side: THREE.BackSide,
    emissive: lueur ? 0xffffff : 0x000000, emissiveMap: lueur ? tex : null, emissiveIntensity: lueur
  }));
  const groupe = new THREE.Group(); groupe.add(face, dos);

  const lisse = (a, b, v) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
  let dernier = -1;
  return {
    groupe, face, dos,
    // k : de 0 (pend droit) à 1 (écartée) ; pousse : +1 si on passe en venant de derrière (vers +z), -1 dans l'autre sens
    deformer(t, k = 0, pousse = 1, souffle = 1) {
      const cle = Math.round(k * 1000);
      for (let i = 0; i < pos.count; i++) {
        const bx = base[i * 3], by = base[i * 3 + 1];
        const u = (bx * -ancre) / largeur + 0.5;            // 0 au bord qui reste, 1 au bord qui s'écarte
        const v = -by / hauteur;                             // 0 en haut, 1 en bas
        const y = yHaut + by;                                // hauteur au-dessus du sol
        // le bas de l'étoffe se rassemble vers le bord fixe (moins en hauteur, où elle est tenue)
        const c = k * 0.8 * (1 - lisse(2.1, 4.2, y));
        const x = -ancre * (u * largeur * (1 - c) - largeur / 2);
        // ondulation légère (courant d'air), plis qui se creusent quand elle s'écarte, gonflée par le passage
        const onde = souffle * 0.018 * v * Math.sin(t * 1.3 + phase + v * 3.2 + u * 1.4);
        const plis = c * 0.07 * Math.sin(u * Math.PI * 5) * (0.4 + 0.6 * u);
        const gonfle = pousse * c * 0.28 * Math.sin(u * Math.PI * 0.5);
        pos.setXYZ(i, x, by + c * 0.12 * u * v, onde + plis + gonfle);
      }
      pos.needsUpdate = true;
      if (cle !== dernier) { geo.computeVertexNormals(); dernier = cle; }
    }
  };
}
