// Le feu d'artifice du 24 : une seule réserve de points, animée par la carte graphique (une fois lancée, une fusée ne
// coûte plus rien au processeur). Deux sortes de points : l'éclat (part d'un centre, freine, retombe) et la lettre
// (part d'un centre et va se poser à sa place, pour écrire dans le ciel).
import * as THREE from 'three';
import { POLICE_TITRE } from '../textures.js';

export const TEINTES = [0xffc45a, 0xff5a4a, 0x6ab4ff, 0x7aff9a, 0xffffff, 0xd88aff, 0xffa03a];

export function creerFeu({ n = 7000 } = {}) {
  const geo = new THREE.BufferGeometry();
  const attr = (nom, k) => { const a = new THREE.BufferAttribute(new Float32Array(n * k), k); a.setUsage(THREE.DynamicDrawUsage); geo.setAttribute(nom, a); return a; };
  const pos = attr('position', 3), vit = attr('vitesse', 3), col = attr('teinte', 3), vie = attr('vie', 4);   // vie : naissance, durée, taille, genre
  for (let i = 0; i < n; i++) vie.setXYZW(i, -999, 1, 0, 0);
  const u = { t: { value: 0 }, pix: { value: 500 } };
  const mat = new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `
      uniform float t, pix; attribute vec3 vitesse, teinte; attribute vec4 vie; varying vec3 vC;
      void main(){
        float a = t - vie.x, k = a / vie.y; vec3 p = position; float f = 0.0;
        if (a >= 0.0 && k < 1.0) {
          float s = fract(sin(float(gl_VertexID) * 12.9898) * 43758.5);
          if (vie.w < 0.5) { p += vitesse * (1.0 - exp(-1.9 * a)) / 1.9; p.y -= 1.5 * a * a; f = pow(1.0 - k, 1.4) * (k > 0.45 ? 0.55 + 0.45 * sin(a * 42.0 + s * 40.0) : 1.0); }
          else { float e = 1.0 - pow(1.0 - min(1.0, a / 1.3), 3.0); p += vitesse * e; float c = smoothstep(0.78, 1.0, k); p.y -= c * c * 7.0 * (0.4 + s); f = (1.0 - c) * (0.72 + 0.28 * sin(a * 7.0 + s * 40.0)) * min(1.0, a * 4.0); }
        }
        vC = teinte * f; vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = f > 0.004 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = max(1.5, vie.z * pix / max(1.0, -mv.z));
      }`,
    fragmentShader: `varying vec3 vC; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.0, d); gl_FragColor = vec4(vC * (a * a * 1.5 + smoothstep(0.35, 0.0, d) * 1.6), 1.0); }`
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false; points.userData.ignorerOmbre = true; points.renderOrder = 5; points.raycast = () => {};
  const taille = new THREE.Vector2();
  points.onBeforeRender = (r, sc, cam) => { r.getDrawingBufferSize(taille); u.pix.value = taille.y * cam.projectionMatrix.elements[5] / 2; };
  let i0 = 0;
  const C = new THREE.Color();
  const poser = (o, v, c, k, naissance, duree, tl, genre) => {
    const i = i0; i0 = (i0 + 1) % n;
    pos.setXYZ(i, o.x, o.y, o.z); vit.setXYZ(i, v.x, v.y, v.z); col.setXYZ(i, c.r * k, c.g * k, c.b * k); vie.setXYZW(i, naissance, duree, tl, genre);
  };
  const envoyer = () => { for (const a of [pos, vit, col, vie]) a.needsUpdate = true; };
  const V = new THREE.Vector3();
  return {
    objet: points,
    animer(t) { u.t.value = t; },
    // une fusée qui éclate en « o » ; forme : 'boule' | 'saule' (longues retombées dorées) | 'anneau'
    eclater(t, o, { teinte = 0xffc45a, teinte2 = null, nb = 260, vitesse = 17, forme = 'boule', duree = 2.6, taille: tl = 0.75 } = {}) {
      const inc = Math.random() * 3;
      for (let i = 0; i < nb; i++) {
        const y = 1 - 2 * (i + 0.5) / nb, r = Math.sqrt(1 - y * y), a = i * 2.39996;
        if (forme === 'anneau') { const b = (i / nb) * 6.283; V.set(Math.cos(b) * Math.cos(inc), Math.sin(b), Math.cos(b) * Math.sin(inc)); } else V.set(r * Math.cos(a), y, r * Math.sin(a));
        V.multiplyScalar(vitesse * (forme === 'anneau' ? 1 : 0.72 + Math.random() * 0.4));
        C.set(teinte2 && i % 3 === 0 ? teinte2 : teinte);
        poser(o, V, C, 1.5, t, duree * (0.7 + Math.random() * 0.45) * (forme === 'saule' ? 1.5 : 1), tl, 0);
      }
      envoyer();
    },
    // petites étincelles laissées derrière le trait
    trainee(t, o, nb = 5) { for (let i = 0; i < nb; i++) { V.set((Math.random() - 0.5) * 2, (Math.random() - 0.7) * 2, (Math.random() - 0.5) * 2); C.set(i % 2 ? 0xffb040 : 0xffe6a0); poser(o, V, C, 1.6, t, 0.7 + Math.random() * 0.6, 0.22, 0); } envoyer(); },
    // écrire dans le ciel : centre, axes « droite » et « haut » de l'écran, largeur (m)
    ecrire(t, lignes, centre, droite, largeur, haut, { duree = 9, teinte = 0xffcf70, nb = 1700, taille = 0.0105 } = {}) {
      const W = 900, H = 230 * lignes.length, c = document.createElement('canvas'); c.width = W; c.height = H;
      const g = c.getContext('2d', { willReadFrequently: true });
      let corps = 190; g.font = `${corps}px ${POLICE_TITRE}`;
      const l = Math.max(...lignes.map((s) => g.measureText(s).width)); corps *= Math.min(1.25, (W - 30) / l); g.font = `${corps}px ${POLICE_TITRE}`;
      g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
      lignes.forEach((s, i) => g.fillText(s, W / 2, 115 + i * 230));
      const d = g.getImageData(0, 0, W, H).data, pts = [];
      let x0 = W, x1 = 0;
      for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (d[(y * W + x) * 4 + 3] > 140) { pts.push(x, y); x0 = Math.min(x0, x); x1 = Math.max(x1, x); }
      const m = pts.length / 2, k = largeur / (x1 - x0), pas = Math.max(1, m / nb);
      // le même mot part de trois éclats, puis se pose
      const dep = [-0.28, 0, 0.28].map((q) => centre.clone().addScaledVector(droite, q * largeur));
      for (let q = 0; q < m; q += pas) {
        const i = Math.floor(q), x = (pts[i * 2] - (x0 + x1) / 2) * k, y = -(pts[i * 2 + 1] - H / 2) * k, o = dep[i % 3];
        V.copy(centre).addScaledVector(droite, x + (Math.random() - 0.5) * k * 2).addScaledVector(haut, y + (Math.random() - 0.5) * k * 2).sub(o);
        C.set(Math.random() < 0.14 ? 0xffffff : teinte); poser(o, V, C, 1.25, t + Math.random() * 0.25, duree * (0.93 + Math.random() * 0.07), largeur * taille, 1);
      }
      envoyer();
    }
  };
}
