// La scène de Merlin devant son labo, le 17 (au premier toucher de la porte, à chaque connexion du jour) :
// la porte s'ouvre d'un coup, un nuage de fumée noire et des braises en sortent, Merlin (personnage original)
// sort en titubant, couvert de suie, les cheveux dressés, dit sa réplique, puis tousse.
// La porte reste ouverte : on la retouche pour entrer dans le labo. Merlin reste ensuite devant son labo toute la
// journée (Joel, 13 déc.) : il fait un pas de côté et regarde le visiteur ; si l'on revient dans la cour sans recharger
// la page, il est toujours là (pas de nouvelle explosion).
import * as THREE from 'three';
import { creerFigurant } from './figurants.js';
import { acteur, cap, angleVers, lisse, entre } from './courScenes.js';
import * as CT from './courTextures.js';
import * as P from './courPlan.js';

const PI = Math.PI;
export const SON_MERLIN = 'medias/cour-merlin.mp3';
const DUREE_REPLIQUE = 3.3;
let dejaSorti = false;   // pour ce chargement de la page : l'explosion a eu lieu

// Merlin (original : vieil homme à longue barbe, robe de laine sombre ; ni tunique matelassée blanche ni diadème).
// suie : visage, cheveux et robe noircis.
export function creerMerlin({ suie = false } = {}) {
  const f = creerFigurant({
    // robe de laine blanche, toute simple (le 17, en sortant de l'explosion, elle est noircie de suie) ; cheveux et barbe gris
    vetement: suie ? 0x6a645c : 0xdcd4c2, mat: suie ? 'haillon' : 'tissu', robe: true, jambe: 0x2a2622, chaussure: 0x1a120c,
    peau: suie ? 0x6e5a4e : 0xd8aa8a, cheveux: suie ? 0x1c1a18 : 0x7a7874, coiffe: suie ? 'petard' : 'grisonnant',
    barbe: 'courte', carrure: 0.95, taille: 0.98, longueur: 0.6, ceinture: 0x3a2a1a, manche: 1, humeur: 0, phase: 2.7
  });
  // longue barbe : la barbe courte du visage, prolongée par une pointe qui descend sur la poitrine
  f.groupe.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(f.tete);
  const menton = f.tete.worldToLocal(new THREE.Vector3((b.min.x + b.max.x) / 2, b.min.y, b.min.z));
  const barbe = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 10), new THREE.MeshStandardMaterial({ color: suie ? 0x2a2624 : 0x84817c, roughness: 1 }));
  barbe.scale.set(0.95, 2.1, 0.6); barbe.position.set(menton.x, menton.y - 0.04, menton.z + 0.07); barbe.rotation.x = -0.15;
  f.tete.add(barbe);
  return f;
}

