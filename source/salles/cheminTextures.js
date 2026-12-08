// Textures dessinées pour le chemin de la taverne : ciel du soir et ciel de neige, branche de sapin, ramilles,
// herbes et fougères sèches, torchis, chaume, fenêtre éclairée, enseigne, rideau de forêt au loin.
import * as THREE from 'three';
import { rng, POLICE_TITRE } from '../textures.js';

function toile(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
function tex(c, rep = null) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
}

// Ciel : fin d'après-midi d'hiver (doré à l'ouest), ou crépuscule sous la neige
export function ciel(neige = false) {
  const r = rng(43), W = 1024, H = 512;
  const [c, g] = toile(W, H);
  const gr = g.createLinearGradient(0, 0, 0, H);
  const stops = neige
    ? [[0, '#27345a'], [0.28, '#46567f'], [0.42, '#7683a6'], [0.5, '#8d95b2'], [1, '#6a7694']]
    : [[0, '#5f7da6'], [0.25, '#93a6bd'], [0.4, '#d3bfa0'], [0.5, '#d8b98a'], [1, '#a08a6a']];
  for (const [k, v] of stops) gr.addColorStop(k, v);
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const n = neige ? [150, 160, 192] : [255, 226, 186];
  for (let i = 0; i < 110; i++) {
    const y = H * (0.1 + Math.pow(r(), 0.7) * 0.38), x = r() * W, w = 60 + r() * 240, h = 5 + r() * 15, a = 0.05 + r() * 0.13;
    const gg = g.createRadialGradient(x, y, 1, x, y, w);
    gg.addColorStop(0, `rgba(${n},${a})`); gg.addColorStop(1, `rgba(${n},0)`);
    g.fillStyle = gg; g.beginPath(); g.ellipse(x, y, w, h, 0, 0, 7); g.fill();
    if (x + w > W) { g.beginPath(); g.ellipse(x - W, y, w, h, 0, 0, 7); g.fill(); }
  }
  // le soleil est bas, à l'ouest-sud-ouest (u = 0.5 + atan2(z, x) / 2π)
  const sx = W * (0.5 + Math.atan2(0.42, -0.8) / (2 * Math.PI)), sy = H * 0.42;
  const so = g.createRadialGradient(sx, sy, 2, sx, sy, neige ? 150 : 260);
  if (neige) { so.addColorStop(0, 'rgba(226,170,160,0.55)'); so.addColorStop(1, 'rgba(200,150,170,0)'); }
  else { so.addColorStop(0, 'rgba(255,240,205,1)'); so.addColorStop(0.1, 'rgba(255,212,140,0.75)'); so.addColorStop(1, 'rgba(255,190,110,0)'); }
  g.fillStyle = so; g.fillRect(0, 0, W, H);
  const t = tex(c); t.mapping = THREE.EquirectangularReflectionMapping;
  return t;
}

// Branche de sapin vue de dessus : la tige part du bas (le tronc) vers le haut (la pointe)
export function brancheSapin(neige = false) {
  const r = rng(19), W = 256, H = 256;
  const [c, g] = toile(W, H);
  const aiguilles = (x, y, a, l, dens, k) => {
    for (let i = 0; i < dens; i++) {
      const u = i / dens, px = x + Math.cos(a) * l * u, py = y + Math.sin(a) * l * u;
      for (const s of [-1, 1]) {
        const b = a + s * (0.75 + r() * 0.35), q = (9 + r() * 7) * (1 - u * 0.4) * k;
        const v = 0.55 + r() * 0.55;
        g.strokeStyle = `rgb(${Math.round(48 * v)},${Math.round(80 * v)},${Math.round(46 * v)})`;
        g.lineWidth = 2.2;
        g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(b) * q, py + Math.sin(b) * q); g.stroke();
      }
    }
    g.strokeStyle = '#3a2a1a'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  };
  for (let k = 0; k < 11; k++) {
    const u = 0.06 + k * 0.083, y = H * (1 - u), l = (W * 0.5) * (1 - u * 0.86) * (0.85 + r() * 0.2);
    for (const s of [-1, 1]) aiguilles(W / 2, y, -Math.PI / 2 + s * (1.05 - u * 0.35), l, Math.round(l / 4.5), 1);
  }
  aiguilles(W / 2, H, -Math.PI / 2, H * 0.97, 60, 1);
  if (neige) {
    // la neige posée sur les aiguilles : des paquets blancs, surtout vers le bout des rameaux
    g.globalCompositeOperation = 'source-atop';
    for (let i = 0; i < 190; i++) {
      const x = r() * W, y = r() * H, q = 7 + r() * 17;
      const gr = g.createRadialGradient(x, y, 1, x, y, q), a = 0.55 + r() * 0.45;
      gr.addColorStop(0, `rgba(236,243,252,${a})`); gr.addColorStop(0.6, `rgba(224,233,247,${a * 0.75})`); gr.addColorStop(1, 'rgba(224,233,247,0)');
      g.fillStyle = gr; g.fillRect(x - q, y - q, 2 * q, 2 * q);
    }
    g.globalCompositeOperation = 'source-over';
  }
  return tex(c);
}

