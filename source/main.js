// Calendrier de l'Avent Kaamelott — moteur : salle 3D, déplacements, cases à volets, lecteur plein écran, vue simple
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import * as T from './textures.js';
import { chargerGif } from './gif.js';
import { chargerRessources } from './chargement.js';
import * as tableRonde from './salles/tableRonde.js';
import * as salleAManger from './salles/salleAManger.js';
import * as chambreDuRoi from './salles/chambreDuRoi.js';
import * as salleDuTrone from './salles/salleDuTrone.js';
import * as cour from './salles/cour.js';
import * as labo from './salles/labo.js';
import * as chemin from './salles/chemin.js';
import * as taverne from './salles/taverne.js';

const D = window.CALENDRIER || { annee: 2026, salles: [], cases: [], decor: [] };
// Une entrée par salle modélisée. Les salles suivantes s'ajoutent ici, semaine après semaine.
const CONSTRUCTEURS = {
  'table-ronde': { construire: tableRonde.construireTableRonde, ressources: tableRonde.ressources },
  'salle-a-manger': { construire: salleAManger.construireSalleAManger, ressources: salleAManger.ressources },
  'chambre-du-roi': { construire: chambreDuRoi.construireChambreDuRoi, ressources: chambreDuRoi.ressources },
  'salle-du-trone': { construire: salleDuTrone.construireSalleDuTrone, ressources: salleDuTrone.ressources },
  'cour': { construire: cour.construireCour, ressources: cour.ressources },
  'labo-merlin': { construire: labo.construireLabo, ressources: labo.ressources },
  'chemin': { construire: chemin.construireChemin, ressources: chemin.ressources },
  'taverne': { construire: taverne.construireTaverne, ressources: taverne.ressources }
};

const $ = (s) => document.querySelector(s);
const APERCU = /apercu/.test(location.hash) || /apercu/.test(location.search);
const CLE = 'kaamelott-avent-vus-' + D.annee;
const CLE_APERCU = 'kaamelott-avent-apercu-jour';
const CLE_SALLE = 'kaamelott-avent-salle-vue-';
const OEIL = 1.65;
const MOUVEMENT_REDUIT = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ── Dates ──
// En aperçu, on choisit le jour simulé ; sinon c'est la vraie date. À partir du 25 décembre, tout le monde peut
// choisir le jour à revoir (REVOIR) : on arrive à Noël, et le choix ne vaut que pour l'onglet en cours.
let jourSimule = 0;
const dateCase = (j) => new Date(D.annee, 11, j);
// Date du jour à l'heure suisse, quel que soit le fuseau de l'appareil (famille à l'étranger comprise) :
// le jour change à minuit, heure de Suisse.
function dateSuisse() {
  try {
    const p = {};
    for (const x of new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Zurich', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date())) p[x.type] = +x.value;
    if (p.year && p.month && p.day) return { a: p.year, m: p.month, j: p.day };
  } catch { /* Intl indisponible : heure de l'appareil */ }
  const n = new Date();
  return { a: n.getFullYear(), m: n.getMonth() + 1, j: n.getDate() };
}
const REVOIR = !APERCU && (() => { const { a, m, j } = dateSuisse(); return a > D.annee || (a === D.annee && m === 12 && j >= 25); })();
const CLE_REVOIR = 'kaamelott-avent-revoir-jour';
if (APERCU) {
  try { jourSimule = +localStorage.getItem(CLE_APERCU) || 1; } catch { jourSimule = 1; }
} else if (REVOIR) {
  try { jourSimule = +sessionStorage.getItem(CLE_REVOIR) || 25; } catch { jourSimule = 25; }
}
function jourDuCalendrier() {
  if (jourSimule) return jourSimule;
  const { a, m, j } = dateSuisse();
  if (a < D.annee || (a === D.annee && m < 12)) return +D.avantPremiere || 0; // avant-première : case(s) déjà ouverte(s) avant décembre
  if (a === D.annee && m === 12) return Math.min(j, 25);
  return 25;
}
// une case s'ouvre à sa date…
const estOuverte = (j) => j <= jourDuCalendrier();
// …mais son GIF et sa réplique ne s'affichent au mur que le lendemain (pas de spoil)
const estReveleeAuMur = (j) => j < jourDuCalendrier();

// ── Contenu ──
const infos = (j) => D.cases.find((c) => c.jour === j) || { jour: j };
function idYoutube(v) {
  if (!v) return '';
  const m = String(v).match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/);
  if (m) return m[1];
  return /^[\w-]{11}$/.test(v) ? v : '';
}
// Un jour peut avoir une ou plusieurs répliques (l'ancien format à une réplique est accepté aussi)
function repliques(d) {
  if (Array.isArray(d.repliques) && d.repliques.length) {
    return d.repliques.map((r) => ({ texte: r.texte || r.replique || '', personnage: r.personnage || '', gif: r.gif || '', mp3: r.mp3 || '', mp4: r.mp4 || '' }));
  }
  return [{ texte: d.replique || '', personnage: d.personnage || '', gif: d.gif || '', mp3: d.mp3 || '', mp4: d.mp4 || '' }];
}
const guillemets = (r) => (r.texte ? `« ${r.texte} »` : 'Réplique à renseigner');
const mp3sDu = (d) => repliques(d).map((r) => r.mp3).filter(Boolean);

// ── Cases déjà regardées dans ce navigateur (pour la vue simple) ──
let vus = new Set();
try { vus = new Set(JSON.parse(localStorage.getItem(CLE) || '[]')); } catch { /* stockage indisponible */ }
function marquerVu(j) {
  vus.add(j);
  try { localStorage.setItem(CLE, JSON.stringify([...vus])); } catch { /* tant pis */ }
}

// ── Petits messages ──
let minuteurToast = 0;
function toast(msg, { bas = false } = {}) {
  const el = $('#toast');
  el.classList.toggle('bas', bas);      // en bas de l'écran, pour ne pas cacher une scène
  el.textContent = msg; el.hidden = false;
  clearTimeout(minuteurToast);
  minuteurToast = setTimeout(() => { el.hidden = true; }, 2800);
}

// ── Son ──
let audioCtx = null, sonActif = true, sourcesCourantes = [];
const tampons = new Map();
const dejaJoue = new Set();
function initAudio() {
  if (audioCtx) { if (audioCtx.state !== 'running') audioCtx.resume().catch(() => {}); return; }
  try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); audioCtx.resume(); } catch { audioCtx = null; }
}
async function tampon(url) {
  let b = tampons.get(url);
  if (!b) {
    const r = await fetch(url);
    b = await audioCtx.decodeAudioData(await r.arrayBuffer());
    tampons.set(url, b);
  }
  return b;
}
function couperSon() {
  for (const s of sourcesCourantes) { try { s.stop(); } catch { /* déjà fini */ } }
  sourcesCourantes = [];
}
// Joue un ou plusieurs fichiers à la suite ; renvoie la durée totale (s), ou 0 si rien n'a été joué
async function jouer(urls) {
  const liste = [].concat(urls).filter(Boolean);
  if (!audioCtx || !sonActif || !liste.length) return 0;
  try {
    if (audioCtx.state === 'suspended') await audioCtx.resume();
    const bufs = await Promise.all(liste.map(tampon));
    couperSon();
    const t0 = audioCtx.currentTime + 0.02;
    let t = t0;
    for (const b of bufs) {
      const s = audioCtx.createBufferSource();
      s.buffer = b; s.connect(audioCtx.destination); s.start(t);
      sourcesCourantes.push(s);
      t += b.duration + 0.6;
    }
    return t - t0 - 0.6;
  } catch { /* fichier absent ou format non pris en charge */ }
  return 0;
}

// Sons fabriqués (cloche, feu d'artifice, musique du 24) : faire(ctx, sortie, t0) branche ses notes sur « sortie » ;
// renvoie de quoi les couper en douceur, ou null si le son est coupé ou pas encore débloqué
const sorties = new Set();
function synthe(faire) {
  if (!audioCtx || !sonActif) return null;
  const g = audioCtx.createGain(); g.connect(audioCtx.destination); sorties.add(g);
  try { faire(audioCtx, g, audioCtx.currentTime + 0.03); } catch { /* son fabriqué impossible ici */ }
  return { couper: (d = 0.4) => couperSortie(g, d) };
}
function couperSortie(g, d = 0.4) {
  if (!sorties.delete(g)) return;
  const t = audioCtx.currentTime;
  g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + d);
  setTimeout(() => g.disconnect(), d * 1000 + 100);
}

// ── Plein écran (demandé au moment du toucher, seul moment où le navigateur l'accepte) ──
let pleinEcranParNous = false;
function demanderPleinEcran() {
  const el = document.documentElement;
  if (document.fullscreenElement || !el.requestFullscreen) return;
  el.requestFullscreen().then(() => { pleinEcranParNous = true; }).catch(() => { /* refusé : la page reste en grand */ });
}
function quitterPleinEcran() {
  if (pleinEcranParNous && document.fullscreenElement) document.exitFullscreen().catch(() => {});
  pleinEcranParNous = false;
}

