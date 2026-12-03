// Six de Bâtons (Six of Wands), d'après la carte de Pamela Colman Smith, 1909 : le cavalier couronné de laurier sur le cheval blanc caparaçonné, son bâton portant la couronne de laurier nouée d'un ruban, la foule à pied qui lève les cinq autres bâtons.
import { blob, circle, cut, ellipse, limb, line, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { wand } from '../suits.mjs';

// ce qui passe devant est détaché de ce qui est derrière par une marge de g / 2 tout autour
const halo = (shapes, g = 20) => [shapes].flat(Infinity)
  .map((s) => cut(s.stroke ? { ...s, width: s.width + g } : { ...s, grow: (s.grow ?? 0) + g }));

// des feuilles de laurier couchées le long d'un arc de cercle (de `from` à `to` degrés), de longueur 2 * size
const laurel = (cx, cy, r, from, to, n, size, tilt = 30) => Array.from({ length: n }, (_, i) => {
  const deg = from + ((to - from) * i) / Math.max(1, n - 1);
  const a = (deg * Math.PI) / 180;
  return ellipse(cx + r * Math.cos(a), cy + r * Math.sin(a), size, Math.max(size * 0.55, 6.5), deg + 90 + tilt);
});

// la jambe du cavalier, de la hanche à la cheville : la cuisse, puis la botte au revers large
const THIGH = [[0, 24, 24], [0.5, 23, 23], [1, 20, 20]];
const BOOT = [[0, 19, 19], [0.12, 23, 23], [0.25, 20, 20], [0.7, 17, 17], [1, 15, 15]];

export function draw() {
  // les bâtons : deux levés par la foule à gauche, trois derrière le cheval, le sien au milieu
  const left = [wand(309, 618, 308, 230, 19, { leaves: 1, seed: 1 }), wand(334, 618, 356, 233, 19, { leaves: 1, seed: 2 })];
  const behind = [
    wand(552, 522, 487, 282, 21, { leaves: 2, seed: 3 }),
    wand(644, 520, 606, 286, 22, { leaves: 2, seed: 4 }),
    wand(713, 735, 681, 274, 20, { leaves: 1, seed: 5 }),
  ];
  const his = wand(541, 738, 573, 120, 21, { leaves: 0, seed: 6 });
  // la couronne de laurier enfilée sur son bâton, et le nœud d'où le ruban flotte vers la droite
  const wreath = [
    line(Array.from({ length: 49 }, (_, i) => {
      const a = (i / 48) * 2 * Math.PI;
      return [566 + 38 * Math.cos(a), 229 + 36 * Math.sin(a)];
    }), 16),
    laurel(566, 229, 46, 0, 330, 12, 11),
  ];
  const knot = [
    blob([[554, 170], [570, 160], [590, 166], [594, 182], [574, 190], [554, 184]]),
    line([[590, 180], [608, 175], [626, 178], [644, 172], [660, 164]], 12),
  ];

  // la foule à pied, à gauche : un homme coiffé d'une toque, la tête levée vers le cavalier, et ses épaules ; les
  // autres têtes de la carte, serrées entre les bâtons et le manteau, sont omises
  const crowd = [
    blob([[246, 540], [238, 520], [240, 500], [250, 486], [264, 480], [276, 486], [279, 497], [285, 506], [279, 511],
      [280, 518], [276, 527], [266, 532], [266, 546]]),
    ellipse(256, 484, 22, 9, -15),
    blob([[236, 548], [262, 542], [286, 554], [300, 576], [312, 600], [318, 626], [236, 630]]),
  ];
  // les poings serrés sur les deux bâtons, chacun au bout de son avant-bras
  const fists = [
    limb(286, 610, 12, 304, 582, 11),
    blob([[296, 560], [314, 556], [324, 564], [324, 584], [310, 592], [296, 584]]),
    limb(372, 560, 12, 350, 524, 11),
    blob([[328, 500], [346, 496], [358, 504], [356, 522], [340, 530], [326, 522]]),
  ];

  // le cheval sous son caparaçon qui tombe jusqu'à terre : la croupe à gauche, le dos sous la selle, l'encolure qui
  // monte derrière la main du cavalier, le poitrail sous la tête ; le sol ne fait qu'un avec le bas de l'étoffe
  const horse = blob([[262, 650], [284, 626], [330, 614], [420, 612], [500, 606], [528, 590], [548, 566], [562, 538],
    [580, 508], [604, 490], [632, 478], [662, 474], [686, 486], [692, 540], [682, 610], [678, 664], [692, 700],
    [730, 710], [748, 740], [750, 820], [750, 932], [600, 934], [400, 934], [258, 932], [258, 800], [258, 700]], 0.6);
  // les plis du caparaçon
  const folds = [
    [[318, 800], [304, 852], [282, 892], [264, 912]],
    [[386, 770], [376, 810], [362, 856], [344, 896], [334, 918]],
    [[426, 760], [428, 800], [432, 850], [434, 890]],
    [[704, 744], [708, 800], [712, 860], [720, 914]],
  ].map((pts) => cut(line(pts, 14)));
  // la tête baissée vers la droite, de profil, le nez en avant : les deux oreilles dressées, l'œil en creux
  const head = [
    blob([[690, 488], [712, 496], [732, 512], [746, 534], [756, 562], [765, 594], [773, 626], [779, 652], [778, 672],
      [768, 686], [756, 690], [748, 698], [732, 698], [716, 686], [700, 670], [684, 652], [670, 628], [664, 600],
      [664, 568], [670, 536], [678, 508]]),
    blob([[678, 504], [684, 478], [694, 452], [700, 474], [704, 498]]),
    blob([[700, 502], [710, 480], [726, 456], [728, 484], [726, 510]]),
  ];
  const eye = cut(circle(724, 552, 8));

  // le cavalier : le manteau rouge qui flotte derrière lui jusqu'à la croupe, la tunique sur la hanche
  const cloak = blob([[392, 398], [380, 425], [373, 462], [374, 505], [370, 545], [358, 585], [340, 620], [316, 652],
    [292, 682], [274, 712], [266, 742], [270, 766], [290, 778], [316, 776], [340, 764], [366, 748], [392, 726],
    [414, 704], [434, 686], [452, 668], [476, 660], [496, 656], [506, 640], [507, 600], [504, 560], [500, 530],
    [498, 505], [490, 475], [476, 446], [460, 420], [448, 404]]);
  // le pli qui court de l'épaule à la traîne
  const cloakFold = cut(line([[424, 470], [414, 530], [394, 600], [362, 662], [322, 716]], 14));
  // la tête de profil vers la droite, et la couronne de laurier dont les feuilles débordent derrière et devant
  const riderHead = [
    blob([[396, 402], [388, 384], [386, 362], [392, 340], [406, 326], [424, 320], [440, 326], [448, 340], [449, 354],
      [453, 362], [463, 375], [454, 380], [452, 388], [446, 395], [438, 400], [432, 404], [432, 414], [400, 414]]),
    laurel(420, 360, 39, 165, 305, 7, 11, -150),
  ];
  // la jambe qui pend le long du caparaçon, le pied tendu vers l'avant
  const leg = [
    member([[468, 664], [522, 752], [548, 866]], [THIGH, BOOT], 1),
    blob([[528, 866], [548, 860], [572, 862], [596, 858], [612, 862], [612, 873], [590, 883], [562, 895], [540, 904],
      [526, 900], [522, 885]]),
  ];
  // l'avant-bras sort du manteau, la manche serrée au poignet, et la main fermée sur le bâton
  const arm = [
    limb(470, 530, 17, 520, 520, 14),
    blob([[520, 504], [534, 494], [552, 492], [566, 498], [570, 512], [566, 528], [548, 536], [528, 536], [516, 526]]),
  ];

  // le sol
  const ground = poly([[244, 916], [756, 916], [756, 946], [244, 946]]);

  return [
    behind,
    crowd,
    halo(left, 28),
    left,
    halo(fists),
    fists,
    halo(horse),
    horse,
    folds,
    halo(head),
    head,
    eye,
    halo([cloak, riderHead]),
    cloak,
    cloakFold,
    riderHead,
    halo(leg),
    leg,
    wreath,
    halo(his, 28),
    his,
    knot,
    halo(arm),
    arm,
    ground,
  ];
}
