// Dix de Bâtons (Ten of Wands), d'après la carte de Pamela Colman Smith, 1909 : l'homme courbé sous la charge marche vers la droite, les dix bâtons serrés en fagot dans ses bras, la tête enfouie entre eux, leurs bouts écartés en éventail au-dessus de lui.
import { blob, cut, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { wand } from '../suits.mjs';

// ce qui passe devant est détaché de ce qui est derrière par une marge de g / 2 tout autour
const halo = (shapes, g = 20) => [shapes].flat(Infinity)
  .map((s) => cut(s.stroke ? { ...s, width: s.width + g } : { ...s, grow: (s.grow ?? 0) + g }));

// les jambes en chausses : la jambe d'appui, derrière, tendue vers la gauche ; l'autre, devant, posée droite
const BACK_THIGH = [[0, 23, 23], [0.5, 21, 21], [1, 18, 18]];
const BACK_SHIN = [[0, 18, 18], [0.3, 19, 17], [1, 13, 13]];
const FRONT_THIGH = [[0, 22, 22], [0.5, 21, 21], [1, 18, 18]];
const FRONT_SHIN = [[0, 18, 18], [0.35, 18, 17], [1, 14, 14]];

export function draw() {
  // les dix bâtons, du bout bas (dans le fagot) au bout haut (en éventail) ; leurs têtes un peu plus écartées que sur
  // la carte, où certaines se touchent, pour qu'on les compte. Ils se croisent dans ses bras et s'y fondent en un seul
  // fagot, d'où leurs pieds ressortent en dessous. Serrés comme ils le sont, leurs feuilles se toucheraient : ils
  // restent nus
  const staves = [
    [636, 787, 315, 168], [617, 695, 355, 168], [636, 785, 397, 163], [598, 772, 455, 160], [574, 798, 499, 138],
    [563, 800, 542, 151], [553, 826, 584, 151], [527, 780, 633, 135], [490, 792, 693, 129], [477, 758, 726, 182],
  ].map(([x1, y1, x2, y2], i) => wand(x1, y1, x2, y2, 19, { leaves: 0, seed: i + 1 }));

  // le sol
  const ground = poly([[257, 846], [743, 846], [743, 888], [257, 888]]);

  // l'homme, vu de dos, courbé en avant : la jambe de derrière tendue, le talon levé ; la jambe de devant
  const legs = [
    member([[378, 630], [326, 748], [302, 806]], [BACK_THIGH, BACK_SHIN], -1),
    blob([[290, 796], [314, 804], [330, 828], [348, 852], [358, 870], [344, 878], [318, 866], [292, 848], [270, 832],
      [266, 816], [276, 802]]),
    member([[414, 630], [410, 732], [404, 796]], [FRONT_THIGH, FRONT_SHIN], 1),
    blob([[388, 786], [416, 786], [432, 800], [454, 804], [468, 814], [462, 830], [432, 840], [408, 848], [390, 846],
      [386, 820]]),
  ];
  // la tunique : la jupe évasée vers la gauche sous la ceinture, le dos rond, la tête baissée entre les bâtons, la
  // manche bouffante posée sur le fagot ; l'avant-bras en descend, la main fermée sur le fagot
  const body = blob([[400, 505], [404, 478], [420, 455], [446, 436], [478, 426], [504, 418], [512, 396], [532, 380],
    [558, 378], [578, 390], [584, 412], [574, 436], [600, 448], [632, 456], [650, 482], [642, 506], [612, 516],
    [604, 540], [608, 566], [604, 590], [586, 602], [564, 598], [556, 580], [560, 560], [548, 548], [520, 538],
    [500, 540], [498, 580], [496, 626], [486, 662], [452, 668], [416, 656], [378, 646], [338, 644], [306, 616],
    [326, 586], [356, 556], [384, 528]]);

  return [
    staves,
    halo([legs, body]),
    legs,
    body,
    // le sol, posé après lui pour que ses pieds y tiennent
    ground,
  ];
}