// Bouton « Plein écran » : le château occupe tout l'écran, jusqu'à ce qu'on le quitte.
// (Quand c'est ce bouton qui l'a demandé, la fin d'un épisode ne le quitte pas.)
// Caché là où le navigateur ne sait pas le faire (iPhone, appli sur l'écran d'accueil).
const elementPleinEcran = () => document.fullscreenElement || document.webkitFullscreenElement || null;
function basculerPleinEcran() {
  const el = document.documentElement;
  if (elementPleinEcran()) {
    pleinEcranParNous = false;
    (document.exitFullscreen || document.webkitExitFullscreen)?.call(document);
    return;
  }
  const demande = el.requestFullscreen || el.webkitRequestFullscreen;
  if (!demande) return;
  pleinEcranParNous = false;
  try { const r = demande.call(el); if (r?.catch) r.catch(() => toast('Le navigateur a refusé le plein écran.')); } catch { /* refusé */ }
}
function majBoutonPleinEcran() {
  const b = document.querySelector('#btnPleinEcran');
  if (!b) return;
  const actif = !!elementPleinEcran();
  b.setAttribute('aria-pressed', String(actif));
  b.querySelector('.lib').textContent = actif ? 'Quitter le plein écran' : 'Plein écran';
}

// ── Scène 3D ──
const canvas = $('#scene');
let renderer = null;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch { renderer = null; }

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, 1, 0.05, 60);
camera.rotation.order = 'YXZ';
// ── Qualité selon l'appareil (et rabaissée automatiquement si ça rame) ──
const TACTILE = matchMedia('(pointer: coarse)').matches;
const MODESTE = (navigator.hardwareConcurrency || 4) <= 4 || (navigator.deviceMemory || 4) <= 3;
let qualite = MODESTE ? 'basse' : TACTILE ? 'moyenne' : 'haute';
const ratioMax = () => (qualite === 'haute' ? 1.75 : qualite === 'moyenne' ? 1.5 : 1.25);