export function creerSceneMerlin({ add, moteur, labo, porte }) {
  const Lb = P.LABO, zP = labo.zP, xSeuil = Lb.x1 + 0.35;
  const M = creerMerlin({ suie: true });
  M.groupe.visible = false; add(M.groupe);
  const A = acteur(M, xSeuil - 0.6, zP, -PI / 2);

  // fumée noire qui sort de la porte, et braises
  const tex = CT.fumee();
  const nuage = [];
  for (let i = 0; i < 22; i++) {
    const m = new THREE.SpriteMaterial({ map: tex, color: i % 3 ? 0x1c1a18 : 0x3a3430, transparent: true, depthWrite: false, opacity: 0 });
    const s = new THREE.Sprite(m); s.renderOrder = 3; s.visible = false; add(s);
    nuage.push({ s, m, t0: (i / 22) * 1.6, dz: (Math.random() - 0.5) * 2.2, vx: 1.4 + Math.random() * 1.8, vy: 0.6 + Math.random() * 0.9 });
  }
  const braiseMat = new THREE.SpriteMaterial({ color: 0xff8a2a, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const braises = [];
  for (let i = 0; i < 26; i++) {
    const s = new THREE.Sprite(braiseMat); s.scale.setScalar(0.05 + Math.random() * 0.04); s.visible = false; add(s);
    braises.push({ s, t0: Math.random() * 0.6, v: new THREE.Vector3(2 + Math.random() * 3, 1.5 + Math.random() * 2.5, (Math.random() - 0.5) * 3) });
  }
  const flash = new THREE.PointLight(0xff9a40, 0, 9, 1.6); flash.position.set(xSeuil + 0.6, 1.2, zP); add(flash);

  // il sort de la fumée jusque-là, en titubant
  const DEPART = { x: xSeuil + 1.6, z: zP };
  // après sa réplique, il fait un pas de côté (pour laisser la porte libre) et reste là toute la journée
  const PLACE = { x: xSeuil + 1.5, z: zP + 1.7 };

  let demande = false, t0 = -1, fait = false, parti = false, plante = false;
  if (dejaSorti && moteur.jour === 17) {
    // on revient dans la cour : Merlin est déjà dehors, devant son labo
    fait = true; plante = true;
    M.groupe.visible = true; A.x = PLACE.x; A.z = PLACE.z; A.ry = PI / 2; A.placer();
  }
  return {
    // appelé par porte.avantPassage : vrai si la scène se joue (il faudra retoucher la porte)
    declencher() {
      if (fait || t0 >= 0 || moteur.jour !== 17) return false;
      dejaSorti = true;
      moteur.precharger?.(SON_MERLIN);   // la réplique doit partir dès qu'il apparaît
      demande = true; return true;
    },
    get enCours() { return t0 >= 0 && !fait; },
    animer(t, dt) {
      if (plante) { this.attendre(t, dt); return; }
      if (demande) {
        demande = false; t0 = t;
        moteur.bloquer(true);
        // le visiteur recule un peu, face à la porte
        moteur.placer({ x: Lb.x1 + 4.6, z: zP - 0.55, yaw: PI / 2 + 0.12, pitch: 0.08 }, null, 0.6);
      }
      if (t0 < 0) return;
      const e = t - t0;
      // la porte s'ouvre d'un coup
      if (e > 0.6 && porte.cible === 0) porte.cible = 1;
      flash.intensity = e > 0.6 && e < 1.6 ? 14 * (1 - (e - 0.6)) : 0;
      // fumée et braises
      for (const n of nuage) {
        const k = e - 0.6 - n.t0;
        n.s.visible = k > 0 && k < 6;
        if (!n.s.visible) continue;
        const u = 1 - Math.exp(-k * 0.9);
        n.s.position.set(xSeuil + 0.2 + n.vx * u * 1.6, 1.3 + n.vy * k * 0.9 + u * 0.6, zP + n.dz * u);
        n.s.scale.setScalar(0.9 + k * 1.1);
        n.m.opacity = Math.min(0.95, k * 3) * Math.max(0, 1 - k / 6);
        n.m.rotation = k * 0.3 + n.t0;
      }
      for (const b of braises) {
        const k = e - 0.65 - b.t0;
        b.s.visible = k > 0 && k < 2.2;
        if (b.s.visible) b.s.position.set(xSeuil + 0.2 + b.v.x * k * 0.6, 1.2 + b.v.y * k - 2.4 * k * k, zP + b.v.z * k * 0.5);
      }
      // Merlin
      M.neutre();
      if (e > 1.0 && !M.groupe.visible && !parti) { M.groupe.visible = true; A.x = xSeuil - 0.5; A.z = zP; A.ry = -PI / 2; A.suivre([DEPART], 1.4); }
      // sa réplique part dès qu'il sort de la fumée (Joel, 13 déc. : pas de temps mort avant)
      const T_SON = 1.9, FIN_SON = T_SON + DUREE_REPLIQUE;
      if (e >= T_SON && !this._son) { this._son = true; moteur.jouer(SON_MERLIN); }
      if (e >= T_SON && e < FIN_SON) M.parler(t);
      if (e > 1.0 && e < 2.6) {
        // il titube en sortant
        M.haut.rotation.z = 0.18 * Math.sin(e * 7); M.haut.rotation.x = 0.15;
        for (const s of [-1, 1]) { M.bras[s].epaule.rotation.x = 0.5 + 0.3 * Math.sin(e * 6 + s); M.bras[s].epaule.rotation.z = s * 0.45; }
      }
      if (e >= 2.0) A.ry = angleVers(A.ry, cap(moteur.visiteur().x - A.x, moteur.visiteur().z - A.z), Math.min(1, dt * 3));
      if (e >= 2.6 && e < FIN_SON + 0.3) {
        const q = e - 2.6;
        M.haut.rotation.x = 0.05;
        // il se gratte l'arrière du crâne, perplexe, et lève l'autre main, paume ouverte
        M.bras[1].epaule.rotation.x = 1.6; M.bras[1].epaule.rotation.z = 1.25; M.bras[1].coude.rotation.x = 1.9 + 0.2 * Math.sin(q * 12);
        M.bras[-1].epaule.rotation.x = 0.9 + 0.25 * Math.sin(q * 3); M.bras[-1].coude.rotation.x = 0.8; M.bras[-1].epaule.rotation.z = -0.35;
        M.tete.rotation.z = 0.12;
      }
      if (e >= FIN_SON + 0.3 && e < FIN_SON + 1.1) {
        // puis il tousse, plié en deux, une main devant la bouche
        const c = Math.abs(Math.sin((e - FIN_SON) * 9));
        M.haut.rotation.x = 0.35 + 0.15 * c;
        M.bras[1].epaule.rotation.x = 1.9; M.bras[1].coude.rotation.x = 2.1;
        M.bras[-1].epaule.rotation.x = 0.4; M.bras[-1].coude.rotation.x = 0.6;
        M.parler(t, c);
      }
      const tPart = FIN_SON + 1.2;
      if (e >= tPart && !this._enRoute) {
        this._enRoute = true;
        moteur.bloquer(false);
        fait = true;
        moteur.toast('Touchez la porte pour entrer dans le laboratoire.', { bas: true });
        A.suivre([PLACE], 0.9, () => { plante = true; });
      }
      if (M.groupe.visible) {
        if (A.avancer(dt)) M.pas(A.ph, 1); else M.repos(t, 0.5);
        A.placer();
      }
    },
    // planté devant son labo : il regarde le visiteur, se gratte la tête et tousse de temps en temps
    attendre(t, dt) {
      for (const n of nuage) if (n.s.visible) { n.m.opacity *= Math.max(0, 1 - dt * 0.8); if (n.m.opacity < 0.02) n.s.visible = false; }
      M.neutre();
      const v = moteur.visiteur();
      A.ry = angleVers(A.ry, cap(v.x - A.x, v.z - A.z), Math.min(1, dt * 2));
      M.repos(t, 0.5);
      const c = t % 11;
      if (c > 6 && c < 6.8) {
        const k = Math.abs(Math.sin((c - 6) * 9));
        M.haut.rotation.x = 0.3 + 0.12 * k;
        M.bras[1].epaule.rotation.x = 1.9; M.bras[1].coude.rotation.x = 2.1;
        M.parler(t, k);
      } else if (c > 8.5 && c < 10.2) {
        M.bras[1].epaule.rotation.x = 1.6; M.bras[1].epaule.rotation.z = 1.25; M.bras[1].coude.rotation.x = 1.9 + 0.2 * Math.sin(c * 12);
        M.tete.rotation.z = 0.12;
      }
      A.placer();
    }
  };
}
