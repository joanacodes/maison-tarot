// Reine de Bâtons (Queen of Wands), d'après la carte de Pamela Colman Smith, 1909 : la reine assise de face sur son trône aux lions, le bâton feuillu dans la main droite, le tournesol dans la gauche, le chat noir assis à ses pieds.
import { blob, circle, cut, ellipse, limb, line, poly } from '../kit/silhouettes/lib.mjs';
import { wand } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

// le dessin est relevé sur la carte, puis ramené à 89 % autour du bas de l'image, pour que les quatre reines
// assises aient la même taille : sur la carte, celle-ci paraît plus grande que les trois autres. L'épaisseur des
// traits et des jours ne change pas.
const SCALE = 0.89;
const ANCHOR = [500, 930];
function resize(shape) {
  const at = (x, y) => [ANCHOR[0] + (x - ANCHOR[0]) * SCALE, ANCHOR[1] + (y - ANCHOR[1]) * SCALE];
  const path = (d) => d.replace(/([MLCa])([^MLCaZ]*)/g, (m, c, args) => {
    const n = args.trim().split(/\s+/).map(Number);
    const out = c === 'a'
      ? n.map((v, i) => ([0, 1, 5, 6].includes(i % 7) ? v * SCALE : v))
      : n.flatMap((v, i) => (i % 2 ? [] : at(v, n[i + 1])));
    return `${c}${out.map((v) => Math.round(v * 10) / 10).join(' ')} `;
  });
  return shape.stroke ? { ...shape, stroke: path(shape.stroke) } : { ...shape, d: path(shape.d) };
}

// un accoudoir du trône : le chapiteau cannelé, et dessous le lion sculpté de profil, la tête ronde de sa crinière, le
// mufle avancé, la crinière qui descend en mèches jusqu'aux pattes ; `side` vaut -1 à gauche (le lion regarde à
// gauche), 1 à droite
function pedestal(cx, side) {
  const at = ([u, y]) => [cx + side * u, y];
  return [
    poly([[-33, 604], [33, 604], [33, 616], [29, 618], [29, 640], [-29, 640], [-29, 618], [-33, 616]].map(at)),
    circle(...at([8, 667]), 30),
    blob([[18, 648], [34, 650], [44, 657], [49, 667], [47, 680], [42, 692], [30, 700], [16, 700]].map(at)),
    blob([[-28, 680], [12, 690], [26, 704], [32, 728], [28, 750], [36, 770], [32, 792], [40, 812], [44, 832], [44, 846],
      [-28, 846]].map(at)),
  ];
}
// la gueule ouverte du lion, un coin découpé dans le mufle
const mouth = (cx, side) => cut(poly([[56, 675], [30, 685], [54, 697]].map(([u, y]) => [cx + side * u, y])));

export function draw() {
  const gown = blob([[470, 318], [452, 312], [430, 320], [410, 332], [394, 352], [386, 380], [380, 412], [376, 440],
    [372, 462], [366, 500], [362, 560], [360, 620], [358, 700], [336, 742], [328, 800], [322, 840], [320, 854],
    [350, 858], [385, 856], [420, 852], [470, 849], [530, 848], [590, 848], [640, 845], [690, 841], [712, 836],
    [714, 800], [708, 770], [690, 742], [668, 714], [652, 672], [642, 630], [630, 590], [614, 556], [620, 520],
    [628, 480], [626, 446], [618, 414], [608, 384], [596, 360], [578, 340], [556, 326], [536, 318], [516, 316]]);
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
  // le tournesol : la tige, deux grandes feuilles, le cœur rond de la fleur entouré de ses pétales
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
    // le haut dossier du trône, coupé en haut comme par le bord de la carte ; la tapisserie aux lions et aux tournesols
    // est omise
    poly([[377, 74], [615, 74], [615, 620], [377, 620]]),
    // les deux accoudoirs aux lions, de part et d'autre de la robe
    pedestal(321, -1),
    pedestal(670, 1),
    mouth(321, -1),
    mouth(670, 1),
    // l'estrade sous ses pieds, le bord de sa marche fendu de part et d'autre du bâton et du chat ; les pyramides du
    // fond sont omises
    poly([[298, 846], [712, 842], [762, 872], [762, 933], [238, 933], [238, 878]]),
    cut(line([[230, 890], [398, 890]], 14)),
    cut(line([[476, 890], [770, 890]], 14)),

    // la reine assise de face : le manteau sur les épaules, la robe large qui tombe jusqu'à l'estrade, les manches
    halo(gown),
    gown,
    // le bord intérieur des deux manches, fendu dans la robe, qui fait lire les bras descendant vers les mains, et le
    // pli de la robe entre les genoux
    cut(line([[418, 408], [414, 450], [412, 500], [410, 540], [402, 568], [386, 588]], 14)),
    cut(line([[572, 408], [568, 450], [570, 500], [576, 532], [584, 550]], 14)),
    cut(line([[496, 626], [491, 690], [492, 752]], 14)),
    // la tête droite, les cheveux sur les oreilles, détachée du dossier par un jour ; la couronne posée dessus
    head.map(halo),
    crown.map(halo),
    head,
    crown,

    // le tournesol tenu dans la main gauche, la fleur au niveau de la tête ; le poignet rattache la main à la manche
    sunflower.flat().map(halo),
    sunflower,
    halo(rightFist),
    limb(596, 526, 15, 620, 520, 17),
    rightFist,

    // le bâton tenu droit dans la main droite, son pied posé sur l'estrade ; la main fermée dessus, rattachée à la
    // manche par le poignet
    staff.map(halo),
    staff,
    limb(370, 484, 13, 396, 478, 15),
    leftFist,

    // le chat noir assis devant l'estrade, découpé dans la robe et l'estrade, qui garde un bord sous ses pattes : les
    // oreilles dressées, le corps en poire, la queue qui remonte sur la marche
    cut(blob([[428, 800], [427, 785], [430, 768], [443, 781], [455, 779], [467, 781], [478, 766], [481, 785], [480, 802],
      [474, 818], [462, 826], [446, 826], [434, 818]])),
    cut(blob([[436, 818], [470, 818], [482, 840], [488, 868], [492, 894], [490, 914], [455, 918], [420, 914], [418, 894],
      [424, 865], [430, 838]])),
    cut(line([[476, 904], [508, 898], [530, 888], [548, 872]], 15)),
  ].flat(Infinity).map(resize);
}
