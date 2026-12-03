// Dix d’Épées (Ten of Swords), d'après la carte de Pamela Colman Smith, 1909 : l'homme étendu face contre terre au bord de l'eau, sous le ciel noir, dix épées plantées dans le dos, le manteau rouge jeté sur les jambes, le bras tendu sur le sol.
import { blob, cut, line, poly } from '../kit/silhouettes/lib.mjs';
import { sword } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

// une épée plantée, repérée par le milieu de sa garde (gx, gy) et le point où la lame entre dans le corps (bx, by) ;
// la pointe se perd dans le corps
const W = 14;
function planted(gx, gy, bx, by) {
  const len = Math.hypot(bx - gx, by - gy);
  const [ux, uy] = [(bx - gx) / len, (by - gy) / len];
  const g = W * 4.525;
  return sword(gx - g * ux, gy - g * uy, bx + 24 * ux, by + 24 * uy, W);
}

export function draw() {
  // les dix épées, un peu en éventail : à gauche trois paires serrées, dans chacune la garde de devant passe sur la
  // lame de derrière ; au milieu la plus haute, seule ; à droite une paire et la dernière, la plus penchée. Les
  // paires sont assez écartées l'une de l'autre pour que les gardes ne se touchent pas
  const back = [
    planted(322, 383, 357, 746),
    planted(414, 331, 426, 746),
    planted(508, 331, 493, 746),
    planted(571, 305, 548, 746),
    planted(664, 319, 638, 746),
    planted(723, 383, 670, 744),
  ];
  const front = [
    planted(292, 409, 326, 746),
    planted(384, 357, 393, 746),
    planted(480, 357, 460, 746),
    planted(627, 418, 594, 744),
  ];

  // l'homme couché : le manteau rouge étalé à gauche, le dos où entrent les lames, la tête aux cheveux bouclés à
  // droite, posée sur le côté ; le bras tendu en avant sur le sol, la manche bouffante, la main ouverte (le geste des
  // doigts est trop petit pour rester)
  const body = blob([[262, 800], [280, 772], [320, 756], [380, 748], [450, 743], [550, 745], [618, 752], [640, 760],
    [652, 752], [670, 742], [692, 744], [710, 760], [716, 786], [708, 808], [690, 818], [660, 820], [620, 832],
    [560, 852], [480, 866], [400, 874], [330, 880], [270, 882], [256, 860], [256, 826]]);
  const arm = blob([[644, 818], [620, 802], [590, 800], [560, 812], [530, 828], [496, 840], [456, 842], [424, 840],
    [402, 846], [398, 858], [416, 866], [456, 868], [500, 868], [546, 866], [590, 862], [624, 850], [642, 836]]);

  return [
    back,
    front.map((s) => [s.map(halo), s]),
    body,
    // le cou, fendu entre la tête et les épaules
    cut(line([[646, 768], [651, 784], [653, 800], [652, 816]], 14)),
    halo(arm),
    // le sol, une bande plate ; la mer, la rive lointaine et l'aube sont omises
    poly([[236, 878], [764, 878], [764, 926], [236, 926]]),
    arm,
  ];
}