// Ramilles nues au bout des branches
export function ramilles(neige = false) {
  const r = rng(23), W = 256, H = 256;
  const [c, g] = toile(W, H);
  const pousse = (x, y, a, l, e) => {
    if (l < 9) return;
    const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l;
    g.strokeStyle = neige && r() < 0.5 ? '#c9d2e2' : ['#3c2e22', '#4a3a2c', '#33271d'][Math.floor(r() * 3)];
    g.lineWidth = e; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke();
    const n = 2 + (r() < 0.45 ? 1 : 0);
    for (let k = 0; k < n; k++) pousse(x2, y2, a + (r() - 0.5) * 1.25, l * (0.62 + r() * 0.24), Math.max(1.1, e * 0.66));
  };
  for (const a of [-0.45, 0, 0.4]) pousse(W / 2, H - 2, -Math.PI / 2 + a, 56, 5);
  return tex(c);
}

// Touffes : herbes sèches, ou fougères rousses
export function touffe(fougere = false, neige = false) {
  const r = rng(fougere ? 61 : 67), W = 256, H = 128;
  const [c, g] = toile(W, H);
  if (fougere) {
    for (let k = 0; k < 11; k++) {
      const s0 = (k - 5) / 5, L = 96 + r() * 26, v = 0.65 + r() * 0.45;
      for (let i = 2; i < 44; i++) {
        const u = i / 44, b = -Math.PI / 2 + s0 * (0.35 + 1.15 * u), x = W / 2 + s0 * 110 * u * (0.5 + 0.5 * u), y = H - L * Math.sin(u * 2.0) * (1 - 0.25 * Math.abs(s0));
        g.strokeStyle = neige && r() < 0.4 ? '#dfe7f2' : `rgb(${Math.round(136 * v)},${Math.round(92 * v)},${Math.round(54 * v)})`; g.lineWidth = 1.7;
        const q = 17 * Math.sin(Math.min(1, u * 1.5 + 0.15) * 1.57) * (1 - u * 0.85);
        for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(b + s * 1.25) * q, y + Math.sin(b + s * 1.25) * q); g.stroke(); }
      }
    }
  } else {
    for (let i = 0; i < 120; i++) {
      const x = W * (0.14 + r() * 0.72), l = 40 + r() * 74, b = (r() - 0.5) * 56, v = 0.6 + r() * 0.5;
      g.strokeStyle = neige && r() < 0.3 ? '#dfe7f2' : `rgb(${Math.round(156 * v)},${Math.round(136 * v)},${Math.round(80 * v)})`; g.lineWidth = 1.6 + r() * 1.4;
      g.beginPath(); g.moveTo(x, H); g.quadraticCurveTo(x + b * 0.2, H - l * 0.6, x + b, H - l); g.stroke();
    }
  }
  return tex(c);
}

