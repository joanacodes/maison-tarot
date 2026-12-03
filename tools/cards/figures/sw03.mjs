// Trois d’Épées (Three of Swords), d'après la carte de Pamela Colman Smith, 1909 : le cœur transpercé par trois épées, l'une droite au milieu, les deux autres croisées en travers, leurs pointes ressortant dessous.
import { cut, poly } from '../kit/silhouettes/lib.mjs';
import { sword } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

// une ligne lisse par des points (Catmull-Rom), pour le contour du cœur dont la pointe reste vive
function smooth(points, steps = 8) {
  const out = [];
  for (let i = 0; i < points.length - 1; i += 1) {
    const [p0, p1, p2, p3] = [points[Math.max(0, i - 1)], points[i], points[i + 1], points[Math.min(points.length - 1, i + 2)]];
    for (let s = 0; s < steps; s += 1) {
      const t = s / steps;
      out.push([0, 1].map((k) => 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t
        + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t * t * t)));
    }
  }
  return [...out, points.at(-1)];
}

// les trois épées, du pommeau à la pointe : celle de gauche ressort en bas à droite, celle de droite en bas à gauche,
// celle du milieu tombe droit jusque sous la pointe du cœur ; `entry`, la hauteur où la lame entre dans le cœur
const W = 16;
const SWORDS = [
  { from: [336, 206], to: [605, 735], entry: 364 },
  { from: [663, 214], to: [380, 737], entry: 362 },
  { from: [495, 153], to: [500, 810], entry: 396 },
];

// un tronçon de lame, de la hauteur y1 à la hauteur y2, sur l'axe de l'épée et à la largeur qu'y a sa lame dans
// suits.mjs (w / 2 au sortir de la garde, 0,44 w là où commence la pointe)
function blade({ from: [hx, hy], to: [tx, ty] }, y1, y2) {
  const len = Math.hypot(tx - hx, ty - hy);
  const [ux, uy] = [(tx - hx) / len, (ty - hy) / len];
  const at = (y, sign) => {
    const u = (y - hy) / uy;
    const side = sign * (W / 2 - (0.06 * W * (u - 4.95 * W)) / (len - 7.15 * W));
    return [hx + ux * u - uy * side, hy + uy * u + ux * side];
  };
  return poly([at(y1, -1), at(y2, -1), at(y2, 1), at(y1, 1)]);
}

export function draw() {
  // le cœur, les deux lobes ronds et la pointe en bas
  const heart = poly(smooth([[510, 645], [470, 612], [430, 578], [394, 534], [368, 488], [357, 445], [362, 405],
    [378, 380], [402, 364], [432, 362], [458, 370], [482, 386], [496, 396], [510, 386], [534, 368], [565, 361],
    [594, 364], [614, 380], [626, 410], [627, 450], [616, 496], [596, 540], [563, 586], [534, 620], [510, 645]]));
  return [
    // les épées entières, derrière le cœur ; les nuages d'orage et la pluie sont omis
    SWORDS.map(({ from, to }) => sword(...from, ...to, W)),
    // le cœur devant elles : une marge en détache les pointes qui ressortent dessous
    halo(heart),
    heart,
    // là où elles entrent dans le cœur, les lames s'y enfoncent sans marge
    SWORDS.map((s) => blade(s, s.entry - 40, s.entry + 30)),
  ];
}
