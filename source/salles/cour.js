// Salle 5 — La cour du château (carrefour : château, laboratoire de Merlin, Grande Porte vers la taverne)
// Ouverte dès le 14 (par la grande porte de la salle du trône). Sa seule case est la 24, grand panneau sur la façade,
// au-dessus du perron. Pierre dorée du Beaujolais (les extérieurs de la série ont été tournés au château de Montmelas),
// sol de terre battue, de paille et d'herbe rase, bric-à-brac de cour de ferme.
// Scénettes (personnages originaux ; c'est l'extrait sonore, fourni par Joel, qui fait le personnage) :
//  - devant la chapelle, selon le jour : le jeu du caillou (« Mordu ! ») ou le moine qui chasse deux gaillards
//    qui se soulagent contre le mur de la chapelle ;
//  - la baliste de Léodagan qui se construit du 14 au 19 (deux charpentiers), puis coincée devant la Grande Porte ;
//  - le maître d'armes qui entraîne un chevalier et lance une insulte quand on passe ;
//  - des poules qui s'éparpillent.
// Le labo de Merlin est caché derrière la grosse tour : seule sa fumée colorée dépasse.
import * as THREE from 'three';
import { Fusion } from './fusion.js';
import * as P from './courPlan.js';
import * as CT from './courTextures.js';
import { construireChateau, construireRemparts, construireGrandePorte, construireChapelle, construireLabo } from './courBatiments.js';
import { construireObjets } from './courObjets.js';
import { construireScenes } from './courScenes.js';
import { creerCase, MATERIAUX } from '../elements.js';
import { rng, POLICE_TITRE } from '../textures.js';
import { creerSceneMerlin } from './courMerlin.js';
import { construireNoel, cielDeNoel, AMBIANCE } from './courNoel.js';

export const ressources = { textures: ['cour-mur', 'cour-pierre', 'cour-bloc', 'cour-sol', 'cour-herbe', 'bois', 'bois-sombre'] };

const PI = Math.PI;

// Masque du sol : herbe rase le long des murs et par plaques, terre battue au milieu et sur les passages
function texMasqueHerbe(bx0, bz0, bx1, bz1) {
  const W = 512, H = Math.round(512 * (bz1 - bz0) / (bx1 - bx0));
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const r = rng(83);
  const X = (x) => ((x - bx0) / (bx1 - bx0)) * W, Z = (z) => ((z - bz0) / (bz1 - bz0)) * H, S = W / (bx1 - bx0);
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const tache = (x, z, rx, rz, a = 1) => {
    const gr = g.createRadialGradient(X(x), Z(z), 0, X(x), Z(z), Math.max(rx, rz) * S);
    gr.addColorStop(0, `rgba(255,255,255,${a})`); gr.addColorStop(0.6, `rgba(255,255,255,${a * 0.6})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.beginPath(); g.ellipse(X(x), Z(z), rx * S, rz * S, 0, 0, 7); g.fill();
  };
  // le long des remparts (bandes irrégulières)
  for (let x = P.XF; x < P.XE; x += 1.5) { tache(x, P.ZN + 1.2, 2.4 + r() * 1.5, 1.6 + r() * 1.2, 0.8); tache(x, P.ZS - 1.2, 2.4 + r() * 1.5, 1.8 + r() * 1.4, 0.85); }
  for (let z = P.ZN; z < P.ZS; z += 1.5) if (Math.abs(z) > 7) tache(P.XE - 1.2, z, 1.6 + r(), 2.4 + r() * 1.5, 0.8);
  for (let z = -6; z < P.ZS; z += 1.6) if (Math.abs(z - P.ZD) > 4) tache(P.XF + 1.0, z, 1.2 + r() * 0.8, 2.0, 0.65);
  for (let x = P.XO; x < P.XF; x += 1.4) tache(x, P.ZN + 1.0, 1.8, 1.2 + r(), 0.85);
  // plaques ici et là
  for (let i = 0; i < 26; i++) {
    const x = P.XF + 3 + r() * (P.XE - P.XF - 6), z = P.ZN + 3 + r() * (P.ZS - P.ZN - 6);
    if (Math.abs(z - P.ZD) < 3 && x < 6) continue;                  // le chemin de la porte du château
    if (Math.abs(z) < 3 && x > 8) continue;                          // le chemin de la Grande Porte
    tache(x, z, 1 + r() * 2.5, 0.8 + r() * 2, 0.35 + r() * 0.45);
  }
  // la lice : herbe piétinée au milieu
  tache((P.LICE.x0 + P.LICE.x1) / 2, (P.LICE.z0 + P.LICE.z1) / 2, 4, 3, 0.5);
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 4;
  return t;
}

// Le K enluminé du livre d'accueil (dessin de la page d'accueil), repris en médaillon au-dessus de la case 24
function texKEnlumine() {
  const W = 600, H = 560;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const lettre = () => {
    const gr = g.createLinearGradient(0, H * 0.25, 0, H * 0.8);
    gr.addColorStop(0, '#fff0b0'); gr.addColorStop(0.45, '#e2b34a'); gr.addColorStop(1, '#8a5a18');
    g.font = `${Math.round(352)}px ${POLICE_TITRE}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    g.lineJoin = 'round'; g.lineWidth = 9.6; g.strokeStyle = '#3b2410';
    g.strokeText('K', W * (88 / 150), H * (104 / 140));
    g.fillStyle = gr; g.fillText('K', W * (88 / 150), H * (104 / 140));
  };
  try {
    const svg = document.querySelector('svg.k-enlumine');
    if (svg) {
      const copie = svg.cloneNode(true);
      copie.querySelectorAll('text').forEach((n) => n.remove());
      copie.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      copie.setAttribute('width', W); copie.setAttribute('height', H);
      const img = new Image();
      img.onload = () => { g.clearRect(0, 0, W, H); g.drawImage(img, 0, 0, W, H); lettre(); t.needsUpdate = true; };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(copie));
    }
  } catch { /* pas de dessin : la lettre seule */ }
  g.fillStyle = '#1d3a78'; g.fillRect(W * 0.1, H * 0.1, W * 0.8, H * 0.8);
  lettre();
  return t;
}

