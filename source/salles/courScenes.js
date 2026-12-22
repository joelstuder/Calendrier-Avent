// Les scénettes de la cour (personnages originaux ; c'est l'extrait sonore, fourni par Joel, qui fait le personnage).
//  - Devant la chapelle, selon le jour : les jours pairs, le jeu du caillou (« Mordu ! ») ; les jours impairs,
//    les deux gaillards se soulagent contre le mur de la chapelle, le moine surgit en criant (« Oh nom de Dieu,
//    nom de… »), ils détalent, il leur court après en lançant des cailloux et s'arrête devant le visiteur, poing
//    levé (c'est la même paire : on ne voit jamais deux fois les mêmes).
//  - La baliste de Léodagan (un seigneur original) : du 14 au 19, il la contemple, son plan à la main, et nous parle
//    quand on approche ; deux charpentiers y donnent des coups de maillet du 14 au 18. Dès le 20, elle est coincée
//    devant la Grande Porte, et le roi, à côté de lui, lui répond.
//  - Le maître d'armes entraîne un chevalier ; quand on passe, il pointe son épée vers nous et lance une insulte
//    tirée au sort (jamais deux fois la même de suite).
//  - Des poules qui picorent et s'éparpillent quand on traverse leur groupe ; deux gardes à la Grande Porte.
// Les sons (medias/cour-*.mp3) seront fournis par Joel : tant qu'ils manquent, les scènes se jouent sans son.
import { ECHELLE_BALISTE } from './courObjets.js';
import * as THREE from 'three';
import * as P from './courPlan.js';
import * as CT from './courTextures.js';
import { creerRegisseur } from './regisseur.js';
import { creerFigurant, creerPoule, epee, maillet, parcheminTenu, caillou } from './figurants.js';
import { creerGarde } from './gens.js';
import { rng } from '../textures.js';

const PI = Math.PI;
export const SONS = {
  mordu: 'medias/cour-mordu.mp3',
  chapelle: 'medias/cour-chapelle.mp3',
  baliste1: 'medias/cour-baliste-1.mp3',
  baliste2: 'medias/cour-baliste-2.mp3',
  maitre: [1, 2, 3].map((k) => `medias/cour-maitre-armes-${k}.mp3`),
  dureesMaitre: [3.4, 5.4, 2.1]          // secondes, pour que le maître garde la pose le temps de la réplique
};

