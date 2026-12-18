// Les personnages et les scènes du laboratoire de Merlin (personnages originaux : Merlin, vieil enchanteur à longue barbe
// en robe de laine ; Élias, enchanteur plus jeune en robe sombre et cape prune — ni tunique matelassée, ni diadème,
// ni pelisse : c'est l'extrait sonore, fourni par Joel, qui fait le personnage).
//  17 : juste après l'explosion (Merlin est dehors, devant sa porte, toute la journée) : Élias, seul, balaie les dégâts
//       en ricanant. La case 17 s'ouvre tout de suite ; la 18 est au mur ; la 19 n'est pas là.
//  18 : le concours de potions — chacun son chaudron, un sablier entre eux ; des passes d'armes (une réplique et son
//       effet : fiole qui déborde, pluie de cailloux, clafoutis, compotes, « j'ai tout entendu ») ; quand on s'approche
//       de la case, ils se figent et nous fixent ; quand le sablier est vide, les deux chaudrons explosent ensemble.
//  19 : on démarre dans la cour. Ici, Merlin « nage la brasse » dans le vide à la recherche de ses plaques de
//       dissimulation : la case 19 est sous l'une d'elles. Indices : une ombre sans objet, trois fioles qui flottent,
//       Merlin assis sur rien, puis il se cogne contre la plaque, puis Élias a le contour doré : il souffle une poudre
//       qui révèle les trois plaques. Une fois la bonne touchée, Merlin la soulève (et la reperd aussitôt).
//  20 et après : calme ; la case 19 au mur, la plaque appuyée contre le mur sud.
// Chaque scène vaut pour son jour ; une fois faite, la case reste libre jusqu'au rechargement de la page.
// Tant que les sons (medias/labo-*.mp3) manquent, les scènes se jouent sans eux.
import * as THREE from 'three';
import * as P from './laboPlan.js';
import * as LT from './laboTextures.js';
import * as CT from './courTextures.js';
import { Fusion } from './fusion.js';
import { caillou } from './figurants.js';
import { creerMerlin } from './courMerlin.js';
import { cap } from './courScenes.js';
import { creerPerso, GESTES } from './taverneScenes.js';
import { creerContour } from './contour.js';
import { creerItineraire } from './itineraire.js';
import { creerFlamme, MATERIAUX } from '../elements.js';

const PI = Math.PI;
const son = (n) => `medias/labo-${n}.mp3`;
// Un fichier par réplique (voir labo-plan.md) ; duree : durée (s) du geste tant que le son n'est pas fourni
export const REPLIQUES = {
  fiole: { url: son('fiole'), duree: 2.04 }, pierres: { url: son('pierres'), duree: 2.25 }, clafoutis: { url: son('clafoutis'), duree: 1.72 },
  compotes: { url: son('compotes'), duree: 1.59 }, magie: { url: son('magie'), duree: 2.43 }, entendu: { url: son('entendu'), duree: 2.01 },
  fache: { url: son('fache'), duree: 0.97 }, traite: { url: son('traite'), duree: 1.12 },
  plaques1: { url: son('plaques-1'), duree: 3.53 }, plaques2: { url: son('plaques-2'), duree: 3.4 }, crepes: { url: son('crepes'), duree: 8.67 },
  trouve: { url: son('trouve'), duree: 2.5 }, boulet: { url: son('boulet'), duree: 1.45 }
};
const faites = new Set();
// Le 19 : le temps passé au labo s'additionne sur toute la journée (toutes les entrées, et d'un chargement à l'autre,
// gardé sur l'appareil), comme les touchers ratés depuis le chargement de la page : en revenant après avoir cherché
// ailleurs, on retrouve les indices où on les avait laissés. La clé commence comme celle du temps du jour : le bouton
// « effacer les cases vues » de l'aperçu la remet aussi à zéro.
const CLE_TEMPS_LABO = 'kaamelott-avent-temps-jour-labo-';
let tempsLabo = null, echecs19 = 0;              // jours dont la scène a été jouée depuis le chargement de la page

// ── Gestes en plus de ceux de la taverne ──
const mele = (o, axe, v, k) => { o.rotation[axe] += (v - o.rotation[axe]) * k; };
const bras = (f, s, ex, cx, k, ez = null) => { const b = f.bras[s]; mele(b.epaule, 'x', ex, k); mele(b.coude, 'x', cx, k); if (ez !== null) mele(b.epaule, 'z', ez, k); };
Object.assign(GESTES, {
  touiller(f, t, k, p) { const a = t * (p.rythme ?? 3.2) + f.phase; bras(f, 1, 1.0 + 0.1 * Math.sin(a), 0.95, k, -0.1 + 0.16 * Math.cos(a)); bras(f, -1, 0.35, 0.9, k, 0.08); mele(f.haut, 'x', 0.14, k); mele(f.tete, 'x', 0.28, k); },
  leverFiole(f, t, k) { bras(f, -1, 1.75, 1.6, k, 0.12); mele(f.tete, 'x', -0.1, k); },
  sort(f, t, k) { for (const s of [-1, 1]) bras(f, s, 2.7 + 0.15 * Math.sin(t * 14 + s), 0.35, k, s * (0.5 + 0.1 * Math.sin(t * 11))); mele(f.haut, 'x', -0.12, k); },
  chasser(f, t, k) { bras(f, 1, 1.2, 1.2 + 0.55 * Math.sin(t * 11), k, 0.5); mele(f.haut, 'x', -0.05, k); },
  pencher(f, t, k) { mele(f.haut, 'x', 0.5, k); mele(f.tete, 'x', 0.3, k); bras(f, 1, 1.1, 0.6, k, -0.1); bras(f, -1, 0.9, 0.9, k, 0.1); },
  figer(f, t, k) { bras(f, 1, 2.25, 0.75, k, 0.12); bras(f, -1, 0.15, 0.2, k, 0.05); mele(f.haut, 'x', -0.06, k); },
  balayer(f, t, k) { const a = Math.sin(t * 3.4 + f.phase); bras(f, 1, 0.6 + 0.25 * a, 0.5, k, -0.28); bras(f, -1, 0.8 + 0.25 * a, 1.0, k, 0.12); f.haut.rotation.y += 0.28 * a * k; mele(f.haut, 'x', 0.22, k); },
  brasse(f, t, k) {
    // bras tendus devant, ils s'écartent, puis reviennent contre la poitrine : la brasse, dans le vide
    const c = (t * 0.5 + f.phase) % 1;
    let ex, cx, ez;
    if (c < 0.35) { const u = c / 0.35; ex = 1.05 + 0.5 * u; cx = 1.6 - 1.4 * u; ez = 0.0; }
    else if (c < 0.7) { const u = (c - 0.35) / 0.35; ex = 1.55 - 0.3 * u; cx = 0.2 + 0.15 * u; ez = 1.1 * u; }
    else { const u = (c - 0.7) / 0.3; ex = 1.25 - 0.2 * u; cx = 0.35 + 1.25 * u; ez = 1.1 - 1.1 * u; }
    for (const s of [-1, 1]) bras(f, s, ex, cx, k, s * ez);
    mele(f.haut, 'x', 0.2, k); mele(f.tete, 'x', -0.18, k);
  },
  frotter(f, t, k) { bras(f, 1, 2.25, 2.35 + 0.12 * Math.sin(t * 13), k, -0.38); mele(f.tete, 'x', 0.12, k); },
  epousseter(f, t, k) { bras(f, 1, 0.45 + 0.3 * Math.sin(t * 10), 1.3, k, -0.35); bras(f, -1, 0.35 + 0.3 * Math.sin(t * 10 + 1.3), 1.2, k, 0.35); mele(f.tete, 'x', 0.25, k); },
  porter(f, t, k) { for (const s of [-1, 1]) bras(f, s, 1.15, 0.65, k, -s * 0.08); },
  souffler(f, t, k) { bras(f, 1, 1.75, 2.25, k, -0.45); bras(f, -1, 1.75, 2.25, k, 0.45); mele(f.tete, 'x', -0.1, k); },
  mainsVides(f, t, k) { for (const s of [-1, 1]) bras(f, s, 1.0, 0.9, k, s * 0.35); mele(f.tete, 'x', 0.38, k); },
  lire(f, t, k) { for (const s of [-1, 1]) bras(f, s, 0.95, 1.35, k, -s * 0.22); mele(f.tete, 'x', 0.38, k); },
  toucher(f, t, k) { for (const s of [-1, 1]) bras(f, s, 1.35 + 0.15 * Math.sin(t * 5 + s), 0.3, k, s * 0.15); }
});

