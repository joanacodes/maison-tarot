// Deux de Pentacles (Two of Pentacles), d'après la carte de Pamela Colman Smith, 1909 : le jongleur au haut bonnet
// danse sur un pied, un denier dans chaque main, les deux deniers pris dans la boucle sans fin d'un ruban en huit.
import { blob, circle, cut, limb, line, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { pentacle } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

// une courbe lisse et fermée par des points (Catmull-Rom), échantillonnée finement : STEPS points par intervalle
const STEPS = 10;
function loop(points) {
  const n = points.length;
  const p = (i) => points[(i + n) % n];
  const out = [];
  for (let i = 0; i < n; i += 1) {
    const [p0, p1, p2, p3] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
    for (let s = 0; s < STEPS; s += 1) {
      const t = s / STEPS;
      out.push([0, 1].map((k) => 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t
        + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t * t * t)));
    }
  }
  return out;
}
// la part de la boucle entre deux de ses points de passage (a, b : leurs rangs, b après a, fractions permises)
function part(curve, a, b) {
  const out = [];
  for (let i = Math.round(a * STEPS); i <= Math.round(b * STEPS); i += 1) out.push(curve[i % curve.length]);
  return out;
}

// le ruban sans fin, un huit couché qui enserre les deux deniers : la boucle de gauche passe au-dessus du denier levé,
// le brin qui en descend croise la poitrine et passe devant l'autre brin, la boucle de droite passe sous le denier
// tenu bas, puis le ruban revient en travers de la poitrine. Il tourne à distance des deniers, pour qu'un jour les
// sépare.
const BAND = [
  [310, 286], [340, 290], [368, 306], [392, 333], [414, 366], [436, 400], [458, 436], [476, 470], [493, 502],
  [512, 530], [536, 556], [566, 580], [600, 597], [640, 603], [678, 595], [703, 571], [713, 536], [707, 500],
  [689, 473], [660, 457], [625, 450], [585, 451], [545, 456], [505, 463], [460, 468], [420, 467], [380, 463],
  [340, 455], [308, 446], [279, 432], [257, 409], [244, 380], [242, 350], [249, 322], [265, 301], [286, 289],
];
const BAND_W = 14;

// les jambes en collant : celle de gauche, d'appui, presque droite ; celle de droite pliée, le genou en avant
const STANDING_THIGH = [[0, 31, 30], [0.4, 28, 28], [1, 21, 21]];
const STANDING_SHIN = [[0, 21, 21], [0.6, 17, 16], [1, 11, 11]];
const BENT_THIGH = [[0, 32, 32], [0.5, 25, 24], [1, 19, 19]];
const BENT_SHIN = [[0, 19, 20], [0.3, 21, 29], [0.6, 17, 25], [1, 12, 12]];

export function draw() {
  const curve = loop(BAND);
  const front = part(curve, 0, 14); // le brin qui descend de la boucle de gauche, devant l'autre
  const back = part(curve, 14, BAND.length); // l'autre, de la boucle de droite à celle de gauche
  // la jupe à pans découpés en dents, posée sur le haut des jambes
  const skirt = poly([[408, 585], [596, 575], [606, 608], [592, 628], [576, 612], [562, 644], [544, 624], [524, 656],
    [507, 636], [489, 664], [470, 640], [451, 660], [433, 638], [415, 655], [398, 634]]);
  return [
    // le sol, une bande sous le pied d'appui ; la mer houleuse du fond et ses deux navires sont omis
    poly([[262, 866], [738, 866], [738, 928], [262, 928]]),

    // les jambes et les souliers pointus : le pied d'appui posé, l'autre levé dans le pas de danse
    member([[462, 650], [488, 735], [505, 822]], [STANDING_THIGH, STANDING_SHIN], -1),
    blob([[494, 816], [516, 814], [529, 832], [528, 850], [508, 861], [484, 870], [461, 877], [453, 871], [467, 854],
      [481, 835]]),
    member([[558, 642], [582, 690], [558, 778]], [BENT_THIGH, BENT_SHIN], 1),
    blob([[544, 774], [568, 772], [583, 789], [598, 806], [611, 824], [613, 836], [598, 833], [576, 828], [555, 818],
      [541, 800]]),

    // la tunique serrée à la ceinture, la jupe détachée des jambes par un jour qui en suit les dents
    halo(skirt),
    blob([[468, 384], [484, 384], [506, 388], [530, 398], [546, 414], [550, 446], [552, 486], [556, 522], [562, 552],
      [572, 578], [520, 590], [470, 594], [418, 592], [418, 566], [425, 538], [426, 500], [421, 460], [419, 422],
      [430, 404], [450, 396], [464, 390]]),
    skirt,

    // le cou et la tête de profil, tournée vers le denier levé, les cheveux sous le bonnet ; ses boucles sont omises
    limb(474, 376, 15, 478, 398, 18),
    blob([[452, 314], [447, 327], [442, 334], [431, 348], [443, 354], [441, 361], [445, 369], [449, 376], [458, 380],
      [474, 381], [492, 374], [508, 371], [522, 362], [528, 345], [527, 330], [520, 318], [495, 308], [468, 306]]),
    // le haut bonnet penché vers la droite, son bord roulé
    blob([[468, 296], [481, 268], [497, 244], [516, 222], [535, 210], [552, 213], [559, 230], [556, 252], [545, 276],
      [534, 300], [526, 322]], 0.9),
    blob([[443, 300], [463, 294], [492, 300], [517, 311], [532, 323], [530, 340], [510, 337], [484, 327], [461, 318],
      [445, 313]]),

    // le bras levé : l'épaule, la manche bouffante qui pend sous le coude, l'avant-bras qui remonte vers le denier
    blob([[388, 414], [400, 404], [418, 400], [434, 404], [438, 425], [432, 450], [420, 466], [400, 466], [385, 450],
      [381, 430]]),
    blob([[340, 458], [370, 452], [405, 455], [424, 470], [426, 500], [415, 524], [393, 535], [370, 534], [350, 521],
      [338, 500], [334, 478]]),
    blob([[336, 403], [356, 411], [375, 425], [393, 440], [402, 456], [386, 467], [365, 459], [345, 447], [330, 432],
      [325, 416]]),
    // le bras baissé : la manche bouffante qui tombe de l'épaule jusqu'au poignet
    blob([[520, 398], [538, 402], [552, 425], [566, 450], [579, 470], [592, 495], [600, 520], [602, 548], [597, 566],
      [575, 569], [552, 564], [540, 548], [536, 510], [535, 470], [528, 440], [518, 415]]),

    // les deux deniers ; celui de droite détaché de la manche
    pentacle(310, 355, 47),
    halo(circle(644, 526, 47)),
    pentacle(644, 526, 47),
    // les mains qui les tiennent par-dessous, posées après eux (le poignet de droite devant le bord du denier)
    blob([[296, 405], [312, 401], [330, 399], [342, 407], [344, 421], [334, 431], [316, 431], [300, 426], [292, 415]]),
    blob([[584, 546], [610, 546], [630, 553], [648, 559], [664, 565], [671, 574], [662, 581], [638, 582], [612, 578],
      [590, 572], [580, 560]]),

    // le ruban : d'abord le brin de derrière, détaché de la poitrine et des manches qu'il croise, puis celui de devant,
    // détaché du premier là où ils se croisent
    halo(line(part(curve, 19, 28.5), BAND_W)),
    line(back, BAND_W),
    halo(line(part(curve, 4, 12.4), BAND_W)),
    line(front, BAND_W),
  ];
}