// Étalonnage façon série : ombres légèrement froides, hautes lumières ambrées, couleurs un peu éteintes,
// contraste doux, vignettage et grain de pellicule
const ETALONNAGE = {
  uniforms: { tDiffuse: { value: null }, temps: { value: 0 }, resolution: { value: new THREE.Vector2(1, 1) } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float temps; uniform vec2 resolution; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      c = mix(vec3(l), c, 0.82);
      vec3 ombres = vec3(0.90, 0.97, 1.05), hautes = vec3(1.07, 1.0, 0.86);
      c *= mix(ombres, hautes, smoothstep(0.05, 0.75, l));
      c = mix(c, c * c * (3.0 - 2.0 * c), 0.22);
      c = c * 0.96 + 0.015;
      float d = distance(vUv, vec2(0.5));
      c *= mix(1.0, 0.5, smoothstep(0.32, 0.86, d));
      float n = fract(sin(dot(vUv * resolution + temps * 61.0, vec2(12.9898, 78.233))) * 43758.5453);
      c += (n - 0.5) * 0.03;
      gl_FragColor = vec4(c, 1.0);
    }`
};
let composer = null, bloom = null, etalonnage = null;
function preparerRendu() {
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth / 2, innerHeight / 2), 0.55, 0.55, 0.88);
  bloom.enabled = qualite !== 'basse';
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  etalonnage = new ShaderPass(ETALONNAGE);
  composer.addPass(etalonnage);
  redim();
}
function rendre(t = 0) {
  if (composer) { etalonnage.uniforms.temps.value = t % 100; composer.render(); }
  else renderer.render(scene, camera);
}
function appliquerQualiteSalle() {
  if (!salle?.lumieresOmbre) return;
  for (const l of salle.lumieresOmbre.fortes) l.castShadow = qualite !== 'basse';
  for (const l of salle.lumieresOmbre.legeres) l.shadow.mapSize.set(qualite === 'basse' ? 512 : 1024, qualite === 'basse' ? 512 : 1024);
}
// si l'appareil peine (moins de ~25 images/s), on allège : ombres du feu et halo coupés, moins de pixels
let mesure = { n: 0, somme: 0, fait: false };
function surveillerFluidite(dtReel) {
  if (mesure.fait || qualite === 'basse') return;
  mesure.n++; mesure.somme += dtReel;
  if (mesure.n < 90) return;
  mesure.fait = true;
  if (mesure.somme / mesure.n > 0.04) {
    qualite = 'basse';
    if (bloom) bloom.enabled = false;
    appliquerQualiteSalle();
    redim();
  }
}

function redim() {
  if (!renderer) return;
  const w = innerWidth, h = innerHeight;
  renderer.setPixelRatio(Math.min(devicePixelRatio, ratioMax()));
  renderer.setSize(w, h, false);
  if (composer) {
    composer.setPixelRatio(Math.min(devicePixelRatio, ratioMax()));
    composer.setSize(w, h);
    bloom?.resolution.set(w / 2, h / 2);
    etalonnage?.uniforms.resolution.value.set(w, h);
  }
  camera.aspect = w / h;
  camera.fov = w < h ? 78 : 64;
  camera.updateProjectionMatrix();
}
if (renderer) {
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  addEventListener('resize', redim);
  redim();
}

let salle = null;
// Salles dans l'ordre du calendrier
const salleVoisine = (id, sens) => { const i = D.salles.findIndex((s) => s.id === id); return i < 0 ? null : D.salles[i + sens] || null; };
// Premier jour où l'on peut entrer dans une salle : « ouverture » si la salle en donne une (la cour s'ouvre le 14
// alors que sa seule case est la 24), sinon son premier jour de case.
const premierJour = (s) => (s?.ouverture ? +s.ouverture : s?.jours?.length ? Math.min(...s.jours) : 25);
const salleParId = (id) => D.salles.find((s) => s.id === id) || null;
const etat = { yaw: 0, pitch: -0.04, cible: null, suite: [], glisse: null, parcours: null, oeil: OEIL, oeilCible: OEIL };
const gifs = new Map();
let modaleOuverte = false;
const regardees = new Set();      // épisodes ouverts depuis le chargement de la page
let sequenceEnCours = false;

// Libère la mémoire de la salle qu'on quitte (une seule salle chargée à la fois)
function liberer(groupe) {
  groupe.traverse((o) => {
    o.geometry?.dispose();
    for (const m of [].concat(o.material || [])) {
      for (const k of ['map', 'normalMap']) if (m[k] && !m[k].userData?.gif) m[k].dispose();
      m.dispose();
    }
  });
}

// Reflets chauds pour le métal et le cuir : un environnement de feu de bois, très discret
function environnementChaud() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128;
  const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 128);
  gr.addColorStop(0, '#120b06'); gr.addColorStop(0.45, '#5e4430'); gr.addColorStop(0.55, '#b08860'); gr.addColorStop(1, '#1a120c');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 128);
  const t = new THREE.CanvasTexture(c);
  t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace;
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromEquirectangular(t).texture;
  pm.dispose(); t.dispose();
  return env;
}

async function chargerSalle(id, progres) {
  const def = CONSTRUCTEURS[id];
  const res = await chargerRessources(def.ressources, progres);
  if (salle) { scene.remove(salle.groupe); liberer(salle.groupe); gifs.clear(); }
  boutonAction(null); etat.oeil = etat.oeilCible = OEIL; etat.suite = []; premierGeste = 0;
  salle = def.construire({ decor: D.decor || [], res, moteur });
  salle.id = id;
  // Les portes mènent aux salles voisines dans l'ordre de calendrier.js (et s'ouvrent à leur premier jour).
  // Une porte peut aussi nommer elle-même sa destination (porte.vers) et son jour (porte.jour) ;
  // une salle « carrefour » (la cour) en fournit plusieurs dans salle.portes.
  const suivante = salleVoisine(id, 1), precedente = salleVoisine(id, -1);
  if (salle.porte) {
    salle.porte.versSalle = salle.porte.vers ?? suivante?.id ?? '';
    salle.porte.jour ??= premierJour(salleParId(salle.porte.versSalle));
  }
  if (salle.porteRetour) salle.porteRetour.versSalle = salle.porteRetour.vers ?? precedente?.id ?? '';
  for (const p of salle.portes || []) {
    p.versSalle = p.vers || '';
    if (p.jour === undefined && p.versSalle) p.jour = premierJour(salleParId(p.versSalle));
  }
  salle.toutesPortes = [...(salle.portes || []), salle.porte, salle.porteRetour].filter(Boolean);
  appliquerQualiteSalle();
  scene.add(salle.groupe);
  scene.background = salle.fond || new THREE.Color(salle.brouillard);
  scene.backgroundIntensity = 1;                       // (la nuit du 24 assombrit le ciel de la cour)
  // brouillard et portée de la vue : une salle en extérieur voit plus loin
  scene.fog = new THREE.Fog(salle.brouillard, salle.brouillardPres ?? 14, salle.brouillardLoin ?? 34);
  camera.far = salle.lointain ?? 60;
  camera.updateProjectionMatrix();
  camera.position.set(salle.depart.x, OEIL, salle.depart.z);
  etat.yaw = salle.depart.yaw; etat.pitch = (salle.depart.pitch ?? 0) + (innerWidth < innerHeight ? 0.06 : 0); etat.cible = null; etat.glisse = null; etat.parcours = null;
  $('#nomSalle').textContent = D.salles.find((s) => s.id === id)?.nom || '';
  dejaJoue.clear();
  for (const j of Object.keys(salle.cases).map(Number)) {
    majCase(j);
    const c = salle.cases[j];
    c.ouverture = c.cible;
    if (distanceCase(j) < 3.2) dejaJoue.add(j);
  }
}

function distanceCase(j) {
  const c = salle.cases[j];
  return Math.hypot(camera.position.x - c.position.x, camera.position.z - c.position.z);
}

function remplacerTexture(mat, tex) {
  if (mat.map && mat.map !== tex && !mat.map.userData?.gif) mat.map.dispose();
  mat.map = tex; mat.color.setScalar(1); mat.needsUpdate = true;
}

// Recadre un GIF dans la case sans couper le bas (où sont les sous-titres)
function ajusterCadre(c, ratioGif, tex) {
  const r = c.cadreRatio;
  if (ratioGif > r) { tex.repeat.set(r / ratioGif, 1); tex.offset.set((1 - r / ratioGif) / 2, 0); }
  else { tex.repeat.set(1, ratioGif / r); tex.offset.set(0, 0); }
}

// État d'une case au mur : fermée, à ouvrir aujourd'hui, ou révélée (dès le lendemain)
function majCase(j) {
  const c = salle?.cases[j];
  if (!c) return;
  const ouverte = estOuverte(j), revelee = estReveleeAuMur(j), d = infos(j);
  for (const m of c.matsVolets) m.color.setScalar(ouverte ? 1 : 0.45);
  c.pulse = ouverte && !revelee;
  c.cible = revelee ? 1 : 0;
  c.lumiereCible = 0;
  if (!revelee) return;

  const R = repliques(d);
  const lignes = R.map(guillemets);
  const persos = [...new Set(R.map((r) => r.personnage).filter(Boolean))];
  if (persos.length === 1) lignes.push('— ' + persos[0]);
  remplacerTexture(c.plaque.material, T.parchemin(lignes, { taille: 40, siTropLong: { W: 1088, H: 400, taille: 64 } }));
  const texte = () => remplacerTexture(c.ecran.material, T.parchemin(R.map(guillemets), { W: 512, H: 376, taille: 40, titre: d.episode || '' }));
  const urls = R.map((r) => r.gif).filter(Boolean);
  if (urls.length && !gifs.has(j)) {
    gifs.set(j, null);
    Promise.all(urls.map(chargerGif))
      .then((liste) => {
        for (const g of liste) g.texture.userData.gif = true;
        gifs.set(j, { liste, i: 0, t: 0, c });
        ajusterCadre(c, liste[0].ratio, liste[0].texture);
        remplacerTexture(c.ecran.material, liste[0].texture);
      })
      .catch(() => { gifs.delete(j); texte(); });
  } else if (!urls.length) texte();
}

// ── Déplacements : glisser pour regarder, toucher le sol pour avancer ──
function resoudre(x, z) {
  const L = salle.limites;
  for (let k = 0; k < 2; k++) {
    x = clamp(x, L.minX, L.maxX); z = clamp(z, L.minZ, L.maxZ);
    for (const o of salle.obstacles) {
      const dx = x - o.x, dz = z - o.z, d = Math.hypot(dx, dz);
      if (d < o.r) { const k2 = o.r / (d || 1e-3); x = o.x + dx * k2; z = o.z + dz * k2; }
    }
    // une salle dont le sol n'est pas un simple rectangle (la cour) ajoute ses propres contraintes
    if (salle.contraindre) ({ x, z } = salle.contraindre(x, z));
  }
  return { x, z };
}

const ray = new THREE.Raycaster();
function viser(x, y) {
  const ndc = new THREE.Vector2((x / innerWidth) * 2 - 1, -(y / innerHeight) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  // les meubles ne bloquent pas le doigt : on cherche la première case, porte ou sol avant un mur
  for (const h of ray.intersectObject(salle.groupe, true)) {
    if (h.object.isSprite) continue;
    if (h.object.userData.action || h.object.userData.sol || h.object.userData.mur) return h;
  }
  return null;
}

function allerA(arret, fin, dureeMin = 0.35) {
  const p = resoudre(arret.x, arret.z);
  const A = { x: camera.position.x, z: camera.position.z };
  // une salle encombrée (la taverne) donne elle-même son itinéraire entre les tables
  const etapes = salle.itineraire?.(A, p);
  if (etapes?.length) {
    const courbe = new THREE.CatmullRomCurve3([A, ...etapes, p].map((q) => new THREE.Vector3(q.x, 0, q.z)), false, 'centripetal');
    etat.cible = null; etat.suite = [];
    etat.glisse = {
      de: { x: A.x, z: A.z, yaw: etat.yaw, pitch: etat.pitch }, vers: { x: p.x, z: p.z, yaw: arret.yaw, pitch: arret.pitch ?? -0.02 },
      courbe, t: 0, dur: clamp(courbe.getLength() / 2.9, dureeMin, 5), fin
    };
    return;
  }
  // si la table (ou un autre meuble) est sur le chemin, on la contourne par une courbe
  let C = null;
  const dx = p.x - A.x, dz = p.z - A.z, len2 = dx * dx + dz * dz;
  if (len2 > 1e-4) {
    for (const o of salle.obstacles) {
      const t = clamp(((o.x - A.x) * dx + (o.z - A.z) * dz) / len2, 0, 1);
      const px = A.x + dx * t, pz = A.z + dz * t, d = Math.hypot(px - o.x, pz - o.z);
      if (d < o.r && t > 0.05 && t < 0.95) {
        let nx = px - o.x, nz = pz - o.z;
        if (d < 1e-3) { nx = -dz; nz = dx; }
        const k = (o.r + 0.6) / Math.hypot(nx, nz);
        const W = { x: o.x + nx * k, z: o.z + nz * k };
        C = { x: 2 * W.x - (A.x + p.x) / 2, z: 2 * W.z - (A.z + p.z) / 2 };
        break;
      }
    }
  }
  const longueur = C ? (Math.hypot(C.x - A.x, C.z - A.z) + Math.hypot(p.x - C.x, p.z - C.z)) * 0.8 : Math.sqrt(len2);
  etat.cible = null; etat.suite = [];
  etat.glisse = {
    de: { x: A.x, z: A.z, yaw: etat.yaw, pitch: etat.pitch },
    vers: { x: p.x, z: p.z, yaw: arret.yaw, pitch: arret.pitch ?? -0.02 },
    ctrl: C,
    t: 0, dur: clamp(longueur / 3.4, dureeMin, 2.4), fin
  };
}

// Parcours en 3D le long d'une suite de points (ex. montée d'un escalier en colimaçon derrière une porte).
// Le regard suit la direction de la marche (un peu vers le haut quand on monte) ; la hauteur des yeux suit les points.
// options : regulier (allure constante, pour un long chemin), presque (appelé 0,9 s avant la fin : le fondu),
// abreger (un toucher coupe court : fondu et on arrive)
function suivreParcours(points, duree, fin, { regulier = false, presque = null, abreger = false } = {}) {
  const courbe = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p.x, p.y ?? OEIL, p.z)), false, 'centripetal');
  etat.cible = null; etat.suite = []; etat.glisse = null;
  etat.parcours = { courbe, t: 0, dur: duree, fin, regulier, presque, abreger, avance: Math.min(0.15, (regulier ? 3.5 : 2.0) / courbe.getLength()) };
  if (abreger) toast('Touchez l\'écran pour abréger le trajet.');
}
// allure constante, avec un départ et une arrivée en douceur
const regulierement = (k, a = 0.12) => { const v = 1 / (1 - a); return k < a ? v * k * k / (2 * a) : k > 1 - a ? 1 - v * (1 - k) * (1 - k) / (2 * a) : v * (k - a / 2); };
function abregerParcours() {
  const pc = etat.parcours;
  if (!pc?.abreger) return;
  pc.abreger = false;
  $('#fondu').classList.add('actif');
  setTimeout(() => {
    if (etat.parcours !== pc) return;
    const depart = !!pc.presque;            // on quittait la salle : la suite se charge de lever le fondu
    pc.t = 1; pc.presque = null; avancerParcours(1);
    if (!depart) $('#fondu').classList.remove('actif');
  }, 850);
}
function avancerParcours(dt) {
  const pc = etat.parcours;
  pc.t = Math.min(1, pc.t + dt / pc.dur);
  if (pc.presque && (1 - pc.t) * pc.dur < 0.9) { pc.presque(); pc.presque = null; }
  const u = pc.regulier ? regulierement(pc.t) : lisse(pc.t);
  pc.courbe.getPointAt(u, camera.position);
  // on regarde un peu plus loin sur le chemin (dans un colimaçon, le regard anticipe le virage)
  const d = pc.courbe.getPointAt(Math.min(1, u + pc.avance)).sub(camera.position);
  if (d.lengthSq() < 1e-6) d.copy(pc.courbe.getTangentAt(Math.min(0.999, u)));
  const yaw = Math.atan2(-d.x, -d.z), pitch = clamp(Math.atan2(d.y, Math.hypot(d.x, d.z)) * 0.2, -0.15, 0.15);
  const k = Math.min(1, dt * 4);
  etat.yaw = angleVers(etat.yaw, yaw, k);
  etat.pitch += (pitch - etat.pitch) * k;
  camera.rotation.set(etat.pitch, etat.yaw, 0);
  if (pc.t >= 1) { etat.parcours = null; pc.fin?.(); }
}

function toucher(x, y) {
  if (cine) return;
  if (etat.parcours) { abregerParcours(); return; }
  if (sequenceEnCours) return;
  const h = viser(x, y);
  if (!h) return;
  const a = h.object.userData.action;
  if (a?.type === 'case') ouvrirDepuisMur(a.jour);
  else if (a?.type === 'porte') toucherPorte(a.porte || salle.porte);
  else if (a?.type === 'retour') toucherPorte(a.porte || salle.porteRetour);
  else if (a?.type === 'livre') allerVersLivre();
  else if (a?.type === 'objet') a.toucher?.(h);
  else if (h.object.userData.sol) {
    if (salle.solTouche?.(h.point)) return;       // une scène en cours peut refuser (ou terminer d'abord ce qu'elle fait)
    etat.glisse = null; etat.oeilCible = OEIL;
    const but = resoudre(h.point.x, h.point.z);
    etat.suite = [...(salle.itineraire?.(camera.position, but) || []), but];
    etat.cible = etat.suite.shift();
  }
}

// Rectangle à l'écran de l'intérieur d'une case (point de départ de l'agrandissement)
function rectCase(c) {
  const pts = c.coins().map((v) => v.project(camera));
  const xs = pts.map((p) => (p.x + 1) / 2 * innerWidth), ys = pts.map((p) => (1 - p.y) / 2 * innerHeight);
  const l = Math.min(...xs), t = Math.min(...ys);
  return { left: l, top: t, width: Math.max(...xs) - l, height: Math.max(...ys) - t };
}

// Toucher une case : on s'approche, les volets s'ouvrent, la lumière jaillit, la case grandit en plein écran
function ouvrirDepuisMur(j) {
  if (!estOuverte(j)) { toast(`Patience ! Cette case s'ouvre le ${j} décembre.`); return; }
  const c = salle.cases[j];
  if (c.avantOuverture?.()) {              // une petite scène doit se jouer d'abord (la taverne)
    // une cinématique qui finit par ouvrir la case toute seule (la 24) : on profite de ce toucher pour le plein écran,
    // et on charge le lecteur d'avance
    if (cine) { demanderPleinEcran(); chargerApiYoutube().catch(() => {}); }
    return;
  }
  demanderPleinEcran();
  etat.oeilCible = OEIL;
  sequenceEnCours = true;
  // on recule davantage sur un téléphone en hauteur, pour voir toute la case s'ouvrir
  // (une grande case haut placée, comme la 24 de la cour, donne sa propre distance)
  const recul = (c.reculOuverture || 1.8) * (innerWidth < innerHeight ? 1.5 : 1);
  const arret = {
    x: c.position.x + c.normale.x * recul, z: c.position.z + c.normale.z * recul,
    yaw: c.arret.yaw, pitch: Math.atan2(c.position.y - OEIL, recul)
  };
  allerA(arret, () => {
    const dejaOuverte = c.ouverture > 0.9;
    c.cible = 1; c.lumiereCible = 1;
    setTimeout(() => {
      sequenceEnCours = false;
      ouvrirModale(j, rectCase(c));
    }, MOUVEMENT_REDUIT || dejaOuverte ? 150 : 900);
  }, 0.6);
}

