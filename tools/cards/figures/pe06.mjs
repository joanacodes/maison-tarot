// Six de Pentacles (Six of Pentacles), d'après la carte de Pamela Colman Smith, 1909 : le marchand debout, la balance à
// la main gauche, fait de la droite l'aumône au mendiant agenouillé de ce côté ; un second mendiant attend à genoux de
// l'autre ; six deniers au-dessus d'eux, trois en haut, deux de part et d'autre de sa tête, un plus bas à gauche.
import { blob, cut, line, poly } from '../kit/silhouettes/lib.mjs';
import { pentacle } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle : 14 points, le plus petit jour qui survive aux dessins
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 28 } : { ...s, grow: 28 });

// un plateau de la balance pendu à (x, y) : les deux cordes en V et la coupelle, le bord droit en haut
function pan(x, y, w, drop) {
  const bowl = Array.from({ length: 13 }, (_, i) => {
    const t = (Math.PI * i) / 12;
    return [x + (w / 2) * Math.cos(t), y + drop + 15 * Math.sin(t)];
  });
  return [line([[x - w / 2 + 6, y + drop], [x, y], [x + w / 2 - 6, y + drop]], 11), poly(bowl)];
}

export function draw() {
  // la balance pend de la main : la poignée, le fléau à peine penché, un plateau à chaque bout
  const scales = [
    line([[681, 412], [681, 452]], 12),
    line([[640, 455], [722, 447]], 12),
    pan(640, 455, 48, 72),
    pan(722, 447, 48, 72),
  ];

  // le mendiant de gauche, à genoux, la tête levée vers la main qui donne, les deux mains ouvertes l'une sous l'autre
  const leftBeggar = [
    blob([[318, 562], [337, 555], [355, 559], [361, 570], [364, 580], [374, 591], [366, 597], [368, 605], [362, 616],
      [352, 620], [352, 632], [330, 634], [312, 624], [303, 612], [300, 596], [304, 578]]),
    blob([[314, 624], [296, 634], [276, 654], [264, 690], [259, 740], [257, 800], [259, 860], [262, 905], [330, 909],
      [398, 905], [396, 866], [389, 826], [382, 786], [378, 746], [377, 712], [377, 688], [370, 664], [360, 644],
      [350, 630]]),
    blob([[372, 674], [390, 672], [398, 660], [408, 662], [410, 674], [426, 678], [440, 684], [436, 694], [410, 696],
      [388, 696], [372, 692]]),
    blob([[372, 710], [396, 710], [420, 712], [440, 716], [438, 726], [412, 730], [390, 730], [372, 726]]),
  ];

  // le mendiant de droite, à genoux de dos, la tête levée vers le marchand, la main tendue vers sa botte
  const rightBeggar = [
    blob([[660, 571], [684, 576], [700, 594], [702, 612], [694, 628], [676, 636], [650, 640], [630, 634], [622, 630],
      [616, 620], [617, 614], [606, 608], [617, 598], [625, 586], [640, 575]]),
    blob([[640, 634], [612, 646], [592, 664], [580, 690], [574, 724], [571, 764], [572, 812], [574, 846], [582, 874],
      [604, 892], [640, 912], [690, 926], [742, 930], [742, 692], [726, 664], [704, 646], [674, 632]]),
    blob([[584, 748], [560, 744], [534, 746], [512, 751], [500, 760], [506, 768], [530, 772], [552, 778], [582, 786]]),
  ];

  return [
    // les six deniers
    [[319, 158], [500, 158], [680, 158], [320, 294], [683, 290], [319, 423]].map(([x, y]) => pentacle(x, y, 49)),

    // le marchand : le grand manteau ouvert sur la tunique, la manche droite pendante, le bras gauche levé à hauteur
    // d'épaule ; la tunique rayée, les franges et la manche qui pend sous le bras levé sont omises
    blob([[466, 372], [458, 386], [450, 404], [444, 432], [438, 466], [432, 500], [426, 540], [424, 600], [428, 640],
      [444, 660], [444, 700], [446, 726], [480, 731], [520, 735], [560, 732], [600, 728], [613, 718], [614, 680],
      [610, 630], [604, 580], [601, 520], [604, 470], [610, 432], [632, 424], [656, 420], [656, 392], [636, 378],
      [614, 362], [590, 350], [560, 340], [530, 344], [500, 356], [480, 368]]),
    // le poing qui tient la poignée de la balance
    blob([[660, 384], [672, 372], [690, 372], [702, 384], [704, 402], [698, 418], [684, 426], [666, 424], [656, 412]]),
    // la tête penchée de profil vers le mendiant, sous le chaperon roulé dont le nœud se dresse sur le haut
    blob([[462, 318], [452, 310], [448, 298], [452, 286], [462, 275], [468, 266], [474, 258], [484, 254], [494, 258],
      [504, 266], [522, 272], [536, 283], [543, 302], [546, 320], [550, 334], [556, 346], [530, 350], [508, 340],
      [486, 326]]),
    blob([[470, 318], [466, 328], [464, 337], [452, 351], [462, 354], [466, 358], [468, 362], [478, 370], [496, 370],
      [520, 360], [528, 342], [505, 322]]),
    // l'avant-bras droit tendu vers le bas et la main qui laisse tomber les pièces (les pièces, trop petites, sont omises)
    line([[438, 470], [416, 524]], 26),
    blob([[402, 528], [418, 524], [428, 534], [422, 550], [410, 564], [394, 576], [378, 580], [370, 574], [380, 562],
      [392, 546]]),
    // les chausses sous le manteau et la botte, le pied pointé vers la gauche
    blob([[492, 728], [540, 728], [544, 760], [544, 800], [546, 846], [550, 868], [462, 868], [464, 858], [484, 850],
      [500, 842], [500, 800], [496, 760]]),

    // la balance, détachée du manteau
    scales.flat().map(halo),
    scales,
    // les deux mendiants devant lui
    leftBeggar.map(halo),
    leftBeggar,
    rightBeggar.map(halo),
    rightBeggar,

    // le sol, où tous trois se tiennent
    poly([[258, 866], [742, 866], [742, 930], [258, 930]]),
  ];
}
