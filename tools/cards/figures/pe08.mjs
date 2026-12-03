// Huit de Pentacles (Eight of Pentacles), d'après la carte de Pamela Colman Smith, 1909 : l'apprenti assis sur son
// banc frappe au marteau et au ciseau l'étoile d'un denier ; six deniers achevés pendent l'un sous l'autre devant lui,
// un autre attend par terre.
import { blob, cut, ellipse, line, poly } from '../kit/silhouettes/lib.mjs';
import { pentacle } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle : 14 points, le plus petit jour qui survive aux dessins
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 28 } : { ...s, grow: 28 });

// un denier couché, vu de biais : le denier de suits.mjs aplati de `squash` en hauteur, puis penché de deg
function lying(x, y, r, squash, deg) {
  const [, star] = pentacle(0, 0, r);
  const t = (deg * Math.PI) / 180;
  const at = (u, v) => [x + u * Math.cos(t) - v * squash * Math.sin(t), y + u * Math.sin(t) + v * squash * Math.cos(t)];
  const d = star.d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, u, v) => at(+u, +v).map((n) => n.toFixed(1)).join(' '));
  return [ellipse(x, y, r, r * squash, deg), { ...star, d }];
}

export function draw() {
  // le denier qu'il taille, posé de biais sur le banc, et celui qui attend par terre ; un peu moins aplatis que sur
  // la carte, pour que l'étoile reste ouverte
  const carved = lying(577, 745, 55, 0.55, -22);
  const floor = lying(395, 884, 56, 0.55, 0);
  return [
    // le sol, et le banc : la planche, deux pieds écartés à gauche ; le bout de droite passe derrière le dernier denier
    poly([[257, 898], [743, 898], [743, 945], [257, 945]]),
    poly([[305, 778], [640, 778], [640, 812], [305, 812]]),
    poly([[304, 812], [328, 812], [320, 900], [298, 900]]),
    poly([[342, 812], [360, 812], [362, 852], [346, 852]]),

    // l'apprenti assis, courbé sur son ouvrage : le dos rond sous la pèlerine, les genoux sur le banc
    blob([[462, 570], [440, 560], [414, 566], [392, 578], [374, 598], [362, 625], [354, 660], [348, 700], [343, 740],
      [340, 782], [400, 788], [470, 790], [520, 786], [530, 772], [524, 752], [508, 738], [498, 718], [494, 690],
      [494, 660], [498, 630], [500, 605], [494, 592], [480, 590]]),
    // la jambe tendue vers la droite, le pied à plat ; l'autre, repliée sous le banc, est omise
    blob([[522, 768], [545, 762], [560, 790], [575, 830], [590, 860], [612, 872], [636, 884], [642, 898], [566, 898],
      [558, 872], [550, 840], [534, 800], [520, 784]]),
    // le bras du marteau, plié devant le corps : son bord, de l'épaule au coude puis au poignet, fendu dans la masse
    cut(line([[414, 616], [420, 664], [432, 706], [452, 722], [478, 708], [500, 690]], 14)),
    // la tête penchée de profil sur le denier, les cheveux bouclés
    blob([[478, 508], [495, 510], [506, 522], [511, 536], [519, 548], [529, 560], [522, 567], [521, 575], [510, 584],
      [498, 592], [476, 590], [460, 584], [452, 566], [447, 548], [451, 530], [462, 515]]),
    [[466, 512, 11], [484, 504, 11], [501, 510, 10], [452, 528, 11], [446, 548, 10]].map(([x, y, r]) =>
      ellipse(x, y, r, r)),
    // l'autre bras tendu vers le ciseau, la main qui le tient droit
    blob([[494, 645], [520, 652], [545, 664], [558, 676], [554, 696], [530, 702], [505, 705], [494, 700]]),
    blob([[548, 672], [566, 666], [586, 666], [598, 674], [598, 690], [584, 698], [562, 698], [550, 692]]),
    line([[588, 650], [584, 726]], 12),
    // l'avant-bras levé, le poing serré sur le manche du marteau, la tête du marteau sous son nez
    line([[468, 690], [516, 652]], 24),
    blob([[506, 636], [522, 626], [540, 632], [544, 648], [536, 664], [518, 668], [504, 658]]),
    line([[524, 654], [554, 596]], 12),
    line([[540, 583], [572, 597]], 18),

    // les deux deniers de biais, détachés du banc, de la jambe et du sol
    halo(carved[0]),
    carved,
    halo(floor[0]),
    floor,

    // les six deniers achevés, pendus l'un sous l'autre ; le poteau de bois où ils pendent est omis : il n'en
    // resterait que des éclats entre les deniers
    [[661, 138, 49], [670, 265, 50], [672, 397, 52], [674, 517, 47], [678, 658, 49], [684, 828, 49]].map(([x, y, r]) =>
      [cut({ ...ellipse(x, y, r, r), grow: 28 }), pentacle(x, y, r)]),
  ];
}
