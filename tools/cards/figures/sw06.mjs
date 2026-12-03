// Six d’Épées (Six of Swords), d'après la carte de Pamela Colman Smith, 1909 : le passeur debout à l'arrière de la barque la pousse à la perche vers l'autre rive ; devant lui, la femme encapuchonnée et l'enfant blotti contre elle ; les six épées plantées debout dans la barque.
import { blob, cut, line, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { sword } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

// la perche, une seule droite de la main levée jusque dans l'eau
const POLE_FROM = [365, 160];
const POLE_TO = [551, 930];
const poleAt = (y) => [POLE_FROM[0] + ((POLE_TO[0] - POLE_FROM[0]) * (y - POLE_FROM[1])) / (POLE_TO[1] - POLE_FROM[1]), y];

// une épée debout, repérée par le milieu de sa garde (gx, gy), la pointe en bas à `tip`
const standing = (gx, gy, tip, w) => sword(gx, gy - w * 4.525, gx, tip, w);

// une vague : une sinusoïde lisse de x0 à x1
const wave = (x0, x1, y, amp, period, rise) => line(Array.from({ length: 25 }, (_, i) => {
  const x = x0 + ((x1 - x0) * i) / 24;
  return [x, y - rise * ((x - x0) / (x1 - x0)) + amp * Math.sin(((x - x0) / period) * 2 * Math.PI)];
}), 13);

// les membres du passeur : [t, dehors, dedans]
const UPPER_ARM = [[0, 18, 17], [0.5, 17, 16], [1, 15, 15]];
const FOREARM = [[0, 15, 14], [0.6, 13, 13], [1, 12, 12]];
const THIGH = [[0, 18, 18], [0.6, 16, 16], [1, 14, 14]];
const BOOT = [[0, 19, 19], [0.25, 18, 17], [0.7, 15, 14], [1, 14, 13]];

export function draw() {
  // les six épées, de la plus lointaine à la plus proche : les quatre du fond à droite, serrées, la plus haute derrière
  // les autres, puis les deux de devant ; une marge détache chacune de celles qu'elle croise
  const back = [standing(694, 362, 740, 14), standing(728, 394, 735, 14), standing(664, 388, 750, 14),
    standing(634, 414, 760, 14)];
  const front = [standing(572, 440, 790, 14), standing(510, 466, 790, 14)];

  // la barque vue de trois quarts arrière : le plat-bord du fond, la proue qui se relève à droite, le flanc proche
  // dont le bord est fendu dans la barque pleine
  const boat = poly([[246, 806], [520, 728], [745, 656], [800, 632], [808, 650], [798, 700], [770, 760], [730, 800],
    [660, 840], [560, 885], [420, 925], [262, 948]]);
  const gunwale = line([[246, 885], [420, 842], [560, 808], [690, 766], [770, 720], [802, 676]], 14);

  // le passeur, de dos : la jambe droite tendue en arrière, la gauche pliée devant, en bottes ; la tunique serrée à la
  // ceinture, la jupe à plis ; le bras droit levé tient la perche en haut, le gauche la tient en bas
  const legs = [
    member([[356, 676], [344, 748], [314, 848]], [THIGH, BOOT], -1),
    blob([[298, 836], [328, 846], [330, 864], [308, 876], [284, 878], [278, 866]]),
    member([[388, 676], [384, 750], [378, 798]], [THIGH, BOOT], 1),
    blob([[362, 788], [392, 792], [412, 806], [410, 820], [382, 822], [360, 812]]),
  ];
  const torso = [
    blob([[346, 436], [372, 424], [402, 422], [430, 431], [454, 446], [472, 466], [480, 490], [470, 512], [440, 524],
      [418, 532], [404, 548], [400, 566], [342, 566], [340, 520], [340, 470]]),
    blob([[340, 560], [402, 560], [408, 592], [412, 626], [416, 676], [384, 684], [350, 684], [306, 678], [310, 640],
      [320, 600], [330, 574]]),
  ];
  const raisedArm = member([[358, 446], [364, 352], [380, 276]], [UPPER_ARM, FOREARM], -1);
  const lowerArm = member([[456, 482], [448, 572], [474, 634]], [UPPER_ARM, FOREARM], 1);
  const head = blob([[400, 398], [404, 380], [418, 368], [436, 366], [452, 372], [464, 386], [466, 404], [458, 420],
    [442, 432], [422, 432], [406, 420]]);
  const upperHand = blob([[374, 252], [386, 242], [400, 246], [406, 260], [402, 276], [388, 282], [376, 274]]);
  const lowerHand = blob([[466, 630], [484, 624], [502, 632], [508, 648], [500, 664], [482, 666], [468, 654]]);

  // la femme assise, encapuchonnée de la tête aux pieds, et l'enfant blotti contre elle, la tête baissée
  const woman = blob([[574, 590], [594, 594], [607, 608], [613, 632], [614, 660], [612, 684], [616, 698], [638, 712],
    [654, 740], [662, 780], [658, 814], [600, 822], [540, 826], [508, 822], [504, 780], [504, 730], [510, 700],
    [522, 684], [536, 672], [540, 656], [540, 636], [550, 612], [560, 598]]);
  const child = blob([[446, 674], [458, 668], [470, 672], [476, 684], [474, 698], [478, 706], [488, 716], [494, 740],
    [500, 790], [496, 820], [470, 830], [444, 828], [432, 808], [430, 770], [432, 734], [438, 712], [440, 698],
    [440, 686]]);

  const lowerPole = line([poleAt(660), POLE_TO], 18);

  return [
    back[0],
    back.slice(1).map((s) => [s.map(halo), s]),
    front,

    boat,
    cut(gunwale),

    // la perche entière, derrière le passeur : elle passe derrière la tête et le long du bras gauche
    line([POLE_FROM, POLE_TO], 18),
    halo(head),
    legs.map(halo),
    legs,
    torso,
    raisedArm,
    lowerArm,
    head,
    upperHand,

    // la femme et l'enfant, détachés des épées qui se dressent derrière eux
    halo(child),
    child,
    halo(woman),
    woman,

    // le bas de la perche passe devant l'enfant, la femme et le flanc de la barque, jusqu'à l'eau ; la main la serre
    halo(lowerPole),
    lowerPole,
    halo(lowerHand),
    lowerHand,

    // l'eau agitée sous la proue, à droite ; l'eau calme et la rive lointaine sont omises
    wave(596, 800, 900, 7, 52, 34),
    wave(628, 810, 930, 7, 52, 30),
  ];
}