// ── Cinématique : une salle prend la caméra (le 24, dans la cour) ──
// c = { image(dt, t, camera), passer() } ; null pour rendre la main, au point { x, z, yaw, pitch }
let cine = null;
function cinematique(c, retour = null) {
  if (c) {
    cine = c; sequenceEnCours = true; touches.clear();
    etat.cible = null; etat.suite = []; etat.glisse = null; etat.parcours = null;
    $('#toast').hidden = true; $('#aide').hidden = true;
  } else if (cine) {
    cine = null; sequenceEnCours = false;
    if (retour) { camera.position.set(retour.x, OEIL, retour.z); etat.yaw = retour.yaw; etat.pitch = retour.pitch ?? 0; etat.oeil = etat.oeilCible = OEIL; }
    redim();                         // champ de vision normal
  }
  document.body.classList.toggle('cine', !!cine);
  $('#btnPasser').hidden = !cine;
}
$('#btnPasser').addEventListener('click', () => cine?.passer?.());

// Toucher une porte. Une porte peut donner son propre message quand elle est fermée (p.messageFerme),
// et jouer une petite scène avant qu'on la passe (p.avantPassage() renvoie vrai s'il faut la retoucher ensuite).
function toucherPorte(p) {
  if (!p || sequenceEnCours) return;
  if (!p.versSalle) { allerA(p.arret); toast('Cette porte ne mène nulle part… pour l\'instant.'); return; }
  if (p.jour && !estOuverte(p.jour)) {
    allerA(p.arret);
    const m = typeof p.messageFerme === 'function' ? p.messageFerme(p.jour) : p.messageFerme;
    toast(m || `Cette porte s'ouvrira le ${p.jour} décembre.`);
    return;
  }
  if (p.avantPassage?.()) return;
  passerLaPorte(p);
}

// Point devant une porte, côté salle, à une distance d (regard tourné vers la salle)
function devantPorte(p, d) {
  const g = p.groupe, ry = g.rotation.y;
  return { x: g.position.x + Math.sin(ry) * d, z: g.position.z + Math.cos(ry) * d, yaw: ry + Math.PI, pitch: 0.02 };
}

// Charge une salle et y place le visiteur, devant la porte qui mène à la salle d'où il vient (depuis).
// Si aucune porte n'y mène (saut par la vue simple), on se règle sur l'ordre des salles :
// sens 1 : on arrive par la porte de retour (jusqu'à l'entrée) ; sens -1 : par la porte vers la salle suivante.
// Sinon : au point de départ de la salle.
async function arriverDans(id, depuis = '', sens = 0) {
  try { localStorage.setItem(CLE_SALLE + id, '1'); } catch { /* rien */ }
  await chargerSalle(id);
  let porte = depuis ? salle.toutesPortes.find((q) => q.versSalle === depuis) : null;
  if (!porte) porte = sens > 0 ? salle.porteRetour : sens < 0 ? salle.porte : null;
  if (!porte) return;
  const parRetour = porte === salle.porteRetour;
  const arrivee = porte.arrivee || (parRetour && salle.entree) || devantPorte(porte, 2.2);
  if (porte?.parcours && !MOUVEMENT_REDUIT) {
    // la porte par laquelle on arrive a un chemin derrière elle (escalier, passage secret…) :
    // on le parcourt à l'envers jusque dans la salle, puis la porte se referme derrière nous
    const pts = [...porte.parcours.points].reverse();
    camera.position.set(pts[0].x, pts[0].y ?? OEIL, pts[0].z);
    // on regarde d'emblée dans le sens de la marche (sinon la caméra pivoterait pendant le fondu)
    etat.yaw = Math.atan2(-(pts[1].x - pts[0].x), -(pts[1].z - pts[0].z)); etat.pitch = 0;
    porte.ouverture = 1; porte.cible = 1;
    const pc = porte.parcours;
    suivreParcours(pts, pc.dureeArrivee ?? pc.duree * 0.85, () => { porte.cible = 0; porte.apresArrivee?.(); }, { regulier: pc.regulier, abreger: pc.abregerArrivee?.() });
  } else if (porte && !MOUVEMENT_REDUIT) {
    // on sort de l'embrasure de la porte, qui se referme derrière nous
    const s = porte.seuil || devantPorte(porte, 0.9);
    camera.position.set(s.x, OEIL, s.z);
    etat.yaw = arrivee.yaw; etat.pitch = arrivee.pitch ?? 0;
    porte.ouverture = 1; porte.cible = 1;
    allerA(arrivee, () => { porte.cible = 0; porte.apresArrivee?.(); }, 1.3);
  } else {
    camera.position.set(arrivee.x, OEIL, arrivee.z);
    etat.yaw = arrivee.yaw; etat.pitch = arrivee.pitch ?? 0;
    porte.apresArrivee?.();
  }
}

// La porte s'ouvre, on la traverse, et la salle voisine se charge de l'autre côté.
// quelle : une porte de la salle, ou 1 (vers la salle suivante) / -1 (retour à la salle précédente).
function passerLaPorte(quelle = 1) {
  const p = typeof quelle === 'object' ? quelle : quelle > 0 ? salle.porte : salle.porteRetour;
  if (!p || sequenceEnCours) return;
  const sens = p === salle.porteRetour ? -1 : 1;
  if (!p.versSalle) { allerA(p.arret); return; }
  sequenceEnCours = true;
  allerA(p.arret, () => {
    p.cible = 1;
    setTimeout(() => {
      if (!CONSTRUCTEURS[p.versSalle]) {
        toast('La suite du château se prépare… Revenez bientôt !');
        setTimeout(() => { p.cible = 0; sequenceEnCours = false; }, 2200);
        return;
      }
      const fondu = $('#fondu');
      const depuis = salle.id;
      const arrivee = async () => {
        await arriverDans(p.versSalle, depuis, sens);
        fondu.classList.remove('actif');
        sequenceEnCours = false;
      };
      if (p.parcours && !MOUVEMENT_REDUIT) {
        // la salle a prévu un chemin derrière la porte (escalier…) : on le suit, puis fondu au noir
        const duree = p.parcours.duree || 5;
        suivreParcours(p.parcours.points, duree, arrivee, { regulier: p.parcours.regulier, abreger: p.parcours.abreger?.(), presque: () => fondu.classList.add('actif') });
        return;
      }
      // on avance à travers la porte pendant que l'écran s'assombrit
      allerA(p.traversee, null, 1.6);
      setTimeout(() => fondu.classList.add('actif'), 700);
      setTimeout(arrivee, 1500);
    }, MOUVEMENT_REDUIT ? 300 : p.delaiOuverture ?? 1700);
  }, 0.8);
}

