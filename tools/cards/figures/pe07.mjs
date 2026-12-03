// Sept de Pentacles (Seven of Pentacles), d'après la carte de Pamela Colman Smith, 1909 : le jeune paysan appuyé sur
// sa houe, le menton posé sur les mains, regarde le buisson où ont poussé six deniers ; le septième est à ses pieds.
import { blob, circle, cut, line, poly } from '../kit/silhouettes/lib.mjs';
import { pentacle } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle : 14 points, le plus petit jour qui survive aux dessins
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 28 } : { ...s, grow: 28 });

// les sept deniers : six sur le buisson, de haut en bas, puis celui des pieds ; le cinquième est un peu descendu,
// pour qu'un jour le sépare du quatrième qu'il touche sur la carte
const COINS = [[315, 429, 49], [393, 569, 50], [318, 665, 49], [454, 687, 48], [422, 795, 48], [305, 848, 47],
  [605, 864, 47]];

export function draw() {
  return [
    // le sol, où poussent le buisson et où se tient le paysan
    poly([[257, 944], [257, 884], [330, 878], [420, 882], [520, 876], [620, 880], [700, 876], [743, 880], [743, 944]]),

    // le buisson de vigne : une masse de grandes feuilles rondes, les vrilles omises
    blob([[300, 905], [262, 905], [257, 880], [257, 400], [260, 376], [272, 356], [296, 342], [322, 340], [346, 350], [362, 372], [372, 402], [384, 432],
      [402, 452], [420, 470], [430, 495], [434, 525], [446, 560], [456, 596], [472, 618], [488, 636], [500, 662],
      [504, 694], [496, 726], [482, 752], [472, 780], [466, 812], [468, 846], [474, 876], [478, 900], [440, 905]]),
    [[282, 352, 22], [318, 338, 22], [352, 362, 20], [378, 412, 18], [408, 458, 20], [434, 508, 18], [454, 580, 18],
      [482, 628, 18]].map(([x, y, r]) => circle(x, y, r)),

    // le paysan : la tunique, les jambes écartées, la botte de gauche de face, celle de droite tournée vers la droite
    blob([[514, 330], [540, 318], [566, 300], [600, 294], [630, 296], [636, 380], [640, 462], [648, 500], [658, 540],
      [670, 590], [684, 630], [690, 648], [650, 654], [600, 658], [550, 656], [520, 650], [498, 644], [504, 610],
      [512, 580], [518, 540], [516, 500], [514, 462], [512, 400]]),
    blob([[510, 640], [548, 640], [548, 700], [546, 765], [552, 800], [554, 874], [496, 876], [498, 820], [502, 770],
      [506, 700]]),
    blob([[612, 645], [652, 645], [662, 700], [676, 760], [686, 792], [690, 820], [700, 850], [722, 864], [726, 880],
      [650, 882], [646, 850], [644, 810], [636, 770], [624, 720], [614, 680]]),
    // les manches bouffantes, les coudes écartés
    blob([[505, 342], [488, 356], [470, 380], [459, 404], [455, 426], [462, 444], [478, 456], [498, 462], [514, 456],
      [522, 438], [523, 410], [518, 386], [512, 362]]),
    blob([[628, 296], [648, 312], [664, 336], [676, 368], [683, 400], [682, 430], [670, 452], [646, 462], [622, 456],
      [604, 440], [594, 420], [588, 398], [586, 378], [596, 356], [606, 330], [615, 305]]),

    // la houe, de ses mains jusqu'au sol, devant la tunique et la jambe
    halo(line([[556, 380], [556, 878]], 12)),
    line([[556, 360], [556, 878]], 12),

    // les mains jointes sur le haut du manche, et la tête penchée de profil vers le buisson, le menton posé dessus
    blob([[500, 342], [520, 334], [545, 334], [568, 340], [588, 352], [592, 368], [582, 380], [560, 382], [540, 378],
      [518, 372], [502, 362], [498, 350]]),
    blob([[512, 238], [532, 236], [550, 244], [560, 260], [563, 280], [558, 300], [548, 314], [530, 326], [516, 332],
      [504, 326], [497, 316], [493, 310], [484, 304], [489, 296], [487, 288], [482, 278], [480, 262], [490, 248]]),

    // les deniers, chacun détaché de ce qu'il recouvre
    COINS.map(([x, y, r]) => [cut(circle(x, y, r + 14)), pentacle(x, y, r)]),
  ];
}
