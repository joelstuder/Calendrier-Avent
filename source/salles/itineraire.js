// Se déplacer dans une salle encombrée sans traverser les meubles : des rectangles à contourner et quelques points de
// passage. creerItineraire(rects, points) → (A, B) → étapes à suivre entre A et B ([] si la ligne droite est libre).
export function creerItineraire(rects, points, { marge = 0.05 } = {}) {
  // le segment coupe-t-il un rectangle ?
  const coupe = (a, b, r) => {
    const x0 = r.x0 + marge, x1 = r.x1 - marge, z0 = r.z0 + marge, z1 = r.z1 - marge;
    let t0 = 0, t1 = 1;
    const dx = b.x - a.x, dz = b.z - a.z;
    for (const [p, q] of [[-dx, a.x - x0], [dx, x1 - a.x], [-dz, a.z - z0], [dz, z1 - a.z]]) {
      if (Math.abs(p) < 1e-9) { if (q < 0) return false; continue; }
      const u = q / p;
      if (p < 0) { if (u > t1) return false; if (u > t0) t0 = u; } else { if (u < t0) return false; if (u < t1) t1 = u; }
    }
    return t1 - t0 > 1e-4;
  };
  const libre = (a, b) => !rects.some((r) => coupe(a, b, r));
  const d = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  return (A, B) => {
    const a = { x: A.x, z: A.z }, b = { x: B.x, z: B.z };
    if (libre(a, b)) return [];
    const N = [a, ...points, b], n = N.length;
    const dist = Array(n).fill(Infinity), prec = Array(n).fill(-1), fait = Array(n).fill(false);
    dist[0] = 0;
    for (;;) {
      let i = -1;
      for (let k = 0; k < n; k++) if (!fait[k] && dist[k] < Infinity && (i < 0 || dist[k] < dist[i])) i = k;
      if (i < 0 || i === n - 1) break;
      fait[i] = true;
      for (let k = 0; k < n; k++) if (!fait[k] && k !== i && libre(N[i], N[k])) {
        const q = dist[i] + d(N[i], N[k]);
        if (q < dist[k]) { dist[k] = q; prec[k] = i; }
      }
    }
    if (dist[n - 1] === Infinity) return [];
    const out = [];
    for (let i = prec[n - 1]; i > 0; i = prec[i]) out.unshift(N[i]);
    return out;
  };
}
// Garde un point hors des rectangles (et dans les limites de la salle)
export function horsDe(rects) {
  return (x, z) => {
    for (let passe = 0; passe < 2; passe++) for (const r of rects) {
      if (x <= r.x0 || x >= r.x1 || z <= r.z0 || z >= r.z1) continue;
      const d = [x - r.x0, r.x1 - x, z - r.z0, r.z1 - z], m = Math.min(...d);
      if (m === d[0]) x = r.x0; else if (m === d[1]) x = r.x1; else if (m === d[2]) z = r.z0; else z = r.z1;
    }
    return { x, z };
  };
}