// Depuis la vue simple : aller directement dans une salle déjà ouverte (fondu au noir)
async function allerDansSalle(id) {
  if (sequenceEnCours || !CONSTRUCTEURS[id] || !salle || id === salle.id) return;
  sequenceEnCours = true;
  const fondu = $('#fondu');
  fondu.classList.add('actif');
  await new Promise((r) => setTimeout(r, MOUVEMENT_REDUIT ? 50 : 800));
  const avant = D.salles.findIndex((s) => s.id === id) > D.salles.findIndex((s) => s.id === salle.id);
  await arriverDans(id, salle.id, avant ? 1 : -1);
  fondu.classList.remove('actif');
  sequenceEnCours = false;
}

let ptr = null;
// premier geste du visiteur depuis qu'il est dans la salle (un toucher, pour avancer ou pour regarder autour ; ou une touche)
let premierGeste = 0;
const noterGeste = () => { if (!premierGeste && !sequenceEnCours && !etat.parcours) premierGeste = performance.now(); };
canvas.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  noterGeste();
  ptr = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), bouge: 0 };
  canvas.setPointerCapture?.(e.pointerId);
});
canvas.addEventListener('pointermove', (e) => {
  if (ptr && e.pointerId === ptr.id) {
    const dx = e.clientX - ptr.x, dy = e.clientY - ptr.y;
    ptr.x = e.clientX; ptr.y = e.clientY;
    ptr.bouge += Math.abs(dx) + Math.abs(dy);
    if (ptr.bouge > 8 && !sequenceEnCours) {
      const k = e.pointerType === 'touch' ? 0.006 : 0.004;
      etat.yaw += dx * k;
      etat.pitch = clamp(etat.pitch + dy * k, -0.7, 0.6);
      etat.glisse = null;
    }
  } else if (e.pointerType === 'mouse' && salle) {
    const h = viser(e.clientX, e.clientY);
    canvas.style.cursor = h?.object.userData.action ? 'pointer' : 'grab';
  }
});
canvas.addEventListener('pointerup', (e) => {
  if (!ptr || e.pointerId !== ptr.id) return;
  const tap = ptr.bouge <= 8 && performance.now() - ptr.t < 500;
  ptr = null;
  if (tap) initAudio();          // le son se débloque avant le toucher : une réplique lancée par ce toucher est entendue
  if (tap && salle) toucher(e.clientX, e.clientY);
});
canvas.addEventListener('pointercancel', () => { ptr = null; });

const touches = new Set();
addEventListener('keydown', (e) => {
  if (cine && (e.key === 'Escape' || e.key === ' ')) { cine.passer?.(); e.preventDefault(); return; }
  if (e.key === 'Escape') { if (modaleOuverte) fermerModale(); else if (lectureOuverte) fermerLecture(); else $('#grille').hidden = true; return; }
  if (modaleOuverte || livreOuvert || lectureOuverte || sequenceEnCours || etat.parcours || e.target.closest?.('input, textarea, select')) return;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', 'z', 'q'].includes(e.key)) {
    noterGeste(); touches.add(e.key); etat.cible = null; etat.suite = []; etat.glisse = null; etat.oeilCible = OEIL; e.preventDefault();
  }
});
addEventListener('keyup', (e) => touches.delete(e.key));

// ── Boucle d'animation ──
const horloge = new THREE.Clock();
const lisse = (k) => k * k * (3 - 2 * k);
function angleVers(a, b, k) {
  const d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
  return a + d * k;
}

function boucle() {
  const dtReel = horloge.getDelta(), dt = Math.min(dtReel, 0.05), t = horloge.elapsedTime;
  if (!salle || modaleOuverte || livreOuvert) { if (salle && livreOuvert) { salle.animer(t); rendre(t); } return; }
  surveillerFluidite(dtReel);
  compterTemps(dtReel);

  // clavier (QWERTY et AZERTY)
  const av = (touches.has('ArrowUp') || touches.has('w') || touches.has('z')) - (touches.has('ArrowDown') || touches.has('s'));
  const rot = (touches.has('ArrowLeft') || touches.has('a') || touches.has('q')) - (touches.has('ArrowRight') || touches.has('d'));
  etat.yaw += rot * 1.8 * dt;
  if (av) {
    const p = resoudre(camera.position.x - Math.sin(etat.yaw) * av * 2.6 * dt, camera.position.z - Math.cos(etat.yaw) * av * 2.6 * dt);
    camera.position.x = p.x; camera.position.z = p.z;
  }

  // marche vers un point touché
  if (etat.cible) {
    const dx = etat.cible.x - camera.position.x, dz = etat.cible.z - camera.position.z, d = Math.hypot(dx, dz);
    if (d < (etat.suite.length ? 0.25 : 0.04)) etat.cible = etat.suite.shift() || null;
    else {
      const pas = Math.min(d, 2.6 * dt);
      const p = resoudre(camera.position.x + (dx / d) * pas, camera.position.z + (dz / d) * pas);
      camera.position.x = p.x; camera.position.z = p.z;
    }
  }

  // glissement vers une case
  if (etat.glisse) {
    const g = etat.glisse;
    g.t = Math.min(1, g.t + dt / g.dur);
    const k = lisse(g.t);
    if (g.courbe) {
      // le long d'un itinéraire : on regarde où l'on va, puis on se tourne vers le but sur la fin
      const q = g.courbe.getPointAt(k), d = g.courbe.getTangentAt(Math.min(0.999, k));
      camera.position.x = q.x; camera.position.z = q.z;
      etat.yaw = angleVers(etat.yaw, g.t > 0.62 ? g.vers.yaw : Math.atan2(-d.x, -d.z), g.t >= 1 ? 1 : Math.min(1, dt * (g.t > 0.62 ? 5 : 3.2)));
    } else if (g.ctrl) {
      const u = 1 - k;
      camera.position.x = u * u * g.de.x + 2 * u * k * g.ctrl.x + k * k * g.vers.x;
      camera.position.z = u * u * g.de.z + 2 * u * k * g.ctrl.z + k * k * g.vers.z;
    } else {
      camera.position.x = g.de.x + (g.vers.x - g.de.x) * k;
      camera.position.z = g.de.z + (g.vers.z - g.de.z) * k;
    }
    if (!g.courbe) etat.yaw = angleVers(g.de.yaw, g.vers.yaw, k);
    etat.pitch = g.de.pitch + (g.vers.pitch - g.de.pitch) * k;
    if (g.t >= 1) { etat.glisse = null; g.fin?.(); }
  }

  if (cine) cine.image(dt, t, camera);
  else if (etat.parcours) avancerParcours(dt);
  else {
    etat.oeil += (etat.oeilCible - etat.oeil) * Math.min(1, dt * 4);      // assis à une table, on est plus bas
    camera.position.y = etat.oeil + (salle.relief?.(camera.position.x, camera.position.z) || 0);
    camera.rotation.set(etat.pitch, etat.yaw, 0);
  }

  salle.animer(t);
  for (const p of salle.toutesPortes) p.animer?.(dt);
  const auj = jourDuCalendrier();
  for (const c of Object.values(salle.cases)) {
    // volets : ouverture amortie, avec un léger rebond
    const v = MOUVEMENT_REDUIT ? 1 : Math.min(1, dt * 3.2);
    c.ouverture += (c.cible - c.ouverture) * v;
    const a = c.ouverture * 1.95;
    c.volets[0].rotation.y = -a;
    c.volets[1].rotation.y = a;
    c.lumiere += (c.lumiereCible - c.lumiere) * Math.min(1, dt * 4);
    c.halo.material.opacity = c.lumiere * 0.9;
    c.halo.scale.setScalar(1.6 + c.lumiere * 1.6);
    const lueur = c.pulse && c.jour === auj ? 0.18 + 0.16 * Math.sin(t * 3) : 0;
    for (const m of c.matsVolets) m.emissiveIntensity = lueur;
  }

  // GIF des cases révélées ; s'il y en a plusieurs, ils se relaient toutes les 6 secondes
  for (const st of gifs.values()) {
    if (!st) continue;
    st.liste[st.i].avancer(dt * 1000);
    st.t += dt;
    if (st.liste.length > 1 && st.t > 6) {
      st.t = 0;
      st.i = (st.i + 1) % st.liste.length;
      const g = st.liste[st.i];
      ajusterCadre(st.c, g.ratio, g.texture);
      st.c.ecran.material.map = g.texture;
      st.c.ecran.material.needsUpdate = true;
    }
  }

  // réplique jouée à l'approche d'une case révélée au mur
  for (const j of Object.keys(salle.cases).map(Number)) {
    const sons = mp3sDu(infos(j));
    if (!estReveleeAuMur(j) || !sons.length) continue;
    const dist = distanceCase(j);
    if (dist < 2.8 && !dejaJoue.has(j)) { dejaJoue.add(j); jouer(sons); }
    else if (dist > 4) dejaJoue.delete(j);
  }

  rendre(t);
}

// ── Lecteur plein écran ──
let lecteur = null, modaleJour = null, apiYoutube = null;
function chargerApiYoutube() {
  if (window.YT?.Player) return Promise.resolve();
  if (apiYoutube) return apiYoutube;
  apiYoutube = new Promise((ok, ko) => {
    window.onYouTubeIframeAPIReady = () => ok();
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = () => ko(new Error('API YouTube indisponible'));
    document.head.appendChild(s);
    setTimeout(() => ko(new Error('délai dépassé')), 8000);
  }).catch((e) => { apiYoutube = null; throw e; });
  return apiYoutube;
}

