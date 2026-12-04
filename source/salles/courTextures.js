// Textures dessinées pour la cour du château (ciel d'hiver, tuiles, paille, osier, fumée, lierre…)
import * as THREE from 'three';
import { rng, POLICE_TITRE, POLICE_TEXTE } from '../textures.js';

function toile(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
function tex(c, rep = null, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
}

// Ciel d'hiver : blanc laiteux au zénith, voile chaud près de l'horizon, quelques nuées
export function ciel() {
  const r = rng(41), W = 1024, H = 512;
  const [c, g] = toile(W, H);
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, '#7f97b8'); gr.addColorStop(0.3, '#a9bbd2'); gr.addColorStop(0.46, '#d8dfe8'); gr.addColorStop(0.5, '#e2e4e6'); gr.addColorStop(1, '#b8bcbc');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  // nuées étirées, plus denses vers l'horizon
  for (let i = 0; i < 90; i++) {
    const y = H * (0.12 + Math.pow(r(), 0.7) * 0.36), x = r() * W, w = 60 + r() * 220, h = 6 + r() * 16;
    const a = 0.05 + r() * 0.1;
    const gg = g.createRadialGradient(x, y, 1, x, y, w);
    gg.addColorStop(0, `rgba(250,248,244,${a})`); gg.addColorStop(1, 'rgba(250,248,244,0)');
    g.fillStyle = gg; g.beginPath(); g.ellipse(x, y, w, h, 0, 0, 7); g.fill();
    if (x + w > W) { g.beginPath(); g.ellipse(x - W, y, w, h, 0, 0, 7); g.fill(); }
  }
  // lueur du soleil bas (sud-ouest)
  const sx = W * 0.62, sy = H * 0.4;
  const so = g.createRadialGradient(sx, sy, 2, sx, sy, 180);
  so.addColorStop(0, 'rgba(255,248,226,0.95)'); so.addColorStop(0.12, 'rgba(255,236,200,0.55)'); so.addColorStop(1, 'rgba(255,230,190,0)');
  g.fillStyle = so; g.fillRect(0, 0, W, H);
  const t = tex(c); t.mapping = THREE.EquirectangularReflectionMapping;
  return t;
}

// Tuiles de toit brun-rouge, un peu moussues
export function tuiles() {
  const r = rng(13), W = 512, H = 512;
  const [c, g] = toile(W, H);
  g.fillStyle = '#3a2620'; g.fillRect(0, 0, W, H);
  const rh = 32, cw = 40;
  for (let j = 0; j < H / rh; j++) {
    const dec = (j % 2) * cw / 2;
    for (let i = -1; i < W / cw + 1; i++) {
      const x = i * cw + dec, y = j * rh;
      const v = 0.75 + r() * 0.35;
      g.fillStyle = `rgb(${Math.round(120 * v)},${Math.round(70 * v)},${Math.round(52 * v)})`;
      g.beginPath(); g.roundRect(x + 2, y + 2, cw - 4, rh + 4, [2, 2, 12, 12]); g.fill();
      g.fillStyle = 'rgba(255,230,200,0.08)'; g.fillRect(x + 6, y + 4, cw - 12, 3);
      g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(x + 2, y + rh - 2, cw - 4, 5);
      if (r() < 0.12) { g.fillStyle = `rgba(90,100,60,${0.25 + r() * 0.3})`; g.beginPath(); g.ellipse(x + cw / 2, y + rh / 2, 8 + r() * 10, 5, 0, 0, 7); g.fill(); }
    }
  }
  return tex(c, [1, 1]);
}

