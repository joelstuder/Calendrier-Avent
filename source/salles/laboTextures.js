// Textures dessinées du laboratoire de Merlin : la fenêtre à losanges de plomb (jour verdâtre, feuillage derrière),
// les plaques de dissimulation (planches peintes de runes), la poudre qui les révèle, l'ombre « sans objet »,
// le dos des grimoires, l'étiquette des fioles.
import * as THREE from 'three';
import { rng } from '../textures.js';

function toile(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
function tex(c, rep = null) {
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
}

// Fenêtre de jour : losanges sertis de plomb, verre verdâtre et inégal, feuillage flou derrière, un coin de ciel pâle
export function fenetre() {
  const r = rng(91), W = 256, H = 320;
  const [c, g] = toile(W, H);
  const fond = g.createLinearGradient(0, 0, 0, H);
  fond.addColorStop(0, '#e8f0d8'); fond.addColorStop(0.45, '#b8d09a'); fond.addColorStop(1, '#7a9a5a');
  g.fillStyle = fond; g.fillRect(0, 0, W, H);
  // feuillage flou (un églantier, du lierre) derrière les carreaux
  for (let i = 0; i < 60; i++) {
    const x = r() * W, y = H * (0.25 + r() * 0.8), rr = 10 + r() * 34;
    const gr = g.createRadialGradient(x, y, 0, x, y, rr);
    const v = r() < 0.5 ? '70,104,46' : '108,138,70';
    gr.addColorStop(0, `rgba(${v},${0.35 + r() * 0.35})`); gr.addColorStop(1, `rgba(${v},0)`);
    g.fillStyle = gr; g.fillRect(x - rr, y - rr, 2 * rr, 2 * rr);
  }
  // le verre inégal : chaque losange un peu plus ou moins clair
  const pas = 32;
  for (let j = -1; j < H / pas * 2 + 2; j++) for (let i = -1; i < W / pas + 2; i++) {
    const cx = i * pas + (j % 2 ? pas / 2 : 0), cy = j * pas / 2;
    g.fillStyle = r() < 0.5 ? `rgba(255,255,230,${r() * 0.16})` : `rgba(40,60,20,${r() * 0.12})`;
    g.beginPath(); g.moveTo(cx, cy - pas / 2); g.lineTo(cx + pas / 2, cy); g.lineTo(cx, cy + pas / 2); g.lineTo(cx - pas / 2, cy); g.closePath(); g.fill();
  }
  // les plombs
  g.strokeStyle = '#1c1a16'; g.lineWidth = 3.2;
  for (let k = -H; k < W + H; k += pas) {
    g.beginPath(); g.moveTo(k, 0); g.lineTo(k + H, H); g.stroke();
    g.beginPath(); g.moveTo(k, 0); g.lineTo(k - H, H); g.stroke();
  }
  // la croisée de bois et le cadre
  g.fillStyle = '#2a2018'; g.fillRect(W / 2 - 6, 0, 12, H); g.fillRect(0, H * 0.48, W, 12);
  g.lineWidth = 14; g.strokeRect(0, 0, W, H);
  return tex(c);
}

// Une plaque de dissimulation, redevenue visible : planches grises assemblées, runes peintes en bleu pâle
export function plaque(seed = 5) {
  const r = rng(seed), W = 256, H = 288;
  const [c, g] = toile(W, H);
  const n = 4;
  for (let i = 0; i < n; i++) {
    const v = 120 + Math.floor(r() * 26);
    g.fillStyle = `rgb(${v},${v - 10},${v - 26})`; g.fillRect(i * W / n, 0, W / n, H);
    for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(50,36,22,${0.06 + r() * 0.1})`; g.fillRect(i * W / n + r() * W / n, 0, 1 + r() * 2, H); }
    g.fillStyle = 'rgba(30,20,12,0.6)'; g.fillRect(i * W / n, 0, 2, H);
  }
  // traverses clouées
  for (const y of [H * 0.12, H * 0.84]) {
    g.fillStyle = '#6a5a44'; g.fillRect(0, y, W, 20);
    g.fillStyle = 'rgba(20,14,8,0.5)'; g.fillRect(0, y + 18, W, 3);
    for (let i = 0; i < n; i++) { g.fillStyle = '#2a2622'; g.beginPath(); g.arc(i * W / n + W / n / 2, y + 10, 3.5, 0, 7); g.fill(); }
  }
  // runes
  g.strokeStyle = 'rgba(150,200,235,0.92)'; g.lineWidth = 4; g.lineCap = 'round';
  const rune = (x, y, s) => {
    g.beginPath(); g.moveTo(x, y - s); g.lineTo(x, y + s);
    const k = Math.floor(r() * 4);
    if (k === 0) { g.moveTo(x, y - s); g.lineTo(x + s * 0.7, y - s * 0.3); g.lineTo(x, y + s * 0.1); }
    if (k === 1) { g.moveTo(x - s * 0.6, y - s * 0.5); g.lineTo(x + s * 0.6, y + s * 0.2); }
    if (k === 2) { g.moveTo(x, y); g.lineTo(x + s * 0.6, y - s * 0.6); g.moveTo(x, y); g.lineTo(x - s * 0.6, y - s * 0.6); }
    if (k === 3) { g.moveTo(x, y - s * 0.2); g.lineTo(x + s * 0.6, y + s * 0.4); g.lineTo(x, y + s); }
    g.stroke();
  };
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) rune(40 + i * 58 + (r() - 0.5) * 8, 80 + j * 62, 16 + r() * 5);
  g.beginPath(); g.arc(W / 2, H / 2, 98, 0, 7); g.lineWidth = 2.5; g.strokeStyle = 'rgba(150,200,235,0.5)'; g.stroke();
  return tex(c);
}

// La poudre de révélation, déposée sur une plaque invisible : un voile blanc granuleux, plus épais sur les bords
export function poudre(seed = 13) {
  const r = rng(seed), W = 256, H = 256;
  const [c, g] = toile(W, H);
  g.fillStyle = 'rgba(236,234,228,0.22)'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(255,252,240,${0.2 + r() * 0.6})`; const s = 1 + r() * 2.2; g.fillRect(r() * W, r() * H, s, s); }
  const bord = 22;
  for (const [x, y, w, h] of [[0, 0, W, bord], [0, H - bord, W, bord], [0, 0, bord, H], [W - bord, 0, bord, H]]) { g.fillStyle = 'rgba(250,246,236,0.5)'; g.fillRect(x, y, w, h); }
  return tex(c);
}

// Ombre douce au sol (l'ombre de la plaque qui cache la case 19 : on la voit, pas la plaque)
export function ombre() {
  const W = 128, H = 128;
  const [c, g] = toile(W, H);
  g.filter = 'blur(9px)';
  g.fillStyle = 'rgba(0,0,0,0.85)'; g.fillRect(16, 16, W - 32, H - 32);
  return tex(c);
}

// Dos de grimoires (rangée de livres sur une étagère) : couleurs passées, nervures, titres effacés
export function grimoires(seed = 3) {
  const r = rng(seed), W = 512, H = 128;
  const [c, g] = toile(W, H);
  g.fillStyle = '#140e0a'; g.fillRect(0, 0, W, H);
  const teintes = [[92, 34, 26], [46, 58, 38], [70, 52, 34], [34, 40, 58], [100, 72, 40], [60, 30, 44], [120, 96, 64]];
  let x = 0;
  while (x < W) {
    const w = 14 + r() * 26, h = H * (0.62 + r() * 0.38), t = teintes[Math.floor(r() * teintes.length)], k = 0.75 + r() * 0.4;
    g.fillStyle = `rgb(${t.map((v) => Math.round(v * k)).join(',')})`; g.fillRect(x, H - h, w - 1.5, h);
    g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(x + w - 5, H - h, 3.5, h);
    g.fillStyle = 'rgba(200,170,100,0.45)';
    for (const y of [0.15, 0.3, 0.8]) g.fillRect(x + 2, H - h + h * y, w - 6, 2);
    if (r() < 0.5) { g.fillStyle = 'rgba(210,180,110,0.5)'; g.fillRect(x + w / 2 - 2, H - h + h * 0.42, 3, h * 0.25); }
    x += w;
  }
  return tex(c);
}

// Étiquette de fiole (écriture illisible)
export function etiquette(seed = 9) {
  const r = rng(seed), W = 64, H = 48;
  const [c, g] = toile(W, H);
  g.fillStyle = '#d8c69a'; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(60,30,20,0.85)'; g.lineWidth = 1.6;
  for (let l = 0; l < 3; l++) { g.beginPath(); let x = 6; g.moveTo(x, 12 + l * 12); while (x < W - 8) { x += 3 + r() * 4; g.lineTo(x, 12 + l * 12 + (r() - 0.5) * 5); } g.stroke(); }
  return tex(c);
}
