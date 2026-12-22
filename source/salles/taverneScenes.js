// Les personnages et les scènes de la taverne (personnages originaux ; c'est l'extrait sonore, fourni par Joel, qui fait
// le personnage). Perceval et Karadoc sont ici du 20 au 23, toujours à la même table, assis l'un en face de l'autre :
// Perceval (mince, en bleu, cheveux gris mi-longs) sur le banc du fond, Karadoc (corpulent, en rouge, coupe au bol brun foncé)
// sur le banc côté porte.
//  20 : il chante (« Sloubi 1, Sloubi 2… ») ; quand on repasse après l'épisode, il n'a pas fini. Case libre.
//  21 : les poulets — la case ne s'ouvre pas, le tavernier vient nous dire de consommer ; il faut aller commander.
//  22 : le bonneteau — un tricheur bloque la case ; trois manches perdues, puis Perceval vient s'asseoir… et montre la bonne coupe.
//  23 : le cul de chouette — le tavernier, Karadoc et Perceval s'assoient avec nous ; on lance les dés trois fois, puis il faut le dire.
//  24 : fermé, tabourets sur les tables ; quand on veut sortir, le tavernier rentre couvert de neige.
// Chaque scène vaut pour son jour ; une fois faite, la case reste libre jusqu'au rechargement de la page.
// Tant que les sons (medias/taverne-*.mp3) manquent, les scènes se jouent sans eux.
import * as THREE from 'three';
import * as P from './tavernePlan.js';
import * as O from './taverneObjets.js';
import { Fusion } from './fusion.js';
import { creerFigurant } from './figurants.js';
import { acteur, cap, angleVers, lisse, GROS, MAIGRE } from './courScenes.js';
import { creerContour } from './contour.js';
import { creerFlocons } from './neige.js';
import { fondre, grandeFetarde, petitFetard } from './troupe.js';
import { creerFlamme } from '../elements.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const PI = Math.PI;
const son = (n) => `medias/taverne-${n}.mp3`;
// Un fichier par réplique (voir taverne-plan.md) ; duree : durée (s) du geste tant que le son n'est pas fourni
export const REPLIQUES = {
  sloubi1: { url: son('sloubi-1'), duree: 5.3 }, sloubi2: { url: son('sloubi-2'), duree: 5.4 },
  duo21: { url: son('duo-21'), duree: 29.8 }, duo22: { url: son('duo-22'), duree: 18.1 }, duo23: { url: son('duo-23'), duree: 12.9 },   // sirop, bocal à anchois, échelle
  accueil: { url: son('accueil'), duree: 2.5 },
  poulets1: { url: son('poulets-1'), duree: 4.3 }, poulets2: { url: son('poulets-2'), duree: 6.9 },   // poulets-2 : nous, Karadoc et le tavernier
  celle: { url: son('bonneteau-celle'), duree: 1.84 }, taupe: { url: son('bonneteau-taupe'), duree: 2.12 }, autre: { url: son('bonneteau-autre'), duree: 4.7 },   // 22 : fin du bonneteau
  chouette1: { url: son('chouette-1'), duree: 11.3 }, chouette2: { url: son('chouette-2'), duree: 4.4 }, chouette3: { url: son('chouette-3'), duree: 2 },   // 23 : le tavernier propose, « Vous dites pas… ? », puis nous
  champion: { url: son('champion'), duree: 27.6 }, neige: { url: son('neige'), duree: 5.2 }
};
// Perceval et Karadoc à la taverne (les deux gaillards de la cour gardent leur allure)
export const PERCEVAL = { ...MAIGRE, vetement: 0x34507e, jambe: 0x4a3e32, cheveux: 0x707176, coiffe: 'raide', longueur: 0.66 };
export const KARADOC = { ...GROS, vetement: 0x962a22, jambe: 0x3e3026, cheveux: 0x231812, coiffe: 'bol', carrure: 1.24, ventre: 0.34, longueur: 0.66 };
// leurs places, de part et d'autre de la table, vers le passage (on les voit de profil en passant)
const SIEGE_P = { x: P.TABLE_DUO.x - 0.4, z: P.TABLE_DUO.z - 0.82 };       // banc du fond, face à la porte
const SIEGE_K = { x: P.TABLE_DUO.x - 0.4, z: P.TABLE_DUO.z + 0.8 };        // banc côté porte
const faites = new Set();              // jours dont la scène a été jouée depuis le chargement de la page
const dites = new Set();               // répliques de la table des chevaliers déjà entendues

// ── Gestes : (f, t, k, p) mêle une pose aux bras et au buste, avec la force k ──
const mele = (o, axe, v, k) => { o.rotation[axe] += (v - o.rotation[axe]) * k; };
const bras = (f, s, ex, cx, k, ez = null) => { const b = f.bras[s]; mele(b.epaule, 'x', ex, k); mele(b.coude, 'x', cx, k); if (ez !== null) mele(b.epaule, 'z', ez, k); };
export const GESTES = {
  table(f, t, k) { for (const s of [-1, 1]) bras(f, s, 0.55, 1.0, k, s * 0.02); mele(f.haut, 'x', -0.1, k); },
  boire(f, t, k, p) { const c = (t + p.f.phase * 3) % 9, q = c < 2.6 ? Math.sin((c / 2.6) * PI) : 0; bras(f, 1, 0.5 + q * 0.6, 1.05 + q * 1.15, k); mele(f.tete, 'x', 0.22 * q, k); },
  essuyer(f, t, k) { bras(f, 1, 0.5, 1.55 + 0.12 * Math.sin(t * 6), k, -0.32 + 0.1 * Math.cos(t * 6)); bras(f, -1, 0.45, 1.5, k, 0.3); mele(f.tete, 'x', -0.12, k * 0.6); },
  signe(f, t, k) { bras(f, 1, 2.75, 0.35, k, 0.25 + 0.4 * Math.sin(t * 7)); },
  montrer(f, t, k, p) { bras(f, 1, p.montreX ?? 1.25, 0.08, k, p.montreZ ?? 0); mele(f.haut, 'x', -0.22, k); },
  doigt(f, t, k) { bras(f, 1, 1.5 + 0.08 * Math.sin(t * 9), 1.5, k, 0.1); mele(f.haut, 'x', -0.12, k); f.haut.rotation.z += 0.05 * Math.sin(t * 8) * k; },
  chanter(f, t, k) { f.haut.rotation.z += 0.09 * Math.sin(t * 3.6) * k; bras(f, 1, 1.0 + 0.3 * Math.sin(t * 7.2), 1.25, k, 0.15); mele(f.tete, 'x', 0.14, k); f.tete.rotation.z += 0.1 * Math.sin(t * 3.6 + 0.5) * k; },
  expliquer(f, t, k) { bras(f, 1, 0.95 + 0.22 * Math.sin(t * 4.1), 1.25 + 0.3 * Math.sin(t * 5.3), k, 0.1 + 0.15 * Math.sin(t * 2.7)); bras(f, -1, 0.75 + 0.15 * Math.sin(t * 3.3 + 1), 1.2, k * 0.8); mele(f.haut, 'x', -0.12, k * 0.6); },
  inviter(f, t, k) { bras(f, 1, 1.0, 0.75 + 0.45 * Math.sin(t * 5.5), k, 0.05); mele(f.haut, 'x', -0.14, k); },
  melanger(f, t, k, p) { const a = p.rythme ?? 8; bras(f, 1, 0.72 + 0.06 * Math.sin(t * a * 1.3), 0.75, k, -0.16 + 0.17 * Math.sin(t * a)); bras(f, -1, 0.72 + 0.06 * Math.cos(t * a), 0.75, k, 0.16 + 0.17 * Math.sin(t * a + 0.6)); mele(f.haut, 'x', -0.24, k); },
  rire(f, t, k) { f.haut.rotation.x += (0.12 + 0.05 * Math.sin(t * 19)) * k; f.haut.position.y = 0.012 * Math.sin(t * 19) * k; mele(f.tete, 'x', 0.2, k); },
  hourra(f, t, k) { for (const s of [-1, 1]) bras(f, s, 2.75 + 0.2 * Math.sin(t * 10 + s), 0.25, k, s * 0.35); },
  porteVoix(f, t, k) { for (const s of [-1, 1]) bras(f, s, 1.35, 2.15, k, -s * 0.28); mele(f.haut, 'x', 0.1, k); },
  hanches(f, t, k) { for (const s of [-1, 1]) bras(f, s, -0.25, 1.2, k, s * 0.62); },
  frisson(f, t, k) { bras(f, 1, 0.6, 2.0 + 0.1 * Math.sin(t * 17), k, -0.38); bras(f, -1, 0.75, 1.35 + 0.05 * Math.sin(t * 19), k, 0.05); f.haut.rotation.z += 0.025 * Math.sin(t * 41) * k; mele(f.haut, 'x', -0.14, k); },
  poignard(f, t, k, p) { const c = p.coup ?? 0; bras(f, 1, 2.9 - 1.9 * c, 0.6 - 0.35 * c, k, 0.05); mele(f.haut, 'x', 0.1 - 0.42 * c, k); },
  // soulever le drap de la cage, de la main gauche (côté cage) ; p.montreX : hauteur du bras
  drap(f, t, k, p) { bras(f, -1, p.montreX ?? 1, 0.12, k, -0.15); mele(f.haut, 'x', -0.12, k); },
  // le Sloubi : il tape dans ses mains en rythme, se dandine, puis lève les bras et les agite, et recommence
  sloubi(f, t, k) {
    const b = t * 2.3, c = b % 8, w = Math.min(1, Math.max(0, (c - 5) * 2.5)) - Math.min(1, Math.max(0, (c - 7.6) * 2.5));
    const o = 0.5 + 0.5 * Math.cos(2 * PI * b);                     // 0 : mains jointes (clap), 1 : écartées
    for (const s of [-1, 1]) {
      const ex = 1.2 + (2.65 - 1.2) * w + 0.08 * Math.sin(2 * PI * b), cx = 1.45 + (0.35 - 1.45) * w;
      const ez = s * ((-0.2 + 0.5 * o) * (1 - w) + (0.32 + 0.22 * Math.sin(2 * PI * b + s)) * w);
      bras(f, s, ex, cx, k, ez);
    }
    f.haut.rotation.z += 0.13 * Math.sin(PI * b) * k; f.haut.rotation.x += (0.05 * Math.abs(Math.sin(2 * PI * b)) - 0.04) * k;
    f.haut.position.y += 0.012 * Math.abs(Math.sin(2 * PI * b)) * k;
    f.tete.rotation.z += 0.16 * Math.sin(PI * b + 0.6) * k; f.tete.rotation.x += 0.1 * Math.abs(Math.sin(2 * PI * b)) * k;
  },
  // l'autre suit le rythme de la tête et des épaules
  rythme(f, t, k) { const b = t * 2.3; f.tete.rotation.x += 0.09 * Math.abs(Math.sin(2 * PI * b)) * k; f.haut.rotation.z += 0.05 * Math.sin(PI * b) * k; },
  non(f, t, k) { f.tete.rotation.y += 0.35 * Math.sin(t * 8) * k; },
  // accoudé au comptoir, le dos contre le bois : p.accoude = côté du coude posé ; l'autre main tient la chope, on boit, on rit
  accoude(f, t, k, p) {
    const c = (t + f.phase * 2.3) % 10, q = c < 2.8 ? Math.sin((c / 2.8) * PI) : 0, r = c > 5 && c < 7.4 ? Math.sin(((c - 5) / 2.4) * PI) : 0, s = p.accoude;
    if (p.caisse) f.corps.position.y += p.caisse * k;
    bras(f, s, -0.62, 1.75, k, s * 0.42); bras(f, -s, 0.5 + q * 0.6, 1.2 + q * 1.0, k, -s * 0.04);
    mele(f.haut, 'x', 0.1 + 0.05 * r, k); f.haut.rotation.z += s * -0.07 * k + 0.03 * r * Math.sin(t * 17) * k; mele(f.tete, 'x', 0.2 * q + 0.16 * r, k);
    f.jambes[s > 0 ? 0 : 1].hanche.rotation.x = 0.22 * k; f.jambes[s > 0 ? 0 : 1].genou.rotation.x = -0.35 * k;
    if (f.bouche) f.bouche.scale.set(1 + 0.2 * r, 0.25 + 0.9 * r * (0.7 + 0.3 * Math.sin(t * 17)), 0.45);
  },
  // hausser les épaules, mains ouvertes (le tavernier, pris la main dans le sac)
  epaules(f, t, k) { for (const s of [-1, 1]) bras(f, s, 0.4, 1.5, k, s * 0.55); f.haut.position.y += 0.025 * k; mele(f.tete, 'z', 0.14, k); mele(f.tete, 'x', 0.1, k); },
  // lever la main gauche (« pareil ! »), l'autre tient sa chope
  main(f, t, k) { bras(f, -1, 2.65 + 0.06 * Math.sin(t * 6), 0.35, k, -0.18); mele(f.tete, 'x', -0.06, k); }
};

