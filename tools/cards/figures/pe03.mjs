// Trois de Pentacles (Three of Pentacles), d'après la carte de Pamela Colman Smith, 1909 : sous une voûte gothique,
// le tailleur de pierre debout sur son banc, le maillet en main, montre son ouvrage au moine et à l'homme qui tient le
// plan ; les trois deniers sont sculptés dans la rosace de l'ogive, au-dessus de la colonne.
import { blob, cut, ellipse, limb, line, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { pentacle } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

// une ligne lisse par des points (Catmull-Rom), pour les moulures des arcs
function smooth(points, steps = 8) {
  const out = [];
  for (let i = 0; i < points.length - 1; i += 1) {
    const [p0, p1, p2, p3] = [points[Math.max(0, i - 1)], points[i], points[i + 1], points[Math.min(points.length - 1, i + 2)]];
    for (let s = 0; s < steps; s += 1) {
      const t = s / steps;
      out.push([0, 1].map((k) => 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t
        + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t * t * t)));
    }
  }
  return [...out, points.at(-1)];
}
const molding = (points, width = 18) => line(smooth(points), width);

// les jambes du tailleur de pierre, serrées l'une contre l'autre sur le banc
const LEG = [[0, 13, 13], [0.5, 12, 12], [1, 10, 10]];

export function draw() {
  // le tailleur de pierre, de dos, la tête tournée vers sa colonne : l'avant-bras levé, en manche blanche, et la main
  // qui tient le maillet
  const forearm = member([[380, 566], [408, 510]], [[[0, 15, 15], [1, 12, 12]]], 1);
  const mallet = ellipse(440, 530, 17, 26, 8);
  // l'homme au plan, tête nue, la fraise au cou ; le moine encapuchonné, dont la cape passe devant lui
  const head = [
    blob([[562, 452], [588, 447], [606, 457], [613, 476], [611, 497], [600, 509], [582, 512], [567, 508], [560, 499],
      [556, 491], [549, 485], [555, 477], [556, 466]]),
    blob([[548, 514], [578, 508], [608, 512], [617, 526], [606, 538], [578, 542], [552, 537], [543, 526]]),
  ];
  const cloak = blob([[607, 466], [622, 452], [644, 448], [666, 456], [682, 476], [688, 506], [690, 560], [690, 700],
    [693, 800], [695, 902], [650, 903], [622, 884], [600, 853], [575, 818], [553, 784], [538, 746], [534, 694],
    [543, 642], [565, 600], [590, 562], [606, 534], [610, 506], [606, 486]]);
  // le plan, une grande feuille tenue par le haut, qui pend en s'enroulant devant la colonne
  const plan = blob([[580, 588], [548, 592], [512, 597], [482, 602], [474, 620], [474, 660], [478, 696], [492, 716],
    [508, 720], [520, 708], [524, 680], [532, 650], [552, 628], [582, 614]]);
  const floor = poly([[262, 903], [738, 903], [738, 930], [262, 930]]);
  return [
    // le sol
    floor,

    // la voûte, réduite à ses moulures : le grand arc, l'ogive de la rosace et son appui, les deux arcs des baies qui
    // retombent sur la colonne ; le mur de briques, les moulures doublées et la rose sculptée sous la rosace sont omis
    molding([[262, 372], [268, 318], [290, 250], [330, 188], [378, 140], [436, 100], [496, 75]]),
    molding([[496, 75], [556, 100], [614, 140], [662, 188], [702, 250], [732, 318], [738, 372]]),
    molding([[345, 330], [357, 292], [376, 252], [404, 208], [440, 163], [469, 137], [496, 118]], 16),
    molding([[496, 118], [523, 137], [552, 163], [586, 208], [614, 252], [634, 292], [648, 328]], 16),
    molding([[345, 330], [420, 340], [496, 343], [572, 340], [648, 328]], 16),
    molding([[262, 372], [290, 352], [318, 337], [345, 330], [375, 352], [408, 385], [440, 425], [465, 470], [480, 522]]),
    molding([[738, 372], [710, 352], [680, 337], [648, 328], [618, 352], [585, 385], [553, 425], [528, 470], [512, 522]]),
    // la colonne : le chapiteau, le fût, la base
    poly([[470, 514], [530, 514], [526, 560], [474, 560]]),
    poly([[474, 556], [512, 556], [512, 886], [474, 886]]),
    poly([[464, 880], [522, 880], [526, 904], [460, 904]]),

    // les trois deniers de la rosace, un en haut, deux en bas ; le petit cercle à croix entre ceux du bas est omis
    pentacle(492, 201, 37),
    pentacle(436, 270, 37),
    pentacle(552, 270, 37),

    // le banc vu de biais, deux pieds devant
    line([[258, 818], [466, 758]], 22),
    line([[270, 826], [270, 903]], 16),
    line([[318, 812], [318, 903]], 16),

    // le tailleur de pierre : les jambes et les bottes sur le banc, le pourpoint, la tête de profil
    member([[318, 688], [313, 770]], [LEG], -1),
    member([[352, 688], [355, 778]], [LEG], 1),
    blob([[300, 764], [326, 762], [332, 780], [330, 800], [302, 806], [294, 790]]),
    blob([[342, 772], [366, 770], [378, 788], [376, 806], [346, 810], [338, 794]]),
    blob([[322, 456], [304, 461], [292, 474], [290, 520], [292, 580], [287, 625], [281, 664], [277, 697], [310, 703],
      [345, 705], [378, 703], [405, 699], [400, 652], [395, 602], [396, 540], [393, 490], [384, 468], [362, 460],
      [344, 458]]),
    limb(334, 446, 14, 338, 466, 16),
    blob([[306, 412], [316, 398], [334, 391], [354, 398], [362, 412], [371, 424], [362, 430], [364, 438], [359, 447],
      [344, 453], [324, 452], [310, 444], [304, 428]]),
    halo(forearm),
    forearm,
    halo(mallet),
    mallet,
    blob([[396, 502], [410, 494], [424, 498], [428, 514], [420, 526], [404, 526], [394, 516]]),

    // l'homme au plan et le moine : la robe de l'un, ses sandales, la cape de l'autre détachée devant elle, la tête et
    // la fraise détachées du capuchon
    blob([[556, 538], [578, 532], [600, 540], [596, 600], [584, 700], [602, 820], [630, 900], [550, 902], [540, 820],
      [536, 700], [544, 620], [552, 570]]),
    blob([[552, 892], [590, 890], [622, 898], [626, 912], [586, 916], [552, 912]]),
    halo(cloak),
    // le sol reposé après la marge de la cape, pour que la cape et ses pieds y tiennent
    floor,
    cloak,
    blob([[628, 884], [660, 880], [672, 896], [668, 912], [630, 912]]),
    head.map(halo),
    head,
    // le plan, qui cache le milieu de la colonne, et la main qui le tient
    halo(plan),
    plan,
    blob([[554, 584], [570, 576], [588, 580], [592, 596], [580, 608], [562, 608], [552, 598]]),
  ];
}
