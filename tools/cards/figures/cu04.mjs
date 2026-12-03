// Quatre de Coupes (Four of Cups), d'après la carte de Pamela Colman Smith, 1909 : le jeune homme assis sous l'arbre, les bras croisés, regarde sans les voir les trois coupes posées devant lui, et la main sortie d'un nuage lui tend la quatrième.
import { blob, circle, cut, ellipse, limb, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { cup } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

// une touffe de feuillage qui pend de (x, y), longue de len : des feuilles en amande penchées tour à tour d'un côté
// et de l'autre autour d'un cœur plein, de plus en plus petites vers le bas
function frond(x, y, len, r) {
  const n = Math.max(3, Math.round(len / (r * 0.62)));
  return [
    poly([[x - r * 0.55, y], [x + r * 0.55, y], [x + r * 0.3, y + len], [x - r * 0.3, y + len]]),
    ...Array.from({ length: n }, (_, i) => {
      const t = i / (n - 1);
      const side = i % 2 ? 1 : -1;
      const k = 1 - 0.4 * t;
      return ellipse(x + side * r * 0.42 * k, y + len * t, r * 1.15 * k, r * 0.6 * k, side * 40);
    }),
  ];
}

export function draw() {
  // le jeune homme assis contre le tronc, la tête penchée vers les coupes, les bras croisés sur la poitrine (les
  // coudes débordent du buste), les jambes croisées sur la butte, le pied gauche replié devant ; le pied droit, qui
  // pend devant la butte, s'y perdrait et est omis
  const body = [
    blob([[598, 518], [570, 522], [550, 532], [540, 552], [536, 584], [532, 612], [536, 632], [556, 642], [568, 654],
      [568, 694], [668, 696], [668, 652], [682, 640], [702, 630], [706, 608], [702, 578], [698, 548], [688, 530],
      [664, 520], [632, 514]]),
    blob([[506, 714], [520, 698], [560, 688], [620, 690], [680, 694], [712, 706], [718, 728], [702, 744], [660, 750],
      [600, 752], [560, 754], [530, 758], [508, 748], [500, 730]]),
    blob([[506, 732], [528, 730], [536, 744], [530, 760], [512, 768], [494, 766], [488, 756], [496, 744]]),
    // la tête penchée, de profil vers la gauche : les cheveux en désordre, le front, le nez, le menton baissé
    blob([[590, 440], [612, 434], [634, 440], [650, 456], [654, 476], [648, 496], [636, 510], [624, 524], [602, 526],
      [588, 512], [580, 504], [574, 494], [576, 489], [567, 482], [574, 468], [576, 456]]),
  ];

  // les avant-bras croisés devant la poitrine : celui de droite passe sous celui de gauche, la main cachée sous le coude
  const under = limb(702, 624, 18, 604, 616, 15);
  const over = limb(542, 618, 18, 664, 598, 15);
  const grounded = [cup(272, 762, 126), cup(372, 758, 126), cup(472, 762, 126)];

  return [
    // l'arbre : le tronc droit derrière lui, sous le feuillage qui pend du haut de la carte en longues touffes de
    // feuilles ; ses branches, cachées dans le feuillage, sont omises
    poly([[530, 700], [524, 560], [528, 400], [532, 260], [534, 140], [528, 80], [596, 80], [592, 140], [594, 260],
      [598, 400], [602, 560], [606, 700]]),
    [[352, 72, 88, 22], [392, 70, 68, 21], [432, 70, 48, 19], [526, 74, 56, 19], [562, 72, 96, 21], [600, 72, 136, 22],
      [640, 72, 222, 23], [680, 72, 174, 22], [716, 72, 146, 21], [744, 74, 106, 18]].map(([x, y, len, r]) =>
      frond(x, y, len, r)),

    // le jeune homme devant le tronc ; la butte où il est assis est posée après sa marge, pour qu'il y tienne
    ...body.map(halo),
    blob([[512, 890], [522, 820], [540, 772], [570, 752], [640, 748], [700, 750], [746, 752], [748, 890]], 0.8),
    ...body,
    // les avant-bras croisés, détachés du buste et l'un de l'autre par un liseré
    halo(under),
    under,
    halo(over),
    over,

    // le nuage, et la main qui en sort pour tendre la quatrième coupe, tenue par la tige
    ...[[286, 492, 24], [302, 452, 28], [342, 430, 30], [382, 444, 26], [396, 480, 20], [352, 486, 34], [316, 508, 24],
      [372, 512, 20], [326, 474, 28]].map(([x, y, r]) => circle(x, y, r)),
    member([[396, 506], [440, 504]], [[[0, 13, 13], [1, 12, 12]]], 1),
    cup(452, 414, 145),
    blob([[434, 504], [440, 490], [454, 486], [468, 492], [472, 506], [466, 520], [452, 524], [438, 518]]),

    // les trois coupes posées devant lui, la dernière détachée de son pied ; le sol est posé après leur marge, pour
    // qu'elles y tiennent. Le paysage du fond est omis
    ...grounded.map((c) => c.map(halo)),
    poly([[222, 888], [748, 888], [748, 930], [222, 930]]),
    ...grounded,
  ];
}
