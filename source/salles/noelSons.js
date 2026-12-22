// Les sons du 24, fabriqués par le navigateur (aucun fichier) : cloche, coups sourds, baliste, feu d'artifice, plumes,
// et « Noël nouvelet », un air traditionnel français (XVe siècle, domaine public), à la harpe et aux clochettes.
// Chaque fonction renvoie (ctx, sortie, t0) => … à donner à moteur.synthe().
let bruitTampon = null, salleTampon = null;
function bruit(ctx) {
  if (bruitTampon?.sampleRate === ctx.sampleRate) return bruitTampon;
  const n = ctx.sampleRate * 2, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  return (bruitTampon = b);
}
// un peu d'écho de cour de château
function echo(ctx, sortie, dose = 0.25) {
  if (salleTampon?.sampleRate !== ctx.sampleRate) {
    const n = Math.round(ctx.sampleRate * 1.9), b = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.6); }
    salleTampon = b;
  }
  const e = ctx.createGain(), v = ctx.createConvolver(), g = ctx.createGain();
  v.buffer = salleTampon; g.gain.value = dose; e.connect(sortie); e.connect(v); v.connect(g); g.connect(sortie);
  return e;
}
function note(ctx, s, t, f, d, v, type = 'sine', attaque = 0.004) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + attaque); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g); g.connect(s); o.start(t); o.stop(t + d + 0.05);
  return o;
}
function souffle(ctx, s, t, d, v, f0, f1, type = 'lowpass', q = 0.7, attaque = 0.005) {
  const b = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  b.buffer = bruit(ctx); b.loop = true; f.type = type; f.Q.value = q;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + d);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + attaque); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  b.connect(f); f.connect(g); g.connect(s); b.start(t, Math.random()); b.stop(t + d + 0.05);
}

// la case qui résiste
export const coupSourd = (n = 3, pas = 0.55) => (ctx, s, t0) => {
  for (let i = 0; i < n; i++) { const t = t0 + i * pas, o = note(ctx, s, t, 120, 0.28, 0.5); o.frequency.exponentialRampToValueAtTime(52, t + 0.2); souffle(ctx, s, t, 0.12, 0.25, 900, 200); }
};
// la cloche de la chapelle
export const cloche = (coups = 5, pas = 1.3) => (ctx, s, t0) => {
  const e = echo(ctx, s, 0.35);
  for (let i = 0; i < coups; i++) {
    const t = t0 + i * pas, v = 0.16 * (i % 2 ? 0.8 : 1);
    for (const [r, k, d] of [[0.5, 0.7, 4.5], [1, 1, 3.6], [1.19, 0.55, 2.8], [1.5, 0.35, 2.2], [2, 0.6, 2.0], [2.74, 0.3, 1.2], [4.1, 0.18, 0.7]]) note(ctx, e, t, 392 * r, d, v * k);
    souffle(ctx, e, t, 0.05, 0.12, 5200, 2600, 'bandpass', 1.5);
  }
};
// la baliste : le treuil qui grince, puis le tir (à l'instant « tir »)
export const baliste = (tir = 2) => (ctx, s, t0) => {
  for (let k = 0; k < tir / 0.22 - 1; k++) { const t = t0 + k * 0.22; note(ctx, s, t, 210 + k * 9, 0.09, 0.09, 'sawtooth'); souffle(ctx, s, t, 0.05, 0.14, 1800, 900, 'bandpass', 3); }
  const t = t0 + tir, o = note(ctx, s, t, 170, 0.5, 0.7, 'triangle'); o.frequency.exponentialRampToValueAtTime(42, t + 0.35);
  souffle(ctx, s, t, 0.16, 0.6, 2600, 300);
  souffle(ctx, s, t + 0.05, 1.7, 0.2, 700, 3800, 'bandpass', 2.2, 0.25);
};
// une fusée qui éclate, plus ou moins loin
export const eclat = (force = 1, crepite = true) => (ctx, s, t0) => {
  const e = echo(ctx, s, 0.3), o = note(ctx, e, t0, 84, 1.1, 0.55 * force); o.frequency.exponentialRampToValueAtTime(30, t0 + 0.7);
  souffle(ctx, e, t0, 1.3, 0.5 * force, 1500, 90);
  if (crepite) for (let i = 0; i < 26; i++) souffle(ctx, s, t0 + 0.35 + Math.pow(Math.random(), 0.8) * 1.3, 0.025, 0.09 * force * Math.random(), 5200, 3000, 'highpass');
};
// un éternuement magique : « pouf »
export const pouf = () => (ctx, s, t0) => { souffle(ctx, s, t0, 0.5, 0.4, 2400, 160); for (let i = 0; i < 7; i++) note(ctx, s, t0 + 0.05 + i * 0.055, 880 * Math.pow(2, i / 6), 0.35, 0.035); };
// les volets de la case qui s'ouvrent : une volée de clochettes
export const volets = () => (ctx, s, t0) => { const e = echo(ctx, s, 0.45); [0, 5, 7, 12, 17, 19, 24].forEach((n, i) => { const f = 587.33 * Math.pow(2, n / 12); note(ctx, e, t0 + i * 0.075, f, 1.9, 0.07); note(ctx, e, t0 + i * 0.075, f * 2.76, 0.6, 0.02); }); };
// les poules affolées
export const caquets = (d = 3.2) => (ctx, s, t0) => {
  for (let t = 0; t < d; t += 0.09 + Math.random() * 0.12) {
    const f = 520 + Math.random() * 420, o = note(ctx, s, t0 + t, f, 0.11, 0.055, 'sawtooth', 0.01); o.frequency.exponentialRampToValueAtTime(f * (Math.random() < 0.3 ? 1.6 : 0.7), t0 + t + 0.1);
    if (Math.random() < 0.6) souffle(ctx, s, t0 + t, 0.08, 0.05, 1400, 700, 'bandpass', 1);
  }
};
// la porte qui grince et la herse
export const grincement = () => (ctx, s, t0) => { for (let k = 0; k < 11; k++) { const o = note(ctx, s, t0 + k * 0.16, 90 + 14 * Math.sin(k * 1.7), 0.17, 0.09, 'sawtooth', 0.03); o.frequency.linearRampToValueAtTime(120 + k * 3, t0 + k * 0.16 + 0.14); souffle(ctx, s, t0 + k * 0.16, 0.06, 0.09, 2200, 1500, 'bandpass', 5); } };