export const cap = (dx, dz) => Math.atan2(-dx, -dz);                 // orientation d'un personnage qui regarde vers (dx, dz)
export function angleVers(a, b, k) { const d = ((b - a + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI; return a + d * k; }
export const lisse = (k) => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
export const entre = (t, a, b) => lisse((t - a) / (b - a));

// Un personnage qui se déplace le long d'un chemin (il se tourne dans le sens de la marche)
export function acteur(f, x, z, ry) {
  const a = {
    f, x, z, ry, chemin: null, ph: Math.random() * 6, vitesse: 0,
    placer() { f.groupe.position.set(a.x, 0, a.z); f.groupe.rotation.y = a.ry; },
    suivre(pts, v, fin) { a.chemin = { pts, i: 0, v, fin }; },
    avancer(dt) {
      a.vitesse = 0;
      if (!a.chemin) return false;
      const c = a.chemin, p = c.pts[c.i];
      const dx = p.x - a.x, dz = p.z - a.z, d = Math.hypot(dx, dz), pas = c.v * dt;
      if (d > 1e-3) a.ry = angleVers(a.ry, cap(dx, dz), Math.min(1, dt * 9));
      if (d <= pas) { a.x = p.x; a.z = p.z; c.i++; if (c.i >= c.pts.length) { a.chemin = null; c.fin?.(); } }
      else { a.x += (dx / d) * pas; a.z += (dz / d) * pas; }
      a.vitesse = c.v; a.ph += dt * c.v * 3.3;
      return true;
    }
  };
  a.placer();
  return a;
}

// Cailloux lancés (une petite réserve réutilisée)
const projectile = (boule, r) => { const m = caillou(boule ? 0.06 : r); if (boule) m.material = new THREE.MeshStandardMaterial({ color: 0xf2f6ff, roughness: 1 }); return m; };
function reserveCailloux(add, n = 6, boules = false) {
  const liste = [];
  for (let i = 0; i < n; i++) { const m = projectile(boules, 0.045); m.visible = false; add(m); liste.push({ m, vol: null, sol: 0 }); }
  return {
    lancer(de, vers, duree = 0.9, hauteur = 1.4) {
      const c = liste.find((q) => !q.vol && !q.m.visible) || liste[0];
      c.vol = { de: de.clone(), vers: vers.clone(), t: 0, duree, hauteur }; c.m.visible = true; return c;
    },
    animer(dt) {
      for (const c of liste) {
        if (c.vol) {
          const v = c.vol; v.t += dt;
          const k = Math.min(1, v.t / v.duree);
          c.m.position.lerpVectors(v.de, v.vers, k); c.m.position.y += Math.sin(k * PI) * v.hauteur;
          c.m.rotation.x += dt * 9; c.m.rotation.z += dt * 7;
          if (k >= 1) { c.vol = null; c.sol = 6; }
        } else if (c.m.visible) { c.sol -= dt; if (c.sol <= 0) c.m.visible = false; }
      }
    }
  };
}

// Les deux gaillards de la cour (personnages originaux). Perceval et Karadoc, à la taverne, ont leur propre allure (taverneScenes.js)
export const GROS = { vetement: 0x5a6a3e, jambe: 0x4a3a2a, peau: 0xd8a888, cheveux: 0x5a3a20, coiffe: 'hirsute', barbe: 'chaume', carrure: 1.2, ventre: 0.3, taille: 1.02, longueur: 0.5, phase: 0.7 };
export const MAIGRE = { vetement: 0x9a7a44, jambe: 0x5a4a38, peau: 0xe0b498, cheveux: 0xc8a060, coiffe: 'raide', carrure: 0.9, taille: 1.04, longueur: 0.55, manche: 0.35, phase: 2.1 };

export const SEIGNEUR = { vetement: 0x2a3e6e, jambe: 0x2a2620, chaussure: 0x1e140c, peau: 0xd6a686, cheveux: 0x15100c, coiffe: 'boucle', carrure: 1.12, robe: true, col: 0x3a2a1c, ceinture: 0xb8902f, manche: 1, gants: true, phase: 0.4 };
export const ROI = { vetement: 0x1c2444, jambe: 0x22202a, chaussure: 0x1a120c, peau: 0xdcac8a, cheveux: 0x4a301c, coiffe: 'court', barbe: 'courte', carrure: 1.08, longueur: 0.6, manteau: 0x5a1e4a, ceinture: 0xb8902f, manche: 1, phase: 1.3 };
export const MAITRE = { mat: 'matelasse', vetement: 0x2c4c8c, jambe: 0x24283a, chaussure: 0x1c140e, peau: 0xc8946e, cheveux: 0x9c9a96, coiffe: 'grisonnant', carrure: 1.15, longueur: 0.56, manche: 1, gants: true, phase: 0.9 };
export const ELEVE = { mat: 'tissu', vetement: 0x7a2a22, jambe: 0x3a342c, peau: 0xe0b090, cheveux: 0x7a4a22, coiffe: 'court', carrure: 1.05, longueur: 0.5, manche: 1, gants: true, phase: 2.6 };

export function construireScenes({ add: ajouterA, moteur, jour, chapelle, objets }) {
  // tout ce qui vit est marqué (la neige du 24 ne blanchit pas les personnages) ; le 24, les scénettes laissent la place
  // à la troupe (suspendre) : seuls restent les poules et les gardes de la Grande Porte
  const figures = [];
  const add = (m) => { m.traverse?.((o) => { o.userData.vivant = true; }); m.userData.vivant = true; figures.push(m); return ajouterA(m); };
  let suspendu = false, menace = null, regrouper = () => {};
  const reg = creerRegisseur(moteur);
  const anim = [], animToujours = [];
  const rectangles = [], obstacles = [];
  const visiteur = () => moteur?.visiteur?.() || { x: 0, z: 0, yaw: 0 };
  const occupe = () => !!moteur?.occupe?.();
  const jouer = (url) => moteur?.jouer?.(url);
  const boules = jour >= 24;                                          // sous la neige, le caillou devient une boule de neige
  const cailloux = reserveCailloux(add, 6, boules);
  anim.push((t, dt) => cailloux.animer(dt));
  const mainMonde = (f, s) => { const v = new THREE.Vector3(); f.bras[s].main.getWorldPosition(v); return v; };

  // ── Les deux gaillards (personnages originaux) et le moine ──
  const gros = creerFigurant(GROS);
  const maigre = creerFigurant(MAIGRE);
  // tous les jours devant la chapelle (Perceval et Karadoc, à la taverne, sont d'autres personnages)
  add(gros.groupe); add(maigre.groupe);

  const C = P.CHAPELLE;
  const xPorte = C.xPorte, zSeuil = C.z1 + 0.9;
  // la porte de la chapelle s'ouvre quand le moine sort, et se referme derrière lui
  let porteK = 0;
  const chapelleOuverture = (scene) => {
    const cible = scene && ['sort', 'chasse', 'lecon', 'rentre'].includes(scene.etape) ? 1 : 0;
    porteK += (cible - porteK) * 0.12;
    chapelle?.ouvrir?.(porteK);
  };

  if (jour % 2 === 0 || jour >= 24) {
    // ════ Jeu du caillou ════
    // les deux côte à côte derrière leur marque, la ligne tracée dans la terre devant eux (à l'est) ;
    // ils lancent à tour de rôle. Quand on regarde : le gros se concentre, lance… le caillou mord la ligne,
    // et l'autre bondit en criant « Mordu ! » en montrant la ligne.
    const LIGNE = { x: -8.4, z: -5.75 };
    const ligne = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 2.6), new THREE.MeshBasicMaterial({ color: 0x2a2018, transparent: true, opacity: 0.75, depthWrite: false }));
    ligne.rotation.x = -PI / 2; ligne.position.set(LIGNE.x, 0.025, LIGNE.z); ligne.renderOrder = 2; add(ligne);
    const marque = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 2.0), ligne.material);
    marque.rotation.x = -PI / 2; marque.position.set(-11.7, 0.025, LIGNE.z); marque.renderOrder = 2; add(marque);
    const A = acteur(gros, -12.15, -5.2, cap(1, 0)), B = acteur(maigre, -12.15, -6.35, cap(1, 0.05));
    obstacles.push({ x: A.x, z: A.z, r: 0.5 }, { x: B.x, z: B.z, r: 0.5 });
    const joueurs = [{ f: gros, c: projectile(boules, 0.04) }, { f: maigre, c: projectile(boules, 0.04) }];
    for (const j of joueurs) j.f.bras[1].main.add(j.c);
    let tour = 0, tLancer = 2, vise = 0.5, cible = null, lance = false, mordu = -99, enJeu = false, sonMordu = -99;
    const lancer = (t, exact) => {
      if (exact) tour = 0; else tour = (tour + 1) % 2;
      tLancer = t; enJeu = exact; lance = false; vise = exact ? 1.3 : 0.55;
      const r = Math.random();
      cible = new THREE.Vector3(exact ? LIGNE.x : LIGNE.x + (r < 0.5 ? -0.5 - r : 0.35 + r * 0.6), 0.04, LIGNE.z + (Math.random() - 0.5) * 1.6);
      if (exact) { mordu = t + vise + 0.2 + 0.75; sonMordu = mordu - 0.1; }
    };
    reg.ajouter({
      nom: 'caillou', x: -10.4, z: -5.6, rayon: 11, cone: 0.6, pause: 35,
      jouer(t) { lancer(t, true); return vise + 4.6; }
    });
    anim.push((t, dt) => {
      if (t - tLancer > 6 && !occupe() && reg.enCours?.nom !== 'caillou') lancer(t, false);
      if (sonMordu > 0 && t >= sonMordu) { sonMordu = -99; jouer(SONS.mordu); }
      const e = t - tLancer;
      gros.neutre(); maigre.neutre();
      const L = joueurs[tour], O = joueurs[1 - tour], f = L.f;
      // celui qui lance : il vise (genoux pliés, buste penché, bras en arrière), puis lance par en dessous
      const k = e < vise ? lisse(e / vise) : e < vise + 0.6 ? 1 - lisse((e - vise) / 0.6) : 0;
      const l = e >= vise && e < vise + 0.3 ? (e - vise) / 0.3 : 0;
      f.bras[1].epaule.rotation.x = e < vise ? -0.75 * k : e < vise + 0.3 ? -0.75 + 2.1 * l : Math.max(0.05, 1.35 - (e - vise - 0.3) * 2);
      f.haut.rotation.x = -0.25 * k;
      for (const j of f.jambes) { j.hanche.rotation.x = 0.3 * k; j.genou.rotation.x = -0.5 * k; }
      f.corps.position.y = -0.06 * k;
      f.jambes[0].hanche.rotation.x += 0.25 * (e > vise - 0.1 && e < vise + 0.8 ? 1 : 0);
      f.tete.rotation.x = -0.1 * k;
      if (!lance && e >= vise + 0.2 && cible) { lance = true; cailloux.lancer(mainMonde(f, 1), cible, 0.75, 1.1); }
      L.c.visible = !(lance && e < 3.2); O.c.visible = true;
      if (e > 3.2 && e < 4.6) f.accroupi(Math.sin(((e - 3.2) / 1.4) * PI) * 0.8);   // il ramasse un autre caillou
      // l'autre regarde le caillou ; « Mordu ! » quand il touche la ligne
      const o = O.f;
      o.tete.rotation.y = -0.15 + 0.08 * Math.sin(t * 0.5); o.tete.rotation.x = 0.15;
      for (const s of [-1, 1]) { o.bras[s].epaule.rotation.x = -0.1; o.bras[s].coude.rotation.x = 0.4; }
      const m = t - mordu;
      if (m > 0 && m < 3.6) {
        const saut = Math.abs(Math.sin(m * 6.5));
        o.corps.position.y = saut * 0.15;
        // il montre la ligne, puis lève les deux bras
        const montre = Math.floor(m * 1.6) % 2 === 0;
        o.bras[1].epaule.rotation.x = montre ? 1.35 : 2.4 + 0.2 * Math.sin(m * 13); o.bras[1].epaule.rotation.z = montre ? 0.1 : 0.4; o.bras[1].coude.rotation.x = 0.1;
        o.bras[-1].epaule.rotation.x = 2.3 + 0.2 * Math.sin(m * 11); o.bras[-1].epaule.rotation.z = -0.45; o.bras[-1].coude.rotation.x = 0.3;
        o.crier(t); o.tete.rotation.x = -0.1; o.tete.rotation.y = 0;
        // le lanceur se redresse, tout fier
        f.haut.rotation.x = 0.12 * entre(m, 0.2, 0.6); f.bras[-1].epaule.rotation.x = 0.6 * entre(m, 0.3, 0.7);
      } else if (!enJeu && e > vise + 1.0 && e < vise + 2.2) {
        o.tete.rotation.y = 0.3 * Math.sin(e * 9);                                     // non de la tête : raté
      }
      gros.repos(t); maigre.repos(t);
      A.placer(); B.placer();
    });
  } else {
    // ════ « On pisse pas contre les murs de la chapelle ! » ════
    const POS_A = { x: -8.0, z: C.z1 + 0.62, ry: 0.05 }, POS_B = { x: -8.75, z: C.z1 + 0.62, ry: -0.05 };
    const A = acteur(gros, POS_A.x, POS_A.z, POS_A.ry), B = acteur(maigre, POS_B.x, POS_B.z, POS_B.ry);
    const moine = creerFigurant({ vetement: 0x2c2826, jambe: 0x2a2420, peau: 0xd4a888, cheveux: 0x4a3828, coiffe: 'tonsure', robe: true, carrure: 1.05, ventre: 0.15, ceinture: 0x8a7a5a, manche: 1, phase: 1.3 });
    add(moine.groupe);
    const Mo = acteur(moine, xPorte, C.z1 - 0.6, PI);
    moine.groupe.visible = false;
    const caillouMoine = caillou(0.04); moine.bras[1].main.add(caillouMoine);
    let scene = null;           // { t0, etape, arret }
    const fuiteA = [{ x: -10.8, z: -5.2 }, { x: -12.4, z: 0.2 }, { x: -11.6, z: 4.4 }, { x: -9.6, z: 6.4 }];
    const fuiteB = [{ x: -11.6, z: -5.6 }, { x: -13.6, z: 1.0 }, { x: -13.0, z: 5.0 }, { x: -11.0, z: 6.6 }];
    const retourA = [...fuiteA].reverse().slice(1).concat([{ x: POS_A.x, z: POS_A.z }]);
    const retourB = [...fuiteB].reverse().slice(1).concat([{ x: POS_B.x, z: POS_B.z }]);
    reg.ajouter({
      nom: 'chapelle', x: -7.6, z: C.z1 + 1.6, rayon: 11, cone: 0.65, pause: 45,
      peut: () => !scene,
      jouer(t) { scene = { t0: t, etape: 'sort', arret: null, tCri: 0, lances: 0, son: false }; return 10; }
    });
    anim.push((t, dt) => {
      gros.neutre(); maigre.neutre(); moine.neutre();
      const e = scene ? t - scene.t0 : 0;
      // la porte de la chapelle
      chapelleOuverture(scene);
      if (!scene) {
        // au repos : les deux côte à côte face au mur (on devine ce qu'ils font) ; le maigre siffle et regarde en l'air
        for (const f of [gros, maigre]) for (const s of [-1, 1]) { f.bras[s].epaule.rotation.x = 0.45; f.bras[s].epaule.rotation.z = s * 0.25; f.bras[s].coude.rotation.x = 0.7; }
        gros.tete.rotation.x = 0.35; gros.haut.rotation.x = 0.04 * Math.sin(t * 0.8);
        maigre.tete.rotation.x = -0.25 + 0.05 * Math.sin(t * 0.7); maigre.tete.rotation.y = 0.3 * Math.sin(t * 0.4); maigre.bouche.scale.set(0.6, 0.6, 0.45);
      } else {
        const sc = scene;
        if (sc.etape === 'sort') {
          // le moine surgit, les deux sursautent et détalent
          moine.groupe.visible = true;
          if (!Mo.chemin && e < 0.3) Mo.suivre([{ x: xPorte, z: zSeuil }], 2.4);
          moine.crier(t, entre(e, 0.3, 0.6));
          // « Oh nom de Dieu, nom de… » : il les découvre en sortant, et crie en leur courant après (4 s)
          if (!sc.son && e > 0.3) { sc.son = true; jouer(SONS.chapelle); }
          moine.bras[1].epaule.rotation.x = 2.5 * entre(e, 0.3, 0.7);
          if (e > 0.9) {
            sc.etape = 'chasse';
            A.suivre(fuiteA, 4.3); B.suivre(fuiteB, 4.6);
            // le moine les poursuit… et s'arrête devant le visiteur pour lui faire la leçon
            const v = visiteur();
            let dx = Mo.x - v.x, dz = Mo.z - v.z; const d = Math.hypot(dx, dz) || 1;
            const k = Math.min(1, 2.6 / d);
            let sx = v.x + dx * k, sz = v.z + dz * k;
            sx = Math.max(P.XF + 1.5, Math.min(P.XE - 3, sx)); sz = Math.max(C.z1 + 1.2, Math.min(P.ZS - 2, sz));
            if (d > 14) { sx = Mo.x + (v.x - Mo.x) * 0.55; sz = Mo.z + (v.z - Mo.z) * 0.55; }
            sc.arret = { x: sx, z: sz };
            Mo.suivre([{ x: xPorte - 0.8, z: zSeuil + 1.4 }, sc.arret], 3.1, () => { sc.etape = 'lecon'; sc.tCri = t; });
          }
        }
        if (sc.etape === 'chasse') {
          // il lance des cailloux en courant
          if (sc.lances < 2 && e > 1.5 + sc.lances * 0.9) {
            sc.lances++;
            const cibleV = new THREE.Vector3((A.x + B.x) / 2 + (Math.random() - 0.5), 0.04, (A.z + B.z) / 2 + 0.6);
            cailloux.lancer(mainMonde(moine, 1), cibleV, 0.8, 1.6);
          }
          const lk = sc.lances < 2 ? Math.sin(((e - 1.5) % 0.9) / 0.9 * PI) : 0;
          moine.bras[1].epaule.rotation.x = 2.8 - 1.6 * Math.max(0, lk);
          moine.crier(t, 0.6);
        }
        if (sc.etape === 'lecon') {
          // face au visiteur, le poing levé
          const v = visiteur(), c = t - sc.tCri;
          Mo.ry = angleVers(Mo.ry, cap(v.x - Mo.x, v.z - Mo.z), Math.min(1, dt * 6));
          moine.bras[1].epaule.rotation.x = 2.15 + 0.22 * Math.sin(c * 11); moine.bras[1].epaule.rotation.z = 0.3; moine.bras[1].coude.rotation.x = 0.75 + 0.2 * Math.sin(c * 11);
          moine.bras[-1].epaule.rotation.x = 0.5; moine.bras[-1].coude.rotation.x = 1.4;
          if (c < 0.9) moine.crier(t, 1 - entre(c, 0.5, 0.9));     // il finit de crier, puis le regard noir, poing levé
          moine.haut.rotation.x = -0.12;
          if (c > 2.6) {
            sc.etape = 'rentre';
            Mo.suivre([{ x: xPorte, z: zSeuil + 0.4 }, { x: xPorte, z: C.z1 - 0.6 }], 1.5, () => { sc.etape = 'attente'; sc.tAtt = t; moine.groupe.visible = false; });
          }
        }
        if (sc.etape === 'attente' && t - sc.tAtt > 3.5) {
          sc.etape = 'reviennent';
          A.suivre(retourA, 1.3, () => { A.ry = POS_A.ry; }); B.suivre(retourB, 1.25, () => { B.ry = POS_B.ry; });
        }
        if (sc.etape === 'reviennent' && !A.chemin && !B.chemin) scene = null;
        // en fuite, ils regardent derrière eux
        if (sc.etape === 'chasse' && A.chemin) gros.tete.rotation.y = 0.6 * Math.sin(t * 3);
      }
      for (const [act, f] of [[A, gros], [B, maigre], [Mo, moine]]) {
        if (act.avancer(dt)) f.pas(act.ph, act.chemin?.v > 2.5 ? 2 : 1);
        else f.repos(t);
        act.placer();
      }
      if (scene?.etape === 'lecon') { moine.jambes.forEach((j) => { j.hanche.rotation.x = 0; j.genou.rotation.x = 0; }); }
    });
    obstacles.push({ x: POS_A.x, z: POS_A.z, r: 0.5 }, { x: POS_B.x, z: POS_B.z, r: 0.5 });
  }

  // ── La baliste de Léodagan : le seigneur, son plan ; les charpentiers (14 au 18) ──
  {
    const { posBaliste: pb, finie, coincee } = objets;
    const L = creerFigurant(SEIGNEUR);
    add(L.groupe);
    // du 14 au 19 : Léodagan seul, son plan à la main, à côté du chantier (« J'ai fait venir un micheton… ») ;
    // dès le 20 : la baliste est coincée devant la Grande Porte, et le roi est venu voir : ils se disputent, côte à côte
    // (« Votre porte est trop basse, je peux pas sortir la baliste. » — « Mais vous êtes complètement con. »)
    // dès le 20, ils se tiennent devant la machine, tournés vers le château (d'où l'on arrive), la baliste derrière eux
    const pos = coincee ? { x: 8.9, z: 1.05 } : { x: 6.4, z: 8.6 };
    const cible = coincee ? { x: -6, z: 2.4 } : { x: pb.x, z: pb.z };
    const La = acteur(L, pos.x, pos.z, cap(cible.x - pos.x, cible.z - pos.z));
    const plan = parcheminTenu(CT.planBaliste());
    plan.position.set(0, 0.2, -0.34); plan.rotation.set(0.3, 0, 0);
    if (!coincee) L.haut.add(plan);
    obstacles.push({ x: pos.x, z: pos.z, r: 0.6 });

    // le roi (même personnage original que dans les salles du château : tunique bleu nuit, cape pourpre, couronne)
    let R = null, Ra = null;
    if (coincee) {
      R = creerFigurant(ROI);
      add(R.groupe);
      R.groupe.updateMatrixWorld(true);
      const boite = new THREE.Box3().setFromObject(R.tete);
      const haut = R.tete.worldToLocal(new THREE.Vector3((boite.min.x + boite.max.x) / 2, boite.max.y - 0.045, (boite.min.z + boite.max.z) / 2));
      const or = new THREE.MeshStandardMaterial({ color: 0xd4a640, metalness: 0.85, roughness: 0.32 });
      const couronne = new THREE.Group();
      const cercle = new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.112, 0.05, 20, 1, true), or); cercle.material.side = THREE.DoubleSide; couronne.add(cercle);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * PI * 2, f = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.06, 4), or);
        f.position.set(Math.sin(a) * 0.115, 0.05, Math.cos(a) * 0.115); couronne.add(f);
      }
      couronne.position.copy(haut); couronne.rotation.x = -0.08; R.tete.add(couronne);
      // côte à côte, à sa gauche
      const px = pos.x - 0.1, pz = pos.z + 1.15;
      Ra = acteur(R, px, pz, cap(cible.x - px, cible.z - pz));
      obstacles.push({ x: px, z: pz, r: 0.6 });
    }

    // durées des répliques (mesurées sur les fichiers) : Léodagan parle de 0 à 2,6 s, le roi répond de 3,0 à 4,6 s
    const DUREE = coincee ? 4.8 : 2.7;
    let parle = -99;
    // le 24, on débouche du chemin juste devant eux : ils attendent le premier geste du visiteur (avancer ou regarder
    // autour) pour se disputer, et partent alors aussitôt, même si l'on tourne déjà la tête (Joel, 22 déc.)
    const attendGeste = jour >= 24;
    if (attendGeste) moteur?.precharger?.(SONS.baliste2);
    reg.ajouter({
      peut: () => !attendGeste || moteur?.depuisGeste?.() != null,
      get cone() { return attendGeste && parle < 0 && (moteur?.depuisGeste?.() ?? 9) < 3 ? null : 0.6; },
      nom: 'leodagan', x: coincee ? pos.x - 0.5 : pos.x, z: coincee ? pos.z + 0.3 : pos.z, rayon: 10, pause: 40,
      jouer(t) { parle = t; jouer(coincee ? SONS.baliste2 : SONS.baliste1); return DUREE + 0.6; }
    });
    const ryBase = La.ry, ryRoi = Ra ? Ra.ry : 0;
    anim.push((t, dt) => {
      L.neutre(); R?.neutre();
      const p = t - parle, enScene = p >= 0 && p < DUREE;
      const v = visiteur();
      if (!coincee) {
        // il tient son plan, le consulte, regarde la machine ; quand on approche, il se tourne vers nous et parle
        La.ry = angleVers(La.ry, enScene ? cap(v.x - La.x, v.z - La.z) : ryBase, Math.min(1, dt * 3));
        for (const s of [-1, 1]) { L.bras[s].epaule.rotation.x = 0.55; L.bras[s].epaule.rotation.z = s * 0.1; L.bras[s].coude.rotation.x = 1.05; L.bras[s].coude.rotation.y = -s * 0.5; }
        L.tete.rotation.x = (Math.sin(t * 0.35) > 0.3 ? 0.45 : -0.05);
        if (enScene) {
          L.parler(t);
          L.tete.rotation.x = -0.05;
          // il secoue un peu son plan, tout fier
          for (const s of [-1, 1]) L.bras[s].epaule.rotation.x = 0.62 + 0.12 * Math.sin(p * 7);
        }
      } else {
        // Léodagan parle de 0 à 2,6 s (tourné vers le roi, il montre la porte) ; le roi répond de 3,0 à 4,6 s
        const leoParle = p >= 0 && p < 2.6, roiParle = p >= 3.0 && p < DUREE;
        const versRoi = cap(Ra.x - La.x, Ra.z - La.z), versLeo = cap(La.x - Ra.x, La.z - Ra.z);
        // ils se tournent à demi l'un vers l'autre (de trois quarts pour le visiteur)
        La.ry = angleVers(La.ry, enScene ? angleVers(ryBase, versRoi, 0.55) : ryBase, Math.min(1, dt * 4));
        Ra.ry = angleVers(Ra.ry, p >= 0.8 && p < DUREE + 0.4 ? angleVers(ryRoi, versLeo, 0.55) : ryRoi, Math.min(1, dt * 3.5));
        // au repos : Léodagan poings sur les hanches ; le roi, une main sur la hanche, l'air las
        for (const s of [-1, 1]) { L.bras[s].epaule.rotation.x = -0.25; L.bras[s].epaule.rotation.z = s * 0.75; L.bras[s].coude.rotation.x = 1.6; }
        L.tete.rotation.x = -0.15;
        R.bras[-1].epaule.rotation.x = -0.25; R.bras[-1].epaule.rotation.z = -0.75; R.bras[-1].coude.rotation.x = 1.6;
        R.bras[1].epaule.rotation.x = 0.25; R.bras[1].coude.rotation.x = 0.5;
        R.tete.rotation.x = 0.12 + 0.06 * Math.sin(t * 0.3); R.tete.rotation.y = 0.5 * Math.max(0, Math.sin(t * 0.21));
        if (leoParle) {
          L.parler(t);
          // le bras droit tendu en arrière vers la porte et la baliste, l'autre poing sur la hanche
          L.bras[1].epaule.rotation.x = -0.35 + 0.12 * Math.sin(p * 5); L.bras[1].epaule.rotation.z = 1.25; L.bras[1].coude.rotation.x = 0.2;
          L.tete.rotation.y = -0.5 * entre(p, 1.2, 1.6);
        }
        if (p >= 0.8 && p < DUREE) { R.tete.rotation.x = 0; R.tete.rotation.y = 0; }      // il se tourne vers lui
        if (roiParle) {
          const q = p - 3.0;
          R.parler(t);
          // les deux bras qui s'ouvrent, excédé
          for (const s of [-1, 1]) { R.bras[s].epaule.rotation.x = 0.9 + 0.2 * Math.sin(q * 6); R.bras[s].epaule.rotation.z = s * 0.7; R.bras[s].coude.rotation.x = 0.5; }
          R.haut.rotation.x = -0.08;
        }
        if (p >= DUREE && p < DUREE + 1.2) {
          // après : le roi se prend le front ; Léodagan reprend sa pose, vexé
          R.bras[1].epaule.rotation.x = 2.0; R.bras[1].epaule.rotation.z = -0.2; R.bras[1].coude.rotation.x = 2.0;
          R.tete.rotation.x = 0.3;
        }
        R.repos(t); Ra.placer();
      }
      L.repos(t); La.placer();
    });

    if (!finie) {
      // les charpentiers, au maillet
      const cs = Math.cos(pb.ry), sn = Math.sin(pb.ry), k = ECHELLE_BALISTE;
      const monde = (lx, lz) => ({ x: pb.x + (lx * cs + lz * sn) * k, z: pb.z + (-lx * sn + lz * cs) * k });
      const postes = jour <= 14
        ? [{ p: { x: 11.0, z: 8.9 }, genou: true, vers: { x: 12.2, z: 10.6 } }, { p: { x: 13.9, z: 9.3 }, genou: false, vers: { x: 12.2, z: 10.6 } }]
        : [{ p: monde(2.4, -2.3), genou: true, vers: monde(2.4, -1.2) }, { p: monde(-1.4, 2.1), genou: false, vers: monde(-1.4, 1.1) }];
      const habits = [
        { vetement: 0xb0a088, jambe: 0x4a4034, peau: 0xc89474, cheveux: 0x3a2a1a, coiffe: 'coif', barbe: 'courte', tablier: true, manche: 0.3, carrure: 1.05, phase: 0.2 },
        { vetement: 0x7a5a3a, jambe: 0x3e3428, peau: 0xdcaa88, cheveux: 0x6a4224, coiffe: 'court', tablier: true, manche: 0.3, carrure: 1.0, phase: 1.9 }
      ];
      postes.forEach((po, i) => {
        const c = creerFigurant(habits[i]); add(c.groupe);
        const m = maillet(); m.rotation.x = 0.6; c.bras[1].main.add(m);
        const a = acteur(c, po.p.x, po.p.z, cap(po.vers.x - po.p.x, po.vers.z - po.p.z));
        obstacles.push({ x: po.p.x, z: po.p.z, r: 0.55 });
        const per = 0.85 + i * 0.12, dec = i * 0.37;
        anim.push((t) => {
          c.neutre();
          if (po.genou) c.genouATerre(1);
          const ph = ((t + dec) % per) / per;
          // lever le maillet, puis frapper d'un coup sec
          const lev = ph < 0.65 ? lisse(ph / 0.65) : 1 - lisse((ph - 0.65) / 0.12);
          c.bras[1].epaule.rotation.x = (po.genou ? 0.7 : 0.95) + 1.35 * lev; c.bras[1].coude.rotation.x = 0.35 + 0.7 * lev;
          c.bras[-1].epaule.rotation.x = po.genou ? 0.9 : 1.05; c.bras[-1].coude.rotation.x = 0.55; c.bras[-1].epaule.rotation.z = -0.15;
          c.tete.rotation.x = 0.35;
          c.repos(t, 0.5); a.placer();
        });
      });
    }
  }

  // ── Le maître d'armes et son élève, dans la lice ──
  {
    const M1 = creerFigurant(MAITRE);
    const E = creerFigurant(ELEVE);
    add(M1.groupe); add(E.groupe);
    const e1 = epee(), e2 = epee();
    M1.bras[1].main.add(e1); E.bras[1].main.add(e2);
    const pM = { x: -5.6, z: 11.3 }, pE = { x: -3.5, z: 11.0 };
    const Am = acteur(M1, pM.x, pM.z, cap(pE.x - pM.x, pE.z - pM.z)), Ae = acteur(E, pE.x, pE.z, cap(pM.x - pE.x, pM.z - pE.z));
    obstacles.push({ x: pM.x, z: pM.z, r: 0.7 }, { x: pE.x, z: pE.z, r: 0.7 });
    const ryM = Am.ry;
    let insulte = -99, derniere = -1, duree = 3.6;
    reg.ajouter({
      nom: 'maitre', x: -4.5, z: 11.2, rayon: 8.5, cone: 0.6, pause: 25,   // rayon : il faut s'approcher de la lice (Joel, 13 déc. ; avant 14 m, ça partait dès la sortie du château)
      jouer(t) {
        insulte = t;
        let k; do { k = Math.floor(Math.random() * SONS.maitre.length); } while (k === derniere && SONS.maitre.length > 1);
        derniere = k; jouer(SONS.maitre[k]);
        duree = Math.max(3.0, (SONS.dureesMaitre[k] || 3) + 0.4);
        return duree + 0.4;
      }
    });
    anim.push((t, dt) => {
      M1.neutre(); E.neutre();
      const i = t - insulte, enInsulte = i >= 0 && i < duree;
      const v = visiteur();
      Am.ry = angleVers(Am.ry, enInsulte ? cap(v.x - Am.x, v.z - Am.z) : ryM, Math.min(1, dt * 4));
      // garde de base : épée tenue devant, pointe en l'air
      const garde = (f, e) => { f.bras[1].epaule.rotation.x = 1.0; f.bras[1].coude.rotation.x = 0.55; f.bras[-1].epaule.rotation.x = 0.4; f.bras[-1].coude.rotation.x = 1.2; e.rotation.set(-0.5, 0, 0); f.jambes[0].hanche.rotation.x = 0.3; f.jambes[1].hanche.rotation.x = -0.25; f.jambes[0].genou.rotation.x = -0.25; f.jambes[1].genou.rotation.x = -0.2; f.corps.position.y = -0.03; };
      garde(M1, e1); garde(E, e2);
      if (enInsulte) {
        // il pointe son épée vers nous
        M1.bras[1].epaule.rotation.x = 1.5; M1.bras[1].coude.rotation.x = 0.05; e1.rotation.set(-PI / 2 + 0.1, 0, 0);
        M1.crier(t); M1.tete.rotation.x = -0.1;
        E.bras[1].epaule.rotation.x = 0.4; e2.rotation.set(-0.2, 0, 0);
      } else {
        // assaut : l'un attaque (coup de taille), l'autre pare, puis on échange
        const c = (t % 2.8) / 2.8, qui = c < 0.5 ? 0 : 1, k = (c % 0.5) / 0.5;
        const [att, par, ea, ep] = qui === 0 ? [M1, E, e1, e2] : [E, M1, e2, e1];
        const s = Math.sin(k * PI);
        att.bras[1].epaule.rotation.x = 1.0 + 1.3 * (k < 0.45 ? lisse(k / 0.45) : 1 - lisse((k - 0.45) / 0.25));
        att.bras[1].epaule.rotation.z = 0.5 * s; ea.rotation.set(-0.5 - 0.6 * s, 0, 0.3 * s);
        att.haut.rotation.y = -0.25 * s; att.jambes[0].hanche.rotation.x = 0.3 + 0.25 * s;
        par.bras[1].epaule.rotation.x = 1.0 + 0.9 * s; par.bras[1].coude.rotation.x = 0.55 + 0.5 * s; ep.rotation.set(-0.5, 0.0, 1.3 * s);
        par.haut.rotation.x = 0.1 * s;
      }
      M1.repos(t, 0.5); E.repos(t, 0.5); Am.placer(); Ae.placer();
    });
  }

  // ── Les poules ──
  {
    const nAvant = figures.length;
    const R = { x0: 1.0, x1: 11.0, z0: -11.4, z1: -5.6 };
    const r = rng(19);
    const poules = [];
    const plumes = [0xece2d0, 0x9a5a2a, 0xece2d0, 0x3a2a22, 0xc8884a];
    for (let i = 0; i < 5; i++) {
      const p = creerPoule({ plumage: plumes[i], phase: i * 1.7 });
      const x = R.x0 + r() * (R.x1 - R.x0), z = R.z0 + r() * (R.z1 - R.z0);
      p.groupe.position.set(x, 0, z); add(p.groupe);
      poules.push({ p, x, z, ry: r() * 6, cible: null, attente: r() * 3, fuite: 0, picore: 0 });
    }
    regrouper = (x, z) => { for (const [i, q] of poules.entries()) { const a = i * 2.51; q.x = x + Math.cos(a) * (0.5 + 0.18 * i); q.z = z + Math.sin(a) * (0.5 + 0.18 * i); q.cible = null; q.attente = 6; q.fuite = 0; } };
    figures.length = nAvant;                                        // (les poules restent toujours là)
    animToujours.push((t, dt) => {
      const v = menace || visiteur();
      for (const q of poules) {
        const dv = Math.hypot(q.x - v.x, q.z - v.z);
        let vit = 0, ailes = 0;
        if (dv < 3.0) {
          // elle s'enfuit en battant des ailes
          const dx = (q.x - v.x) / (dv || 1), dz = (q.z - v.z) / (dv || 1);
          q.cible = { x: Math.max(R.x0, Math.min(R.x1, q.x + dx * 3 + (r() - 0.5))), z: Math.max(R.z0 - 1.5, Math.min(R.z1 + 2, q.z + dz * 3 + (r() - 0.5))) };
          q.fuite = 0.9;
        }
        if (q.cible) {
          const dx = q.cible.x - q.x, dz = q.cible.z - q.z, d = Math.hypot(dx, dz);
          vit = q.fuite > 0 ? 3.2 : 0.55;
          if (d < 0.05) { q.cible = null; q.attente = 1.5 + r() * 4; }
          else { const pas = Math.min(d, vit * dt); q.x += (dx / d) * pas; q.z += (dz / d) * pas; q.ry = angleVers(q.ry, cap(dx, dz), Math.min(1, dt * 10)); }
        } else {
          q.attente -= dt;
          if (q.attente <= 0) q.cible = { x: R.x0 + r() * (R.x1 - R.x0), z: R.z0 + r() * (R.z1 - R.z0) };
        }
        if (q.fuite > 0) { q.fuite -= dt; ailes = 1; }
        q.picore = !q.cible ? (Math.sin(t * 2.3 + q.ry * 3) > 0.2 ? 1 : 0) : 0;
        q.p.poser(t, { picore: q.picore, vitesse: q.cible ? vit / 3 : 0, ailes });
        q.p.groupe.position.set(q.x, menace && q.fuite > 0 ? 0.55 * Math.abs(Math.sin(t * 8 + q.ry * 3)) : 0, q.z); q.p.groupe.rotation.y = q.ry;
      }
    });
  }

  // ── Deux gardes à la Grande Porte (côté cour) ──
  {
    const ecu = CT.ecuK();
    for (const [z, ph, peau] of [[-4.2, 0.6, 0xd2a07e], [4.2, 2.7, 0xc08a68]]) {
      const g = creerGarde({ phase: ph, peau, dessinTabard: ecu });
      g.groupe.position.set(P.PORTE_G.x - 1.0, 0, z); g.groupe.rotation.y = PI / 2; add(g.groupe); figures.pop();
      animToujours.push((t) => g.animer(t));
      obstacles.push({ x: P.PORTE_G.x - 1.0, z, r: 0.6 });
    }
  }

  return {
    regisseur: reg, rectangles, obstacles,
    suspendre() { suspendu = true; for (const f of figures) f.visible = false; },
    regrouper: (x, z) => regrouper(x, z),                              // les poules picorent toutes au même endroit
    set menace(p) { menace = p; },                                    // quelque chose fait peur aux poules : { x, z }
    animer(t, dt) {
      if (!suspendu) { reg.animer(t); for (const f of anim) f(t, dt); }
      for (const f of animToujours) f(t, dt);
    }
  };
}