// Paille / foin (bottes, litière au sol)
export function paille(alpha = false) {
  const r = rng(29), W = 256, H = 256;
  const [c, g] = toile(W, H);
  if (!alpha) { g.fillStyle = '#9a7a3e'; g.fillRect(0, 0, W, H); }
  for (let i = 0; i < (alpha ? 900 : 1600); i++) {
    const x = r() * W, y = r() * H, l = 10 + r() * 34, a = (r() - 0.5) * (alpha ? 3 : 0.9);
    const v = 0.65 + r() * 0.5;
    g.strokeStyle = `rgba(${Math.round(214 * v)},${Math.round(178 * v)},${Math.round(96 * v)},${alpha ? 0.85 : 0.9})`;
    g.lineWidth = 1 + r() * 1.6;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  return tex(c, [1, 1]);
}

// Clayonnage d'osier (palissade tressée) — avec transparence entre les brins
export function osier() {
  const r = rng(31), W = 256, H = 256;
  const [c, g] = toile(W, H);
  const pieux = 6, s = W / pieux;
  for (let k = 0; k < pieux; k++) { g.fillStyle = '#4a3624'; g.fillRect(k * s + s / 2 - 5, 0, 10, H); }
  for (let y = 4; y < H; y += 11) {
    const v = 0.7 + r() * 0.3;
    g.strokeStyle = `rgb(${Math.round(150 * v)},${Math.round(112 * v)},${Math.round(70 * v)})`;
    g.lineWidth = 8;
    g.beginPath();
    for (let x = 0; x <= W; x += 4) {
      const k = Math.floor(x / s), ph = ((y / 11) | 0) % 2;
      g.lineTo(x, y + Math.sin(((x - k * s) / s) * Math.PI + (k + ph) * Math.PI) * 2.2);
    }
    g.stroke();
    g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 1.5; g.stroke();
  }
  return tex(c, [1, 1]);
}

// Bouffée de fumée (douce, blanche : la couleur vient du matériau)
export function fumee() {
  const S = 128;
  const [c, g] = toile(S, S);
  const r = rng(53);
  for (let i = 0; i < 9; i++) {
    const x = S / 2 + (r() - 0.5) * 40, y = S / 2 + (r() - 0.5) * 40, rr = 22 + r() * 28;
    const gr = g.createRadialGradient(x, y, 0, x, y, rr);
    gr.addColorStop(0, 'rgba(255,255,255,0.7)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, S, S);
  }
  return tex(c);
}

// Planches verticales (portes, appentis, charrette)
export function planches(base = [96, 66, 42], seed = 3, n = 6) {
  const r = rng(seed), W = 256, H = 512;
  const [c, g] = toile(W, H);
  const s = W / n;
  for (let i = 0; i < n; i++) {
    const v = 0.8 + r() * 0.3;
    g.fillStyle = `rgb(${Math.round(base[0] * v)},${Math.round(base[1] * v)},${Math.round(base[2] * v)})`;
    g.fillRect(i * s, 0, s, H);
    for (let k = 0; k < 26; k++) {
      g.strokeStyle = `rgba(20,10,0,${0.05 + r() * 0.12})`;
      g.beginPath(); const x = i * s + r() * s; g.moveTo(x, 0); g.bezierCurveTo(x + (r() - .5) * 8, H / 3, x + (r() - .5) * 8, H * 2 / 3, x + (r() - .5) * 6, H); g.stroke();
    }
    g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillRect(i * s, 0, 3, H);
  }
  return tex(c, [1, 1]);
}

// Lierre / feuillage plaqué au mur (avec transparence)
export function lierre(seed = 7) {
  const r = rng(seed), W = 256, H = 256;
  const [c, g] = toile(W, H);
  for (let i = 0; i < 260; i++) {
    const x = r() * W, y = r() * H, s = 6 + r() * 9, a = r() * 6.3;
    const v = 0.55 + r() * 0.5;
    g.fillStyle = `rgb(${Math.round(52 * v)},${Math.round(84 * v)},${Math.round(40 * v)})`;
    g.save(); g.translate(x, y); g.rotate(a);
    g.beginPath(); g.moveTo(0, -s); g.quadraticCurveTo(s, -s * 0.2, 0, s); g.quadraticCurveTo(-s, -s * 0.2, 0, -s); g.fill();
    g.restore();
  }
  return tex(c);
}

// Fourrure (peau tendue au mur, peaux sur les tréteaux)
export function fourrure(base = [110, 82, 58], seed = 5) {
  const r = rng(seed), W = 256, H = 256;
  const [c, g] = toile(W, H);
  g.fillStyle = `rgb(${base.join(',')})`;
  g.beginPath(); g.ellipse(W / 2, H / 2, W * 0.46, H * 0.48, 0, 0, 7); g.fill();
  for (let i = 0; i < 2600; i++) {
    const a = r() * 6.3, d = Math.sqrt(r()) * 0.46;
    const x = W / 2 + Math.cos(a) * d * W, y = H / 2 + Math.sin(a) * d * H;
    const v = 0.6 + r() * 0.7;
    g.strokeStyle = `rgba(${Math.round(base[0] * v)},${Math.round(base[1] * v)},${Math.round(base[2] * v)},0.7)`;
    g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 6, y + 4 + r() * 6); g.stroke();
  }
  return tex(c);
}

// Le plan de la baliste que tient le seigneur : un parchemin griffonné
export function planBaliste() {
  const W = 256, H = 192;
  const [c, g] = toile(W, H);
  const gr = g.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, W * 0.7);
  gr.addColorStop(0, '#efe0bd'); gr.addColorStop(1, '#c9ab76');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#4a2c14'; g.lineWidth = 2;
  g.strokeRect(40, 100, 150, 26);
  for (const x of [62, 170]) { g.beginPath(); g.arc(x, 132, 16, 0, 7); g.stroke(); }
  g.beginPath(); g.moveTo(90, 100); g.lineTo(60, 48); g.moveTo(140, 100); g.lineTo(190, 48); g.moveTo(60, 48); g.lineTo(120, 92); g.lineTo(190, 48); g.stroke();
  g.beginPath(); g.moveTo(30, 96); g.lineTo(226, 96); g.stroke();
  g.fillStyle = '#7a1418'; g.font = `22px ${POLICE_TITRE}`; g.textAlign = 'center'; g.fillText('Baliste', W / 2, 30);
  g.fillStyle = '#4a2c14'; g.font = `italic 14px ${POLICE_TEXTE}`; g.fillText('35 pieds', 214, 80);
  return tex(c);
}