// Écorce (gris-brun, sillons verticaux)
export function ecorce() {
  const r = rng(71), W = 128, H = 256;
  const [c, g] = toile(W, H);
  g.fillStyle = '#6a5a4a'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 260; i++) {
    const x = r() * W, y = r() * H, l = 12 + r() * 50, s = r() < 0.6;
    g.strokeStyle = s ? `rgba(30,22,16,${0.25 + r() * 0.4})` : `rgba(160,146,124,${0.15 + r() * 0.25})`; g.lineWidth = 1 + r() * 2.5;
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + (r() - 0.5) * 8, y + l / 2, x + (r() - 0.5) * 6, y + l); g.stroke();
  }
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(96,110,60,${0.08 + r() * 0.2})`; g.beginPath(); g.ellipse(r() * W, r() * H, 5 + r() * 14, 4 + r() * 12, 0, 0, 7); g.fill(); }
  return tex(c, [1, 1]);
}

// Torchis : enduit de terre et de chaux, craquelé, taché d'humidité vers le bas
export function torchis(base = [186, 160, 118], seed = 31, ombre = 1) {
  const r = rng(seed), W = 512, H = 512;
  const [c, g] = toile(W, H);
  g.fillStyle = `rgb(${base})`; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 240; i++) {
    const x = r() * W, y = r() * H, q = 14 + r() * 70, s = r() < 0.55;
    const gr = g.createRadialGradient(x, y, 1, x, y, q), a = (0.05 + r() * 0.13) * ombre;
    gr.addColorStop(0, s ? `rgba(70,48,26,${a})` : `rgba(255,236,200,${a})`); gr.addColorStop(1, s ? 'rgba(70,48,26,0)' : 'rgba(255,236,200,0)');
    g.fillStyle = gr; g.fillRect(x - q, y - q, 2 * q, 2 * q);
  }
  for (let i = 0; i < 700; i++) { g.strokeStyle = `rgba(${r() < 0.5 ? '120,90,50' : '226,200,150'},${0.15 + r() * 0.3})`; g.lineWidth = 1; const x = r() * W, y = r() * H, a = r() * 6.3, l = 5 + r() * 12; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  g.lineWidth = 1.3;
  for (let i = 0; i < 16; i++) {
    let x = r() * W, y = r() * H, a = r() * 6.3; g.strokeStyle = `rgba(46,30,16,${0.3 + r() * 0.3})`; g.beginPath(); g.moveTo(x, y);
    for (let k = 0; k < 12; k++) { a += (r() - 0.5) * 1.1; x += Math.cos(a) * 11; y += Math.sin(a) * 11; g.lineTo(x, y); } g.stroke();
  }
  return tex(c, [1, 1]);
}

// Chaume : paille grise et dorée, posée en lits
export function chaume() {
  const r = rng(37), W = 512, H = 512;
  const [c, g] = toile(W, H);
  g.fillStyle = '#5c4a30'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 6500; i++) {
    const x = r() * W, y = r() * H, l = 16 + r() * 44, v = 0.5 + r() * 0.65;
    g.strokeStyle = `rgba(${Math.round(168 * v)},${Math.round(138 * v)},${Math.round(88 * v)},0.8)`; g.lineWidth = 1 + r() * 1.4;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 8, y + l); g.stroke();
  }
  for (let y = 0; y < H; y += 128) { const gr = g.createLinearGradient(0, y, 0, y + 30); gr.addColorStop(0, 'rgba(20,12,4,0.55)'); gr.addColorStop(1, 'rgba(20,12,4,0)'); g.fillStyle = gr; g.fillRect(0, y, W, 30); }
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(86,100,48,${0.08 + r() * 0.16})`; g.beginPath(); g.ellipse(r() * W, r() * H, 10 + r() * 44, 6 + r() * 20, 0, 0, 7); g.fill(); }
  return tex(c, [1, 1]);
}

