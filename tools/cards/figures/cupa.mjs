// Valet de Coupes (Page of Cups), d'après la carte de Pamela Colman Smith, 1909 : le jeune homme debout au bord de la mer, une main sur la hanche, regarde le poisson qui sort de la coupe qu'il tient levée.
import { blob, circle, cut, limb, line, poly } from '../kit/silhouettes/lib.mjs';
import { cup } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

// le poisson, du bout de la queue (x, y) à la tête, tourné de deg : le corps, la grosse tête à la bouche entrouverte,
// la nageoire dressée sur le dos, l'œil découpé
function fish(x, y, deg) {
  const a = (deg * Math.PI) / 180;
  const at = ([u, v]) => [x + u * Math.cos(a) - v * Math.sin(a), y + u * Math.sin(a) + v * Math.cos(a)];
  return [
    blob([[0, -9], [15, -13], [30, -17], [45, -20], [58, -22], [69, -19], [77, -12], [82, -4], [72, 1], [80, 6],
      [74, 12], [62, 17], [46, 18], [30, 16], [15, 13], [0, 10]].map(at)),
    poly([[20, -14], [34, -42], [50, -19]].map(at)),
    cut(circle(...at([62, -3]), 7.5)),
  ];
}

// la houle : la hauteur d'une vague en x, d'une crête à l'autre en 170 points ; les abscisses de 20 en 20
const swell = (x, y, amp, phase) => y + amp * Math.sin(((x - 244) / 170) * 2 * Math.PI + phase);
const xs = (from, to) => Array.from({ length: (to - from) / 20 + 1 }, (_, i) => from + i * 20);

export function draw() {
  // les jambes et les bottes à revers : celle de gauche, en retrait, le pied tourné vers la coupe ; celle de droite,
  // plus proche, le pied posé plus bas sur le sable
  const back = [
    blob([[452, 632], [509, 632], [506, 670], [496, 710], [486, 745], [480, 772], [429, 772], [433, 740], [440, 700],
      [448, 660]]),
    blob([[412, 764], [484, 761], [480, 790], [462, 812], [452, 832], [445, 850], [442, 868], [442, 881], [400, 882],
      [370, 882], [348, 880], [352, 872], [372, 866], [394, 858], [404, 846], [410, 828], [414, 800]]),
  ];
  const front = [
    blob([[543, 636], [616, 636], [610, 690], [601, 730], [597, 757], [541, 759], [547, 720], [550, 690], [547, 660]]),
    blob([[533, 750], [603, 748], [598, 790], [592, 830], [591, 860], [602, 879], [622, 892], [631, 901], [612, 906],
      [588, 904], [566, 897], [556, 878], [550, 850], [546, 810], [540, 780]]),
  ];
  return [
    // la mer derrière lui : la crête des vagues, et deux creux qui la rident, presque parallèles pour que les bandes
    // d'eau gardent leur épaisseur ; ses jambes passent devant
    poly([...xs(244, 764).map((x) => [x, swell(x, 764, 9, 0.6)]), [764, 862], [244, 862]]),
    cut(line(xs(224, 784).map((x) => [x, swell(x, 797, 8, 0.9)]), 14)),
    cut(line(xs(224, 784).map((x) => [x, swell(x, 832, 7, 1.2)]), 14)),
    back.map(halo),
    // le sable de la grève, sous ses pieds
    poly([[250, 880], [750, 880], [750, 936], [250, 936]]),
    back,
    front.map(halo),
    front,

    // la tunique serrée à la taille, la jupe évasée jusqu'aux genoux ; ses fleurs sont omises
    blob([[450, 318], [476, 312], [504, 316], [532, 324], [562, 318], [592, 316], [620, 322], [627, 360], [624, 420],
      [621, 478], [626, 520], [640, 560], [652, 598], [660, 626], [632, 638], [580, 643], [530, 645], [480, 641],
      [442, 632], [428, 612], [436, 580], [456, 545], [480, 515], [485, 490], [480, 440], [470, 380], [454, 340]]),
    // la manche bouffante du bras qui tient la coupe
    blob([[452, 316], [430, 324], [412, 344], [401, 372], [397, 402], [399, 432], [404, 456], [426, 470], [452, 474],
      [480, 466], [490, 440], [486, 380], [472, 334]]),
    // le bras gauche plié, le poing sur la hanche : la manche bouffante jusqu'au coude, l'avant-bras qui redescend ;
    // entre le bras et la taille, un jour
    blob([[606, 322], [632, 318], [662, 330], [690, 350], [708, 376], [715, 402], [710, 424], [694, 438], [676, 444],
      [656, 446], [640, 432], [628, 404], [620, 370]]),
    limb(690, 428, 20, 642, 482, 15),
    blob([[640, 470], [652, 480], [650, 500], [632, 512], [610, 512], [596, 504], [600, 490], [620, 478]]),
    cut(poly([[626, 412], [652, 446], [634, 474], [626, 474]])),
    // l'emmanchure du pourpoint, de part et d'autre : les manches s'y détachent du buste
    cut(line([[466, 338], [477, 372], [483, 410], [486, 448]], 14)),
    cut(line([[606, 330], [614, 362], [619, 394]], 14)),

    // la tête de profil, penchée vers le poisson : le front sous le bourrelet du chaperon, le nez, la bouche, le
    // menton, la nuque, et le cou
    blob([[488, 248], [482, 258], [478, 268], [469, 280], [476, 285], [474, 290], [478, 294], [476, 299], [482, 307],
      [498, 313], [514, 322], [540, 324], [558, 302], [562, 270], [556, 248]]),
    // le chaperon : le bourrelet rond sur la tête, la houppe effrangée qui pend devant, la longue queue qui tombe
    // derrière sur l'épaule, détachée de la nuque par un jour
    blob([[456, 224], [470, 209], [495, 201], [525, 202], [552, 210], [568, 224], [574, 240], [562, 252], [532, 254],
      [502, 254], [480, 252], [462, 244]]),
    blob([[466, 222], [452, 212], [436, 214], [424, 226], [420, 242], [424, 258], [432, 270], [440, 260], [447, 270],
      [455, 260], [463, 250]]),
    blob([[560, 236], [578, 236], [590, 262], [597, 300], [598, 334], [582, 342], [568, 312], [558, 276]]),
    cut(line([[561, 262], [566, 290], [568, 312]], 14)),

    // la coupe levée, et le poisson qui en sort, la tête tournée vers lui ; la main serre le pied sous le nœud
    cup(338, 322, 175, 0, { rim: true }),
    fish(326, 330, -30),
    limb(404, 438, 17, 368, 432, 14),
    blob([[320, 422], [334, 411], [356, 409], [374, 415], [381, 430], [377, 447], [358, 455], [336, 453], [322, 443]]),
  ];
}
