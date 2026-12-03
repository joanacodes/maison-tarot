// Huit de Bâtons (Eight of Wands), d'après la carte de Pamela Colman Smith, 1909 : huit bâtons qui volent en deux gerbes parallèles, du haut à gauche vers le bas à droite, au-dessus d'une campagne au château sur sa colline.
import { cut, poly } from '../kit/silhouettes/lib.mjs';
import { wand } from '../suits.mjs';

// ce qui passe devant est détaché de ce qui est derrière par une marge de g / 2 tout autour
const halo = (shapes, g = 28) => [shapes].flat(Infinity)
  .map((s) => cut(s.stroke ? { ...s, width: s.width + g } : { ...s, grow: (s.grow ?? 0) + g }));

// une ligne lisse par des points (Catmull-Rom), pour le dessus du terrain dont le bas reste droit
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

export function draw() {
  // les huit bâtons, entrés par le bord gauche de la carte où ils sont coupés, le bout feuillu en avant : quatre en
  // haut, dont le dernier plus court, quatre en bas. Ils volent si serrés que les feuilles du deuxième, du troisième et
  // du cinquième toucheraient leurs voisins : ces trois-là restent nus
  const wands = [
    wand(258, 156, 712, 334, 25, { leaves: 1, seed: 1 }),
    wand(258, 221, 712, 399, 25, { leaves: 0, seed: 2 }),
    wand(258, 279, 690, 447, 25, { leaves: 0, seed: 3 }),
    wand(258, 350, 493, 442, 25, { leaves: 1, seed: 4 }),
    wand(258, 475, 650, 622, 25, { leaves: 0, seed: 5 }),
    wand(258, 524, 690, 692, 25, { leaves: 1, seed: 6 }),
    wand(258, 660, 683, 817, 25, { leaves: 1, seed: 7 }),
    wand(258, 734, 660, 891, 25, { leaves: 1, seed: 8 }),
  ];

  // la campagne : la colline à gauche, son château carré au sommet, les prés qui descendent vers la droite ; la
  // rivière et la rive d'en face sont omises
  const land = poly([[258, 928], ...smooth([[258, 846], [282, 828], [312, 818], [342, 822], [372, 834], [420, 846],
    [480, 852], [560, 856], [640, 858], [742, 856]]), [742, 928]]);
  const castle = poly([[318, 826], [318, 792], [326, 792], [326, 784], [338, 784], [338, 792], [346, 792], [346, 826]]);

  return [
    land,
    castle,
    // du bas vers le haut : les feuilles d'un bâton passent devant le bâton du dessous
    wands.reverse().map((w) => [halo(w), w]),
  ];
}
