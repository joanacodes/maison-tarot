// Sept d’Épées (Seven of Swords), d'après la carte de Pamela Colman Smith, 1909 : l'homme au bonnet s'éloigne du camp sur la pointe des pieds en regardant derrière lui, cinq épées serrées dans les bras ; les deux autres restent plantées dans le sol derrière lui.
import { blob, circle, cut, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { sword } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

// une épée debout, repérée par le milieu de sa garde (gx, gy), la pointe en bas à `tip`
const standing = (gx, gy, tip, w) => sword(gx, gy - w * 4.525, gx, tip, w);

// les jambes : [t, dehors, dedans]
const THIGH = [[0, 22, 22], [0.5, 20, 19], [1, 17, 16]];
const SHIN = [[0, 16, 16], [0.4, 16, 14], [1, 12, 12]];

export function draw() {
  // les cinq épées emportées, la poignée en haut, les pointes réunies en bas à gauche sous les mains : deux à gauche
  // de la tête (la seconde passe derrière elle), trois en travers de la poitrine, la poignée au-dessus de l'épaule
  // droite ; de la plus lointaine à la plus proche
  const behindHead = sword(456, 260, 332, 650, 14);
  const carried = [
    sword(660, 266, 336, 640, 14),
    sword(670, 306, 346, 650, 14),
    sword(690, 340, 356, 660, 14),
    sword(420, 286, 318, 642, 14),
  ];

  // l'homme : le bonnet, la tête de profil tournée vers le camp, les boucles sur la nuque, la tunique ample, la
  // jambe d'avant pliée, celle d'arrière sur la pointe du pied, les bottes ; ses bras sont cachés par les épées
  const head = [
    poly([[488, 298], [491, 262], [497, 253], [544, 251], [551, 259], [554, 292], [540, 296], [512, 300]]),
    blob([[466, 298], [490, 288], [524, 290], [548, 298], [558, 310], [550, 320], [548, 330], [553, 338], [563, 351],
      [552, 357], [555, 364], [548, 370], [544, 378], [532, 390], [516, 396], [500, 396], [486, 388], [474, 370],
      [466, 346], [461, 322]]),
    [[472, 304], [466, 322], [466, 342], [470, 362], [480, 378]].map(([x, y]) => circle(x, y, 10)),
  ];
  const tunic = blob([[468, 406], [500, 396], [530, 398], [558, 408], [574, 430], [578, 470], [570, 520], [564, 580],
    [564, 640], [570, 690], [540, 698], [500, 696], [462, 690], [430, 674], [410, 650], [402, 615], [402, 580],
    [410, 552], [424, 520], [445, 470], [455, 430]]);
  const legs = [
    member([[448, 652], [360, 680], [336, 758]], [THIGH, SHIN], -1),
    blob([[318, 742], [354, 742], [352, 770], [330, 798], [300, 815], [272, 816], [270, 806], [292, 792], [312, 768]]),
    member([[474, 676], [536, 708], [566, 760]], [THIGH, SHIN], 1),
    blob([[550, 744], [578, 738], [592, 758], [598, 788], [596, 800], [582, 800], [564, 780], [550, 762]]),
  ];
  // la main gauche serre les lames devant, le pouce dessus ; la droite, plus haut, rejoint la manche et le corps
  const leftHand = blob([[326, 552], [336, 540], [352, 532], [366, 536], [372, 550], [368, 566], [352, 576], [334, 574],
    [324, 564]]);
  const rightHand = blob([[400, 548], [420, 534], [448, 532], [476, 536], [490, 548], [482, 564], [452, 572],
    [424, 576], [404, 568]]);

  return [
    // les deux épées restées plantées à droite, devant les tentes du camp (omises)
    standing(634, 492, 800, 14),
    standing(696, 446, 800, 14),

    // le sol, une bande plate
    poly([[250, 798], [750, 798], [750, 846], [250, 846]]),

    legs.map(halo),
    legs,
    tunic,
    behindHead,
    head.flat().map(halo),
    head,

    // les épées portées : une marge les détache du corps ; entre elles, seule la poignée de chacune est détachée de
    // celles qu'elle croise, les lames se rejoignent dans les mains
    carried.map((s) => s.map(halo)),
    carried.map((s) => [s.slice(0, 3).map(halo), s]),
    rightHand,
    halo(leftHand),
    leftHand,
  ];
}