// Une case peut contenir plusieurs épisodes à la suite (parties: [{ titre, youtube, debut, fin }, …], ex. la 24) :
// ils s'enchaînent tout seuls, et un bouton permet de passer au suivant
const partiesDe = (d) => (Array.isArray(d.parties) && d.parties.length ? d.parties : [{ youtube: d.youtube, debut: d.debut, fin: d.fin }]);
let partie = 0, tPartie = 0;
function lirePartie(i) {
  const j = modaleJour, d = infos(j), P = partiesDe(d), p = P[i], id = idYoutube(p.youtube);
  partie = i; tPartie = performance.now();
  $('#mEpisode').textContent = [d.episode || 'Épisode à renseigner', P.length > 1 ? p.titre || `partie ${i + 1} sur ${P.length}` : ''].filter(Boolean).join(' — ');
  $('#mSuite').hidden = i >= P.length - 1;
  $('#mSuite').textContent = P[i + 1]?.bouton || 'Passer à la 2e partie';
  $('#mFini').hidden = true;
  if (!id) { try { lecteur?.destroy(); } catch { /* absent */ } lecteur = null; secours('', 0); return; }
  const debut = +p.debut || 0, fin = +p.fin || 0;
  if (lecteur?.loadVideoById) {
    try { lecteur.loadVideoById({ videoId: id, startSeconds: debut, ...(fin ? { endSeconds: fin } : {}) }); return; } catch { lecteur = null; }
  }
  $('#mLecteur').innerHTML = '<div id="yt"></div>';
  chargerApiYoutube().then(() => {
    if (modaleJour !== j || partie !== i) return;
    lecteur = new YT.Player('yt', {
      videoId: id, width: '100%', height: '100%',
      playerVars: { autoplay: 1, start: debut, ...(fin ? { end: fin } : {}), rel: 0, playsinline: 1, fs: 1 },
      events: {
        onReady: (e) => { try { e.target.playVideo(); } catch { /* l'utilisateur lancera lui-même */ } },
        onStateChange: (e) => {
          if (e.data !== 0 || performance.now() - tPartie < 1500) return;      // (la fin de la partie d'avant peut arriver en retard)
          if (partie < partiesDe(infos(j)).length - 1) lirePartie(partie + 1); else reveler();
        },
        // le navigateur exige parfois un toucher pour lancer une vidéo avec le son
        onAutoplayBlocked: () => { if (modaleOuverte) toast('Touchez l\'image pour lancer l\'épisode.', { bas: true }); },
        onError: () => { const q = partiesDe(infos(j))[partie]; try { lecteur?.destroy(); } catch { /* rien */ } lecteur = null; secours(idYoutube(q.youtube), q.debut); }
      }
    });
  }).catch(() => secours(id, debut));
}

function secours(id, debut) {
  const zone = $('#mLecteur');
  zone.innerHTML = id
    ? `<div class="vide"><p>Le lecteur ne peut pas s'afficher ici.</p><a class="btn" href="https://www.youtube.com/watch?v=${esc(id)}${debut ? '&t=' + (+debut) + 's' : ''}" target="_blank" rel="noopener">Regarder l'épisode sur YouTube</a></div>`
    : `<div class="vide"><p>L'épisode de ce jour n'est pas encore renseigné.</p></div>`;
  $('#mFini').hidden = false;
}

// La case grandit depuis sa place (au mur ou dans la grille) jusqu'à remplir l'écran
function agrandir(rect, fin) {
  const el = $('#ouverture');
  if (!rect || MOUVEMENT_REDUIT) { fin(); return; }
  el.style.transition = 'none';
  Object.assign(el.style, { left: rect.left + 'px', top: rect.top + 'px', width: rect.width + 'px', height: rect.height + 'px', opacity: '1' });
  el.hidden = false;
  void el.offsetWidth;
  el.style.transition = '';
  el.classList.add('plein');
  let fait = false;
  const suite = () => {
    if (fait) return; fait = true;
    fin();
    el.classList.add('fondu');
    setTimeout(() => { el.hidden = true; el.classList.remove('plein', 'fondu'); }, 450);
  };
  el.addEventListener('transitionend', suite, { once: true });
  setTimeout(suite, 900);
}

function ouvrirModale(j, rect) {
  modaleJour = j;
  regardees.add(j);
  agrandir(rect, () => {
    modaleOuverte = true;
    $('#mJour').textContent = `${j} décembre`;
    $('#mRevel').hidden = true;
    $('#mFini').hidden = true;
    $('#mPasser').hidden = false;
    $('#mPasser').textContent = vus.has(j) && j < jourDuCalendrier() ? 'Voir les répliques' : 'Passer directement à la réplique';
    lirePartie(0);
    $('#modale').hidden = false;
    $('#modale .fermer').focus({ preventScroll: true });
  });
}

// partage de fichiers par le système (écrans tactiles seulement : sur ordinateur, télécharger suffit)
function partagePossible(nom, type) {
  try {
    return matchMedia('(pointer: coarse)').matches && !!navigator.share
      && !!navigator.canShare?.({ files: [new File([new Uint8Array(1)], nom, { type })] });
  } catch { return false; }
}

function reveler() {
  const j = modaleJour;
  if (j == null) return;
  const d = infos(j);
  const R = repliques(d);
  $('#mSurTitre').textContent = R.length > 1 ? 'Les répliques du jour' : 'La réplique du jour';
  const liste = $('#mListe');
  liste.innerHTML = '';
  const telecharger = (url, nom, libelle) => {
    const a = document.createElement('a');
    a.className = 'btn'; a.href = url; a.setAttribute('download', nom); a.textContent = libelle;
    return a;
  };
  // Sur téléphone et tablette : un fichier « téléchargé » part dans Fichiers, et WhatsApp l'envoie alors
  // comme un document. Le partage du système le transmet comme une image ou une vidéo.
  // Le fichier est chargé d'avance : le partage doit suivre le toucher immédiatement (Safari).
  const partager = (url, nom, type, libelle) => {
    if (!partagePossible(nom, type)) return null;
    let fichier = null;
    const charger = () => fetch(url).then((x) => { if (!x.ok) throw new Error(x.status); return x.blob(); })
      .then((b) => { fichier = new File([b], nom, { type }); });
    let attente = charger().catch(() => { attente = null; });
    const b = document.createElement('button');
    b.className = 'btn'; b.textContent = libelle;
    b.addEventListener('click', async () => {
      couperSon();
      if (!fichier) {
        b.disabled = true; b.textContent = 'Un instant…';
        try { await (attente || charger()); } catch { /* signalé plus bas */ }
        b.disabled = false; b.textContent = libelle;
        if (!fichier) { attente = null; toast('Le fichier n\'a pas pu être chargé. Réessayez.'); return; }
      }
      try { await navigator.share({ files: [fichier] }); } catch (e) {
        if (e.name === 'AbortError') return; // partage annulé
        toast(e.name === 'NotAllowedError' ? 'C\'est prêt : touchez encore une fois.' : 'Le partage n\'a pas marché. Essayez « Télécharger ».');
      }
    });
    return b;
  };
  R.forEach((r, i) => {
    const bloc = document.createElement('div');
    bloc.className = 'replique';
    const q = document.createElement('blockquote');
    q.textContent = guillemets(r);
    bloc.append(q);
    if (r.personnage) {
      const p = document.createElement('p');
      p.className = 'perso'; p.textContent = '— ' + r.personnage;
      bloc.append(p);
    }
    const act = document.createElement('div');
    act.className = 'actions';
    const base = `kaamelott-${String(j).padStart(2, '0')}${R.length > 1 ? '-' + (i + 1) : ''}`;
    if (r.mp3) {
      const b = document.createElement('button');
      b.className = 'btn'; b.textContent = 'Écouter';
      b.addEventListener('click', () => { initAudio(); jouer(r.mp3); });
      act.append(b);
    }
    const envois = [
      r.gif && partager(r.gif, base + '.gif', 'image/gif', 'Partager le GIF'),
      r.mp4 && partager(r.mp4, base + '.mp4', 'video/mp4', 'Partager la vidéo')
    ].filter(Boolean);
    act.append(...envois);
    if (r.gif) act.append(telecharger(r.gif, base + '.gif', 'Télécharger le GIF'));
    if (r.mp3) act.append(telecharger(r.mp3, base + '.mp3', "Télécharger l'audio"));
    if (r.mp4) act.append(telecharger(r.mp4, base + '.mp4', 'Télécharger la vidéo'));
    if (act.children.length) bloc.append(act);
    liste.append(bloc);
  });
  $('#mSansFichiers').hidden = R.some((r) => r.gif || r.mp3 || r.mp4);
  $('#mRevel').hidden = false;
  $('#mRevel').scrollTop = 0;
  $('#mPasser').hidden = true;
  $('#mFini').hidden = true;
  $('#mSuite').hidden = true;
  if (!vus.has(j)) { marquerVu(j); majGrille(); }
  try { lecteur?.pauseVideo(); } catch { /* lecteur absent */ }
  jouer(mp3sDu(d));
}

function revoir() {
  const d = infos(modaleJour), P = partiesDe(d);
  $('#mRevel').hidden = true;
  $('#mPasser').hidden = false;
  $('#mPasser').textContent = 'Voir les répliques';
  if (P.length > 1) { lirePartie(0); return; }
  try { lecteur?.seekTo(+P[0].debut || 0, true); lecteur?.playVideo(); } catch { /* rien */ }
}