export function construireCour({ res, moteur }) {
  const groupe = new THREE.Group();
  const add = (m, parent = groupe) => { parent.add(m); return m; };
  const F = new Fusion();          // pierre (murs, bâtiments) : fusionnée, marquée « mur » pour le doigt
  const jour = moteur?.jour ?? 14, noelJour = jour >= 24;     // le 24 et après : la cour sous la neige, au crépuscule

  // ── Matériaux : pierre dorée (moellons, pierre de taille, gros blocs), tuiles, bois, fer ──
  const pierreMat = (nom, taille, couleur = 0xffffff, relief = 1.4) => {
    const m = res.materiau(nom, 1, 1, { color: couleur, roughness: 0.95, relief });
    m.userData.uvMonde = taille; return m;
  };
  const M = {
    mur: pierreMat('cour-mur', 3.8, 0xf4ece0, 1.5),
    pierre: pierreMat('cour-pierre', 2.6, 0xfff6ea, 1.3),
    bloc: pierreMat('cour-bloc', 2.2, 0xf6ead8, 1.2),
    tuiles: (() => { const m = new THREE.MeshStandardMaterial({ map: CT.tuiles(), roughness: 0.85 }); m.userData.uvMonde = 3.2; return m; })(),
    vitre: new THREE.MeshStandardMaterial({ color: 0x20262e, roughness: 0.25, metalness: 0.3 }),
    sombre: new THREE.MeshBasicMaterial({ color: 0x0d0a08 }),
    murSombre: new THREE.MeshStandardMaterial({ color: 0x4a3e30, roughness: 1 }),
    bois: res.materiau('bois', 1, 1, { color: 0xc49a74, roughness: 0.85 }),
    boisSombre: res.materiau('bois-sombre', 1, 1, { color: 0x9a7a5c, roughness: 0.85 }),
    ferSombre: new THREE.MeshStandardMaterial({ color: 0x24221f, metalness: 0.75, roughness: 0.5 }),
    champignon: new THREE.MeshStandardMaterial({ color: 0x9a7a52, roughness: 0.95 }),
    corne: new THREE.MeshStandardMaterial({ color: 0xcdbb98, roughness: 0.7 })
  };
  M.murDouble = M.mur.clone(); M.murDouble.side = THREE.DoubleSide; M.murDouble.userData.uvMonde = 3.2;
  M.bois.userData.uvMonde = 1.6; M.boisSombre.userData.uvMonde = 1.6;

  // ── Ciel d'hiver, lumière d'un soleil bas et pâle ──
  const fond = noelJour ? cielDeNoel() : CT.ciel();
  const ciel = add(noelJour ? new THREE.HemisphereLight(0x93a6dc, 0x5c688c, 1.25) : new THREE.HemisphereLight(0xc4d2e6, 0x9a8462, 1.5));
  const soleil = add(noelJour ? new THREE.DirectionalLight(0xb4c2ec, 1.05) : new THREE.DirectionalLight(0xffeedd, 2.9));
  soleil.position.set(38, 44, 20);
  soleil.target.position.set(0, 0, 0); add(soleil.target);
  soleil.castShadow = true;
  soleil.shadow.mapSize.set(1024, 1024);
  Object.assign(soleil.shadow.camera, { left: -36, right: 36, top: 26, bottom: -26, near: 5, far: 120 });
  soleil.shadow.bias = -0.0006; soleil.shadow.normalBias = 0.04;
  soleil.shadow.camera.updateProjectionMatrix();

  // ── Sol : terre battue, herbe rase par endroits ──
  const bx0 = P.XO - 1, bx1 = P.PORTE_G.x1 + 1, bz0 = P.ZN - 1, bz1 = P.ZS + 1;
  const LW = bx1 - bx0, LD = bz1 - bz0;
  const sol = new THREE.Mesh(new THREE.PlaneGeometry(LW, LD), res.materiau('cour-sol', LW / 4.5, LD / 4.5, { color: 0xffffff, roughness: 1, relief: 1.2 }));
  sol.rotation.x = -PI / 2; sol.position.set((bx0 + bx1) / 2, 0, (bz0 + bz1) / 2); sol.userData.sol = true; add(sol);
  const matHerbe = res.materiau('cour-herbe', LW / 5, LD / 5, { color: 0xf0ead0, roughness: 1, relief: 1.0, transparent: true, depthWrite: false });
  matHerbe.alphaMap = texMasqueHerbe(bx0, bz0, bx1, bz1);
  matHerbe.polygonOffset = true; matHerbe.polygonOffsetFactor = -1;
  const herbe = new THREE.Mesh(new THREE.PlaneGeometry(LW, LD), matHerbe);
  herbe.rotation.x = -PI / 2; herbe.position.set((bx0 + bx1) / 2, 0.01, (bz0 + bz1) / 2); herbe.userData.sol = true; herbe.renderOrder = 1; add(herbe);

  // ── Bâtiments ──
  const bannieres = [];
  const chateau = construireChateau({ F, M, add, bannieres });
  construireRemparts({ F, M });
  const grandePorte = construireGrandePorte({ F, M, add, bannieres, ...(jour >= 20 ? { dehors: { chemin: `textures/chemin-vue${jour >= 24 ? '-neige' : ''}.jpg` } } : {}) });
  const chapelle = construireChapelle({ F, M, add });
  const labo = construireLabo({ F, M, add });

  // ── La case 24 : grand panneau sur la façade, au-dessus du perron, sous le K enluminé ──
  const cases = {};
  {
    const c = creerCase(24, P.XF + 0.26, P.ZD, PI / 2, { hauteur: 8.5, recul: 9.5, echelle: 1.9 });
    add(c.groupe); cases[24] = c;
    // cadre doré et médaillon au K enluminé
    const or = MATERIAUX.OR;
    const xF = P.XF + 0.34;
    for (const [lz, h, y, z] of [[3.6, 0.16, 9.95, 0], [3.6, 0.16, 5.95, 0], [0.16, 4.16, 7.95, 1.72], [0.16, 4.16, 7.95, -1.72]]) F.boite(or, 0.1, h, lz, xF, y, P.ZD + z);
    F.boite(M.pierre, 0.24, 4.5, 3.95, P.XF + 0.12, 7.95, P.ZD);
    const k = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.5), new THREE.MeshStandardMaterial({ map: texKEnlumine(), roughness: 0.6, metalness: 0.15 }));
    k.position.set(P.XF + 0.27, 10.95, P.ZD); k.rotation.y = PI / 2; add(k);
    F.ajouter(M.pierre, new THREE.BoxGeometry(0.3, 1.85, 1.95), P.XF + 0.1, 10.95, P.ZD);
    // un gâble de pierre au-dessus du médaillon, et deux pinacles de part et d'autre de la case
    const gable = new THREE.Shape(); gable.moveTo(-1.5, 0); gable.lineTo(1.5, 0); gable.lineTo(0, 1.5); gable.closePath();
    F.ajouter(M.pierre, new THREE.ExtrudeGeometry(gable, { depth: 0.22, bevelEnabled: false }), P.XF + 0.02, 11.85, P.ZD, 0, PI / 2, 0);
    F.ajouter(or, new THREE.SphereGeometry(0.12, 10, 8), P.XF + 0.15, 13.4, P.ZD);
    for (const s of [-1, 1]) {
      const z = P.ZD + s * 2.15;
      F.boite(M.pierre, 0.36, 6.4, 0.36, P.XF + 0.18, 8.75, z);
      F.ajouter(M.pierre, new THREE.ConeGeometry(0.3, 1.3, 4), P.XF + 0.18, 12.6, z, 0, PI / 4, 0);
      F.ajouter(or, new THREE.SphereGeometry(0.08, 8, 6), P.XF + 0.18, 13.3, z);
    }
    // l'encadrement de la case prend la couleur de la pierre dorée
    c.groupe.traverse((o) => { if (o.isMesh && o.material?.color?.getHex?.() === 0x8f816c) o.material.color.setHex(0xc9ae84); });
  }

  // ── Objets, bric-à-brac, baliste, puits, appentis ; scénettes et figurants ──
  const objets = construireObjets({ F, M, add, jour, labo });
  const scenes = construireScenes({ add, moteur, jour, chapelle, objets, M });

  // ── Fusion de la pierre : le doigt ne traverse pas les murs ──
  F.vers(groupe, { mur: true });

  // ── Noël : neige, lanternes, troupe, feu d'artifice (courNoel.js) ──
  const obstacles = [
    { x: P.TOUR.x, z: P.TOUR.z, r: P.TOUR.r + 0.7 },
    { x: P.PUITS.x, z: P.PUITS.z, r: 1.6 },
    ...objets.obstacles, ...scenes.obstacles.map((o) => ({ ...o, scenette: Math.abs(o.x - (P.PORTE_G.x - 1)) > 0.1 }))
  ];
  if (noelJour) for (const c of Object.values(cases)) c.groupe.traverse((o) => { o.userData.vivant = true; });
  const noel = noelJour ? construireNoel({ add, groupe, moteur, jour, M, objets, scenes, chapelle, porteChateau: chateau.porte, porteG: grandePorte.porte, cases, bannieres, obstacles, lumieres: { ciel, soleil } }) : null;

  // ── Ombres ──
  groupe.traverse((o) => {
    if (!o.isMesh || o.userData.ignorerOmbre) return;
    o.receiveShadow = true;
    const basique = [].concat(o.material).every((m) => m.isMeshBasicMaterial || m.transparent);
    o.castShadow = !basique && !o.userData.sol;
  });
  sol.castShadow = false; herbe.castShadow = false;
  for (const b of bannieres) b.groupe.traverse((o) => { if (o.isMesh) o.castShadow = false; });

  // ── Les portes du carrefour ──
  // la porte du château (vers la salle du trône)
  const porteChateau = chateau.porte;
  // la porte du labo de Merlin (fermée avant le 17)
  const porteLabo = {
    groupe: labo.porteGroupe, ouverture: 0, cible: 0, vers: 'labo-merlin', jour: 17,
    messageFerme: 'Merlin est occupé. Revenez le 17.',
    arret: labo.arret,
    traversee: { x: P.LABO.x1 - 1.4, z: labo.zP, yaw: PI / 2, pitch: 0.02 },
    seuil: { x: P.LABO.x1 + 0.9, z: labo.zP },
    arrivee: { x: P.LABO.x1 + 2.6, z: labo.zP, yaw: -PI / 2 + 0.25, pitch: 0.02 },
    delaiOuverture: 1200,
    animer(dt) {
      this.ouverture += (this.cible - this.ouverture) * Math.min(1, dt * 1.8);
      labo.battant.rotation.y = this.ouverture * 1.5;
    }
  };
  const actionLabo = { type: 'porte', porte: porteLabo };
  labo.mb.userData.action = actionLabo;
  labo.battant.traverse((o) => { if (o.isMesh) o.userData.action = actionLabo; });
  // l'embrasure elle-même : quand la porte est grande ouverte (le 17, après l'explosion), le battant est rabattu
  // contre le mur et le doigt tombe sur le noir de l'embrasure ; ce panneau invisible fait office de porte
  const embrasure = new THREE.Mesh(new THREE.PlaneGeometry(2 * labo.dw, labo.dh), new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide }));
  embrasure.position.set(P.LABO.x1 + 0.012, labo.dh / 2, labo.zP); embrasure.rotation.y = PI / 2;
  embrasure.userData.action = actionLabo; embrasure.userData.ignorerOmbre = true; embrasure.castShadow = false;
  add(embrasure);
  labo.suie.visible = jour >= 17;
  const lueurLabo = add(new THREE.PointLight(0x7aff9a, 0, 6, 1.6));
  lueurLabo.position.set(P.LABO.x1 + 0.6, 0.6, labo.zP);
  // le 17, au premier toucher : Merlin sort de son labo après une explosion (il faut ensuite retoucher la porte)
  const merlin = creerSceneMerlin({ add, moteur, labo, porte: porteLabo });
  porteLabo.avantPassage = () => merlin.declencher();
  // la Grande Porte (vers la taverne, fermée jusqu'au 20)
  const porteG = grandePorte.porte;

  // ── Où l'on marche : la cour, et la basse-cour du labo derrière la tour ──
  const RECT = [
    { x0: P.CHAPELLE.x0 - 1.0, x1: P.CHAPELLE.x1 + 0.9, z0: P.ZN - 2, z1: P.CHAPELLE.z1 + 0.8 },    // chapelle
    { x0: P.APPENTIS.x0 - 0.5, x1: P.APPENTIS.x1 + 0.5, z0: P.ZN - 2, z1: P.APPENTIS.z1 + 0.4 },   // appentis
    { x0: P.PORTE_G.x - 0.7, x1: P.XE + 5, z0: -P.PORTE_G.W - 0.7, z1: P.PORTE_G.W + 0.7 },                                     // châtelet de la Grande Porte
    ...objets.rectangles, ...scenes.rectangles
  ];
  const contraindre = (x, z) => {
    // deux zones : la cour, et la basse-cour du labo (au nord-ouest, entre le rempart et la tour)
    const cour = { x0: P.XF + 0.8, x1: P.XE - 0.8, z0: P.ZN + 0.8, z1: P.ZS - 0.8 };
    const basse = { x0: P.LABO.x1 + 0.9, x1: P.XF + 0.9, z0: P.ZN + 0.8, z1: P.ZCH - 0.8 };
    const dans = (r) => x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1;
    if (!dans(cour) && !dans(basse)) {
      const proj = (r) => ({ x: Math.min(r.x1, Math.max(r.x0, x)), z: Math.min(r.z1, Math.max(r.z0, z)) });
      const a = proj(cour), b = proj(basse);
      ({ x, z } = Math.hypot(a.x - x, a.z - z) <= Math.hypot(b.x - x, b.z - z) ? a : b);
    }
    for (const r of RECT) {
      if (x <= r.x0 || x >= r.x1 || z <= r.z0 || z >= r.z1) continue;
      const d = [x - r.x0, r.x1 - x, z - r.z0, r.z1 - z], m = Math.min(...d);
      if (m === d[0]) x = r.x0; else if (m === d[1]) x = r.x1; else if (m === d[2]) z = r.z0; else z = r.z1;
    }
    return { x, z };
  };

  noel?.brancher(porteLabo);
  if (jour >= 25) noel.ouvrirNoel(); noel?.revenir();

  let tPrec = 0;
  return {
    groupe, cases, sol,
    portes: [porteChateau, porteLabo, porteG],
    depart: { x: P.XF + 3.2, z: P.ZD + 0.4, yaw: -PI / 2 - 0.15, pitch: 0.03 },
    lumieresOmbre: { fortes: [], legeres: [soleil] },
    limites: { minX: P.LABO.x1 + 0.9, maxX: P.XE - 0.8, minZ: P.ZN + 0.8, maxZ: P.ZS - 0.8 },
    obstacles,
    contraindre,
    ...(noelJour ? AMBIANCE : { brouillard: 0xd6dce4, brouillardPres: 50, brouillardLoin: 170 }), lointain: 220, fond,
    animer(t) {
      const dt = Math.min(0.05, Math.max(0, t - tPrec)); tPrec = t;
      for (const b of bannieres) b.deformer(t, 0, 1, 1.8);
      // l'indice du 17 : si l'on tourne en rond, la fumée du labo se fait plus épaisse et une lueur verte
      // passe sous la porte (le visiteur n'a encore jamais trouvé le labo)
      if (jour === 17) {
        const s = moteur?.tempsDuJour?.() ?? 0;
        objets.fumee.force = s > 75 ? 2 : 1;
        lueurLabo.intensity = s > 150 ? 6 + 4 * Math.sin(t * 2.2) : 0;
      }
      objets.animer(t, dt);
      scenes.animer(t, dt);
      merlin.animer(t, dt);
      noel?.animer(t, dt);
    }
  };
}