export function creerPerso(add, { humeur = -0.45, figurant = null, ...options }, { x, z, ry, assis = 0, gestes = [] }) {
  const f = figurant || creerFigurant({ humeur, ...options }), a = acteur(f, x, z, ry);
  add(f.groupe);
  const p = {
    f, a, ry, assis, assisCible: assis, g: {}, gk: {}, regard: null, parleFin: -1, crie: false, maison: { x, z, ry, assis },
    geste(nom, oui = true) { p.g[nom] = oui ? 1 : 0; return p; },
    seuls(...noms) { for (const n of Object.keys(p.g)) p.g[n] = 0; for (const n of noms) p.g[n] = 1; },
    marcher(pts, v = 1.7, fin = null) { p.assisCible = 0; a.suivre(pts.map(([x, z]) => ({ x, z })), v, fin); },
    get marche() { return !!a.chemin; },
    get parle() { return p.parleFin > 0; },
    animer(t, dt) {
      f.neutre(); f.haut.position.y = 0;
      const m = a.avancer(dt);
      p.assis += ((m ? 0 : p.assisCible) - p.assis) * Math.min(1, dt * (m ? 12 : 5));
      if (m) f.pas(a.ph, 1); else a.ry = angleVers(a.ry, p.ry, Math.min(1, dt * 6));
      const k = p.assis;
      if (k > 0.001) { for (const j of f.jambes) { j.hanche.rotation.x = 1.5 * k; j.hanche.rotation.y = -j.s * 0.12 * k; j.genou.rotation.x = -1.5 * k; } f.corps.position.y = -0.385 * k; }
      for (const n of Object.keys(p.g)) { p.gk[n] = (p.gk[n] ?? p.g[n]) + (p.g[n] - (p.gk[n] ?? p.g[n])) * Math.min(1, dt * 7); if (p.gk[n] > 0.004 && !(m && n === 'table')) GESTES[n](f, t, p.gk[n] * (m ? 0.8 : 1), p); }
      // la tête se tourne vers ce qu'il regarde
      const r = typeof p.regard === 'function' ? p.regard() : p.regard;
      let yaw = 0.16 * Math.sin(t * 0.37 + f.phase * 2);
      if (r) { let d = cap(r.x - a.x, r.z - a.z) - a.ry; d = ((d + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI; yaw = Math.max(-1.15, Math.min(1.15, d)); }
      p.yaw = (p.yaw ?? 0) + (yaw - (p.yaw ?? 0)) * Math.min(1, dt * 5); f.tete.rotation.y += p.yaw;
      if (p.parleFin > 0) { if (t > p.parleFin) p.parleFin = -1; else if (p.crie) f.crier(t); else f.parler(t); }
      f.repos(t); a.placer();
    }
  };
  for (const n of gestes) { p.g[n] = 1; p.gk[n] = 1; }
  return p;
}

// Grosses moustaches en guidon de vélo, posées sur la tête d'après la bouche b (perles de poil le long d'une courbe,
// épaisses au milieu, fines et relevées aux pointes) ; un seul objet
function bacchantes(b, couleur) {
  const geos = [];
  for (const s of [-1, 1]) {
    const c = new THREE.CatmullRomCurve3([[0, 0.016, -0.016], [0.026, 0.011, -0.012], [0.052, -0.003, 0.006], [0.074, -0.006, 0.02], [0.09, 0.008, 0.03], [0.094, 0.027, 0.033], [0.084, 0.04, 0.03]]
      .map(([x, y, z]) => new THREE.Vector3(b.x + s * x, b.y + y, b.z + z)));
    for (let k = 0; k <= 48; k++) {
      const u = k / 48, p = c.getPoint(u), r = 0.021 - 0.0155 * u;
      const g = new THREE.SphereGeometry(r, 10, 7); g.scale(1.2, 0.85, 0.9); g.translate(p.x, p.y, p.z); geos.push(g);
    }
  }
  const m = new THREE.Mesh(mergeGeometries(geos), new THREE.MeshStandardMaterial({ color: couleur, roughness: 1 }));
  m.castShadow = true; return m;
}

export function construireScenes({ add, moteur, jour, M, cases, flammes, volet, lumCuisine }) {
  const visiteur = () => moteur?.visiteur?.() || { x: 0, z: 4, yaw: 0 };
  const occupe = () => !!moteur?.occupe?.();
  const ouvert = jour >= 20 && jour < 24;
  const message = (m) => moteur?.toast?.(m, { bas: true });
  const persos = [], anim = [], contours = [];
  let T = 0, DT = 0, eclairage = 1, eclairageCible = 1;
  const self = { porte: null, get eclairage() { return eclairage; } };

  // ── Déroulé : une scène est un générateur ; yield n : attendre n secondes ; yield fonction : attendre qu'elle dise vrai ──
  const pistes = [];
  let principale = null;
  function lancer(gen, enFond = false) { const q = { g: gen, att: null }; pistes.push(q); if (!enFond) principale = q; return q; }
  function avancerPistes() {
    for (const q of [...pistes]) {
      for (let n = 0; n < 50; n++) {
        if (typeof q.att === 'number') { q.att -= n ? 0 : DT; if (q.att > 0) break; } else if (typeof q.att === 'function' && !q.att()) break;
        let r; try { r = q.g.next(); } catch (e) { console.error(e); moteur?.bloquer?.(false); r = { done: true }; }
        if (r.done) { pistes.splice(pistes.indexOf(q), 1); if (principale === q) principale = null; break; }
        q.att = r.value ?? 0;
      }
    }
  }
  // faire dire une réplique ; renvoie de quoi attendre la fin
  function dire(p, cle, { crie = false } = {}) {
    const R = REPLIQUES[cle]; p.parleFin = T + R.duree; p.crie = crie;
    Promise.resolve(moteur?.jouer?.(R.url)).then((d) => { if (d > 0) p.parleFin = T + d; });
    return () => p.parleFin < 0;
  }
  let arrive = true;
  const placer = (a, h) => { arrive = false; moteur?.hauteur?.(h); moteur?.placer?.(a, () => { arrive = true; }, 0.7); return () => arrive; };
  const bloquer = (oui) => moteur?.bloquer?.(oui);
  const vers = (a, b) => Math.atan2(-(b.x - a.x), -(b.z - a.z));
  const contour = (g, o) => { const c = creerContour(g, o); contours.push(c); return c; };
  const perso = (...a) => { const p = creerPerso(add, ...a); persos.push(p); return p; };
  const zone = (l, h, p, x, y, z, toucher) => { const m = new THREE.Mesh(new THREE.BoxGeometry(l, h, p), new THREE.MeshBasicMaterial()); m.visible = false; m.position.set(x, y, z); m.userData.action = { type: 'objet', toucher }; add(m); return m; };
  const touchable = (g, toucher) => g.traverse((o) => { if (o.isMesh && !o.userData.sansContour) o.userData.action = { type: 'objet', toucher }; });
  const enMainLibre = (faire) => { const F = new Fusion(), g = new THREE.Group(); faire(F); F.vers(g); g.rotation.x = -PI / 2; g.position.set(0, -0.02, -0.02); return g; };
  const enMain = (f, s, faire) => { const F = new Fusion(), g = new THREE.Group(); faire(F); F.vers(g); g.rotation.x = -PI / 2; g.position.set(0, -0.02, -0.02); f.bras[s].main.add(g); return g; };

  // ── Le tavernier (original) : tignasse et barbe châtain roux, tablier de cuir ──
  const C = P.COMPTOIR, DERRIERE = { x: -4.72, z: 0.35 };
  const tavernier = perso({ vetement: 0x7c4a30, jambe: 0x3c3026, peau: 0xdba888, cheveux: 0x4a2210, coiffe: 'hirsute', barbe: 'courte', carrure: 1.16, ventre: 0.26, taille: 1.03, tablier: true, manche: 0.25, longueur: 0.6, phase: 1.1 },
    { x: DERRIERE.x, z: DERRIERE.z, ry: cap(1, 0), gestes: ['essuyer'] });
  const gobeletEssuye = enMain(tavernier.f, -1, (F) => O.gobelet(F, M, 0, -0.05, 0, 1.15));
  const torchon = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), M.linge); torchon.scale.set(1.1, 1.3, 0.7); tavernier.f.bras[1].main.add(torchon);
  const cTavernier = contour(tavernier.f.groupe);
  const retourComptoir = (v = 1.7) => tavernier.marcher([[-4.72, -2.9], [DERRIERE.x, DERRIERE.z]], v, () => { tavernier.ry = cap(1, 0); tavernier.geste('essuyer'); });

  // ── La table des chevaliers ──
  const D = P.TABLE_DUO;
  let perceval = null, karadoc = null, chopeK = null, duoDit = false, tDuo = -99, parti = false;   // parti : on s'est éloigné de leur table depuis la dernière réplique
  if (ouvert) {
    perceval = perso(PERCEVAL, { ...SIEGE_P, ry: PI, assis: 1, gestes: ['table'] });
    karadoc = perso(KARADOC, { ...SIEGE_K, ry: 0, assis: 1, gestes: ['table', 'boire'] });
    chopeK = enMain(karadoc.f, 1, (F) => O.chope(F, M, 0, -0.06, 0, 1.1, 0));
    perceval.regard = () => (karadoc.parle ? karadoc.a : null);
    karadoc.regard = () => (perceval.parle ? perceval.a : null);
    // d'autres clients (originaux), selon les jours
    const J = P.TABLE_COIN, F2 = P.TABLE_FOND;
    const b1 = perso({ vetement: 0x5a4a52, jambe: 0x3a342c, peau: 0xc99472, cheveux: 0x2a1c14, coiffe: 'coif', carrure: 1.05, longueur: 0.66, phase: 2.2 }, { x: J.x - 0.1, z: J.z - 0.62, ry: PI, assis: 1, gestes: ['table', 'boire'] });
    const b2 = perso({ vetement: 0x46584e, jambe: 0x3a342c, peau: 0xd8a98a, cheveux: 0x8a8278, coiffe: 'grisonnant', barbe: 'chaume', longueur: 0.66, phase: 0.3 }, { x: J.x + 0.82, z: J.z, ry: cap(-1, 0), assis: 1, gestes: ['table'] });
    enMain(b1.f, 1, (F) => O.gobelet(F, M, 0, -0.05, 0, 1.1)); b1.regard = () => b2.a; b2.regard = () => b1.a;
    if (jour !== 22) {
      const b3 = perso({ vetement: 0x6a5a34, jambe: 0x40382c, peau: 0xd2a07e, cheveux: 0x6a4020, coiffe: 'paille', longueur: 0.66, phase: 3.1 }, { x: F2.x - 1.15, z: F2.z, ry: cap(1, 0), assis: 1, gestes: ['table', 'boire'] });
      const b4 = perso({ vetement: 0x5c3434, jambe: 0x3a342c, peau: 0xc08a68, cheveux: 0x1e1610, coiffe: 'hirsute', barbe: 'courte', carrure: 1.12, longueur: 0.66, phase: 4.4 }, { x: F2.x + 1.15, z: F2.z, ry: cap(-1, 0), assis: 1, gestes: ['table'] });
      enMain(b3.f, 1, (F) => O.chope(F, M, 0, -0.06, 0, 1.1, 0)); b3.regard = () => b4.a; b4.regard = () => b3.a;
    }
  }
  // ── Le 23 : dame Godaille et Tonnelet, accoudés au comptoir (personnages originaux) ; on les retrouve le 24 dans la cour ──
  if (jour === 23) {
    const B = P.BAR, H = 0.32, caisse = new Fusion();
    for (const [f, z, ry, s, options] of [[grandeFetarde(), B.zGrande, cap(1, 0.12), 1, {}], [petitFetard(), B.zPetit, cap(1, 0.5), 1, { caisse: H }]]) {
      f.bras[-s].main.add(enMainLibre((F) => O.chope(F, M, 0, -0.06, 0, 1.15, 0)));
      fondre(f, { neige: false });
      const p = creerPerso(add, { figurant: f }, { x: B.x, z, ry, gestes: ['accoude'] }); persos.push(p); Object.assign(p, { accoude: s }, options);
      const autre = { x: B.x + 0.35, z: z === B.zGrande ? B.zPetit : B.zGrande };
      p.regard = () => { const v = visiteur(), d = Math.hypot(v.x - B.x, v.z - z); return d < 3.4 && v.x > B.x + 0.2 ? v : Math.sin(T * 0.45 + z) > -0.4 ? autre : null; };
    }
    // le petit est monté sur une caisse, sinon il ne voit pas par-dessus le bois
    caisse.boite(M.clair || M.meuble, 0.5, H - 0.03, 0.5, B.x, (H - 0.03) / 2, B.zPetit); caisse.boite(M.poutre, 0.54, 0.03, 0.54, B.x, H - 0.015, B.zPetit); for (const y of [0.06, 0.24]) caisse.boite(M.poutre, 0.52, 0.03, 0.52, B.x, y, B.zPetit);
    const gc = new THREE.Group(); caisse.vers(gc); gc.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); add(gc);
  }
  // leur réplique du jour
  function* parlerDuo() {
    duoDit = true; tDuo = T;
    // le 20 : Sloubi 1, 2, 3 la première fois, puis Sloubi 322, 323 quand on repasse
    const cle = jour === 20 ? (dites.has('sloubi1') ? 'sloubi2' : 'sloubi1') : `duo${jour}`;
    dites.add(cle); parti = false;
    const g = jour === 20 ? 'sloubi' : 'expliquer';
    perceval.geste(g); const fin = dire(perceval, cle); karadoc.geste('boire', false); if (jour === 20) karadoc.geste('rythme');
    yield fin; perceval.geste(g, false); karadoc.geste('rythme', false); karadoc.geste('boire');
  }
  const aTable = () => perceval && !perceval.marche && Math.hypot(perceval.a.x - perceval.maison.x, perceval.a.z - perceval.maison.z) < 0.1;
  // on veut ouvrir la case du jour sans les avoir écoutés : on s'arrête devant eux, puis on y va
  function* ecouterPuis(j) {
    bloquer(true);
    const la = { x: -1.95, z: 1.0 };
    yield placer({ ...la, yaw: vers(la, { x: SIEGE_P.x, z: D.z }), pitch: -0.1 });
    yield* parlerDuo(); yield 0.3;
    bloquer(false);
    if (!epreuve(j)) moteur?.ouvrirCase?.(j);
  }

  // ── Une case du jour ne s'ouvre qu'une fois sa scène jouée ──
  const secoue = { j: 0, t: -9 };
  anim.push(() => { const c = cases[secoue.j], e = T - secoue.t; if (c) for (const v of c.volets) v.position.z = 0.06 + (e < 0.5 ? 0.012 * Math.sin(e * 70) * (1 - e / 0.5) : 0); });
  function epreuve(j) {
    if (faites.has(j) || j < 21) return false;
    if (j === 21) { if (etape21 === 'commander') { secoue.j = 21; secoue.t = T; } else lancer(scenePatronne()); }   // à nous de deviner qu'il faut commander
    if (j === 22) inviterAuJeu();
    if (j === 23) { if (partie23) reprendreDes(); else lancer(sceneChouette()); }
    return true;
  }
  if (ouvert && cases[jour]) cases[jour].avantOuverture = () => {
    if (principale) return true;
    if (!duoDit && aTable()) { lancer(ecouterPuis(jour)); return true; }
    return epreuve(jour);
  };
  const finir = (j, msg) => { faites.add(j); principale = null; message(msg); };          // la fin de la scène se joue en fond : on peut déjà ouvrir la case

  // ════ 21 — Les poulets ════
  let etape21 = '';
  function* scenePatronne() {
    bloquer(true);
    const c = cases[21], la = { x: c.position.x + 2.0, z: c.position.z };
    yield placer({ ...la, yaw: PI / 2, pitch: 0.08 });
    secoue.j = 21; secoue.t = T; yield 0.7;                                        // la case ne veut pas s'ouvrir
    tavernier.seuls(); const ici = { x: -3.5, z: -2.75 };
    let la2 = false; tavernier.marcher([[-4.72, -2.85], [ici.x, ici.z]], 2.3, () => { la2 = true; });
    yield 0.35; yield placer({ ...la, yaw: vers(la, ici), pitch: -0.06 });
    yield () => la2; tavernier.ry = cap(la.x - ici.x, la.z - ici.z); tavernier.regard = visiteur; tavernier.geste('expliquer'); yield 0.3;
    yield dire(tavernier, 'poulets1'); tavernier.seuls(); tavernier.regard = null; yield 0.2;
    let revenu = false; tavernier.marcher([[-4.72, -2.85], [DERRIERE.x, DERRIERE.z]], 2.2, () => { revenu = true; tavernier.ry = cap(1, 0); });
    // pas d'indice tout de suite : la case reste fermée, à nous de comprendre qu'il faut aller commander
    etape21 = 'commander'; yield 0.8; bloquer(false); principale = null;            // la suite se joue en fond : on peut toucher le tavernier
    yield () => revenu || etape21 !== 'commander';
    // indices si l'on ne trouve pas : contour doré au bout de 20 s, il fait signe au bout de 40 s
    const t0 = T, apres = (s) => () => etape21 !== 'commander' || (T - t0 >= s && !principale && !championEnCours);
    yield apres(INDICES21[0]); if (etape21 !== 'commander') return; cTavernier.montrer(true); eclairageCible = 0.4;
    yield apres(INDICES21[1]); if (etape21 !== 'commander') return; tavernier.geste('signe'); tavernier.regard = visiteur;
  }
  const INDICES21 = [20, 40];
  const poulets = [];
  // La commande (un seul son, taverne-poulets-2.mp3, 6,9 s) : « Trois poulets ! » (la voix de Perceval, mais c'est nous qui
  // commandons), Karadoc à côté de nous lève la main : « Ouais, pareil ! », le tavernier se retourne vers la cuisine :
  // « Maman ! Et six poulets qui vont bien ! », puis les poulets arrivent sur le comptoir.
  // Instants dans le son (s) : on les cale sur le début réel du son.
  const T21 = { nous: 0.35, main: 1.25, karadoc: [1.55, 2.8], tourne: 3.0, porteVoix: 3.65, crie: [4.3, 6.35], volet: 6.5 };
  const KAR21 = { x: -3.0, z: -0.45 };                                                   // Karadoc, accoudé au comptoir, à notre droite
  function* sceneCommande() {
    etape21 = 'servi'; bloquer(true); cTavernier.montrer(false); eclairageCible = 1; tavernier.seuls(); tavernier.geste('hanches');
    tavernier.regard = visiteur; moteur?.precharger?.(REPLIQUES.poulets2.url);
    const la = { x: -2.6, z: 0.6 }, TAV = { x: DERRIERE.x, z: DERRIERE.z };
    const vise = (pt, pitch = -0.08) => placer({ ...la, yaw: vers(la, pt), pitch });
    // regarder entre le tavernier (k = 0) et Karadoc (k = 1)
    const yT = vers(la, TAV), yK = vers(la, KAR21), entre = (k, pitch = -0.08) => placer({ ...la, yaw: yT + (((yK - yT + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI) * k, pitch });
    const portrait = !!moteur?.portrait;
    // si Perceval était en train de parler, il s'arrête (le son de la commande coupe le sien)
    if (perceval.parle) { perceval.parleFin = -1; yield 0.05; }
    // Karadoc se lève et vient s'accouder au comptoir, à côté de nous
    const K0 = { x: SIEGE_K.x, z: SIEGE_K.z }; let kLa = false;
    karadoc.seuls(); karadoc.regard = null;
    karadoc.marcher([[K0.x, 2.4], [-1.75, 2.4], [-1.75, -0.2], [KAR21.x, KAR21.z]], 2.3, () => { kLa = true; karadoc.ry = cap(TAV.x - KAR21.x, TAV.z - KAR21.z); karadoc.regard = TAV; });
    yield entre(portrait ? 0.1 : 0.42);
    yield () => kLa; yield 0.35;
    // le son part : on cale la suite sur son début réel
    let d = -1; const tj = T; Promise.resolve(moteur?.jouer?.(REPLIQUES.poulets2.url)).then((x) => { d = x || 0; });
    yield () => d >= 0 || T - tj > 4; const t0 = T, a = (s) => () => T - t0 >= s;
    const bouche = (p, [de, jusqua], crie = false) => { p.parleFin = t0 + jusqua; p.crie = crie; };
    // « Trois poulets ! » : c'est nous
    yield a(T21.nous); tavernier.regard = visiteur;
    // Karadoc lève la main : « Ouais, pareil ! »
    yield a(T21.main); karadoc.geste('main'); tavernier.regard = () => karadoc.a; entre(portrait ? 0.7 : 0.58);
    yield a(T21.karadoc[0]); bouche(karadoc, T21.karadoc);
    // pile à ce moment-là, le tavernier se retourne vers la cuisine…
    yield a(T21.tourne); karadoc.geste('main', false); karadoc.regard = TAV; tavernier.seuls();
    tavernier.ry = cap(-0.5, -1.2); tavernier.regard = { x: P.X0, z: P.PASSE_PLAT.z }; vise({ x: -4.9, z: -0.75 }, -0.12);
    yield a(T21.porteVoix); tavernier.geste('porteVoix');
    // …et crie : « Maman ! Et six poulets qui vont bien ! »
    yield a(T21.crie[0]); bouche(tavernier, T21.crie, true);
    yield a(T21.crie[1]); tavernier.seuls(); karadoc.regard = { x: P.X0, z: P.PASSE_PLAT.z };
    yield a(T21.volet); ouvrirVolet = 1; yield 0.35;
    for (let k = 0; k < 6; k++) {
      const g = O.creerPoulet(); g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); add(g); const t1 = T;
      poulets.push({ g, t0: t1, de: new THREE.Vector3(P.X0 + 0.3, P.PASSE_PLAT.y - 0.33, P.PASSE_PLAT.z + (k % 2 ? 0.16 : -0.16)), a: new THREE.Vector3(-3.68, C.h + 0.02, 1.75 - k * 0.385), ry: k * 1.1 }); g.position.copy(poulets[k].de);
      if (k === 1) vise({ x: -3.9, z: 0.55 }, -0.24);
      yield 0.42;
    }
    karadoc.regard = { x: -3.68, z: 0.8 };
    yield 0.9; ouvrirVolet = 0; tavernier.ry = cap(1, 0); tavernier.regard = visiteur; tavernier.geste('hanches'); yield 0.5;
    bloquer(false); finir(21, 'Six poulets qui vont bien ! La case 21 peut s\'ouvrir.');
    // Karadoc regarde encore un peu les poulets, puis retourne s'asseoir
    yield 1.2; karadoc.regard = null;
    karadoc.marcher([[-1.75, -0.2], [-1.75, 2.4], [K0.x, 2.4], [K0.x, K0.z]], 1.8, () => {
      karadoc.ry = 0; karadoc.assisCible = 1; karadoc.seuls('table', 'boire'); karadoc.regard = () => (perceval.parle ? perceval.a : null);
    });
    yield 1.3; tavernier.seuls(); tavernier.regard = null; tavernier.geste('essuyer');
  }
  let ouvrirVolet = 0, kVolet = 0;
  anim.push(() => {
    kVolet += (ouvrirVolet - kVolet) * Math.min(1, DT * (ouvrirVolet ? 9 : 14)); volet.rotation.z = -kVolet * 1.75; lumCuisine.intensity = kVolet * 7;
    for (const q of poulets) { const e = T - q.t0, k = Math.min(1, e / 0.75); q.g.position.lerpVectors(q.de, q.a, k); q.g.position.y += Math.sin(k * PI) * 0.62; q.g.rotation.set(Math.sin(k * PI) * 0.5, q.ry + k * 5, Math.sin(k * PI) * 0.4); const r = e - 0.75; if (r > 0 && r < 0.5) q.g.position.y += Math.abs(Math.sin(r * 13)) * 0.035 * (1 - r * 2); }
  });

  // ════ 22 — Le bonneteau ════
  // On touche la case : elle ne s'ouvre pas, le tricheur nous fait signe de jouer et l'on s'assoit. Les coupes se mélangent
  // vite, pareil à chaque manche. Si l'on a suivi la bonne coupe, il triche : la boulette est sous une autre.
  // Pendant la 3e manche, le tavernier (son complice) vient s'asseoir à côté de lui ; après la 3e, Perceval vient s'asseoir
  // au bout de la table, à côté du tavernier. 4e manche : Perceval ne fait rien (mais on peut le toucher) ; 5e : il lève un
  // doigt ; dès la 6e : il clignote (contour doré), la lumière baisse. Touché : « Celle-là ! » (la bonne coupe, la boulette
  // dessous), puis le tricheur se tourne vers le tavernier : « L'œil de taupe », se lève, plante sa dague dans la table :
  // « Maintenant, on va jouer à autre chose », et s'en va.
  const TF = P.TABLE_FOND, SIEGE22 = { x: TF.x - 0.3, z: TF.z + 1.22 };
  const SIEGE_PB = { x: TF.x + 1.12, z: TF.z + 0.05 }, SIEGE_TB = { x: TF.x + 0.68, z: TF.z - 0.78 };   // Perceval au bout de la table, le tavernier à côté du tricheur
  const MELANGE = { echanges: 7, duree: 0.24 };                  // 7 échanges de 0,24 s : vite, dès la première manche
  // Instants dans les sons (s), calés sur leur début réel
  const T22 = { celle: { bras: 0.5, bouche: [0.92, 1.27], coupe: 1.3, fin: 1.95 }, taupe: { bouche: [0.95, 2.02], epaules: 1.4, fin: 2.12, apres: [0.6, 0.9] }, autre: { coup: 0.75, planter: 0.88, bouche: [2.18, 4.14], part: 4.35 } };
  let tricheur = null, jeu22 = null, cJeu22 = null, cPerceval = null;
  const CP = [];                                // coupes : { m, i (place), x, z, y, yc }
  let etat22 = 'attente', echecs = 0, boule = null, vraie = null, dague = null, dagueMain = null, vibre = -9;
  let tavernierLa = false, percevalLa = false, clignote = false;
  if (jour === 22 && !faites.has(22)) {
    tricheur = perso({ vetement: 0x2e3a34, jambe: 0x241e1a, peau: 0xe0bc9c, cheveux: 0x5c5955, coiffe: 'ras', carrure: 0.94, taille: 1.0, manteau: 0x4a2440, humeur: 0.9, manche: 0.9, longueur: 0.66, ceinture: 0x8a6a2c, phase: 0.8 },
      { x: TF.x, z: TF.z - 0.78, ry: PI, assis: 1, gestes: ['table'] });
    // cheveux très courts grisonnants (coiffe 'ras') et grosses bacchantes grises en guidon de vélo
    tricheur.f.tete.add(bacchantes(tricheur.f.bouche.position, 0x68655f));
    tricheur.regard = () => (Math.hypot(visiteur().x - TF.x, visiteur().z - TF.z) < 5 ? visiteur() : null);
    jeu22 = new THREE.Group(); jeu22.position.set(TF.x, 0.8, TF.z + 0.06); add(jeu22);
    const tapis = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.006, 0.42), new THREE.MeshStandardMaterial({ color: 0x5a1c20, roughness: 1 })); tapis.position.y = 0.003; jeu22.add(tapis);
    for (let i = 0; i < 3; i++) { const m = O.creerCoupe(); jeu22.add(m); CP.push({ m, i, x: (i - 1) * 0.27, z: 0, y: 0, yc: 0 }); }
    boule = new THREE.Mesh(new THREE.SphereGeometry(0.022, 14, 10), new THREE.MeshStandardMaterial({ color: 0xc86a3a, roughness: 0.8 })); boule.visible = false; jeu22.add(boule);
    cJeu22 = contour(jeu22, { epaisseur: 0.009 }); cPerceval = contour(perceval.f.groupe);
    for (const c of CP) touchable(c.m, () => toucherJeu22(c));
    tapis.userData.action = { type: 'objet', toucher: () => toucherJeu22(null) };
    touchable(tricheur.f.groupe, () => toucherJeu22(null));
    touchable(perceval.f.groupe, () => toucherPerceval());
    dague = O.creerDague(); dague.visible = false; add(dague); dagueMain = O.creerDague(); dagueMain.visible = false; dagueMain.position.set(0, -0.28, -0.02); tricheur.f.bras[1].main.add(dagueMain);
    // un tabouret de plus, à côté du tricheur, pour le tavernier
    const F = new Fusion(), gT = new THREE.Group(); O.tabouret(F, M, SIEGE_TB.x, 0, SIEGE_TB.z, 31); F.vers(gT); gT.traverse((o) => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } }); add(gT);
    anim.push(() => {
      for (const c of CP) { c.y += (c.yc - c.y) * Math.min(1, DT * 9); c.m.position.set(c.x, 0.006 + c.y, c.z); c.m.rotation.x = -c.y * 2.2; }
      if (dague.visible) { const e = T - vibre; dague.rotation.set(0.1 + (e < 1.4 ? 0.12 * Math.sin(e * 55) * Math.exp(-e * 3.5) : 0), 0.4, 0.14); }
      if (clignote) cPerceval.montrer(Math.sin(T * 5.5) > -0.25);           // il clignote
    });
  }
  const surSiege = () => { const v = visiteur(); return Math.hypot(v.x - SIEGE22.x, v.z - SIEGE22.z) < 0.7; };
  const coupeMonde = (c) => ({ x: TF.x + c.x, z: TF.z + 0.06 });
  // assis à la table : on voit le tricheur et les coupes ; quand Perceval est là, un peu plus à droite pour le voir aussi
  const yaw22 = () => (moteur?.portrait ? vers(SIEGE22, { x: TF.x + (percevalLa ? 0.25 : 0), z: TF.z }) : (percevalLa ? -0.42 : -0.3));
  const asseoir22 = (yaw = yaw22(), pitch = -0.24) => placer({ ...SIEGE22, yaw, pitch }, 1.36);
  const voir22 = (pt, pitch = -0.22) => asseoir22(vers(SIEGE22, pt), pitch);
  // jouer un son et caler la suite sur son début réel (renvoie l'instant T où il a commencé)
  function* caler(cle) { let d = -1; const tj = T; Promise.resolve(moteur?.jouer?.(REPLIQUES[cle].url)).then((x) => { d = x || 0; }); yield () => d >= 0 || T - tj > 3; return T; }
  const bouche = (p, t0, [de, jusqua], crie = false) => { p.crie = crie; p.parleFin = t0 + jusqua; };

  function inviterAuJeu() {
    if (etat22 === 'attente') lancer((function* () {
      etat22 = 'invite'; bloquer(true); const la = { x: TF.x, z: TF.z + 1.25 };
      for (const k of ['celle', 'taupe', 'autre']) moteur?.precharger?.(REPLIQUES[k].url);
      yield placer({ ...la, yaw: 0, pitch: 0.02 }); secoue.j = 22; secoue.t = T; yield 0.5;    // la case ne veut pas s'ouvrir
      // il ne bouge pas de devant la case : il nous fait signe de nous asseoir et de jouer
      tricheur.regard = visiteur; tricheur.seuls('inviter'); yield placer({ ...la, yaw: 0, pitch: -0.3 }); yield 1.2;
      message('Il bloque la case. Trouvez la boulette !');
      tricheur.seuls('table'); yield asseoir22(); yield 0.3;
      yield* manche22();
    })());
    else if (etat22 === 'choisir') { if (!surSiege()) asseoir22(); else message('Où est la boulette ? Touchez une coupe.'); }
  }
  function toucherJeu22(c) {
    if (principale || faites.has(22)) return;
    if (etat22 === 'attente') { if (!duoDit && aTable()) lancer(ecouterPuis(22)); else inviterAuJeu(); return; }
    if (etat22 !== 'choisir') return;
    if (!surSiege()) { asseoir22(); return; }
    if (c) lancer(reveler22(c));
  }
  // Perceval répond dès qu'il est assis à la table (4e manche), même s'il ne fait encore rien
  function toucherPerceval() {
    if (principale || jour !== 22 || faites.has(22)) return;
    if (etat22 === 'choisir' && percevalLa) lancer(percevalMontre());
  }
  const placeX = (i) => (i - 1) * 0.27;
  // il mélange : des échanges deux par deux, en demi-cercle, toujours à la même vitesse (vite)
  function* melanger(n, duree) {
    tricheur.seuls('melanger'); tricheur.rythme = 5 / duree;
    for (let k = 0; k < n; k++) {
      const a = Math.floor(Math.random() * 3), b = (a + 1 + Math.floor(Math.random() * 2)) % 3, A = CP.find((c) => c.i === a), B = CP.find((c) => c.i === b), t0 = T;
      yield () => { const u = Math.min(1, (T - t0) / duree), q = lisse(u); for (const [c, de, va, s] of [[A, a, b, 1], [B, b, a, -1]]) { c.x = placeX(de) + (placeX(va) - placeX(de)) * q; c.z = s * Math.sin(u * PI) * 0.09; } return u >= 1; };
      A.i = b; B.i = a; A.z = B.z = 0;
    }
    tricheur.seuls('table');
  }
  function* manche22() {
    const m = echecs + 1;                                                          // numéro de la manche
    etat22 = 'melange'; bloquer(true); if (!surSiege()) yield asseoir22();
    // il montre la boulette sous la coupe du milieu, la recouvre, mélange
    vraie = CP.find((q) => q.i === 1); tricheur.regard = visiteur; tricheur.seuls('montrer'); tricheur.montreX = 0.95; tricheur.montreZ = 0.12;
    boule.position.set(0, 0.028, 0); boule.visible = true; vraie.yc = 0.2; yield 1.1; vraie.yc = 0; yield 0.45; boule.visible = false;
    tricheur.regard = { x: TF.x, z: TF.z + 0.06 };
    yield* melanger(MELANGE.echanges, MELANGE.duree);
    tricheur.regard = visiteur; etat22 = 'choisir'; bloquer(false);
    if (m >= 6) {
      // il clignote, la lumière baisse : il faut le toucher
      clignote = true; cJeu22.montrer(false); eclairageCible = 0.5; perceval.geste('doigt'); perceval.regard = visiteur;
      message('Perceval a l\'air sûr de lui… Touchez-le !');
      if (moteur?.portrait) voir22({ x: (TF.x + SIEGE_PB.x) / 2 + 0.2, z: TF.z }, -0.16);
    } else {
      cJeu22.montrer(true); message('Où est la boulette ? Touchez une coupe.');
      // 5e manche : il lève un doigt, et nous regarde de temps en temps
      if (m === 5) { perceval.geste('doigt'); perceval.regard = () => (Math.sin(T * 1.3) > 0.2 ? visiteur() : coupeMonde(vraie)); }
    }
  }
  function* reveler22(c) {
    etat22 = 'revele'; bloquer(true); cJeu22.montrer(false); clignote = false; cPerceval.montrer(false); eclairageCible = 1;
    if (percevalLa) { perceval.geste('doigt', false); perceval.regard = coupeMonde(c); }
    if (moteur?.portrait) asseoir22();
    c.yc = 0.2; yield 1.0;                                                         // vide, évidemment
    // si l'on a suivi la bonne coupe, il triche : la boulette est sous une autre
    const autres = CP.filter((q) => q !== c), sous = c === vraie ? autres[Math.floor(Math.random() * 2)] : vraie;
    boule.position.set(sous.x, 0.028, 0); boule.visible = true; sous.yc = 0.2; tricheur.seuls('rire');
    if (percevalLa) perceval.geste('non'); if (tavernierLa) tavernier.seuls('rire');
    yield 1.5;
    if (percevalLa) perceval.geste('non', false); if (tavernierLa) tavernier.seuls('table');
    c.yc = sous.yc = 0; yield 0.4; boule.visible = false; echecs++;
    if (echecs === 2) venirTavernier();                                            // il arrive pendant la 3e manche
    if (echecs === 3) yield* venirPerceval();
    yield* manche22();
  }
  // le tavernier quitte son comptoir et vient s'asseoir à côté du tricheur (en fond : la partie continue)
  function venirTavernier() {
    lancer((function* () {
      cTavernier.montrer(false); tavernier.seuls(); tavernier.regard = null; tavernier.parleFin = -1; let la = false;
      const pts = tavernier.a.x < -3.4 ? [[-4.72, -2.9]] : [];
      tavernier.marcher([...pts, [-2.2, -3.25], [0.4, -3.35], [2.7, -3.45], [3.85, -3.75], [3.85, SIEGE_TB.z], [SIEGE_TB.x, SIEGE_TB.z]], 2.5, () => { la = true; });
      yield () => la; tavernier.ry = PI; tavernier.assisCible = 1; tavernier.geste('table'); tavernier.regard = { x: TF.x, z: TF.z + 0.06 }; tavernierLa = true;
    })(), true);
  }
  // après la 3e manche : Perceval vient s'asseoir au bout de la table, à côté du tavernier
  function* venirPerceval() {
    perceval.seuls(); perceval.regard = null; perceval.parleFin = -1; let assis = false;
    perceval.marcher([[SIEGE_P.x, -0.5], [2.6, -2.2], [3.45, -3.55], [SIEGE_PB.x, SIEGE_PB.z]], 2.2, () => { assis = true; perceval.ry = cap(-1, 0); perceval.assisCible = 1; perceval.geste('table'); });
    yield voir22({ x: 3.3, z: -3.6 }, -0.12);                                      // on le regarde arriver
    yield () => assis; percevalLa = true; perceval.regard = () => coupeMonde(vraie || CP[1]);
    yield 0.3; yield asseoir22(); yield 0.3;
  }
  function* percevalMontre() {
    etat22 = 'fin'; bloquer(true); clignote = false; cPerceval.montrer(false); cJeu22.montrer(false); eclairageCible = 1;
    const c = vraie, pc = coupeMonde(c);
    perceval.seuls('table'); perceval.ry = cap(pc.x - SIEGE_PB.x, pc.z - SIEGE_PB.z); perceval.regard = pc;
    tricheur.regard = () => perceval.a; if (tavernierLa) tavernier.regard = () => perceval.a;
    voir22({ x: (pc.x + SIEGE_PB.x) / 2, z: TF.z - 0.1 });                   // la caméra tourne pendant que le son part
    // « Celle-là ! » : il montre la bonne coupe, et elle se lève sur la boulette
    let t0 = yield* caler('celle'); const a = (s) => () => T - t0 >= s;
    yield a(T22.celle.bras); perceval.montreX = 1.32; perceval.montreZ = 0.05; perceval.seuls('montrer');
    yield a(T22.celle.bouche[0]); bouche(perceval, t0, T22.celle.bouche);
    yield a(T22.celle.coupe); boule.position.set(c.x, 0.028, 0); boule.visible = true; c.yc = 0.22; tricheur.regard = pc; if (tavernierLa) tavernier.regard = pc;
    yield a(T22.celle.fin);
    // le tricheur se tourne vers le tavernier : « L'œil de taupe »
    perceval.seuls('table'); tricheur.regard = () => tavernier.a; tavernier.regard = () => tricheur.a;
    voir22({ x: (TF.x + SIEGE_TB.x) / 2, z: TF.z - 0.7 }, -0.12); yield 0.35;
    t0 = yield* caler('taupe');
    yield a(T22.taupe.bouche[0]); bouche(tricheur, t0, T22.taupe.bouche);
    yield a(T22.taupe.epaules); if (tavernierLa) tavernier.seuls('epaules');
    yield a(T22.taupe.fin); if (tavernierLa) tavernier.seuls('table'); c.yc = 0;
    // un temps : ils se regardent encore, puis le tricheur se tourne lentement vers nous
    yield T22.taupe.apres[0];
    // il se lève, plante sa dague dans la table : « Maintenant, on va jouer à autre chose », et s'en va
    tricheur.regard = visiteur; voir22({ x: TF.x, z: TF.z - 0.78 }, 0.02); yield T22.taupe.apres[1];
    t0 = yield* caler('autre');
    tricheur.assisCible = 0; dagueMain.visible = true; tricheur.coup = 0; tricheur.seuls('poignard'); boule.visible = false;
    yield a(T22.autre.coup); const t1 = T, dc = T22.autre.planter - T22.autre.coup;
    yield () => { tricheur.coup = Math.min(1, (T - t1) / dc); return tricheur.coup >= 1; };
    dagueMain.visible = false; dague.visible = true; dague.position.set(TF.x - 0.06, 0.765, TF.z - 0.24); vibre = T;
    perceval.regard = { x: TF.x - 0.06, z: TF.z - 0.24 }; if (tavernierLa) tavernier.regard = perceval.regard;
    yield a(T22.autre.bouche[0]); tricheur.seuls(); bouche(tricheur, t0, T22.autre.bouche);
    yield a(T22.autre.part); tricheur.regard = null;
    let parti = false; tricheur.marcher([[TF.x - 1.2, TF.z - 0.75], [0.6, -3.3], [-2.15, -1.2], [-2.15, 3.1], [0.2, 3.5], [P.PORTE.x, 6.0]], 2.1, () => { parti = true; });
    perceval.regard = () => tricheur.a; if (tavernierLa) tavernier.regard = () => tricheur.a;
    yield 1.2; bloquer(false); moteur?.hauteur?.(); finir(22, 'La case 22 est libre !');
    // le tavernier retourne à son comptoir (par l'autre côté de la table), Perceval à sa table
    yield 0.8; if (tavernierLa) { tavernier.regard = null; tavernier.marcher([[TF.x - 1.2, TF.z - 0.75], [0.6, -3.3], [-2.2, -3.25], [-4.72, -2.9], [DERRIERE.x, DERRIERE.z]], 1.8, () => { tavernier.ry = cap(1, 0); tavernier.geste('essuyer'); tavernierLa = false; }); }
    yield 0.7; perceval.regard = null; percevalLa = false;
    if (!perceval.marche) perceval.marcher([[3.45, -3.55], [2.6, -2.2], [SIEGE_P.x, -0.5], [SIEGE_P.x, SIEGE_P.z]], 1.7, () => { perceval.ry = PI; perceval.assisCible = 1; perceval.seuls('table'); perceval.regard = () => (karadoc.parle ? karadoc.a : null); });
    yield () => tricheur.a.z > 2.6; self.porte.cible = 1; yield () => parti; tricheur.f.groupe.visible = false; self.porte.cible = 0;
  }

  // ════ 23 — Le cul de chouette ════
  const TJ = P.TABLE_JEU, SIEGE23 = { x: TJ.x - 1.2, z: TJ.z };
  const DES = [], LANCERS = [[6, 1, 3], [2, 6, 3], [4, 4, 4]];   // les deux premiers ne valent rien : ni paire (chouette), ni somme (velute), ni suite
  let partie23 = false, etat23 = '', nb = 0, cDes = null, gDes = null;
  if (jour === 23) {
    gDes = new THREE.Group(); gDes.position.set(TJ.x, 0.8, TJ.z); add(gDes);
    for (let i = 0; i < 3; i++) { const m = O.creerDe(); gDes.add(m); DES.push({ m, p0: new THREE.Vector3(-0.42, 0.04, (i - 1) * 0.13), de: null }); m.position.copy(DES[i].p0); m.rotation.y = 0.3 * i; }
    cDes = contour(gDes, { epaisseur: 0.007 }); touchable(gDes, () => toucherDes());
    zone(1.3, 0.3, 1.2, TJ.x, 0.92, TJ.z, () => toucherDes());
    anim.push(() => {
      for (const d of DES) if (d.de) { const k = Math.min(1, (T - d.t0) / d.dur), u = 1 - (1 - k) * (1 - k); d.m.position.lerpVectors(d.de, d.a, u); d.m.position.y = 0.04 + Math.abs(Math.sin(k * PI * 2.5)) * 0.26 * (1 - k) * (1 - k * 0.5); d.m.quaternion.slerpQuaternions(d.q0, d.q1, u); const r = (1 - u) * 9; d.m.rotateX(r); d.m.rotateZ(r * 0.7); if (k >= 1) d.de = null; }
    });
  }
  const asseoir23 = () => placer({ ...SIEGE23, yaw: -PI / 2, pitch: -0.3 }, 1.4);
  const surSiege23 = () => Math.hypot(visiteur().x - SIEGE23.x, visiteur().z - SIEGE23.z) < 0.7;
  // Instants dans les sons (s), calés sur leur début réel :
  //  propose (11,3 s) : le tavernier propose, Karadoc (« ça se refuse pas ») et Perceval (« le jeu de l'autre fois ») répondent, le tavernier conclut
  //  pas (4,5 s) : le tavernier ; « Vous dites pas cul de chouette ? » finit à 3,65 s, le bouton vient juste après
  //  nous (2 s) : « Bon, bah, cul de chouette » finit à 1,2 s, ils lèvent les bras
  const T23 = { propose: { tav: [[0.32, 0.7], [1.05, 2.65]], kar: [2.78, 3.65], per: [4.1, 5.55], tav2: [[6.15, 6.95], [7.6, 10.2]], fin: 10.4 },
    fixe: 2.1,                                                                   // silence avant le son « pas », qui commence lui-même par 0,9 s de silence : 3 s en tout
    pas: { tav: [[0.92, 1.15], [1.78, 2.05], [2.82, 3.65]], fin: 3.8 }, nous: { fin: 1.25 } };
  function* parler23(p, t0, moments) { for (const m of moments) { yield () => T >= t0 + m[0]; bouche(p, t0, m); } yield () => T >= t0 + moments[moments.length - 1][1]; }
  const ALLER_K = [[SIEGE_K.x, 2.4], [-1.75, 2.4], [-1.75, -0.75], [2.1, -1.1], [2.3, -3.2], [TJ.x, -3.25], [TJ.x, TJ.z - 0.95]];
  const ALLER_P = [[SIEGE_P.x, -0.55], [2.7, -0.25], [TJ.x, -0.2], [TJ.x, TJ.z + 0.95]];
  const ALLER_T = [[2.6, -3.35], [5.5, -3.3], [TJ.x + 0.95, TJ.z]];
  function* sceneChouette() {
    bloquer(true); const la = { ...SIEGE23 };
    for (const k of ['chouette1', 'chouette2', 'chouette3']) moteur?.precharger?.(REPLIQUES[k].url);
    yield placer({ ...la, yaw: -PI / 2, pitch: 0.06 }); secoue.j = 23; secoue.t = T; yield 0.5;
    tavernier.seuls(); let la2 = false; const ici = { x: 1.55, z: -2.75 };
    tavernier.marcher([[-4.72, -2.9], [-2.2, -3.1], [ici.x, ici.z]], 3.0, () => { la2 = true; });
    yield placer({ ...la, yaw: vers(la, ici) , pitch: -0.05 }); yield () => la2;
    tavernier.ry = cap(la.x - ici.x, la.z - ici.z); tavernier.regard = visiteur; yield 0.25;
    if (perceval.parle) { perceval.parleFin = -1; perceval.seuls('table'); }          // on n'a pas attendu la fin de sa théorie : le tavernier lui coupe la parole
    // le tavernier propose…
    const t0 = yield* caler('chouette1'), Q = T23.propose, table = { x: SIEGE_P.x, z: D.z };
    tavernier.geste('expliquer'); for (const p of [karadoc, perceval]) p.regard = () => tavernier.a;
    yield* parler23(tavernier, t0, Q.tav);
    // … on se tourne vers leur table : Karadoc, puis Perceval lui répondent…
    tavernier.seuls(); placer({ ...la, yaw: vers(la, table), pitch: -0.05 }); karadoc.geste('boire', false);
    yield* parler23(karadoc, t0, [Q.kar]);
    yield () => T >= t0 + Q.per[0] - 0.15; perceval.geste('expliquer'); yield* parler23(perceval, t0, [Q.per]); perceval.geste('expliquer', false);
    // … et il conclut
    placer({ ...la, yaw: vers(la, ici), pitch: -0.05 }); tavernier.geste('expliquer');
    yield* parler23(tavernier, t0, Q.tav2); yield () => T >= t0 + Q.fin; tavernier.seuls();
    // Karadoc et Perceval sont partants : les bras en l'air
    chopeK.visible = false; for (const p of [karadoc, perceval]) p.regard = visiteur;
    yield placer({ ...la, yaw: vers(la, table), pitch: -0.05 }); karadoc.seuls('hourra'); yield 0.15; perceval.seuls('hourra'); yield 1.1; karadoc.seuls(); perceval.seuls();
    // tout le monde s'installe
    let n = 0; const assis = (p, ry) => () => { p.ry = ry; p.assisCible = 1; p.regard = () => ({ x: TJ.x - 0.3, z: TJ.z }); p.geste('table'); n++; };
    tavernier.marcher(ALLER_T, 2.5, assis(tavernier, cap(-1, 0)));
    // Karadoc sort de son banc côté porte, fait le tour de sa table par la gauche et s'assoit à notre gauche ; Perceval à notre droite
    karadoc.marcher(ALLER_K, 3.0, assis(karadoc, PI)); perceval.marcher(ALLER_P, 2.1, assis(perceval, 0));
    yield 0.7; yield asseoir23(); yield () => n === 3; yield 0.4;
    partie23 = true; etat23 = 'lancer'; cDes.montrer(true); bloquer(false);
    message('À vous : touchez les dés pour les lancer.');
  }
  function reprendreDes() { if (!surSiege23()) asseoir23(); if (etat23 === 'dire') proposer(); else message('Touchez les dés pour les lancer.'); }
  function toucherDes() {
    if (principale || faites.has(23)) return;
    if (!partie23) { cases[23].avantOuverture?.(); return; }
    if (!surSiege23()) { asseoir23(); return; }
    if (etat23 === 'lancer') lancer(sceneLancer());
  }
  const proposer = () => moteur?.bouton?.('Cul de chouette !', () => lancer(sceneGagne()));
  function* sceneLancer() {
    etat23 = 'roule'; cDes.montrer(false); const L = LANCERS[nb++];
    DES.forEach((d, i) => { const R = O.FACE_HAUT[L[i]], lacet = (Math.random() - 0.5) * 1.4; d.de = new THREE.Vector3(-0.55, 0.3, (i - 1) * 0.06); d.a = new THREE.Vector3(-0.04 + (i === 1 ? 0.14 : -0.04) + Math.random() * 0.05, 0.04, (i - 1) * 0.18 + (Math.random() - 0.5) * 0.05); d.q0 = d.m.quaternion.clone(); d.q1 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, lacet, 0)).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(...R))); d.t0 = T; d.dur = 1.15 + i * 0.16; });
    yield 1.7;
    if (nb < 3) {
      for (const p of [tavernier, karadoc, perceval]) p.geste('non'); yield 1.1; for (const p of [tavernier, karadoc, perceval]) p.geste('non', false);
      etat23 = 'lancer'; cDes.montrer(true); message(nb === 1 ? 'Rien. Relancez les dés !' : 'Toujours rien. Encore une fois !'); return;
    }
    // les trois mêmes ! Ils nous fixent, sans un mot… puis le tavernier : il faut le dire
    bloquer(true); for (const p of [tavernier, karadoc, perceval]) p.regard = visiteur;
    yield 0.5; yield placer({ ...SIEGE23, yaw: -PI / 2, pitch: -0.13 }, 1.4); yield T23.fixe;
    const t0 = yield* caler('chouette2'); yield* parler23(tavernier, t0, T23.pas.tav); yield () => T >= t0 + T23.pas.fin;
    etat23 = 'dire'; bloquer(false); proposer();
  }
  // le bouton : c'est nous qui parlons (la voix de Perceval), personne ne remue les lèvres ; ils exultent ensuite
  function* sceneGagne() {
    etat23 = 'fini'; bloquer(true); if (!surSiege23()) yield asseoir23();
    const t0 = yield* caler('chouette3'); yield () => T >= t0 + T23.nous.fin;
    karadoc.geste('hourra'); perceval.geste('hourra'); yield 0.15; tavernier.geste('hourra'); yield 1.7;
    moteur?.hauteur?.(); bloquer(false); finir(23, 'Gagné ! La case 23 peut s\'ouvrir.');
    // chacun retourne à sa place
    yield 0.6; for (const p of [tavernier, karadoc, perceval]) { p.seuls(); p.regard = null; }
    tavernier.marcher([...ALLER_T.slice(0, -1).reverse(), [-2.2, -3.1], [-4.72, -2.9], [DERRIERE.x, DERRIERE.z]], 1.8, () => { tavernier.ry = cap(1, 0); tavernier.geste('essuyer'); });
    karadoc.marcher([...ALLER_K.slice(0, -1).reverse(), [SIEGE_K.x, SIEGE_K.z]], 1.8, () => {
      karadoc.ry = 0; karadoc.assisCible = 1; karadoc.seuls('table', 'boire'); chopeK.visible = true;
      karadoc.regard = () => (perceval.parle ? perceval.a : null);
    });
    perceval.marcher([...ALLER_P.slice(0, -1).reverse(), [SIEGE_P.x, SIEGE_P.z]], 1.7, () => { perceval.ry = PI; perceval.assisCible = 1; perceval.seuls('table'); perceval.regard = () => (karadoc.parle ? karadoc.a : null); });
  }

  // ════ Le « champion » : la cage couverte, sur le comptoir ════
  let cage = null, cCage = null, leve = 0, leveCible = 0;
  if (ouvert) {
    cage = O.creerCage(); cage.groupe.position.set(P.CAGE.x, C.h + 0.02, P.CAGE.z); cage.groupe.userData.ry = PI / 2 + 0.12; add(cage.groupe);
    cCage = contour(cage.tissu, { epaisseur: 0.011 }); cCage.montrer(true);
    touchable(cage.groupe, () => { if (!principale && cCage.actif && !tavernier.marche && tavernier.assis < 0.1 && tavernier.a.x < -4.3) lancer(sceneChampion()); });
    zone(0.5, 0.5, 0.65, P.CAGE.x, C.h + 0.22, P.CAGE.z, cage.groupe.children[0].userData.action.toucher);
    anim.push(() => { leve += (leveCible - leve) * Math.min(1, DT * 6); const r = leve > 0.1 ? 0 : Math.max(0, Math.sin(T * 0.9) * 1.6 - 0.5); cage.animer(T, { remue: Math.min(1, r), leve, regard: -0.2 }); });
  }
  // On touche la cage : le tavernier vient, se tourne vers elle et retire le drap au début de sa réplique (27,6 s) ;
  // on regarde le furet quelques secondes, puis on peut repartir pendant qu'il continue de parler (il nous suit du regard).
  // Le drap revient à la fin de la réplique. Si une autre scène commence entre-temps, il s'arrête net.
  let championEnCours = false;
  function* sceneChampion() {
    bloquer(true); const avant = { ...tavernier.g }, av = cTavernier.actif; cCage.montrer(false); cTavernier.montrer(false); const ecl = eclairageCible; eclairageCible = 1; tavernier.seuls();
    const la = { x: -2.75, z: P.CAGE.z + 0.1 }, ici = { x: -4.62, z: P.CAGE.z + 0.75 }; let ok = false;
    tavernier.marcher([[ici.x, ici.z]], 1.9, () => { ok = true; tavernier.ry = cap(P.CAGE.x - ici.x, P.CAGE.z - ici.z); });
    yield placer({ ...la, yaw: PI / 2, pitch: -0.24 }); yield () => ok; yield 0.35;
    championEnCours = true; const t0 = T;
    // il attrape le drap…
    tavernier.regard = { x: P.CAGE.x, z: P.CAGE.z }; tavernier.montreX = 0.85; tavernier.geste('drap');
    const fin = dire(tavernier, 'champion'); yield 0.45;
    // …le soulève d'un geste…
    leveCible = 1; for (let i = 0; i < 8; i++) { tavernier.montreX = 0.85 + (2.5 - 0.85) * lisse((i + 1) / 8); yield 0.06; }
    yield 0.5;
    // …et se tourne vers nous pour vanter son champion
    tavernier.seuls('expliquer'); tavernier.regard = visiteur; tavernier.ry = cap(1, -0.25);
    // on a le temps de regarder le furet, puis on est libre (la réplique continue)
    yield 9.5 - (T - t0); bloquer(false); principale = null;
    const coupe = () => principale !== null;
    yield () => fin() || coupe();
    championEnCours = false; leveCible = 0; tAccueil = T;
    if (coupe()) { tavernier.parleFin = -1; tavernier.geste('expliquer', false); cCage.montrer(true); return; }   // une autre scène a pris la main
    yield 0.6;
    tavernier.regard = null; tavernier.seuls(); tavernier.marcher([[DERRIERE.x, DERRIERE.z]], 1.6, () => { tavernier.ry = cap(1, 0); Object.assign(tavernier.g, avant); if (av) { cCage.montrer(true); eclairageCible = ecl; tavernier.regard = visiteur; } });
    yield 20; cCage.montrer(true);
  }
  touchable(tavernier.f.groupe, () => {
    if (principale || tavernier.marche) return;
    if (jour === 21 && etape21 === 'commander') lancer(sceneCommande());
    else if (tavernier.a.x < -4.3 && !tavernier.parle) lancer(sceneAccueil());
  });
  // toute la place derrière le comptoir répond, quand il faut commander
  if (jour === 21) zone(0.9, 1.9, 1.5, DERRIERE.x + 0.1, 1.2, DERRIERE.z, () => { if (!principale && etape21 === 'commander') lancer(sceneCommande()); });
  function* sceneAccueil() { tAccueil = T; tavernier.regard = visiteur; yield dire(tavernier, 'accueil'); tavernier.regard = null; }
  let tAccueil = -99, sonVu = false;

  // ════ 24 — Le tavernier rentre, couvert de neige ════
  let sortie = jour !== 24, flocons = null, neigeSur = null, kFlocons = 0;
  if (jour === 24) {
    if (faites.has(24)) sortie = true;
    else {
      tavernier.a.x = P.PORTE.x; tavernier.a.z = 6.4; tavernier.a.ry = tavernier.ry = 0; tavernier.f.groupe.visible = false; tavernier.seuls(); tavernier.gk = {};
      const blanc = new THREE.MeshStandardMaterial({ color: 0xf2f6fc, roughness: 0.95 });
      neigeSur = []; const tas = (parent, x, y, z, sx, sy, sz) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8, 0, PI * 2, 0, PI / 2), blanc); m.position.set(x, y, z); m.scale.set(sx, sy, sz); parent.add(m); neigeSur.push({ m, s: m.scale.clone() }); };
      const f = tavernier.f; tas(f.tete, 0, 0.235, 0.01, 0.1, 0.06, 0.11); for (const s of [-1, 1]) { tas(f.haut, s * 0.17, 0.5, 0.01, 0.1, 0.065, 0.1); tas(f.bras[s].epaule, 0, 0.0, 0, 0.075, 0.08, 0.075); tas(f.bras[s].coude, 0, -0.1, -0.03, 0.05, 0.035, 0.07); } tas(f.haut, 0, 0.16, -0.2, 0.12, 0.06, 0.09); tas(f.tete, 0, 0.045, -0.085, 0.05, 0.03, 0.03);
      // sa lanterne éclaire la salle endormie
      const lg = enMain(f, -1, (F) => O.lanterne(F, M, 0, -0.42, 0)); lg.rotation.set(-2.1, 0, 0);
      const fl = creerFlamme(0.34); fl.position.y = -0.28; lg.add(fl); flammes.push(fl);
      const ll = new THREE.PointLight(0xffb870, 17, 8, 1.3); ll.position.set(-0.35, 1.25, -0.75); f.groupe.add(ll); anim.push(() => { ll.intensity = f.groupe.visible ? 17 * (1 + 0.07 * Math.sin(T * 11)) : 0; });
      flocons = creerFlocons({ n: 160, cote: 2.2, hauteur: 2.4, taille: 0.045, vitesse: 1.5, opacite: 0 }); add(flocons.objet);
      anim.push(() => { const k = (self.porte?.ouverture || 0) > 0.15 ? 1 : 0; kFlocons += (k - kFlocons) * Math.min(1, DT * 2); flocons.objet.material.opacity = kFlocons * 0.9; flocons.objet.visible = kFlocons > 0.01; if (flocons.objet.visible) flocons.animer(T, P.PORTE.x, P.Z1 - 0.5, 0); });
    }
  }
  const T24 = { bouche: [[0.35, 3.15], [3.35, 4.6]], fin: 4.85 };                // dans le son (s) : « Eh ben monseigneur, ça pince… » puis « … ça picote les gencives »
  function* sceneNeige() {
    bloquer(true); moteur?.precharger?.(REPLIQUES.neige.url); const la = { x: P.PORTE.x - 0.55, z: 2.2 };
    yield placer({ ...la, yaw: vers(la, { x: P.PORTE.x, z: P.Z1 }), pitch: -0.02 }); yield 0.2;
    self.porte.cible = 1; tavernier.f.groupe.visible = true; yield 0.7;
    let ok = false; tavernier.regard = visiteur; tavernier.geste('frisson'); tavernier.marcher([[P.PORTE.x, 3.95]], 1.5, () => { ok = true; tavernier.ry = cap(la.x - P.PORTE.x, la.z - 3.95); }); yield () => ok; self.porte.cible = 0;
    const ts = yield* caler('neige'); yield* parler23(tavernier, ts, T24.bouche); yield () => T >= ts + T24.fin;
    // il s'ébroue : la neige tombe
    const t0 = T; tavernier.geste('non'); yield () => { const k = Math.min(1, (T - t0) / 0.9); for (const q of neigeSur) q.m.scale.copy(q.s).multiplyScalar(1 - 0.75 * k); return k >= 1; };
    for (const q of neigeSur) q.m.visible = false; tavernier.seuls(); tavernier.regard = null;
    tavernier.marcher([[-2.2, 3.3], [-2.4, -2.9], [-4.72, -2.95], [DERRIERE.x, DERRIERE.z]], 1.7, () => { tavernier.ry = cap(1, 0); tavernier.geste('essuyer'); });
    yield 1.0; sortie = true; faites.add(24); bloquer(false); principale = null; message('Il neige ! Touchez la porte pour sortir.');
  }
  self.avantSortie = () => { if (principale) return true; if (sortie) return false; lancer(sceneNeige()); return true; };
  // toucher le sol pendant une partie : on se lève, la partie attend
  self.solTouche = () => false;

  self.animer = (t, dt) => {
    T = t; DT = dt;
    eclairage += (eclairageCible - eclairage) * Math.min(1, dt * 2.5);
    if (!occupe()) {
      const v = visiteur();
      // en passant devant leur table
      if (ouvert && !principale && !championEnCours && aTable() && !(partie23 && Math.hypot(karadoc.a.x - SIEGE_K.x, karadoc.a.z - SIEGE_K.z) > 0.1)) {   // le 23, il ne parle pas à un banc vide
        const d = Math.hypot(v.x - D.x, v.z - (D.z - 0.4));
        if (d > 3.6 && !perceval.parle) parti = true;
        const neuf = jour === 20 && parti && !dites.has('sloubi2') && T - tDuo > 8;     // le 20, on repasse : la suite du Sloubi
        // pas de son avant le premier toucher (le navigateur l'interdit) : on attend ce toucher pour leur réplique ;
        // à ce moment-là, elle part si l'on est encore près d'eux (on arrive à 3 m de leur table)
        const son = moteur?.sonDebloque ? moteur.sonDebloque() : true, premier = son && !sonVu;
        if (son) sonVu = true;
        if (son && !perceval.parle && (d < (duoDit ? 2.75 : 3.3) || (premier && !duoDit && d < 6)) && (!duoDit || neuf || T - tDuo > 75)) lancer(parlerDuo(), true);
      }
      // en passant devant le comptoir
      if (ouvert && !principale && !tavernier.marche && tavernier.a.x < -4.3 && !tavernier.parle && !perceval.parle && etape21 !== 'commander' && T - tAccueil > 90 && T - tDuo > 7 && v.x < -2.2 && Math.abs(v.z - DERRIERE.z) < 2) lancer(sceneAccueil(), true);
    }
    avancerPistes();
    for (const f of anim) f();
    for (const p of persos) p.animer(t, dt);
    for (const c of contours) c.animer(t, dt);
    gobeletEssuye.visible = torchon.visible = (tavernier.gk.essuyer ?? 0) > 0.3;
  };
  self.test = { get etat() { return { etape21, etat22, echecs, etat23, nb, duoDit, sortie, principale: !!principale, faites: [...faites] }; }, get persos() { return { tavernier, perceval, karadoc, tricheur }; }, CP };
  return self;
}