// Fenêtre éclairée de l'intérieur : petits carreaux, plomb, lueur chaude
export function fenetreChaude() {
  const r = rng(47), W = 256, H = 256;
  const [c, g] = toile(W, H);
  const gr = g.createRadialGradient(W * 0.5, H * 0.62, 8, W * 0.5, H * 0.55, W * 0.75);
  gr.addColorStop(0, '#ffe9a8'); gr.addColorStop(0.4, '#ffbc52'); gr.addColorStop(1, '#b8601a');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let j = 0; j < 6; j++) for (let i = 0; i < 5; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '90,40,8' : '255,240,190'},${r() * 0.24})`; g.fillRect(i * W / 5, j * H / 6, W / 5, H / 6); }
  // une silhouette attablée
  g.fillStyle = 'rgba(80,34,8,0.5)'; g.beginPath(); g.arc(W * 0.68, H * 0.6, 22, 0, 7); g.fill(); g.beginPath(); g.ellipse(W * 0.68, H * 0.96, 46, 62, 0, 0, 7); g.fill();
  g.strokeStyle = '#1c120a'; g.lineWidth = 6;
  for (let i = 0; i <= 5; i++) { g.beginPath(); g.moveTo(i * W / 5, 0); g.lineTo(i * W / 5, H); g.stroke(); }
  for (let j = 0; j <= 6; j++) { g.beginPath(); g.moveTo(0, j * H / 6); g.lineTo(W, j * H / 6); g.stroke(); }
  return tex(c);
}

// Enseigne de bois peint : une chope qui mousse
export function enseigne() {
  const r = rng(53), W = 384, H = 320;
  const [c, g] = toile(W, H);
  for (let k = 0; k < 4; k++) { const v = 0.85 + r() * 0.25; g.fillStyle = `rgb(${Math.round(98 * v)},${Math.round(64 * v)},${Math.round(34 * v)})`; g.fillRect(0, k * H / 4, W, H / 4); g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(0, k * H / 4, W, 3); }
  for (let i = 0; i < 160; i++) { g.strokeStyle = `rgba(20,10,0,${0.08 + r() * 0.15})`; const y = r() * H; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + (r() - 0.5) * 8); g.stroke(); }
  g.strokeStyle = '#c89b3c'; g.lineWidth = 10; g.strokeRect(14, 14, W - 28, H - 28);
  g.fillStyle = '#d9a441'; g.fillRect(140, 120, 92, 108); g.fillStyle = 'rgba(90,50,10,0.5)'; for (const x of [158, 186, 212]) g.fillRect(x, 124, 5, 100);
  g.strokeStyle = '#d9a441'; g.lineWidth = 15; g.beginPath(); g.arc(236, 172, 32, -1.3, 1.3); g.stroke();
  g.fillStyle = '#f4ead2'; for (const [x, y, q] of [[150, 112, 22], [178, 100, 26], [208, 106, 24], [228, 118, 16], [140, 128, 14]]) { g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); }
  g.font = `46px ${POLICE_TITRE}`; g.textAlign = 'center'; g.fillStyle = '#f0d48a'; g.strokeStyle = '#2a1608'; g.lineWidth = 6; g.strokeText('Taverne', W / 2, 282); g.fillText('Taverne', W / 2, 282);
  g.font = `10px ${POLICE_TITRE}`;
  return tex(c);
}

// Planche d'un poteau indicateur, avec une pointe
export function indicateur(texte, gauche = false) {
  const r = rng(texte.length * 7), W = 384, H = 96;
  const [c, g] = toile(W, H);
  g.beginPath();
  if (gauche) { g.moveTo(4, H / 2); g.lineTo(46, 6); g.lineTo(W - 4, 10); g.lineTo(W - 10, H - 8); g.lineTo(46, H - 6); }
  else { g.moveTo(W - 4, H / 2); g.lineTo(W - 46, 6); g.lineTo(4, 10); g.lineTo(10, H - 8); g.lineTo(W - 46, H - 6); }
  g.closePath(); g.fillStyle = '#8a6a46'; g.fill(); g.save(); g.clip();
  for (let i = 0; i < 70; i++) { g.strokeStyle = `rgba(40,22,8,${0.1 + r() * 0.25})`; const y = r() * H; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + (r() - 0.5) * 6); g.stroke(); }
  g.restore(); g.strokeStyle = '#4a3018'; g.lineWidth = 4; g.stroke();
  g.font = `46px ${POLICE_TITRE}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#2a1608'; g.fillText(texte, W / 2 + (gauche ? 14 : -14), H / 2 + 2);
  return tex(c);
}

// Rideau de forêt au loin (silhouettes mêlées), qui se perd dans la brume
export function rideau(neige = false) {
  const r = rng(59), W = 2048, H = 256;
  const [c, g] = toile(W, H);
  for (let plan = 0; plan < 3; plan++) {
    const coul = neige ? ['#8490ac', '#6a7794', '#53607c'][plan] : ['#b09a78', '#8d7c60', '#6b6049'][plan];
    g.fillStyle = coul; g.strokeStyle = coul;
    g.fillRect(0, H - 40 + plan * 8, W, 60);
    for (let i = 0; i < 150; i++) {
      const x = r() * W, h = (200 - plan * 34) * (0.6 + r() * 0.4), sapin = r() < 0.5;
      if (sapin) {
        const w = h * 0.2;
        for (let k = 0; k < 7; k++) { const u = k / 7; g.beginPath(); g.moveTo(x, H - h + h * u * 0.9 - 8); g.lineTo(x - w * (0.2 + u), H - h + h * (u + 0.2)); g.lineTo(x + w * (0.2 + u), H - h + h * (u + 0.2)); g.fill(); }
        g.fillRect(x - 2, H - h * 0.2, 4, h * 0.2);
      } else {
        const pousse = (px, py, a, l, e) => { if (l < 5) return; const qx = px + Math.cos(a) * l, qy = py + Math.sin(a) * l; g.lineWidth = e; g.beginPath(); g.moveTo(px, py); g.lineTo(qx, qy); g.stroke(); for (let k = 0; k < 2; k++) pousse(qx, qy, a + (r() - 0.5) * 1.2, l * 0.68, Math.max(0.8, e * 0.6)); };
        pousse(x, H, -Math.PI / 2, h * 0.36, 5);
      }
    }
  }
  const t = tex(c); t.wrapS = THREE.RepeatWrapping;
  return t;
}
