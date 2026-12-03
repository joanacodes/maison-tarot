// Les quatre enseignes des arcanes mineurs, dessinées une seule fois pour les 56 cartes d'après celles de 1909 : la
// coupe (un calice : coupe ronde, tige à nœud, pied large), le denier (un disque frappé d'une étoile à cinq branches),
// l'épée (lame droite, garde, poignée, pommeau) et le bâton (une branche de bois brut d'où sortent quelques feuilles).
// Chaque fonction rend une liste de formes du kit (kit/silhouettes/lib.mjs) à poser telle quelle dans draw() ; les
// mesures sont celles du canevas de 1000 × 1000. Un trait plein reste à 11 points au moins et un jour à 14 au moins,
// pour survivre aux dessins (les lignes de niveau, le pochoir).
import { circle, cut, ellipse, poly } from './kit/silhouettes/lib.mjs';

const rad = (d) => (d * Math.PI) / 180;
// un repère tourné de deg autour de (x, y) : u le long de l'axe, v en travers
const frame = (x, y, deg) => {
  const [c, s] = [Math.cos(rad(deg)), Math.sin(rad(deg))];
  return ([u, v]) => [x + u * c - v * s, y + u * s + v * c];
};
const arc = (cx, cy, rx, ry, a, b, n = 24) => Array.from({ length: n + 1 }, (_, i) => {
  const t = a + ((b - a) * i) / n;
  return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)];
});

// la coupe debout, haute de h, le milieu de son bord en (x, y), penchée de deg (0 : droite ; positif : vers la droite,
// comme une coupe qu'on verse). La coupe est une demi-ellipse, le nœud coupe la tige à mi-hauteur, le pied est un dôme
// bas et large. `rim: true` creuse l'ouverture d'une ellipse (pour les grandes coupes, h de 150 au moins).
export function cup(x, y, h, deg = 0, { rim = false } = {}) {
  const at = frame(x, y, deg);
  const w = h * 0.64;
  const bowl = h * 0.44;
  const stem = Math.max(h * 0.09, 11);
  const foot = h * 0.52;
  const shapes = [
    // la coupe : le bord droit en haut, le fond arrondi
    poly(arc(0, 0, w / 2, bowl, 0, Math.PI).map(([u, v]) => at([u, v]))),
    // la tige, du fond de la coupe au pied
    poly([[-stem / 2, bowl * 0.9], [stem / 2, bowl * 0.9], [stem / 2, h - h * 0.1], [-stem / 2, h - h * 0.1]].map(at)),
    // le nœud
    ellipse(...at([0, bowl + (h - bowl) * 0.38]), Math.max(h * 0.1, stem * 1.1), Math.max(h * 0.055, 8), deg),
    // le pied
    poly([...arc(0, h, foot / 2, h * 0.13, Math.PI, 2 * Math.PI)].map(at)),
  ];
  if (rim) shapes.push(cut(ellipse(...at([0, h * 0.015]), w * 0.4, Math.max(h * 0.05, 8), deg)));
  return shapes;
}

// le denier, un disque de rayon r centré en (x, y), frappé d'une étoile à cinq branches pointe en haut, découpée à
// jour ; `ring: true` y ajoute le cercle gravé qui borde l'étoile (pour les grands deniers, r de 80 au moins). Le jour
// de l'étoile perce aussi ce qui a été dessiné avant sous le denier : dessiner la main qui le tient après lui.
export function pentacle(x, y, r, { ring = false, deg = 0 } = {}) {
  const star = Array.from({ length: 10 }, (_, i) => {
    const a = rad(-90 + deg + i * 36);
    const k = i % 2 ? r * 0.31 : r * 0.8;
    return [x + k * Math.cos(a), y + k * Math.sin(a)];
  });
  const shapes = [circle(x, y, r), cut(poly(star))];
  if (ring) {
    const w = Math.max(r * 0.07, 8);
    shapes.push(cut({ stroke: `M${x - r * 0.86} ${y} a${r * 0.86} ${r * 0.86} 0 1 0 ${r * 1.72} 0 a${r * 0.86} ${r * 0.86} 0 1 0 ${-r * 1.72} 0`, width: w }));
  }
  return shapes;
}

// l'épée, du pommeau (hx, hy) à la pointe (tx, ty), la lame large de w : pommeau rond, poignée, garde en croix,
// lame droite qui s'effile sur son dernier quart
export function sword(hx, hy, tx, ty, w = 18) {
  const len = Math.hypot(tx - hx, ty - hy);
  const at = frame(hx, hy, (Math.atan2(ty - hy, tx - hx) * 180) / Math.PI);
  const grip = w * 3.2;
  const guard = w * 0.85;
  const g0 = w * 0.9 + grip;
  return [
    circle(...at([w * 0.45, 0]), w * 0.78),
    poly([[w * 0.6, -w * 0.4], [g0, -w * 0.42], [g0, w * 0.42], [w * 0.6, w * 0.4]].map(at)),
    poly([[g0, -w * 2.9], [g0 + guard, -w * 2.75], [g0 + guard, w * 2.75], [g0, w * 2.9]].map(at)),
    poly([[g0 + guard, -w / 2], [len - w * 2.2, -w * 0.44], [len, 0], [len - w * 2.2, w * 0.44], [g0 + guard, w / 2]].map(at)),
  ];
}

// le bâton, de (x1, y1) (le bas, coupé net) à (x2, y2) (le haut), large de w : une branche à peine noueuse, d'où
// sortent `leaves` paires de feuilles (0 à 3), alternées, la plus haute près du bout ; `seed` varie les nœuds
export function wand(x1, y1, x2, y2, w = 18, { leaves = 2, seed = 1 } = {}) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const deg = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const at = frame(x1, y1, deg);
  let s = seed * 9301 + 49297;
  const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  // le contour : des renflements irréguliers tous les 1,6 w le long de la branche, plus mince vers le haut
  const n = Math.max(4, Math.round(len / (w * 1.6)));
  const side = (sign) => Array.from({ length: n + 1 }, (_, i) => {
    const u = (len * i) / n;
    const half = (w / 2) * (1 - 0.18 * (u / len)) * (i % 2 ? 1 + 0.16 * rnd() : 1);
    return [u, sign * half];
  });
  const shapes = [poly([...side(-1), ...side(1).reverse()].map(at))];
  // les feuilles : de petites amandes penchées vers le haut, de part et d'autre
  for (let k = 0; k < leaves; k += 1) {
    const u = len * (0.9 - k * 0.3);
    for (const sign of [-1, 1]) {
      const off = u - sign * w * 0.6;
      const [cx, cy] = at([off + w * 0.3, sign * w * 1.05]);
      shapes.push(ellipse(cx, cy, Math.max(w * 0.85, 14), Math.max(w * 0.42, 7.5), deg - sign * 38));
    }
  }
  return shapes;
}
