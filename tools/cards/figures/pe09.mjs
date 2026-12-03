// Neuf de Pentacles (Nine of Pentacles), d'après la carte de Pamela Colman Smith, 1909 : la dame en longue robe debout
// dans sa vigne, le faucon chaperonné sur sa main gantée levée, l'autre main posée sur les deniers ; six deniers en
// pyramide à sa droite, trois à sa gauche.
import { blob, cut, ellipse, limb, line, poly } from '../kit/silhouettes/lib.mjs';
import { pentacle } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle : 14 points, le plus petit jour qui survive aux dessins
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 28 } : { ...s, grow: 28 });

// les neuf deniers : sur la carte ils se touchent ; ici un jour de 14 points au moins les sépare, ceux de gauche un peu
// plus petits pour tenir entre le bord et la robe
const COINS = [
  [334, 592, 33], [289, 666, 33], [369, 666, 33], [327, 740, 33], [288, 814, 33], [368, 814, 33],
  [680, 694, 37], [604, 737, 33], [682, 786, 37],
];

export function draw() {
  return [
    // le chemin où elle se tient ; la vigne, les arbres, le château et l'escargot sont omis
    poly([[257, 878], [743, 878], [743, 930], [257, 930]]),

    // la robe : la manche droite qui tombe le long du corps, la traîne qui s'étale vers la droite sur le chemin, la
    // manche gauche pendue au bras levé ; les fleurs brodées sont omises
    blob([[440, 332], [420, 360], [404, 400], [392, 450], [384, 500], [380, 550], [382, 600], [388, 650], [394, 700],
      [397, 760], [398, 820], [395, 860], [393, 884], [480, 886], [560, 886], [640, 886], [700, 886], [736, 884],
      [738, 872], [722, 858], [700, 843], [660, 826], [618, 806], [586, 776], [570, 730], [566, 680], [565, 620],
      [564, 560], [566, 524], [594, 518], [612, 506], [614, 450], [612, 400], [606, 368], [590, 352], [568, 344],
      [540, 336], [520, 318], [498, 318], [470, 326]]),
    // la tête de profil sur le cou, le béret rond posé en arrière sur les cheveux
    blob([[496, 296], [520, 296], [524, 324], [494, 324]]),
    blob([[500, 246], [522, 250], [534, 264], [536, 284], [528, 300], [514, 306], [498, 302], [490, 298], [483, 290],
      [484, 285], [474, 278], [478, 270], [480, 260], [488, 250]]),
    blob([[480, 256], [482, 242], [494, 230], [514, 223], [538, 226], [558, 238], [568, 254], [560, 266], [540, 266],
      [518, 260], [498, 260]]),
    blob([[522, 260], [548, 260], [562, 272], [558, 294], [548, 312], [534, 320], [520, 306]]),
    // la main gantée levée et le faucon chaperonné : le corps penché, la tête au bec crochu, l'aigrette du chaperon,
    // la queue
    blob([[590, 312], [604, 304], [620, 306], [630, 318], [628, 336], [622, 352], [614, 368], [600, 370], [592, 356],
      [588, 336]]),
    ellipse(620, 284, 30, 18, 55),
    blob([[596, 240], [600, 226], [610, 224], [612, 236], [617, 244], [617, 257], [608, 263], [598, 260], [586, 254],
      [594, 250]]),
    limb(628, 298, 12, 654, 320, 6),

    // les deniers, détachés de la robe qu'ils touchent
    COINS.map(([x, y, r]) => [halo(ellipse(x, y, r, r)), pentacle(x, y, r)]),

    // le bras droit qui sort de la manche et la main posée sur le denier du haut, dessinés après lui
    line([[386, 505], [360, 538]], 22),
    blob([[326, 534], [340, 526], [358, 528], [370, 538], [368, 552], [354, 560], [336, 561], [324, 552]]),
  ];
}
