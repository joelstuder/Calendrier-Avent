// La neige (24 décembre) : réutilisable dans toutes les scènes d'extérieur.
//  - enneiger(groupe) : un réglage des matériaux, rien à remodéliser — tout ce qui regarde le ciel blanchit, avec un
//    bord irrégulier ; les murs et les troncs gardent un peu de neige accrochée. Les matériaux partagés avec d'autres
//    salles (or, fer, personnages) sont copiés avant d'être modifiés.
//  - creerFlocons({ … }) : la neige qui tombe autour du visiteur.
import * as THREE from 'three';

// force : 0 (rien) → 1 (tout ce qui est à plat est couvert) ; accroche : neige plaquée sur les parois verticales
export function materiauEnneige(mat, { force = 1, accroche = 0.12, teinte = 0xe9f0fa, seuil = 0.42 } = {}) {
  const m = mat.clone();
  m.userData = { ...mat.userData };
  const c = new THREE.Color(teinte);
  m.onBeforeCompile = (sh) => {
    sh.uniforms.nForce = { value: force }; sh.uniforms.nAccroche = { value: accroche };
    sh.uniforms.nTeinte = { value: c }; sh.uniforms.nSeuil = { value: seuil };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vNMonde; varying vec3 vPMonde;')
      .replace('#include <project_vertex>', `#include <project_vertex>
        { vec4 pm = vec4(transformed, 1.0); vec3 nm = objectNormal;
        #ifdef USE_INSTANCING
          pm = instanceMatrix * pm; nm = mat3(instanceMatrix) * nm;
        #endif
        vPMonde = (modelMatrix * pm).xyz; vNMonde = normalize(mat3(modelMatrix) * nm); }`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vNMonde; varying vec3 vPMonde;
        uniform float nForce, nAccroche, nSeuil; uniform vec3 nTeinte;
        float nH(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
        float nB(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(nH(i), nH(i+vec2(1,0)), f.x), mix(nH(i+vec2(0,1)), nH(i+vec2(1,1)), f.x), f.y); }`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        float nBruit = nB(vPMonde.xz * 2.3 + vPMonde.y) * 0.6 + nB(vPMonde.xz * 9.0 + vPMonde.yx * 7.0) * 0.4;
        float nHaut = vNMonde.y;
        float nK = smoothstep(nSeuil, nSeuil + 0.22, nHaut + (nBruit - 0.5) * 0.5) * nForce;
        nK = max(nK, smoothstep(0.62, 0.85, nBruit) * nAccroche * step(-0.2, nHaut));
        diffuseColor.rgb = mix(diffuseColor.rgb, nTeinte * (0.92 + 0.08 * nBruit), nK);
        roughnessFactor = mix(roughnessFactor, 0.92, nK);`)
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor *= 1.0 - nK;');
  };
  m.customProgramCacheKey = () => 'neige';
  return m;
}

// options.sauf(mesh) → vrai pour laisser un objet tel quel
export function enneiger(groupe, { sauf = () => false, ...opts } = {}) {
  const faits = new Map();
  const faire = (m) => {
    if (!m.isMeshStandardMaterial || m.userData.sansNeige) return m;
    if (!faits.has(m)) faits.set(m, materiauEnneige(m, { ...opts, ...(m.userData.neige || {}) }));
    return faits.get(m);
  };
  groupe.traverse((o) => {
    if (!o.isMesh || sauf(o)) return;
    o.material = Array.isArray(o.material) ? o.material.map(faire) : faire(o.material);
  });
}

function texFlocon() {
  const c = document.createElement('canvas'); c.width = c.height = 32;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(16, 16, 0, 16, 16, 15);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.45, 'rgba(255,255,255,0.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 32, 32);
  return new THREE.CanvasTexture(c);
}

// Une boîte de flocons qui suit le visiteur (cote : côté de la boîte, en mètres)
export function creerFlocons({ n = 900, cote = 22, hauteur = 11, taille = 0.075, vitesse = 1.0, couleur = 0xffffff, opacite = 0.9 } = {}) {
  const base = new Float32Array(n * 3), pos = new Float32Array(n * 3), v = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    base[i * 3] = Math.random() * cote; base[i * 3 + 1] = Math.random() * hauteur; base[i * 3 + 2] = Math.random() * cote;
    v[i] = 0.7 + Math.random() * 0.7;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ map: texFlocon(), color: couleur, size: taille, transparent: true, opacity: opacite, depthWrite: false, fog: true }));
  pts.frustumCulled = false; pts.userData.ignorerOmbre = true;
  const mod = (a, m) => ((a % m) + m) % m;
  return {
    objet: pts,
    animer(t, cx, cz, sol = 0) {
      for (let i = 0; i < n; i++) {
        const x = base[i * 3] + Math.sin(t * 0.5 * v[i] + i) * 0.5 + t * 0.35 * vitesse, z = base[i * 3 + 2] + Math.cos(t * 0.4 * v[i] + i * 2) * 0.5;
        pos[i * 3] = cx - cote / 2 + mod(x - cx, cote);
        pos[i * 3 + 1] = sol + mod(base[i * 3 + 1] - t * v[i] * vitesse, hauteur);
        pos[i * 3 + 2] = cz - cote / 2 + mod(z - cz, cote);
      }
      geo.attributes.position.needsUpdate = true;
    }
  };
}