// Écu au K (bannières de la façade et de la Grande Porte, comme dans le château)
export function ecuK() {
  const [c, g] = toile(128, 160);
  const ecu = () => { g.beginPath(); g.moveTo(14, 10); g.lineTo(114, 10); g.lineTo(114, 70); g.quadraticCurveTo(110, 128, 64, 152); g.quadraticCurveTo(18, 128, 14, 70); g.closePath(); };
  ecu(); g.fillStyle = '#d4aa48'; g.fill();
  g.save(); g.translate(64, 80); g.scale(0.84, 0.86); g.translate(-64, -80); ecu(); g.fillStyle = '#5e0e12'; g.fill(); g.restore();
  g.fillStyle = '#e8c060'; g.font = `96px ${POLICE_TITRE}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('K', 64, 76);
  return tex(c);
}

// Le jour derrière la Grande Porte (avant que la taverne et le chemin ne soient modélisés)
export function horsLesMurs() {
  const r = rng(61), W = 256, H = 512;
  const [c, g] = toile(W, H);
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, '#dfe6ee'); gr.addColorStop(0.55, '#eceae4'); gr.addColorStop(0.6, '#9a9a80'); gr.addColorStop(1, '#6a6450');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(70,80,60,${0.15 + r() * 0.2})`; g.beginPath(); g.ellipse(r() * W, H * (0.58 + r() * 0.06), 20 + r() * 40, 8 + r() * 10, 0, 0, 7); g.fill(); }
  const halo = g.createRadialGradient(W / 2, H * 0.5, 10, W / 2, H * 0.5, H * 0.5);
  halo.addColorStop(0, 'rgba(255,255,255,0.7)'); halo.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = halo; g.fillRect(0, 0, W, H);
  return tex(c);
}

// Traînées de suie (autour de la porte du labo à partir du 17)
export function suie() {
  const r = rng(71), W = 256, H = 256;
  const [c, g] = toile(W, H);
  for (let i = 0; i < 40; i++) {
    const x = W / 2 + (r() - 0.5) * W * 0.8, y = H * (0.25 + r() * 0.55), rr = 20 + r() * 50;
    const gr = g.createRadialGradient(x, y, 1, x, y, rr);
    gr.addColorStop(0, `rgba(10,8,6,${0.25 + r() * 0.3})`); gr.addColorStop(1, 'rgba(10,8,6,0)');
    g.fillStyle = gr; g.beginPath(); g.ellipse(x, y - rr * 0.3, rr * 0.7, rr * 1.3, 0, 0, 7); g.fill();
  }
  return tex(c);
}