function fermerModale() {
  try { lecteur?.destroy(); } catch { /* déjà détruit */ }
  const j = modaleJour;
  lecteur = null; modaleJour = null;
  $('#mLecteur').innerHTML = '';
  $('#modale').hidden = true;
  modaleOuverte = false;
  couperSon();
  quitterPleinEcran();
  horloge.getDelta();
  // la case se referme tant qu'elle n'est pas révélée au mur (le lendemain)
  const c = salle?.cases[j];
  if (c) { c.lumiereCible = 0; if (!estReveleeAuMur(j)) c.cible = 0; c.apresFermeture?.(); }
}

$('#modale .fermer').addEventListener('click', fermerModale);
$('#mPasser').addEventListener('click', () => reveler());
$('#mFini').addEventListener('click', () => reveler());
$('#mRevoir').addEventListener('click', revoir);
$('#mSuite').addEventListener('click', () => lirePartie(partie + 1));

// ── Lecture d'un objet de la salle (parchemin, grimoire…) : une page qui s'affiche par-dessus la scène ──
// contenu : HTML écrit dans le code d'une salle (jamais du texte venu d'ailleurs)
let lectureOuverte = false;
function lire(contenu, { bouton = 'Reposer' } = {}) {
  $('#lContenu').innerHTML = contenu;
  $('#lFermer').textContent = bouton;
  $('#lecture').hidden = false;
  lectureOuverte = true;
  $('#lFermer').focus({ preventScroll: true });
}
function fermerLecture() {
  $('#lecture').hidden = true;
  lectureOuverte = false;
  horloge.getDelta();
}
$('#lFermer').addEventListener('click', fermerLecture);
$('#lecture').addEventListener('click', (e) => { if (e.target.id === 'lecture') fermerLecture(); });

// Temps passé à explorer le château aujourd'hui, toutes salles confondues (hors livre, épisode, page de lecture),
// gardé sur l'appareil : sert aux indices des énigmes (ils ne repartent pas de zéro si l'on change de salle)
const CLE_TEMPS = 'kaamelott-avent-temps-jour-';
let tempsJour = { jour: -1, s: 0, enregistre: 0 };
function tempsDuJour() {
  const j = jourDuCalendrier();
  if (tempsJour.jour !== j) {
    let s = 0;
    try { s = +localStorage.getItem(CLE_TEMPS + j) || 0; } catch { /* stockage indisponible */ }
    tempsJour = { jour: j, s, enregistre: s };
  }
  return tempsJour.s;
}
function compterTemps(dtReel) {
  tempsDuJour();
  if (lectureOuverte || document.hidden) return;
  tempsJour.s += Math.min(dtReel, 0.25);
  if (tempsJour.s - tempsJour.enregistre > 5) {
    tempsJour.enregistre = tempsJour.s;
    try { localStorage.setItem(CLE_TEMPS + tempsJour.jour, String(Math.round(tempsJour.s))); } catch { /* tant pis */ }
  }
}

// Ce que le moteur met à disposition des salles (objets à toucher, énigmes…)
const moteur = {
  get jour() { return jourDuCalendrier(); },
  estOuverte,
  toast,
  allerA: (arret, fin) => { if (!sequenceEnCours) allerA(arret, fin); },
  passer: () => passerLaPorte(1),
  lire,
  // vrai quand le visiteur ne regarde pas la salle (livre, épisode ou page ouverts)
  occupe: () => livreOuvert || modaleOuverte || lectureOuverte || !!cine,
  // secondes passées aujourd'hui à explorer le château (toutes salles, hors livre, épisode et lecture)
  tempsDuJour,
  // où se trouve le visiteur (position de la caméra au sol, direction du regard)
  visiteur: () => ({ x: camera.position.x, z: camera.position.z, yaw: etat.yaw }),
  // jouer un son (respecte « Son activé » ; ne joue rien tant que le son n'est pas débloqué par un toucher)
  // renvoie (promesse) la durée du son en secondes, 0 s'il n'y en a pas
  jouer: (url) => jouer(url),
  // secondes écoulées depuis le premier geste du visiteur dans cette salle (null : il n'a encore rien touché)
  depuisGeste: () => (premierGeste ? (performance.now() - premierGeste) / 1000 : null),
  sonDebloque: () => !!audioCtx,     // le premier toucher a eu lieu (le son peut partir)
  precharger: (url) => { if (audioCtx) tampon(url).catch(() => {}); },   // charge un son à l'avance (pour qu'il parte à l'heure)
  synthe,                            // sons fabriqués (voir plus haut)
  cinematique,                       // la salle prend la caméra (voir plus haut)
  // passer une porte donnée de la salle (avec sa cinématique)
  passerPorte: (p) => passerLaPorte(p),
  // ouvrir une case comme si on l'avait touchée
  ouvrirCase: (j) => { if (!sequenceEnCours) ouvrirDepuisMur(j); },
  // vrai si l'épisode de ce jour a été ouvert depuis le chargement de la page
  regardee: (j) => regardees.has(j),
  // pendant une scène : empêche de toucher, de marcher et de tourner la tête
  bloquer: (oui) => { sequenceEnCours = !!oui; },
  // emmener le visiteur quelque part même pendant une scène
  placer: (arret, fin, dureeMin) => allerA(arret, fin, dureeMin),
  // hauteur des yeux (assis à une table : 1,25 ; sans argument : debout)
  hauteur: (h = OEIL) => { etat.oeilCible = h; },
  // gros bouton en bas de l'écran pendant une scène (null pour l'enlever)
  bouton: (texte, action) => boutonAction(texte, action),
  get portrait() { return innerWidth < innerHeight; },
  mouvementReduit: MOUVEMENT_REDUIT
};

// ── Bouton d'une scène (« Cul de chouette ! ») ──
let actionBouton = null;
function boutonAction(texte, action = null) {
  const b = $('#btnAction');
  actionBouton = texte ? action : null;
  b.hidden = !texte;
  if (texte) { b.textContent = texte; $('#toast').hidden = true; }
}
$('#btnAction').addEventListener('click', () => { const a = actionBouton; boutonAction(null); a?.(); });

// ── Vue simple : grille des 24 cases ──
function majGrille() {
  const auj = jourDuCalendrier();
  const caseHtml = (j) => {
    // la case du jour reste « à ouvrir » toute la journée, même si on l'a déjà regardée
    const o = estOuverte(j), v = vus.has(j) && j < auj;
    const cls = !o ? 'fermee' : v ? 'vue' : 'ouverte';
    const lib = !o ? `le ${j} déc.` : v ? 'vue' : 'à ouvrir';
    return `<button class="case ${cls}${j === auj ? ' aujourdhui' : ''}" data-jour="${j}"><span class="num">${j}</span><span class="etat">${lib}</span></button>`;
  };
  // Seules les salles déjà ouvertes sont nommées ; les suivantes restent une surprise
  // (leurs cases sont regroupées sans nom ni découpage par salle).
  const ouvertes = D.salles.filter((s) => s.jours.length && estOuverte(premierJour(s)));   // (le chemin de la taverne n'a pas de case)
  const aVenir = D.salles.filter((s) => !estOuverte(premierJour(s))).flatMap((s) => s.jours);
  $('#gContenu').innerHTML = ouvertes.map((s) => {
    const ici = salle && s.id === salle.id;
    const accessible = renderer && salle && !ici && CONSTRUCTEURS[s.id];
    const lien = ici ? ' <span class="ici">vous êtes ici</span>'
      : accessible ? ` <button class="lien aller" data-salle="${esc(s.id)}">aller dans cette salle</button>` : '';
    return `
    <section>
      <h3>${esc(s.nom)}${lien}</h3>
      <div class="cases">${s.jours.map(caseHtml).join('')}</div>
    </section>`;
  }).join('') + (aVenir.length ? `
    <section>
      <h3>La suite… surprise !</h3>
      <div class="cases">${aVenir.map(caseHtml).join('')}</div>
    </section>` : '');
}
$('#gContenu').addEventListener('click', (e) => {
  const aller = e.target.closest('.aller');
  if (aller) { $('#grille').hidden = true; allerDansSalle(aller.dataset.salle); return; }
  const b = e.target.closest('.case');
  if (!b) return;
  const j = +b.dataset.jour;
  if (!estOuverte(j)) { toast(`Patience ! Cette case s'ouvre le ${j} décembre.`); return; }
  initAudio();
  demanderPleinEcran();
  ouvrirModale(j, b.getBoundingClientRect());
});
$('#btnGrille').addEventListener('click', () => { majGrille(); $('#grille').hidden = false; });
$('#gFermer').addEventListener('click', () => { if (renderer) $('#grille').hidden = true; });

if (document.fullscreenEnabled || document.webkitFullscreenEnabled) {
  $('#btnPleinEcran').hidden = false;
  $('#btnPleinEcran').addEventListener('click', basculerPleinEcran);
  document.addEventListener('fullscreenchange', majBoutonPleinEcran);
  document.addEventListener('webkitfullscreenchange', majBoutonPleinEcran);
}

$('#btnSon').addEventListener('click', () => {
  sonActif = !sonActif;
  $('#btnSon').setAttribute('aria-pressed', String(sonActif));
  $('#btnSon .lib').textContent = sonActif ? 'Son activé' : 'Son coupé';
  if (!sonActif) { couperSon(); for (const g of [...sorties]) couperSortie(g, 0.2); }
});

