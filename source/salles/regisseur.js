// Le régisseur des scénettes d'une salle : il déclenche une scène quand le visiteur la voit (assez près, et dans
// son champ de vision), jamais deux à la fois, avec un délai avant qu'une même scène recommence ; tout attend
// pendant un épisode, le livre ou une page de lecture. Réutilisable (cour, taverne…).
//
// ajouter({ nom, x, z, rayon, cone, proche, pause, jouer(t, visiteur) → durée, peut(t) })
//   x, z : où se passe la scène (nombres ou fonctions) ; rayon : distance maximale (m) ;
//   cone : demi-angle du regard (radians, null = peu importe le regard) ; proche : en deçà, le regard ne compte plus ;
//   pause : secondes avant de pouvoir rejouer ; jouer : lance la scène et renvoie sa durée (s).
export function creerRegisseur(moteur, { attenteInitiale = 1.5 } = {}) {
  const scenes = [];
  let finEnCours = -1, debut = null, enCours = null;
  const val = (v) => (typeof v === 'function' ? v() : v);
  return {
    get enCours() { return enCours; },
    ajouter(s) { s.prochaine = 0; scenes.push(s); return s; },
    animer(t) {
      if (debut === null) debut = t + attenteInitiale;
      if (t < debut) return;
      if (enCours && t < finEnCours) return;
      enCours = null;
      if (moteur?.occupe?.()) return;
      const v = moteur?.visiteur?.();
      if (!v) return;
      const vx = -Math.sin(v.yaw), vz = -Math.cos(v.yaw);
      let choix = null, dMin = 1e9;
      for (const s of scenes) {
        if (t < s.prochaine || (s.peut && !s.peut(t))) continue;
        const dx = val(s.x) - v.x, dz = val(s.z) - v.z, d = Math.hypot(dx, dz);
        if (d > (s.rayon ?? 10)) continue;
        if (s.cone != null && d > (s.proche ?? 2.5) && (dx * vx + dz * vz) / d < Math.cos(s.cone)) continue;
        if (d < dMin) { dMin = d; choix = s; }
      }
      if (!choix) return;
      const duree = choix.jouer(t, v) ?? 4;
      enCours = choix; finEnCours = t + duree;
      choix.prochaine = t + duree + (choix.pause ?? 30);
    }
  };
}
