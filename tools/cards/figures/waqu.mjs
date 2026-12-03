// Reine de Bâtons (Queen of Wands), d'après la carte de Pamela Colman Smith, 1909 : la reine assise de face sur son trône aux lions, le bâton feuillu dans la main droite, le tournesol dans la gauche, le chat noir assis à ses pieds.
import { blob, circle, cut, ellipse, line, poly } from '../kit/silhouettes/lib.mjs';
import { wand } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

// un accoudoir du trône : le chapiteau cannelé, et dessous le lion sculpté de profil, la tête ronde de sa crinière, le
// mufle avancé, la crinière qui descend en mèches jusqu'aux pattes ; `side` vaut -1 à gauche (le lion regarde à
// gauche), 1 à droite
function pedestal(cx, side) {
  const at = ([u, y]) => [cx + side * u, y];
  return [
    poly([[-33, 604], [33, 604], [33, 616], [29, 618], [29, 640], [-29, 640], [-29, 618], [-33, 616]].map(at)),
    circle(...at([2, 668]), 31),
    blob([[8, 648], [26, 651], [37, 659], [43, 669], [41, 681], [35, 694], [22, 701], [8, 699]].map(at)),
    blob([[-28, 680], [14, 694], [26, 706], [20, 722], [27, 740], [20, 758], [28, 776], [22, 794], [32, 814], [38, 832],
      [38, 846], [-28, 846]].map(at)),
  ];
}
// la gueule ouverte du lion, un coin découpé dans le mufle
const mouth = (cx, side) => cut(poly([[50, 674], [25, 684], [48, 696]].map(([u, y]) => [cx + side * u, y])));

export function draw() {
  const gown = blob([[470, 318], [452, 312], [430, 322], [412, 338], [400, 360], [390, 388], [382, 414], [377, 440],
    [372, 462], [362, 500], [350, 530], [345, 565], [342, 605], [337, 645], [330, 690], [320, 740], [310, 790],
    [303, 830], [302, 852], [312, 864], [345, 867], [378, 866], [420, 857], [470, 851], [530, 849], [590, 849],
    [640, 846], [690, 842], [708, 836], [704, 820], [690, 795], [674, 752], [658, 704], [646, 660], [638, 620],
    [626, 585], [614, 556], [620, 520], [628, 480], [626, 446], [618, 414], [608, 384], [596, 360], [578, 340],
    [556, 326], [536, 318], [516, 316]]);
  const head = [
    blob([[494, 230], [515, 232], [532, 242], [541, 258], [542, 278], [537, 293], [524, 300], [510, 305], [496, 307],
      [482, 304], [468, 298], [454, 290], [448, 274], [449, 256], [456, 242], [472, 233]]),
    line([[496, 300], [496, 330]], 40),
  ];
  // la couronne : le bandeau d'or et, dessus, la guirlande réduite à cinq feuilles dressées en éventail ; ses fleurs
  // rondes sont omises
  const crown = [
    poly([[446, 243], [446, 218], [542, 215], [542, 241]]),
    ...[-32, -16, 0, 16, 32].map((deg) => {
      const a = (deg * Math.PI) / 180;
      return ellipse(494 + 90 * Math.sin(a), 292 - 90 * Math.cos(a), 7.5, 17, deg);
    }),
  ];
  // le tournesol : la tige, deux grandes feuilles, la fleur ronde aux pétales en pointe
  const sunflower = [
    line([[641, 596], [643, 520], [647, 400], [648, 365]], 13),
    blob([[642, 412], [630, 408], [617, 418], [611, 436], [614, 456], [622, 462], [632, 450], [640, 432]]),
    blob([[648, 432], [664, 424], [684, 428], [700, 442], [706, 462], [700, 482], [690, 498], [680, 486], [666, 470],
      [654, 455], [647, 445]]),
    circle(648, 353, 22),
    Array.from({ length: 10 }, (_, i) => {
      const a = (i * 36 - 90) * (Math.PI / 180);
      return ellipse(648 + 33 * Math.cos(a), 353 + 33 * Math.sin(a), 13, 8, (a * 180) / Math.PI);
    }),
  ];
  const staff = wand(383, 875, 344, 160, 22, { leaves: 1, seed: 3 });
  const leftFist = blob([[340, 466], [352, 458], [368, 460], [377, 470], [377, 492], [370, 504], [352, 507], [340, 498],
    [336, 482]]);
  const rightFist = blob([[612, 505], [628, 498], [648, 500], [662, 510], [664, 526], [655, 540], [636, 545], [618, 540],
    [608, 526]]);
  return [
    // le haut dossier du trône, qui monte hors de la carte ; la tapisserie aux lions et aux tournesols est omise
    poly([[377, 74], [615, 74], [615, 620], [377, 620]]),
    // les deux accoudoirs aux lions, de part et d'autre de la robe
    pedestal(321, -1),
    pedestal(670, 1),
    mouth(321, -1),
    mouth(670, 1),
    // l'estrade sous ses pieds ; les pyramides du fond sont omises
    poly([[298, 846], [712, 842], [762, 872], [762, 933], [238, 933], [238, 878]]),

    // la reine assise de face : le manteau sur les épaules, la robe large qui tombe jusqu'à l'estrade, les manches
    halo(gown),
    gown,
    // le bord intérieur des deux manches, fendu dans la robe, qui fait lire les bras descendant vers les mains
    cut(line([[412, 408], [405, 450], [400, 500], [398, 556]], 12)),
    cut(line([[578, 408], [577, 450], [580, 500], [586, 552]], 12)),
    // la tête droite, les cheveux sur les oreilles, détachée du dossier par un jour ; la couronne posée dessus
    head.map(halo),
    crown.map(halo),
    head,
    crown,

    // le tournesol tenu dans la main gauche, la fleur au niveau de la tête
    sunflower.flat().map(halo),
    sunflower,
    halo(rightFist),
    rightFist,

    // le bâton tenu droit dans la main droite, son pied posé sur l'estrade
    staff.map(halo),
    staff,
    leftFist,

    // le chat noir assis devant l'estrade, découpé dans la robe et l'estrade : les oreilles dressées, la queue
    cut(blob([[428, 800], [427, 785], [430, 768], [443, 781], [455, 779], [467, 781], [478, 766], [481, 785], [480, 802],
      [474, 818], [462, 826], [446, 826], [434, 818]])),
    cut(blob([[436, 818], [470, 818], [482, 840], [488, 870], [492, 900], [494, 940], [416, 940], [418, 900], [424, 865],
      [430, 838]])),
    cut(line([[488, 920], [510, 912], [530, 898], [548, 880]], 15)),
  ];
}
