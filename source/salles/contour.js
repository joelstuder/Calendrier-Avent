// Contour doré autour d'un personnage ou d'un objet qu'il faut toucher : un liseré net, qu'on ne peut pas confondre
// avec le reflet d'une bougie (demande de Joel). Principe : une copie de chaque pièce, gonflée et vue par l'envers.
import * as THREE from 'three';

export function creerContour(groupe, { epaisseur = 0.014, couleur = 0xffc13a } = {}) {
  const uEp = { value: 0 };
  const mat = new THREE.MeshBasicMaterial({ color: couleur, side: THREE.BackSide, fog: false, toneMapped: false });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.ep = uEp;
    sh.vertexShader = 'uniform float ep;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed += normalize(normal) * ep;');
  };
  mat.customProgramCacheKey = () => 'contour';
  const copies = [];
  groupe.traverse((o) => { if (o.isMesh && o.geometry.attributes.normal && !o.userData.sansContour) copies.push(o); });
  const liste = copies.map((o) => {
    const c = new THREE.Mesh(o.geometry, mat);
    c.visible = false; c.userData.sansContour = true; c.userData.ignorerOmbre = true; c.castShadow = false;
    c.raycast = () => {};
    o.add(c);
    return c;
  });
  let k = 0, cible = 0;
  return {
    montrer(oui) { cible = oui ? 1 : 0; },
    get actif() { return cible > 0; },
    get force() { return k; },
    animer(t, dt) {
      k += (cible - k) * Math.min(1, dt * 5);
      const vis = k > 0.02;
      for (const c of liste) c.visible = vis;
      uEp.value = epaisseur * k * (0.8 + 0.35 * Math.sin(t * 4.2));
    }
  };
}