// ── Petits objets tenus en main (le bras pend vers -y : l'objet prolonge l'avant-bras) ──
function louche() { const F = new Fusion(), g = new THREE.Group(); F.ajouter(MATERIAUX.FER, new THREE.CylinderGeometry(0.009, 0.009, 0.46, 5), 0, -0.2, 0); F.ajouter(MATERIAUX.FER, new THREE.SphereGeometry(0.05, 8, 6, 0, PI * 2, PI / 2, PI / 2), 0, -0.42, 0); F.vers(g); return g; }
function balai() { const F = new Fusion(), g = new THREE.Group(), b = new THREE.MeshStandardMaterial({ color: 0x8e7458, roughness: 0.9 }), p = new THREE.MeshStandardMaterial({ color: 0xb09050, roughness: 1 }); F.ajouter(b, new THREE.CylinderGeometry(0.016, 0.016, 1.45, 6), 0, -0.35, 0); F.ajouter(p, new THREE.ConeGeometry(0.11, 0.34, 9), 0, -1.12, 0, PI); F.vers(g); g.rotation.x = 0.35; return g; }

export function construireScenes({ add, moteur, jour, M, cases, flammes, VERRES, fiole }) {
  const visiteur = () => moteur?.visiteur?.() || { x: 2.6, z: 1.5, yaw: 1.2 };
  const occupe = () => !!moteur?.occupe?.();
  const message = (m) => moteur?.toast?.(m, { bas: true });
  const anim = [], contours = [];
  let T = 0, DT = 0, T0 = null;
  const self = { rectangles: [], solTouche: () => false };
  const itin = creerItineraire(P.RECTS, P.PASSAGES, { marge: 0.1 });
  const tex = { fumee: CT.fumee() };

  // ── Déroulé (comme à la taverne) : une scène est un générateur ; yield n : attendre n secondes ; yield f : attendre que f dise vrai ──
  const pistes = [];
  let principale = null;
  function lancer(gen, enFond = false) { const q = { g: gen, att: null }; pistes.push(q); if (!enFond) principale = q; return q; }
  function arreter(q) { const i = pistes.indexOf(q); if (i >= 0) pistes.splice(i, 1); if (principale === q) principale = null; }
  function avancerPistes() {
    for (const q of [...pistes]) {
      for (let n = 0; n < 50; n++) {
        if (typeof q.att === 'number') { q.att -= n ? 0 : DT; if (q.att > 0) break; } else if (typeof q.att === 'function' && !q.att()) break;
        let r; try { r = q.g.next(); } catch (e) { console.error(e); moteur?.bloquer?.(false); r = { done: true }; }
        if (r.done) { arreter(q); break; }
        q.att = r.value ?? 0;
      }
    }
  }
  function dire(p, cle, { crie = false } = {}) {
    const R = REPLIQUES[cle]; p.parleFin = T + R.duree; p.crie = crie;
    Promise.resolve(moteur?.jouer?.(R.url)).then((d) => { if (d > 0) p.parleFin = T + d; });
    return () => p.parleFin < 0;
  }
  let arrive = true;
  const placer = (a) => { arrive = false; moteur?.placer?.(a, () => { arrive = true; }, 0.7); return () => arrive; };
  const bloquer = (oui) => moteur?.bloquer?.(oui);
  const vers = (a, b) => Math.atan2(-(b.x - a.x), -(b.z - a.z));
  const contour = (g, o) => { const c = creerContour(g, o); contours.push(c); return c; };
  const enMain = (f, s, g) => { f.bras[s].main.add(g); return g; };
  const touchable = (g, toucher) => g.traverse((o) => { if (o.isMesh && !o.userData.sansContour) o.userData.action = { type: 'objet', toucher }; });
  const sansRayon = () => {};
  const raycastable = (g, oui) => g.traverse((o) => { if (!o.isMesh || o.userData.sansContour) return; if (oui) delete o.raycast; else o.raycast = sansRayon; });
  // aller quelque part en contournant les meubles ; renvoie de quoi attendre l'arrivée
  function aller(p, x, z, v = 1.4, ry = null) {
    let ok = false; const pts = [...itin(p.a, { x, z }).map((q) => [q.x, q.z]), [x, z]];
    p.marcher(pts, v, () => { ok = true; if (ry !== null) p.ry = ry; });
    return () => ok;
  }
  const loin = (p, d) => Math.hypot(visiteur().x - p.a.x, visiteur().z - p.a.z) > d;

  // ── Personnages : le vêtement peut se couvrir de suie (copie des matériaux pour chacun) ──
  const NOIR = new THREE.Color(0x1c1814);
  function salissable(p) {
    const mats = [];
    p.f.groupe.traverse((o) => { if (o.isMesh && o.material && !Array.isArray(o.material)) { o.material = o.material.clone(); mats.push({ m: o.material, c: o.material.color.clone() }); } });
    p.suie = 0; p.suieCible = 0;
    anim.push(() => { const v = p.suie + (p.suieCible - p.suie) * Math.min(1, DT * (p.suieCible > p.suie ? 30 : 0.5)); if (Math.abs(v - p.suie) > 1e-4) { p.suie = v; for (const q of mats) q.m.color.copy(q.c).lerp(NOIR, v * 0.82); } });
  }
  const E = P.ELIAS_ETABLI, Mt = P.MERLIN_ETABLI, ET = P.ETABLI;
  const aEst = cap(1, 0), aOuest = cap(-1, 0);
  let merlin = null, elias = null;
  const elias17 = jour === 17;
  // Élias (original) : plus petit que Merlin, cheveux bruns courts, petite moustache et petit bouc, robe sombre, cape prune
  elias = creerPerso(add, { vetement: 0x2c2934, robe: true, jambe: 0x1e1a18, chaussure: 0x1a120c, peau: 0xd6a684, cheveux: 0x2a1c14, coiffe: 'court', carrure: 0.96, taille: 0.9, manteau: 0x4a2238, ceinture: 0x6a4a2a, manche: 1, humeur: 1, phase: 1.7 },
    elias17 ? { x: 0.2, z: 0.6, ry: aOuest, gestes: ['balayer'] } : { x: E.x, z: E.z, ry: aOuest, gestes: ['touiller'] });
  {
    // la petite moustache et le petit bouc, placés d'après la bouche
    const poil = new THREE.MeshStandardMaterial({ color: 0x2a1c14, roughness: 1 }), b = elias.f.bouche.position;
    const moustache = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.009, 6, 14, PI * 0.9), poil);
    moustache.position.set(b.x, b.y + 0.012, b.z - 0.006); moustache.rotation.z = PI * 0.05; moustache.scale.set(1.05, 0.7, 0.8); elias.f.tete.add(moustache);
    const bouc = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.05, 8), poil);
    bouc.position.set(b.x, b.y - 0.04, b.z + 0.012); bouc.rotation.set(PI + 0.25, 0, 0); elias.f.tete.add(bouc);
  }
  salissable(elias);
  const louE = elias17 ? null : enMain(elias.f, 1, louche());
  if (!elias17) {
    // Merlin (original, le même que dans la cour) ; le 19, il cherche ses plaques au lieu d'être à l'établi
    merlin = creerPerso(add, { figurant: creerMerlin() }, jour === 19 ? { x: 2.0, z: 0.2, ry: aOuest, gestes: ['brasse'] } : { x: Mt.x, z: Mt.z, ry: aEst, gestes: ['touiller'] });
    salissable(merlin);
  }
  const louM = merlin && jour !== 19 ? enMain(merlin.f, 1, louche()) : null;
  const cElias = contour(elias.f.groupe);

  // ── Fumée : une réserve de sprites qu'on anime (chaudrons, explosion, poussière, poudre) ──
  function nuage(n, couleur, { additif = false, opacite = 0.6 } = {}) {
    const liste = [];
    for (let i = 0; i < n; i++) {
      const m = new THREE.SpriteMaterial({ map: tex.fumee, color: couleur, transparent: true, depthWrite: false, opacity: 0, blending: additif ? THREE.AdditiveBlending : THREE.NormalBlending });
      const s = new THREE.Sprite(m); s.visible = false; s.renderOrder = 3; add(s); liste.push({ s, m, vie: -1, max: 1, p: new THREE.Vector3(), v: new THREE.Vector3(), t0: 0, opa: opacite });
    }
    return {
      liste,
      emettre(p, v, vie, taille = 0.3, opa = opacite) { const q = liste.find((x) => x.vie < 0) || liste[0]; q.p.copy(p); q.v.copy(v); q.vie = 0; q.max = vie; q.taille = taille; q.opa = opa; q.s.visible = true; q.m.rotation = Math.random() * 6; return q; },
      animer(dt, f = null) {
        for (const q of liste) {
          if (q.vie < 0) continue;
          q.vie += dt; const k = q.vie / q.max;
          if (k >= 1) { q.vie = -1; q.s.visible = false; continue; }
          if (f) f(q, dt, k); else q.p.addScaledVector(q.v, dt);
          q.s.position.copy(q.p); q.s.scale.setScalar(q.taille * (1 + k * 2.2));
          q.m.opacity = q.opa * Math.min(1, k * 5) * (1 - k);
        }
      }
    };
  }
  const flash = add(new THREE.PointLight(0xffa050, 0, 7, 1.5)); flash.position.set(ET.x, 1.6, ET.z);
  let flashT = -9; anim.push(() => { const e = T - flashT; flash.intensity = e < 1.2 ? 22 * Math.max(0, 1 - e / 1.2) : 0; });

  // ── Les chaudrons de l'établi (18, 19, 20…) : un pour chacun, sur un petit brasero, et leur fumée colorée ──
  const chaudrons = [];
  let rage = false;                       // le 18, à la fin de la passe d'armes : ils touillent comme des forcenés
  if (!elias17) {
    for (const [x, couleur, qui] of [[ET.x - 0.95, 0x56e07a, 'merlin'], [ET.x + 0.95, 0xb06ae8, 'elias']]) {
      const g = new THREE.Group(); g.position.set(x, ET.h, ET.z + 0.05); add(g);
      const F = new Fusion(), fer = MATERIAUX.FER;
      F.ajouter(fer, new THREE.CylinderGeometry(0.12, 0.09, 0.07, 12), 0, 0.035, 0);
      for (let k = 0; k < 3; k++) F.ajouter(fer, new THREE.BoxGeometry(0.02, 0.1, 0.02), Math.cos(k * 2.1) * 0.1, 0.11, Math.sin(k * 2.1) * 0.1);
      const pts = [[0, 0], [0.09, 0.005], [0.135, 0.07], [0.125, 0.16], [0.14, 0.175], [0.115, 0.175], [0, 0.16]].map(([a, b]) => new THREE.Vector2(a, b));
      F.ajouter(fer, new THREE.LatheGeometry(pts, 16), 0, 0.15, 0);
      F.vers(g);
      const surface = new THREE.Mesh(new THREE.CircleGeometry(0.112, 16), new THREE.MeshBasicMaterial({ color: couleur }));
      surface.rotation.x = -PI / 2; surface.position.y = 0.3; g.add(surface);
      const f = creerFlamme(0.16); f.position.set(0, 0.1, 0); g.add(f); flammes.push(f);
      const fumee = nuage(14, couleur, { opacite: jour === 18 ? 0.55 : 0.3 });
      const noire = nuage(16, 0x1a1612, { opacite: 0.85 });
      chaudrons.push({ g, x, qui, fumee, noire, couleur, surface, prochain: 0 });
    }
  }
  // la fumée colorée monte, et sous les poutres elle part vers l'autre : elles se battent au milieu (le 18)
  anim.push(() => {
    for (const c of chaudrons) {
      c.prochain -= DT;
      if (c.prochain <= 0) { c.prochain = rage ? 0.11 : jour === 18 ? 0.42 : 0.9; c.fumee.emettre(new THREE.Vector3(c.x + (Math.random() - 0.5) * 0.08, ET.h + 0.33, ET.z + 0.05), new THREE.Vector3(0, rage ? 0.9 : 0.45, 0), jour === 18 ? 6 : 4, rage ? 0.24 : 0.16); }
      const dirX = c.qui === 'merlin' ? 1 : -1;
      c.fumee.animer(DT, (q, dt) => {
        const haut = q.p.y > P.H - 0.75;
        q.v.y = haut ? 0.04 : 0.45; q.v.x = jour === 18 && haut ? dirX * 0.32 : 0.04 * Math.sin(T + q.t0);
        q.v.z = haut ? 0.12 * Math.sin(T * 0.7 + q.p.x * 3) : 0;
        q.p.addScaledVector(q.v, dt);
      });
      c.noire.animer(DT, (q, dt) => { q.p.addScaledVector(q.v, dt); q.v.multiplyScalar(1 - dt * 1.6); q.v.y += dt * 0.4; });
      c.surface.material.color.setHex(c.couleur).multiplyScalar(rage ? 1.3 + 0.3 * Math.sin(T * 17 + c.x) : 0.8 + 0.2 * Math.sin(T * 5 + c.x));
    }
  });

  // ════ 17 — Élias, seul, balaie les dégâts de l'explosion ════
  if (elias17) {
    enMain(elias.f, 1, balai());
    // une brume de fumée grise sous les poutres
    const brume = nuage(18, 0x403a34, { opacite: 0.3 });
    for (let i = 0; i < 18; i++) { const q = brume.emettre(new THREE.Vector3(-3 + Math.random() * 6.5, P.H - 0.5 - Math.random() * 0.4, -2.3 + Math.random() * 4.6), new THREE.Vector3((Math.random() - 0.5) * 0.06, 0, (Math.random() - 0.5) * 0.06), 1e9, 0.9 + Math.random() * 0.6, 0.28); q.s.scale.setScalar(q.taille * 2); }
    anim.push(() => { for (const q of brume.liste) { q.p.addScaledVector(q.v, DT); q.s.position.copy(q.p); q.m.opacity = 0.26 + 0.06 * Math.sin(T * 0.3 + q.p.x); } });
    lancer((function* () {
      const tour = [[0.2, 0.6], [1.3, 0.75], [1.2, 1.45], [-0.6, 1.35], [-1.2, 0.5]];
      for (let i = 0; ; i++) {
        elias.seuls('balayer'); elias.regard = null;
        yield () => T - tBoulet > 2.4;                                  // pas pendant « le boulet »
        const [x, z] = tour[i % tour.length]; yield aller(elias, x, z, 0.45);
        yield 3 + Math.random() * 3;
        if (i % 3 === 2) { elias.seuls('rire'); elias.regard = { x: P.X1, z: P.PORTE.z }; yield 2.4; }      // vers la porte : Merlin est dehors
      }
    })(), true);
  }
  // « Oh oh, le boulet ! » : dès qu'on entre, puis si on revient près de lui (au plus une fois par 80 s)
  let tBoulet = -99, bouletEntree = false;
  if (elias17) moteur?.precharger?.(REPLIQUES.boulet.url);
  function* boulet() { tBoulet = T; elias.seuls('rire'); elias.regard = visiteur; yield 0.25; yield dire(elias, 'boulet'); yield 0.7; elias.seuls('balayer'); elias.regard = null; }

  // ════ 18 — Le concours de potions ════
  let sablier = null, uSable = 0, retourne = -9, fige = false, prochainePasse = 12, cycle0 = 0, dureeCycle = 95, nExplosions = 0, derniere = '';
  const fioleM = merlin ? enMain(merlin.f, -1, (() => { const g = new THREE.Group(), F = new Fusion(); F.ajouter(VERRES[0], fiole.tour(fiole.formes[0], 12), 0, -0.02, 0, PI, 0, 0); F.vers(g); g.visible = false; return g; })()) : null;
  const cailloux = [];
  if (jour === 18) {
    // le sablier, entre les deux
    sablier = new THREE.Group(); sablier.position.set(ET.x, ET.h, ET.z - 0.23); add(sablier);
    const pivot = new THREE.Group(); pivot.position.y = 0.17; sablier.add(pivot);
    const bois = new THREE.MeshStandardMaterial({ color: 0x5a3e28, roughness: 0.7 }), verre = new THREE.MeshStandardMaterial({ color: 0xd8e0d0, roughness: 0.05, transparent: true, opacity: 0.3, depthWrite: false });
    const sable = new THREE.MeshStandardMaterial({ color: 0xe0c078, roughness: 0.9 });
    for (const s of [-1, 1]) { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.025, 14), bois); d.position.y = s * 0.16; pivot.add(d); }
    for (let k = 0; k < 3; k++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.32, 5), bois); c.position.set(Math.cos(k * 2.1) * 0.085, 0, Math.sin(k * 2.1) * 0.085); pivot.add(c); }
    for (const s of [-1, 1]) { const v = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.15, 14, 1, true), verre); v.position.y = s * 0.075; v.rotation.x = s > 0 ? 0 : PI; v.rotation.z = s > 0 ? PI : 0; pivot.add(v); }
    const haut = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.12, 14), sable); haut.rotation.x = PI; pivot.add(haut);
    const bas = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.12, 14), sable); pivot.add(bas);
    const filet = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.14, 4), sable); filet.position.y = -0.07; pivot.add(filet);
    anim.push(() => {
      const u = Math.min(1, (T - cycle0) / dureeCycle); uSable = u;
      haut.scale.set(1 - u * 0.75, Math.max(0.02, 1 - u), 1 - u * 0.75); haut.position.y = 0.025 + 0.06 * (1 - u);
      bas.scale.set(0.25 + 0.75 * u, Math.max(0.02, u), 0.25 + 0.75 * u); bas.position.y = -0.16 + 0.012 + 0.06 * u;
      filet.visible = u < 1;
      const e = T - retourne; pivot.rotation.z = e < 1 ? PI * Math.min(1, e) : 0;
    });
    // le clafoutis (il en manque une part)
    const C = new Fusion(), pate = new THREE.MeshStandardMaterial({ color: 0xc8904a, roughness: 0.8 }), fruits = new THREE.MeshStandardMaterial({ color: 0x8a1c22, roughness: 0.5 });
    C.ajouter(MATERIAUX.FER, new THREE.CylinderGeometry(0.15, 0.13, 0.02, 20, 1, false, 0, PI * 2 - 0.9), 0, 0.01, 0);
    C.ajouter(pate, new THREE.CylinderGeometry(0.14, 0.13, 0.045, 20, 1, false, 0, PI * 2 - 0.9), 0, 0.04, 0);
    for (let k = 0; k < 14; k++) { const a = 0.3 + (k / 14) * (PI * 2 - 1.5), d = 0.05 + (k % 3) * 0.03; C.ajouter(fruits, new THREE.SphereGeometry(0.014, 6, 5), Math.sin(a) * d, 0.065, Math.cos(a) * d); }
    const tarte = new THREE.Group(); C.vers(tarte); tarte.position.set(ET.x + 0.66, ET.h, ET.z + 0.3); tarte.rotation.y = 2.2; add(tarte);
    // les cailloux de la pluie de pierres
    for (let i = 0; i < 16; i++) { const m = caillou(0.03 + Math.random() * 0.02); m.visible = false; add(m); cailloux.push({ m, v: new THREE.Vector3(), rebonds: 0, fin: 0 }); }
    anim.push(() => {
      for (const c of cailloux) {
        if (!c.m.visible) continue;
        if (T > c.fin) { c.m.visible = false; continue; }
        c.v.y -= 9.8 * DT; c.m.position.addScaledVector(c.v, DT); c.m.rotation.x += DT * 7 * c.v.length();
        const sol = Math.abs(c.m.position.x - ET.x) < ET.l / 2 && Math.abs(c.m.position.z - ET.z) < ET.p / 2 ? ET.h + 0.03 : 0.03;
        if (c.m.position.y < sol) { c.m.position.y = sol; if (c.rebonds++ < 2) { c.v.y *= -0.35; c.v.x = (Math.random() - 0.5) * 0.8; c.v.z = (Math.random() - 0.5) * 0.8; } else c.v.set(0, 0, 0); }
      }
    });
  }
  // la fiole de Merlin bout et déborde (mousse verte qui coule)
  const mousse = jour === 18 ? nuage(20, 0x6af08a, { opacite: 0.75 }) : null;
  let deborde = -9;
  if (mousse) anim.push(() => {
    if (T - deborde < 2.2 && Math.random() < 0.5) { const p = new THREE.Vector3(); fioleM.getWorldPosition(p); p.y += 0.06; mousse.emettre(p, new THREE.Vector3((Math.random() - 0.5) * 0.3, 0.5 + Math.random() * 0.3, (Math.random() - 0.5) * 0.3), 1.4, 0.06); }
    mousse.animer(DT, (q, dt) => { q.v.y -= 2.2 * dt; q.p.addScaledVector(q.v, dt); if (q.p.y < 0.03) { q.p.y = 0.03; q.v.set(0, 0, 0); } });
  });

  const PASSES = {
    *fiole() {
      merlin.seuls('leverFiole'); fioleM.visible = true; louM.visible = false; elias.seuls('doigt'); elias.regard = () => merlin.a;
      yield 0.5; yield dire(elias, 'fiole'); deborde = T; merlin.geste('non'); merlin.regard = null; yield 2.2;
      fioleM.visible = false; louM.visible = true;
    },
    *pierres() {
      merlin.seuls('sort'); merlin.regard = { x: ET.x, z: ET.z }; yield 1.2;
      flashT = T; flash.color.setHex(0xb070ff);
      for (const c of cailloux) { c.m.visible = true; c.m.position.set(ET.x - 0.7 + Math.random() * 1.5, P.H - 0.15 - Math.random() * 0.3, ET.z + (Math.random() - 0.5) * 0.6); c.v.set(0, -Math.random(), 0); c.rebonds = 0; c.fin = T + 14; }
      yield 0.9; merlin.seuls('touiller'); elias.seuls('hanches'); elias.regard = () => merlin.a; yield 0.3; yield dire(elias, 'pierres');
    },
    *clafoutis() { merlin.seuls('montrer'); merlin.montreX = 1.1; merlin.montreZ = -0.25; merlin.regard = () => elias.a; yield 0.4; yield dire(merlin, 'clafoutis'); elias.seuls('non'); yield 0.8; },
    *compotes() { merlin.seuls('expliquer'); merlin.regard = () => elias.a; yield 1.0; elias.seuls('chasser'); elias.regard = () => merlin.a; merlin.seuls('touiller'); yield dire(elias, 'compotes'); },
    *entendu() {
      merlin.seuls('pencher'); merlin.regard = null;
      elias.seuls('expliquer'); elias.regard = visiteur; yield 0.4; yield dire(elias, 'magie'); elias.seuls('touiller'); elias.regard = null; yield 0.2;
      merlin.seuls('doigt'); merlin.regard = () => elias.a; yield dire(merlin, 'entendu', { crie: true }); yield 0.4;
    }
  };
  function* passe() {
    const noms = Object.keys(PASSES).filter((n) => n !== derniere), nom = noms[Math.floor(Math.random() * noms.length)];
    derniere = nom;
    yield* PASSES[nom]();
    for (const p of [merlin, elias]) { p.seuls('touiller'); p.regard = null; }
    prochainePasse = T + 30 + Math.random() * 10;
  }
  function* explosion() {
    // le sablier est vide : les deux chaudrons explosent en même temps
    flashT = T; flash.color.setHex(0xffa050);
    for (const c of chaudrons) for (let i = 0; i < 16; i++) { const a = Math.random() * PI * 2; c.noire.emettre(new THREE.Vector3(c.x, ET.h + 0.32, ET.z + 0.05), new THREE.Vector3(Math.cos(a) * 1.6, 1.2 + Math.random() * 1.8, Math.sin(a) * 1.6), 3.2 + Math.random(), 0.32, 0.9); }
    for (const p of [merlin, elias]) { p.suieCible = 1; p.seuls(); p.geste('mainsVides'); }
    yield 0.9; merlin.regard = () => elias.a; elias.regard = () => merlin.a; yield 1.2;
    const merlinParle = nExplosions % 2 === 0; nExplosions++;
    yield dire(merlinParle ? merlin : elias, merlinParle ? 'fache' : 'traite');
    yield 0.5;
    for (const p of [merlin, elias]) { p.seuls('epousseter'); p.regard = null; p.suieCible = 0; }
    yield 3; retourne = T; yield 1.0;
    cycle0 = T; dureeCycle = 150 + Math.random() * 30;
    for (const p of [merlin, elias]) p.seuls('touiller');
    prochainePasse = Math.max(prochainePasse, T + 14);
  }
  // ── Le 18, en entrant au labo : la passe d'armes complète, d'une traite (on ne peut pas bouger pendant ce temps) ──
  // Les huit sons de Joel s'enchaînent : la fiole, la pluie de pierres, le clafoutis, les compotes, « sait pas faire de
  // magie » / « j'ai tout entendu », puis ils touillent de rage, le sablier se vide, les deux chaudrons explosent :
  // « On se fâche ! » (Merlin) — « On traite ! » (Élias). Ensuite, on est libre d'aller ouvrir la case 18
  // (et les passes reprennent au hasard, comme avant). Une fois par chargement de la page.
  if (jour === 19) for (const k of ['plaques1', 'plaques2', 'crepes']) moteur?.precharger?.(REPLIQUES[k].url);
  if (jour === 18) for (const k of ['fiole', 'pierres', 'clafoutis', 'compotes', 'magie', 'entendu', 'fache', 'traite']) moteur?.precharger?.(REPLIQUES[k].url);
  const tousDeux = (f) => { for (const p of [merlin, elias]) f(p); };
  function* introduction() {
    faites.add(18); bloquer(true); fige = false;
    tousDeux((p) => { p.seuls('touiller'); p.regard = null; });
    // on s'arrête au milieu de la pièce, face à l'établi : Merlin à gauche, Élias à droite, la case 18 derrière eux
    const la = { x: 0.45, z: 1.3 };
    yield placer({ ...la, yaw: vers(la, { x: ET.x, z: ET.z - 0.4 }), pitch: 0.05 });
    cycle0 = T; dureeCycle = 26;                                     // le sablier part, il se videra à la fin
    yield 0.7;
    // 1. Merlin brandit sa potion, fier de lui ; Élias : « … allez chier dans une fiole »
    merlin.seuls('leverFiole'); fioleM.visible = true; louM.visible = false; merlin.regard = () => elias.a;
    yield 0.9;
    elias.seuls('doigt'); elias.regard = () => merlin.a; yield 0.15;
    yield dire(elias, 'fiole');
    deborde = T; merlin.regard = () => { const p = new THREE.Vector3(); fioleM.getWorldPosition(p); return { x: p.x, z: p.z }; };
    merlin.geste('non'); elias.seuls('rire'); yield 1.7;
    fioleM.visible = false; louM.visible = true; merlin.geste('non', false);
    // 2. Merlin, vexé, lance un sort : pluie de cailloux ; Élias, mains sur les hanches : « Une pluie de pierres en intérieur, donc ! »
    merlin.seuls('sort'); merlin.regard = { x: ET.x, z: ET.z }; elias.seuls('touiller'); elias.regard = null; yield 1.0;
    flashT = T; flash.color.setHex(0xb070ff);
    for (const c of cailloux) { c.m.visible = true; c.m.position.set(ET.x - 0.7 + Math.random() * 1.5, P.H - 0.15 - Math.random() * 0.3, ET.z + (Math.random() - 0.5) * 0.6); c.v.set(0, -Math.random(), 0); c.rebonds = 0; c.fin = T + 40; }
    yield 0.8;
    merlin.seuls('mainsVides'); merlin.regard = null; elias.seuls('hanches'); elias.regard = () => merlin.a; yield 0.25;
    yield dire(elias, 'pierres'); yield 0.3;
    // 3. Merlin montre la tarte entamée : « Vous n'êtes pas le plus fort, Môssieur Élias ! »
    merlin.seuls('montrer'); merlin.montreX = ET.x + 0.66; merlin.montreZ = ET.z + 0.3; merlin.regard = () => elias.a; yield 0.35;
    yield dire(merlin, 'clafoutis');
    // 4. Élias le chasse d'un revers de main : « Préparez vos compotes et foutez-moi la paix ! »
    elias.seuls('chasser'); yield 0.1;
    yield dire(elias, 'compotes');
    merlin.seuls('pencher'); merlin.regard = null; elias.seuls('touiller'); yield 0.7;
    // 5. Élias se tourne vers nous : « Votre Merlin il est bien gentil mais il sait pas faire de magie ! » —
    //    Merlin se redresse d'un coup : « J'ai tout entendu et c'est honteux !! »
    elias.seuls('expliquer'); elias.regard = visiteur; yield 0.3;
    yield dire(elias, 'magie'); yield 0.1;
    merlin.seuls('doigt'); merlin.regard = () => elias.a; elias.seuls('touiller'); elias.regard = () => merlin.a;
    yield dire(merlin, 'entendu', { crie: true }); yield 0.3;
    // 6. ils touillent comme des forcenés en se regardant, la fumée redouble, le sablier se vide
    rage = true; tousDeux((p) => { p.seuls('touiller'); p.rythme = 10; });
    merlin.regard = () => elias.a; elias.regard = () => merlin.a;
    dureeCycle = Math.max(1, T + 2.6 - cycle0);
    yield 2.6;
    // 7. les deux chaudrons explosent ; noirs de suie, ils se regardent… « On se fâche ! » — « On traite ! »
    rage = false; tousDeux((p) => { p.rythme = undefined; });
    flashT = T; flash.color.setHex(0xffa050);
    for (const c of chaudrons) for (let i = 0; i < 16; i++) { const a = Math.random() * PI * 2; c.noire.emettre(new THREE.Vector3(c.x, ET.h + 0.32, ET.z + 0.05), new THREE.Vector3(Math.cos(a) * 1.6, 1.2 + Math.random() * 1.8, Math.sin(a) * 1.6), 3.2 + Math.random(), 0.32, 0.9); }
    tousDeux((p) => { p.suieCible = 1; p.seuls(); p.geste('mainsVides'); p.regard = null; });
    yield 1.0; merlin.regard = () => elias.a; elias.regard = () => merlin.a; yield 1.0;
    merlin.seuls('doigt'); yield dire(merlin, 'fache'); merlin.seuls(); yield 0.25;
    elias.seuls('expliquer'); yield dire(elias, 'traite'); elias.seuls(); yield 0.6;
    tousDeux((p) => { p.seuls('epousseter'); p.regard = null; p.suieCible = 0; });
    yield 2.4; retourne = T; yield 1.0;
    cycle0 = T; dureeCycle = 160 + Math.random() * 20; nExplosions = 0;
    tousDeux((p) => p.seuls('touiller'));
    prochainePasse = T + 35; derniere = 'entendu';
    bloquer(false); principale = null;
    message('À vous : la case 18 vous attend, derrière l\'établi.');
  }
  let introPrete = false;
  self.arrive = () => { introPrete = true; };
  // le visiteur regarde-t-il l'établi ?
  const regardeEtabli = () => {
    const v = visiteur(), dx = ET.x - v.x, dz = ET.z - v.z, d = Math.hypot(dx, dz);
    return d < 6.5 && (d < 2.4 || (dx * -Math.sin(v.yaw) + dz * -Math.cos(v.yaw)) / d > Math.cos(1.0));
  };
  function animer18() {
    const v = visiteur(), dCase = Math.hypot(v.x - P.CASES[18].x, v.z - (P.CASES[18].z + P.CASES[18].recul));
    if (!principale && !fige && dCase < 1.45) {
      // on s'approche de la case : ils s'arrêtent net et nous fixent, la louche en l'air
      fige = true; for (const p of [merlin, elias]) { p.seuls('figer'); p.regard = visiteur; }
    } else if (fige && dCase > 2.3) {
      fige = false; for (const p of [merlin, elias]) { p.seuls('touiller'); p.regard = null; }
    }
    if (principale || fige || occupe()) return;
    if (T - cycle0 > dureeCycle) lancer(explosion());
    else if (T > prochainePasse && regardeEtabli()) lancer(passe());
  }

  // ════ 19 — La case cachée sous une plaque de dissimulation ════
  // Les trois plaques : celle de la case (debout contre le mur ouest), celle des fioles (couchée au-dessus du coffre),
  // celle de Merlin (son tabouret, au milieu de la pièce). Invisibles ; la poudre d'Élias les révèle.
  const Cq = P.CASES[19], plaques = {};
  const matPoudre = () => new THREE.MeshStandardMaterial({ map: LT.poudre(), transparent: true, opacity: 0, depthWrite: false, roughness: 1 });
  const matBois = new THREE.MeshStandardMaterial({ map: LT.plaque(5), roughness: 0.85, transparent: true, opacity: 0 });
  const matTranche = new THREE.MeshStandardMaterial({ color: 0x6a5a44, roughness: 0.9, transparent: true, opacity: 0 });
  function creerPlaque(nom, l, h, e, x, y, z, rx, ry, rz) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.set(rx, ry, rz); add(g);
    const poudre = new THREE.Mesh(new THREE.BoxGeometry(l, h, e), matPoudre()); poudre.userData.ignorerOmbre = true; g.add(poudre);
    const bois = new THREE.Mesh(new THREE.BoxGeometry(l, h, e), [matTranche, matTranche, matTranche, matTranche, matBois, matBois].map((m) => m.clone())); bois.visible = false; g.add(bois);
    poudre.visible = false;
    const q = { nom, g, poudre, bois, etat: 'invisible', k: 0, kc: 0, c: { montrer() {} } };
    anim.push(() => {
      q.k += (q.kc - q.k) * Math.min(1, DT * 2.5);
      if (q.etat === 'poudre') { poudre.visible = true; poudre.material.opacity = q.k * (0.62 + 0.16 * Math.sin(T * 3.2)); }
      if (q.etat === 'bois') { bois.visible = true; for (const m of bois.material) { m.opacity = Math.min(1, q.k); m.transparent = q.k < 0.99; } poudre.material.opacity *= 0.9; if (poudre.material.opacity < 0.02) poudre.visible = false; }
    });
    plaques[nom] = q; return q;
  }
  const montrer = (q, etat) => { q.etat = etat; q.k = 0; q.kc = 1; if (etat === 'bois') q.c.montrer(false); };
  // l'ombre « sans objet », au pied du mur, sous la case cachée (du 17 au 19, tant qu'on ne l'a pas trouvée)
  const ombre = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 2.0), new THREE.MeshBasicMaterial({ map: LT.ombre(), transparent: true, opacity: 0.8, depthWrite: false }));
  ombre.rotation.set(-PI / 2, 0, -0.3); ombre.position.set(P.X0 + 0.62, 0.006, Cq.z + 0.15); ombre.userData.ignorerOmbre = true; ombre.raycast = sansRayon; add(ombre);
  const c19 = cases[19];
  let etat19 = jour === 19 && !faites.has(19) ? 'cache' : jour < 19 ? 'avant' : 'trouvee';
  if (etat19 !== 'trouvee') c19.groupe.visible = false;
  if (etat19 === 'avant') raycastable(c19.groupe, false);
  ombre.visible = etat19 !== 'trouvee';
  // la plaque de la case : 1,75 × 2,0 m, debout devant la case
  const pCase = creerPlaque('case', 1.75, 2.0, 0.04, P.X0 + 0.27, Cq.hauteur - 0.25, Cq.z, 0, PI / 2, 0);
  raycastable(pCase.g, etat19 === 'cache');
  // les fioles qui flottent (sur une plaque couchée au-dessus du coffre) et le tabouret de Merlin : seulement le 19
  let pFioles = null, pSiege = null;
  const fiolesVol = [];
  if (jour === 19) {
    pFioles = creerPlaque('fioles', 0.42, 0.8, 0.03, P.COFFRE.x, 1.02, P.COFFRE.z, -PI / 2, 0, 0);
    for (let i = 0; i < 3; i++) {
      const F = new Fusion(), g = new THREE.Group(); F.ajouter(VERRES[[0, 1, 4][i]], fiole.tour(fiole.formes[[0, 1, 2][i]], 12), 0, 0, 0, 0, 0, 0, 1.35, 1.35, 1.35); F.vers(g);
      g.position.set(P.COFFRE.x + (i - 1) * 0.06, 1.035, P.COFFRE.z - 0.25 + i * 0.25); add(g);
      fiolesVol.push({ g, v: new THREE.Vector3(), tombe: false, casse: false });
    }
    pSiege = creerPlaque('siege', 0.5, 0.42, 0.03, P.SIEGE.x, 0.45, P.SIEGE.z, -PI / 2, 0, 0);
    for (const q of [pFioles, pSiege]) raycastable(q.g, false);
  }
  // après le 19 : la plaque de la case, appuyée contre le mur sud (un peu plus petite qu'elle n'en a l'air)
  if (jour > 19) {
    pCase.g.position.set(0.68, 0.82, P.Z1 - 0.32); pCase.g.rotation.set(-0.16, PI, 0); pCase.g.scale.setScalar(0.8);
    montrer(pCase, 'bois'); pCase.k = 1;
    self.rectangles.push({ x0: -0.1, x1: 1.45, z0: P.Z1 - 0.6, z1: P.Z1 + 1 });
  }
  // la plaque que Merlin emporte (et qui redisparaît dans ses bras)
  let portee = null;
  if (merlin) {
    portee = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.05, 0.03), [matTranche, matTranche, matTranche, matTranche, matBois, matBois].map((m) => { const c = m.clone(); c.opacity = 1; c.transparent = true; return c; }));
    portee.position.set(0, 0.05, -0.42); portee.visible = false; merlin.f.haut.add(portee);
  }
  // les éclats des fioles qui tombent
  const eclats = new Fusion();
  anim.push(() => {
    for (const q of fiolesVol) {
      if (!q.tombe || q.casse) continue;
      q.v.y -= 9.8 * DT; q.g.position.addScaledVector(q.v, DT); q.g.rotation.z += DT * 6;
      if (q.g.position.y < 0.02) {
        q.casse = true; q.g.visible = false;
        const p = q.g.position, coul = q.g.children[0]?.material;
        for (let k = 0; k < 7; k++) eclats.ajouter(coul, new THREE.CircleGeometry(0.02 + Math.random() * 0.025, 3), p.x + (Math.random() - 0.5) * 0.35, 0.006, p.z + (Math.random() - 0.5) * 0.35, -PI / 2, 0, Math.random() * 6);
        eclats.ajouter(coul, new THREE.CircleGeometry(0.16, 14), p.x, 0.004, p.z, -PI / 2);
        const g = new THREE.Group(); add(g); for (const m of eclats.vers(g)) m.raycast = sansRayon;
      }
    }
  });

  // ── Merlin le 19 : la brasse dans le vide, il s'assoit sur rien, il se cogne contre la plaque ──
  let indice = 0, eliasMoque = false, tMarmonne = 0, nMarmonne = 0, crepesDit = false, tCrepes = -99, boucleM = null, assisSurRien = false, chute = -9, quatrePattes = false, choc = -9;
  const grimoire = merlin ? (() => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.045, 0.22), M.cuirLivre); g.add(b); const p = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.012, 0.2), M.parchemin); p.position.y = 0.028; g.add(p); g.position.set(0, 0.05, -0.38); g.rotation.x = -0.5; g.visible = false; merlin.f.haut.add(g); return g; })() : null;
  const ondes = nuage(4, 0xe8f0ff, { additif: true, opacite: 0.7 });
  anim.push(() => ondes.animer(DT, (q) => { q.s.scale.setScalar(0.2 + (q.vie / q.max) * 1.6); }));
  const TOUR = [[2.1, 0.2], [0.9, -0.2], [-1.0, -0.15], [-2.5, 0.3], [-2.75, 1.25], [-1.4, 1.75], [0.6, 1.85], [2.0, 1.45]];
  function* cogner() {
    // vers la case cachée : il avance en tâtonnant et se cogne contre la plaque invisible
    merlin.seuls('toucher'); yield aller(merlin, P.X0 + 0.62, Cq.z + 0.05, 0.5, aOuest);
    choc = T; ondes.emettre(new THREE.Vector3(P.X0 + 0.3, 1.62, Cq.z), new THREE.Vector3(), 0.9, 0.2, 0.7);
    merlin.seuls(); yield 0.45; merlin.seuls('frotter'); yield 1.7; merlin.seuls('brasse');
    yield aller(merlin, P.X0 + 1.4, Cq.z - 0.2, 0.5);
  }
  function* boucleMerlin() {
    for (;;) {
      for (const [i, [x, z]] of TOUR.entries()) {
        merlin.seuls('brasse'); yield aller(merlin, x, z, 0.5);
        if (i === 4 && indice >= 1) yield* cogner();
      }
      // il s'assoit… sur rien (sur sa plaque), et lit son grimoire
      merlin.seuls(); yield aller(merlin, P.SIEGE.x, P.SIEGE.z, 0.7, 0);
      merlin.ry = 0; merlin.assisCible = 1; assisSurRien = true; grimoire.visible = true; merlin.seuls('lire'); yield 7;
      merlin.assisCible = 0; assisSurRien = false; grimoire.visible = false; yield 0.5;
    }
  }
  if (jour === 19 && merlin) {
    if (etat19 === 'cache') boucleM = lancer(boucleMerlin(), true);
    else { quatrePattes = true; boucleM = lancer(aQuatrePattes(), true); }
  }
  function* aQuatrePattes() {
    const pts = [[-1.2, 0.6], [0.9, 0.4], [1.4, 1.5], [-0.8, 1.6]];
    for (let i = 0; ; i++) { merlin.seuls(); const [x, z] = pts[i % pts.length]; yield aller(merlin, x, z, 0.3); yield 2 + Math.random() * 2; }
  }
  // les murs répondent au doigt le 19 (tant que la case n'est pas trouvée) : « il n'y a rien ici… en apparence »
  const zones = [];
  if (etat19 === 'cache') {
    const zone = (l, h, p, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(l, h, p), new THREE.MeshBasicMaterial()); m.visible = false; m.position.set(x, y, z); m.userData.action = { type: 'objet', toucher: (hit) => toucherMur(hit) }; add(m); zones.push(m); };
    zone(0.04, 2.6, P.Z1 - P.Z0, P.X0 + 0.05, 1.55, 0);
    zone(P.X1 - P.X0, 2.6, 0.04, 0, 1.55, P.Z0 + 0.05);
    zone(P.X1 - P.X0, 2.6, 0.04, 0, 1.55, P.Z1 - 0.05);
  }
  function toucherMur(hit) {
    if (etat19 !== 'cache' || principale) return;
    const p = hit?.point;
    if (p && p.x < P.X0 + 0.4 && Math.abs(p.z - Cq.z) < 0.95 && p.y > 0.55 && p.y < 2.75) { lancer(revelerCase()); return; }
    echecs19++; message('Il n\'y a rien ici… en apparence.');
  }
  if (jour === 19) {
    touchable(pCase.g, () => { if (!principale && (etat19 === 'cache' || etat19 === 'poudre')) lancer(revelerCase()); });
    touchable(pFioles.g, () => { if (!principale && pFioles.etat === 'poudre') lancer(revelerFioles()); });
    touchable(pSiege.g, () => { if (!principale && pSiege.etat === 'poudre') lancer(revelerSiege()); });
    touchable(elias.f.groupe, () => toucherElias());
  }
  c19.avantOuverture = () => {
    if (jour !== 19 || etat19 === 'trouvee') return false;
    if (!principale) lancer(revelerCase());
    return true;
  };
  function toucherElias() {
    if (principale || etat19 !== 'cache') return;
    if (indice >= 2) lancer(poudre());
    else if (!elias.parle && T - tCrepes > 8) lancer(crepes(), true);
  }
  function* crepes() { crepesDit = true; eliasMoque = true; yield () => !merlin.parle; yield 0.4; tCrepes = T; elias.seuls('rire'); elias.regard = visiteur; yield 0.6; elias.seuls('expliquer'); yield () => !merlin.parle; yield dire(elias, 'crepes'); eliasMoque = false; tMarmonne = Math.max(tMarmonne, T + 2.5); elias.seuls('touiller'); if (indice >= 2 && etat19 === 'cache') { elias.geste('signe'); } else elias.regard = null; }
  function* poudre() {
    etat19 = 'poudre'; bloquer(true); cElias.montrer(false);
    if (boucleM) { arreter(boucleM); boucleM = null; }
    merlin.seuls(); merlin.regard = () => elias.a; if (merlin.marche) merlin.a.chemin = null;
    const la = { x: 2.35, z: 0.45 };
    yield placer({ ...la, yaw: vers(la, { x: -1.0, z: 0.9 }), pitch: -0.05 });
    elias.seuls('souffler'); elias.regard = visiteur; louE.visible = false; yield 0.8;
    // il souffle : un nuage de poudre blanche envahit la pièce, puis retombe
    const de = new THREE.Vector3(E.x - 0.3, 1.55, E.z + 0.1);
    for (let i = 0; i < 26; i++) { const c = new THREE.Vector3(P.X0 + 0.6 + Math.random() * 7, 0.6 + Math.random() * 1.8, P.Z0 + 0.6 + Math.random() * 5); poudreNuage.emettre(de, c.sub(de).multiplyScalar(0.55), 3.6 + Math.random(), 0.35, 0.55); }
    yield 1.6;
    for (const q of [pCase, pFioles, pSiege]) { montrer(q, 'poudre'); q.c.montrer(true); raycastable(q.g, true); }
    elias.seuls('touiller'); elias.regard = null; louE.visible = true;
    // Merlin retourne s'asseoir sur sa plaque, sans s'en rendre compte
    yield 1.0;
    merlin.seuls(); const fin = aller(merlin, P.SIEGE.x, P.SIEGE.z, 1.0, 0);
    bloquer(false); principale = null;
    message('La poudre révèle trois plaques ! Touchez-les.');
    yield fin; merlin.ry = 0; merlin.assisCible = 1; assisSurRien = true; grimoire.visible = true; merlin.seuls('lire');
  }
  const poudreNuage = nuage(26, 0xf4f0e6, { opacite: 0.55 });
  anim.push(() => poudreNuage.animer(DT, (q, dt) => { q.p.addScaledVector(q.v, dt); q.v.multiplyScalar(1 - dt * 1.4); q.v.y -= dt * 0.12; }));
  function* revelerFioles() {
    montrer(pFioles, 'bois'); merlin.regard = { x: P.COFFRE.x, z: P.COFFRE.z }; yield 0.7;
    // la planche bascule et les fioles glissent, tombent, se brisent
    const t0 = T; yield () => { const k = Math.min(1, (T - t0) / 0.5); pFioles.g.rotation.z = -0.5 * k; return k >= 1; };
    fiolesVol.forEach((q, i) => { q.tombe = true; q.v.set(-0.6 - i * 0.1, 0.3, (Math.random() - 0.5) * 0.3); });
    yield 0.5; pFioles.g.visible = false; merlin.geste('non'); yield 1.2; merlin.geste('non', false); merlin.regard = null;
  }
  function* revelerSiege() {
    montrer(pSiege, 'bois'); yield 0.6;
    if (assisSurRien) { chute = T; grimoire.visible = false; yield 1.6; assisSurRien = false; merlin.assisCible = 0; chute = -9; merlin.seuls('frotter'); yield 1.4; merlin.seuls(); }
    const t0 = T;
    yield () => { const k = Math.min(1, (T - t0) / 0.4); pSiege.g.position.y = 0.45 - 0.42 * k; return k >= 1; };
    raycastable(pSiege.g, false);
  }
  function* revelerCase() {
    if (etat19 === 'trouvee') return;
    etat19 = 'trouvee'; bloquer(true); cElias.montrer(false); elias.geste('signe', false);
    for (const z of zones) z.raycast = sansRayon;
    if (boucleM) { arreter(boucleM); boucleM = null; }
    if (assisSurRien) { assisSurRien = false; merlin.assisCible = 0; grimoire.visible = false; }
    const la = { x: P.X0 + 2.5, z: Cq.z - 0.55 };
    yield placer({ ...la, yaw: vers(la, { x: P.X0, z: Cq.z + 0.1 }), pitch: 0.02 });
    montrer(pCase, 'bois'); yield 0.9;
    // Merlin accourt
    merlin.seuls(); merlin.regard = null; yield aller(merlin, P.X0 + 0.72, Cq.z + 0.05, 1.8, aOuest); yield 0.25;
    merlin.seuls('hourra'); dire(merlin, 'trouve'); yield 1.3;
    // il la soulève fièrement : la case est là
    merlin.seuls('porter'); pCase.g.visible = false; portee.visible = true; for (const m of portee.material) m.opacity = 1;
    c19.groupe.visible = true; ombre.visible = false; raycastable(c19.groupe, true); raycastable(pCase.g, false);
    ondes.emettre(new THREE.Vector3(P.X0 + 0.3, Cq.hauteur, Cq.z), new THREE.Vector3(), 1.0, 0.4, 0.8);
    yield 0.4;
    faites.add(19); bloquer(false); principale = null;
    message('La case 19 était là, sous la plaque ! Touchez-la.');
    // il l'emporte… et elle redevient invisible dans ses bras
    yield aller(merlin, 0.2, 0.9, 0.7);
    const t0 = T; yield () => { const k = Math.min(1, (T - t0) / 1.4); for (const m of portee.material) m.opacity = 1 - k; return k >= 1; };
    portee.visible = false; merlin.ry = cap(0.5, 1); merlin.seuls('mainsVides'); yield 0.8; merlin.geste('non'); yield 1.4; merlin.seuls();
    // et il repart à quatre pattes pour la chercher
    quatrePattes = true; boucleM = lancer(aQuatrePattes(), true);
  }

  // ════ 20 et après : calme ════
  // (les chaudrons fument doucement, ils touillent chacun de leur côté)

  self.animer = (t, dt) => {
    T = t; DT = dt; if (T0 === null) { T0 = t; cycle0 = t; prochainePasse = t + 12; }
    if (!occupe()) {
      const v = visiteur();
      if (jour === 18 && merlin && !faites.has(18) && !principale && (introPrete || T - T0 > 4)) lancer(introduction());
      if (jour === 18 && merlin) animer18();
      if (elias17 && !principale) {
        if (!bouletEntree) { if (T - T0 > 1.2) { bouletEntree = true; lancer(boulet(), true); } }
        else if (T - tBoulet > 80 && Math.hypot(v.x - elias.a.x, v.z - elias.a.z) < 3.2) lancer(boulet(), true);
      }
      if (jour === 19 && etat19 === 'cache') {
        if (tempsLabo === null) { try { tempsLabo = +localStorage.getItem(CLE_TEMPS_LABO + jour) || 0; } catch { tempsLabo = 0; } }
        tempsLabo += DT;
        if (Math.floor(tempsLabo / 2) !== Math.floor((tempsLabo - DT) / 2)) { try { localStorage.setItem(CLE_TEMPS_LABO + jour, tempsLabo.toFixed(1)); } catch { /* rien */ } }
        const tl = tempsLabo;
        const n = tl > 110 || echecs19 >= 2 ? 2 : tl > 45 || echecs19 >= 1 ? 1 : 0;
        if (n > indice) {
          indice = n;
          if (n === 2) { cElias.montrer(true); elias.geste('signe'); elias.regard = visiteur; message('Élias a l\'air d\'en savoir plus… Touchez-le.'); }
        }
        // Élias se moque, la première fois qu'on passe près de lui
        if (!crepesDit && !principale && !merlin.parle && Math.hypot(v.x - elias.a.x, v.z - elias.a.z) < 3.4) lancer(crepes(), true);
        // Merlin marmonne en cherchant
        // (toutes les 10 à 15 s, d'un début de réplique au suivant, et au moins 3 s de silence entre deux)
        if (!tMarmonne) tMarmonne = T + 2.5;
        if (boucleM && !merlin.parle && !elias.parle && !eliasMoque && !principale && T > tMarmonne && !loin(merlin, 6.5)) { const cle = nMarmonne++ % 2 ? 'plaques2' : 'plaques1'; tMarmonne = T + Math.max(10 + Math.random() * 5, REPLIQUES[cle].duree + 3); dire(merlin, cle); }
      }
    }
    avancerPistes();
    for (const f of anim) f();
    for (const p of [merlin, elias]) if (p) p.animer(t, dt);
    // retouches de pose après l'animation commune
    if (merlin) {
      const f = merlin.f;
      if (chute > 0) { const k = Math.min(1, (T - chute) / 0.25); f.corps.position.y = -0.385 - 0.42 * k; f.haut.rotation.x = -0.35 * k; for (const s of [-1, 1]) { f.bras[s].epaule.rotation.x = 2.4 + 0.3 * Math.sin(T * 14 + s); f.bras[s].epaule.rotation.z = s * 0.6; } }
      if (quatrePattes && !merlin.parle) { const m = merlin.marche, a = T * 4; f.accroupi(0.78); f.corps.position.y = -0.5; f.haut.rotation.x = 0.75; for (const s of [-1, 1]) { f.bras[s].epaule.rotation.x = 1.25 + (m ? 0.35 * Math.sin(a + (s > 0 ? 0 : PI)) : 0.1 * Math.sin(T * 2 + s)); f.bras[s].coude.rotation.x = 0.1; f.bras[s].epaule.rotation.z = s * 0.12; } f.tete.rotation.x = -0.5; }
      const e = T - choc; if (e < 0.5) f.haut.rotation.x -= 0.4 * Math.sin((e / 0.5) * PI);
    }
    for (const c of contours) c.animer(t, dt);
  };
  self.test = { get etat() { return { etat19, indice, echecs: echecs19, tempsLabo, fige, uSable, nExplosions, principale: !!principale, faites: [...faites], crepesDit }; }, merlin, elias, plaques, passe: (n) => { derniere = ''; lancer((function* () { yield* PASSES[n](); for (const p of [merlin, elias]) { p.seuls('touiller'); p.regard = null; } })()); }, exploser: () => lancer(explosion()), poudre: () => lancer(poudre()), toucherMur, revelerCase: () => lancer(revelerCase()), revelerFioles: () => lancer(revelerFioles()), revelerSiege: () => lancer(revelerSiege()), set indice(n) { indice = n; }, reinit() { T0 = null; }, introduction: () => lancer(introduction()) };
  return self;
}
