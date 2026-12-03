// Dix de Pentacles (Ten of Pentacles), d'après la carte de Pamela Colman Smith, 1909 : sous l'arche de la maison, le
// vieillard assis vers qui viennent ses deux lévriers, le jeune homme et la jeune femme qui se parlent, l'enfant contre
// sa mère, la main sur le dos d'un chien ; dix deniers posés par-dessus la scène, en Arbre de vie.
import { blob, circle, cut, line, poly } from '../kit/silhouettes/lib.mjs';
import { pentacle } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle : 14 points, le plus petit jour qui survive aux dessins
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 28 } : { ...s, grow: 28 });

// une ligne lisse par des points (Catmull-Rom), pour l'intrados de l'arche
function smooth(points, steps = 6) {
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

// les dix deniers en Arbre de vie : trois colonnes, le milieu de haut en bas ; les deux de gauche en haut, qui se
// touchent presque sur la carte, sont un peu écartés
const COINS = [[500, 198], [693, 251], [318, 249], [319, 363], [692, 371], [500, 400], [316, 612], [693, 607],
  [500, 702], [500, 850]];

export function draw() {
  // le jeune homme vu de dos dans son manteau, la jeune femme qui se retourne vers lui, l'enfant contre sa robe
  const man = [
    blob([[524, 456], [534, 443], [549, 438], [564, 442], [574, 455], [577, 472], [571, 489], [558, 499], [541, 501],
      [528, 494], [521, 476]]),
    blob([[502, 498], [530, 503], [562, 502], [590, 504], [603, 514], [606, 560], [604, 620], [600, 668], [560, 674],
      [510, 670], [470, 662], [450, 640], [446, 600], [452, 560], [468, 530], [486, 508]]),
  ];
  const woman = [
    blob([[612, 456], [622, 446], [640, 443], [655, 451], [660, 468], [656, 486], [646, 497], [632, 500], [622, 494],
      [616, 488], [614, 482], [605, 475], [612, 467]]),
    blob([[624, 494], [644, 494], [652, 512], [676, 520], [690, 540], [696, 620], [699, 700], [700, 860], [606, 860],
      [606, 700], [604, 620], [604, 545], [610, 518]]),
  ];
  const child = [
    blob([[716, 676], [730, 672], [742, 678], [746, 692], [742, 706], [732, 712], [720, 710], [713, 703], [705, 697],
      [712, 689]]),
    blob([[712, 710], [740, 710], [746, 730], [744, 760], [704, 760], [702, 730]]),
  ];
  // les deux lévriers : l'un debout, la tête basse tendue vers le vieillard, le ventre remonté ; l'autre assis devant
  // lui, le museau levé, la queue enroulée par terre
  // (la tête du chien assis est un peu plus basse que sur la carte, pour ne pas couper le cou de l'autre ; les pattes
  // avant du chien debout passent derrière lui)
  const standingDog = [
    blob([[562, 712], [576, 702], [590, 692], [604, 686], [616, 690], [626, 700], [628, 714], [644, 732], [680, 737],
      [716, 739], [736, 744], [745, 760], [744, 790], [734, 800], [712, 790], [690, 786], [664, 798], [646, 800],
      [630, 780], [612, 742], [598, 728], [582, 722], [570, 718]]),
    line([[734, 796], [728, 852]], 14),
  ];
  const sittingDog = [
    blob([[548, 764], [562, 756], [582, 758], [600, 762], [614, 766], [624, 780], [620, 796], [628, 812], [644, 838],
      [666, 860], [688, 880], [698, 906], [694, 934], [652, 936], [622, 936], [598, 936], [592, 900], [588, 866],
      [584, 832], [578, 806], [570, 790], [560, 778], [550, 772]]),
    line([[692, 922], [716, 920], [734, 906]], 12),
  ];
  // le vieillard assis à gauche, de profil vers les chiens : la chevelure blanche en boucles, la longue barbe, le
  // grand manteau qui descend jusqu'au sol ; les grappes et les armoiries brodées sont omises
  const oldMan = [
    [[352, 528, 18], [372, 516, 18], [394, 516, 18], [412, 528, 15], [344, 550, 16], [360, 564, 16], [384, 548, 24]]
      .map(([x, y, r]) => circle(x, y, r)),
    blob([[406, 530], [418, 540], [424, 550], [432, 560], [424, 566], [428, 578], [434, 598], [426, 612], [410, 614],
      [398, 592], [396, 556]]),
    blob([[346, 574], [372, 576], [400, 590], [424, 608], [438, 630], [442, 680], [446, 760], [452, 840], [458, 922],
      [380, 926], [300, 924], [272, 922], [276, 860], [286, 790], [300, 720], [318, 650], [332, 600]]),
  ];

  return [
    // l'arche : le mur au-dessus et le pilier de gauche, l'intrados qui descend vers la gauche ; le pilier s'arrête
    // au-dessus de la tête du vieillard. Le ciel, la tour, la maison rouge, les armoiries du pilier et la hampe
    // dressée derrière le vieillard, trop mince, sont omis
    poly([[300, 140], [743, 140], ...smooth([[743, 207], [690, 212], [643, 220], [600, 230], [557, 247], [530, 265],
      [503, 293], [480, 325], [463, 367], [452, 420], [446, 470], [444, 490]]), [300, 490]]),

    man,
    woman.map(halo),
    woman,
    child.map(halo),
    child,
    standingDog.map(halo),
    standingDog,
    sittingDog.map(halo),
    sittingDog,
    // la patte avant du chien assis, détachée de sa cuisse
    cut(line([[634, 866], [636, 910]], 14)),
    oldMan.flat().map(halo),
    oldMan,

    // le sol pavé
    poly([[257, 905], [743, 905], [743, 940], [257, 940]]),

    // les dix deniers par-dessus tout, chacun détaché de ce qu'il recouvre
    COINS.map(([x, y]) => [halo(circle(x, y, 49)), pentacle(x, y, 49)]),
  ];
}