// ── « Noël nouvelet » : demi-tons depuis la tonique (mode de ré), durée en temps ──
const A = [[0, .5], [7, .5], [9, .5], [5, .5], [7, 1], [3, 1], [5, .5], [5, .25], [7, .25], [3, .5], [2, .5], [0, 2]];
const B = [[3, 1], [2, .5], [0, .5], [2, 1.5], [2, .5], [3, .5], [3, .5], [2, .5], [0, .5], [2, 2], [3, 1], [2, .5], [0, .5], [2, 1.5], [-5, .5], [3, .5], [3, .5], [2, .5], [0, .5], [2, 2]];
const AIR = [...A, ...A, ...B, ...A];
const ACCORDS = [...'iIfi', ...'iIfi', ...'iviviviv', ...'iIfi'];          // un accord par mesure de deux temps
const NOTES = { i: [-12, -5, 0, 3], I: [-9, -5, -2, 3], f: [-7, -3, 0, 5], v: [-14, -7, -2, 2] };
export const DUREE_AIR = (temps = 0.7) => 40 * temps;
export const noelNouvelet = ({ temps = 0.7, tours = 2, plein = false, volume = 1 } = {}) => (ctx, s, t0) => {
  const e = echo(ctx, s, 0.4), T = 293.66, h = (n) => T * Math.pow(2, n / 12);
  const harpe = (t, n, v, d = 1.9) => { note(ctx, e, t, h(n), d, v * volume, 'triangle'); note(ctx, e, t, h(n) * 2, d * 0.5, v * 0.3 * volume); };
  const clochette = (t, n, v) => { note(ctx, e, t, h(n + 12), 1.5, v * volume); note(ctx, e, t, h(n + 12) * 2.76, 0.6, v * 0.35 * volume); };
  for (let k = 0; k < tours; k++) {
    const d0 = t0 + k * 40 * temps, riche = plein || k > 0;
    let t = d0;
    for (const [n, d] of AIR) { harpe(t, n, 0.13); if (riche) clochette(t, n, 0.05); t += d * temps; }
    ACCORDS.forEach((a, m) => {
      const N = NOTES[a];
      for (let q = 0; q < 4; q++) harpe(d0 + (m * 2 + q * 0.5) * temps, N[riche ? [0, 2, 1, 3][q] : [0, 1, 2, 1][q]], q ? 0.045 : 0.075, 1.4);
      if (riche && m % 2 === 0) note(ctx, e, d0 + m * 2 * temps, h(N[0]) / 2, 4 * temps, 0.09 * volume, 'sine', 0.12);
    });
  }
};
