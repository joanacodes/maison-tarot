// Quatre d’Épées (Four of Swords), d'après la carte de Pamela Colman Smith, 1909 : le chevalier couché en armure sur son tombeau, les mains jointes, trois épées pendues au-dessus de lui, la quatrième couchée sur le flanc du tombeau.
import { cut, line, poly } from '../kit/silhouettes/lib.mjs';
import { sword } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

// une ligne lisse par des points (Catmull-Rom), pour le profil du gisant dont le dessous reste droit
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

// les épées, toutes de même taille ; les trois pendues un peu plus espacées que sur la carte, pour que leurs gardes ne
// se touchent pas
const W = 13;
const HANGING = [518, 608, 698];

export function draw() {
  // le gisant, de profil, du bout des pieds levés à gauche jusqu'à la tête renversée à droite, les cheveux répandus sur
  // la dalle ; les mains jointes se dressent sur la poitrine
  const knight = poly(smooth([[262, 690], [261, 660], [262, 628], [266, 596], [278, 600], [292, 620], [304, 638],
    [324, 640], [340, 632], [352, 620], [370, 622], [420, 624], [470, 623], [492, 620], [512, 614], [530, 609],
    [535, 603], [537, 586], [540, 566], [545, 548], [551, 536], [555, 531], [559, 535], [565, 550], [569, 568],
    [571, 588], [574, 606], [586, 612], [602, 618], [620, 626], [634, 634], [643, 628], [647, 617], [653, 615],
    [657, 610], [660, 598], [664, 595], [668, 603], [674, 608], [683, 603], [697, 598], [711, 600], [723, 610],
    [732, 628], [740, 650], [747, 672], [750, 690]]));
  return [
    // les trois épées pendues au mur, la pointe en bas ; le panneau où elles pendent, le vitrail et le cordon du
    // rideau sont omis
    HANGING.map((x) => sword(x, 128, x, 537, W)),

    // le tombeau : la dalle où il est couché, la frise, puis le panneau du devant
    poly([[250, 704], [750, 704], [750, 930], [250, 930]]),
    cut(line([[236, 731], [764, 731]], 14)),
    cut(line([[236, 779], [764, 779]], 14)),
    // le gisant posé sur la dalle, détaché d'elle par un jour
    knight,

    // l'épée couchée sur le panneau du tombeau, la pointe à gauche
    sword(718, 856, 275, 856, W).map(halo),
    sword(718, 856, 275, 856, W),
  ];
}
