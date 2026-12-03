// Trois de Coupes (Three of Cups), d'après la carte de Pamela Colman Smith, 1909 : les trois jeunes femmes dansent en rond et lèvent leurs coupes, celle du milieu de dos dans sa cape, au milieu des fruits de la récolte.
import { blob, circle, cut, ellipse, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { cup } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

// des boucles de cheveux : des ronds le long d'un tracé
const curls = (pts, r) => pts.map(([x, y], i) => circle(x, y, r + (i % 2 ? 2 : 0)));

// les bras levés : [t, dehors, dedans]
const UPPER_ARM = [[0, 15, 15], [0.5, 13, 13], [1, 12, 12]];
const FOREARM = [[0, 12, 12], [0.6, 11, 11], [1, 10, 10]];

// une coupe levée à bout de bras, haute de h, penchée de deg, et le poing fermé sous son pied, en (fx, fy)
function raised(fx, fy, h, deg) {
  const a = (deg * Math.PI) / 180;
  return [
    cup(fx + 0.94 * h * Math.sin(a), fy - 0.94 * h * Math.cos(a), h, deg),
    blob([[fx - 16, fy - 4], [fx - 10, fy - 15], [fx + 2, fy - 17], [fx + 13, fy - 12], [fx + 16, fy + 2],
      [fx + 11, fy + 15], [fx - 2, fy + 18], [fx - 13, fy + 12]]),
  ];
}

export function draw() {
  // la jeune femme de droite, de profil vers la gauche : les cheveux bouclés couronnés de pampre, le bras levé, la
  // robe longue, l'autre main pendante qui tient une grappe de raisin
  const right = [
    member([[604, 382], [592, 318], [592, 276]], [UPPER_ARM, FOREARM], -1),
    raised(592, 272, 90, 4),
    curls([[634, 266], [652, 262], [670, 268], [684, 282], [692, 300], [692, 320], [686, 338]], 13),
    ellipse(702, 292, 16, 9, -30),
    ellipse(700, 316, 15, 8, 20),
    blob([[628, 268], [646, 264], [664, 270], [678, 284], [684, 306], [680, 328], [668, 342], [652, 348], [638, 342],
      [630, 331], [619, 324], [621, 316], [618, 313], [620, 308], [613, 303], [622, 293], [620, 286], [624, 276]]),
    blob([[634, 336], [652, 336], [656, 362], [686, 372], [698, 392], [700, 440], [704, 490], [712, 524], [698, 530],
      [690, 500], [688, 560], [684, 640], [678, 720], [672, 800], [668, 846], [640, 850], [606, 850], [592, 842],
      [588, 800], [586, 740], [586, 660], [588, 580], [590, 500], [594, 430], [600, 386], [620, 366]]),
    // la grappe au bout de la main pendante
    blob([[692, 528], [716, 526], [724, 546], [720, 566], [712, 586], [704, 602], [696, 586], [690, 566], [688, 546]]),
    curls([[690, 548], [722, 550], [690, 572], [718, 576], [704, 600]], 10),
  ];

  // la jeune femme de gauche, de profil vers la droite : les cheveux noirs bouclés jusqu'aux épaules, le bras levé,
  // la robe blanche dont la jupe tourne et se soulève derrière la cape de celle du milieu
  const left = [
    member([[398, 382], [406, 322], [410, 276]], [UPPER_ARM, FOREARM], 1),
    raised(410, 272, 90, -4),
    curls([[344, 262], [328, 268], [314, 282], [308, 302], [310, 322], [306, 342], [312, 362], [328, 372]], 13),
    blob([[346, 266], [360, 263], [372, 270], [378, 286], [376, 291], [386, 302], [379, 307], [381, 312], [378, 316],
      [380, 324], [371, 331], [366, 340], [350, 344], [336, 336], [330, 314], [332, 282]]),
    blob([[354, 336], [372, 336], [378, 358], [396, 374], [406, 420], [412, 500], [416, 600], [420, 700], [412, 744],
      [394, 738], [372, 720], [352, 698], [334, 672], [320, 645], [314, 615], [318, 585], [330, 556], [340, 530],
      [344, 490], [340, 440], [334, 400], [332, 374], [346, 362]]),
  ];

  // la jeune femme du milieu, de dos : la grande cape drapée qui s'évase en tournant jusqu'à ses pieds, l'un posé à
  // plat, l'autre levé sur la pointe dans la danse ; la tête et la longue chevelure, le bras levé qui porte sa coupe le
  // plus haut (sur la carte il passe au-dessus de la tête : on le lève à côté, pour que la tête reste ronde)
  const middle = [
    blob([[452, 360], [480, 356], [510, 360], [540, 364], [566, 372], [580, 392], [584, 440], [584, 520], [582, 600],
      [578, 680], [570, 750], [558, 790], [546, 808], [520, 818], [494, 822], [470, 818], [450, 824], [424, 830],
      [398, 826], [372, 814], [350, 800], [338, 788], [352, 780], [362, 750], [372, 690], [382, 620], [390, 550],
      [396, 480], [402, 420], [410, 392], [428, 370]]),
    blob([[452, 812], [468, 812], [474, 840], [480, 862], [470, 868], [462, 852], [450, 836]]),
    blob([[512, 812], [532, 816], [548, 834], [568, 844], [566, 854], [532, 856], [512, 854]]),
    blob([[466, 280], [484, 284], [495, 298], [498, 316], [492, 334], [490, 354], [482, 376], [466, 382], [450, 376],
      [442, 354], [438, 334], [434, 314], [438, 296], [450, 284]]),
    curls([[446, 288], [464, 280], [482, 286], [492, 302], [494, 322], [438, 310], [440, 332]], 11),
    member([[530, 366], [528, 298], [508, 244]], [UPPER_ARM, FOREARM], 1),
    raised(506, 238, 122, 0),
  ];
  // le potiron côtelé posé devant, à droite
  const pumpkin = [
    ellipse(674, 826, 22, 26), ellipse(716, 826, 22, 26), ellipse(695, 824, 26, 29),
    poly([[688, 782], [702, 780], [704, 802], [688, 802]]),
  ];

  return [
    // l'oranger chargé de fruits, derrière la jupe de gauche ; les raisins, la courge et le pampre à terre, et le petit
    // arbre du fond, sont omis
    blob([[264, 852], [262, 800], [270, 760], [288, 730], [312, 712], [338, 708], [358, 722], [366, 760], [366, 852]]),
    ...[[276, 744, 16], [300, 718, 16], [330, 708, 15], [272, 790, 15], [354, 738, 15]].map(([x, y, r]) => circle(x, y, r)),

    // de l'arrière vers l'avant : celle de droite, celle de gauche, puis celle du milieu, détachée des deux
    ...right,
    ...left.flat(Infinity).map(halo),
    ...left,
    ...middle.flat(Infinity).map(halo),
    ...middle,
    ...pumpkin.map(halo),
    ...pumpkin,

    // le sol, posé après les marges pour que les pieds et l'ourlet y tiennent
    poly([[262, 852], [738, 852], [738, 900], [262, 900]]),
  ];
}