// ── Le livre du pupitre : accueil et mode d'emploi ──
let livreOuvert = true;
let cinematiquePorte = false;
let premiereFermeture = true;

function vueLivre() {
  const v = salle.vueLivre;
  camera.position.set(v.x, OEIL, v.z);
  etat.yaw = v.yaw; etat.pitch = v.pitch;
  camera.rotation.set(etat.pitch, etat.yaw, 0);
}

function allerVersLivre() {
  if (!salle.vueLivre) return;
  sequenceEnCours = true;
  allerA(salle.vueLivre, () => {
    sequenceEnCours = false;
    livreOuvert = true;
    $('#hud').hidden = true;
    const l = $('#livre');
    l.classList.remove('ferme', 'parti');
    l.hidden = false;
  });
}

function fermerLivre() {
  initAudio();
  const l = $('#livre');
  l.classList.add('ferme');
  setTimeout(() => {
    l.classList.add('parti');
    livreOuvert = false;
    horloge.getDelta();
    $('#hud').hidden = false;
    // on se retourne vers la salle. Le premier jour d'une nouvelle salle, on démarre dans la précédente
    // et c'est au visiteur de trouver la porte (choix de Joel : la case du jour se mérite). Une salle peut
    // demander le passage automatique avec porte.passageAuto = true.
    const auto = cinematiquePorte && salle.porte?.passageAuto;
    cinematiquePorte = false;
    if (auto) passerLaPorte();
    else allerA(salle.depart, null, 1.4);
    if (premiereFermeture) {
      premiereFermeture = false;
      $('#aide').hidden = false;
      setTimeout(() => $('#aide').classList.add('estompe'), 6000);
    }
  }, MOUVEMENT_REDUIT ? 50 : 750);
  setTimeout(() => { l.hidden = true; }, MOUVEMENT_REDUIT ? 100 : 1300);
}

function statut() {
  const auj = jourDuCalendrier();
  if (APERCU) return `Aperçu : on fait comme si on était le ${auj >= 25 ? '25' : auj} décembre.`;
  if (auj === 0) {
    const n = Math.ceil((dateCase(1) - new Date()) / 86400000);
    return n <= 1 ? 'La première case s\'ouvre demain !' : `La première case s'ouvre dans ${n} jours.`;
  }
  if (REVOIR && auj < 25) return `Vous revoilà le ${auj} décembre.`;
  if (auj >= 25) return 'Joyeux Noël ! Toutes les cases sont ouvertes.';
  return `Aujourd'hui, la case ${auj} vous attend.`;
}

function preparerApercu() {
  if (!APERCU && !REVOIR) return;
  if (REVOIR) {
    // après Noël : le même menu, pour tout le monde, avec d'autres mots
    $('#apercu').classList.add('revoir');
    $('#apercu label').textContent = 'Revivre le château';
    $('#apReset').hidden = true;
  }
  const sel = $('#apJour');
  sel.innerHTML = Array.from({ length: 25 }, (_, i) => i + 1)
    .map((n) => `<option value="${n}"${n === jourSimule ? ' selected' : ''}>${n === 25 ? 'Noël' : n + ' déc.'}</option>`).join('');
  sel.addEventListener('change', () => {
    try {
      if (APERCU) localStorage.setItem(CLE_APERCU, sel.value);
      else {
        sessionStorage.setItem(CLE_REVOIR, sel.value);
        // les énigmes du jour choisi repartent de zéro
        for (const k of Object.keys(localStorage)) if (k.startsWith(CLE_TEMPS) || k.startsWith('kaamelott-avent-chambre-')) localStorage.removeItem(k);
      }
    } catch { /* rien */ }
    location.reload();
  });
  $('#apReset').addEventListener('click', () => {
    try {
      localStorage.removeItem(CLE);
      for (const k of Object.keys(localStorage)) if (k.startsWith(CLE_SALLE) || k.startsWith(CLE_TEMPS) || k.startsWith('kaamelott-avent-chambre-')) localStorage.removeItem(k);
    } catch { /* rien */ }
    location.reload();
  });
  $('#apercu').hidden = false;
}

async function demarrer() {
  $('#statut').textContent = statut();
  preparerApercu();
  const bouton = $('#entrer');

  // Salle de départ : décidée par la date seule (heure suisse), pareil pour tout le monde
  // et à chaque connexion de la journée (rien ne dépend de ce qu'on a déjà fait sur l'appareil).
  // - le premier jour d'une salle (ex. le 8), on démarre dans la précédente et il faut passer la porte soi-même ;
  // - les jours suivants (ex. le 9, le 10), on apparaît directement dans la nouvelle salle.
  // Le livre de Père Blaise ne s'ouvre au démarrage que dans la première salle (la Table ronde).
  // - une salle peut dire où l'on démarre son premier jour (departPremierJour), quand ce n'est pas la salle
  //   précédente de la liste (ex. le 17, labo de Merlin : on part de la salle du trône et on traverse la cour) ;
  // - la salle « du jour » est celle dont la première case est la plus récente déjà ouverte.
  const ordre = D.salles.map((x) => x.id).filter((id) => CONSTRUCTEURS[id]);
  let depart = ordre[0] || Object.keys(CONSTRUCTEURS)[0];
  let premierJourDepart = 0, sDepart = null;
  for (const s of D.salles) {
    if (!CONSTRUCTEURS[s.id] || !s.jours?.length || !estOuverte(s.jours[0])) continue;
    if (s.jours[0] >= premierJourDepart) { depart = s.id; premierJourDepart = s.jours[0]; sDepart = s; }
  }
  const i = ordre.indexOf(depart);
  if (jourDuCalendrier() === premierJourDepart) {
    // (plusieurs salles possibles : la première qui est construite)
    const veilles = [].concat(sDepart?.departPremierJour || []), veille = veilles.find((v) => CONSTRUCTEURS[v]);
    if (veille) { cinematiquePorte = true; depart = veille; }
    else if (!veilles.length && i > 0) { cinematiquePorte = true; depart = ordre[i - 1]; }
  }
  // - une salle peut aussi faire démarrer ailleurs un autre de ses jours (departJours, ex. le 19 : dans la cour,
  //   il faut revenir au labo de Merlin pour trouver la case cachée)
  const ailleurs = sDepart?.departJours?.[jourDuCalendrier()];
  if (ailleurs && CONSTRUCTEURS[ailleurs]) depart = ailleurs;
  const avecLivre = !renderer || depart === ordre[0];
  if (!avecLivre) {
    $('#livre').hidden = true;
    $('#arrivee').hidden = false;
  }

  // les textures écrivent avec les polices médiévales : on les attend (au plus 3 s)
  try {
    await Promise.race([
      Promise.all([document.fonts.load('64px "Uncial Antiqua"'), document.fonts.load('italic 40px "Cormorant Garamond"'), document.fonts.load('40px "Cormorant Garamond"')]),
      new Promise((r) => setTimeout(r, 3000))
    ]);
  } catch { /* polices de secours */ }

  if (!renderer) {
    bouton.disabled = false;
    bouton.textContent = 'Voir les cases';
    bouton.addEventListener('click', () => { initAudio(); $('#livre').hidden = true; majGrille(); $('#grille').hidden = false; });
    return;
  }

  preparerRendu();
  scene.environment = environnementChaud();
  scene.environmentIntensity = 0.3;

  const progression = (k) => {
    const t = `Le château se prépare… ${Math.round(k * 100)} %`;
    if (avecLivre) bouton.textContent = t; else $('#arriveeTexte').textContent = t;
  };
  await chargerSalle(depart, progression);
  bouton.addEventListener('click', fermerLivre);

  if (avecLivre) {
    if (salle.vueLivre) vueLivre();
    rendre();
    renderer.setAnimationLoop(boucle);
    bouton.disabled = false;
    bouton.textContent = 'Fermer le livre';
    return;
  }

  // Sans le livre : on apparaît directement dans la salle (au point de départ de la salle).
  livreOuvert = false;
  premiereFermeture = false;
  bouton.disabled = false;
  bouton.textContent = 'Fermer le livre'; // si l'on retourne au pupitre de la Table ronde
  rendre();
  renderer.setAnimationLoop(boucle);
  horloge.getDelta();
  $('#hud').hidden = false;
  const a = $('#arrivee');
  a.classList.add('parti');
  setTimeout(() => { a.hidden = true; }, MOUVEMENT_REDUIT ? 50 : 1300);
  setTimeout(() => toast(statut()), MOUVEMENT_REDUIT ? 100 : 900);
  if (cinematiquePorte && salle.porte?.passageAuto) passerLaPorte();
  cinematiquePorte = false;
}

// Le son ne peut démarrer qu'après un geste : sans le livre (et son bouton), le premier toucher suffit.
for (const ev of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(ev, initAudio, { passive: true });

// Le jour change à minuit (heure suisse) : si la page est restée ouverte (onglet de l'iPad, appli
// sur l'écran d'accueil), on recharge pour repartir du nouveau jour, sans couper un épisode en cours.
const jourAuChargement = jourDuCalendrier();
function verifierChangementDeJour() {
  if (APERCU || REVOIR || document.hidden) return;
  if (cine) return;
  if (jourDuCalendrier() !== jourAuChargement && !modaleOuverte && !lectureOuverte) location.reload();
}
document.addEventListener('visibilitychange', verifierChangementDeJour);
addEventListener('pageshow', verifierChangementDeJour);
addEventListener('focus', verifierChangementDeJour);
setInterval(verifierChangementDeJour, 30000);

demarrer();
