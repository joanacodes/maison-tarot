// Cinq de Bâtons (Five of Wands), d'après la carte de Pamela Colman Smith, 1909 : cinq jeunes gens se battent par jeu
// sur un terrain bosselé, chacun brandissant son bâton ; les bâtons se croisent au-dessus de leurs têtes.
import { blob, circle, cut, limb, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { wand } from '../suits.mjs';

// la marge qui détache une forme (ou une liste de formes) de ce qui est derrière elle
const halo = (s) => (Array.isArray(s) ? s.map(halo) : cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 }));

// les jambes en chausses : [t, dehors, dedans], de la hanche au genou puis à la cheville
const THIGH = [[0, 14, 14], [0.5, 13, 12], [1, 11, 11]];
const SHIN = [[0, 11, 11], [0.35, 12, 11], [0.75, 9, 9], [1, 8, 8]];
const leg = (hip, knee, ankle, out) => member([hip, knee, ankle], [THIGH, SHIN], out);

export function draw() {
  // les cinq bâtons, de la gauche : celui du jeune homme de gauche, celui que le barbu tient en travers et qui passe
  // derrière les têtes, celui qui descend du haut entre les jambes, la grande diagonale du jeune homme au chapeau,
  // celui de droite ; leurs feuilles ne sont gardées que là où elles tombent dans le ciel
  const w1 = wand(402, 557, 326, 129, 22, { leaves: 2, seed: 1 });
  const w2 = wand(340, 450, 677, 305, 22, { leaves: 0, seed: 2 });
  const w3 = wand(455, 682, 631, 194, 22, { leaves: 1, seed: 3 });
  const w4 = wand(394, 620, 728, 272, 22, { leaves: 0, seed: 4 });
  const w5 = wand(727, 645, 671, 149, 22, { leaves: 2, seed: 5 });

  // le barbu, au fond au milieu, la tête levée de profil vers la gauche, la grande barbe ; ses bras levés vers ses deux
  // bâtons sont à part, sans marge, pour que ses mains tiennent le bois sans l'entailler
  const bearded = [
    blob([[452, 384], [462, 374], [478, 370], [494, 376], [501, 390], [500, 408], [494, 420], [478, 426], [462, 422],
      [455, 414], [449, 410], [450, 402], [444, 398], [448, 392]]),
    blob([[452, 414], [470, 424], [492, 420], [506, 440], [508, 470], [500, 495], [478, 500], [458, 486], [448, 460],
      [446, 432]]),
    blob([[490, 446], [530, 448], [548, 478], [550, 540], [548, 600], [542, 624], [500, 626], [482, 600], [480, 540],
      [484, 480]]),
    leg([505, 620], [502, 680], [500, 730], -1),
    blob([[488, 724], [512, 722], [522, 740], [522, 760], [500, 765], [486, 760]]),
    limb(522, 622, 12, 516, 728, 10),
  ];
  const beardedArms = [limb(495, 446, 12, 518, 392, 10), limb(530, 458, 12, 552, 418, 10)];
  // l'homme de droite, au fond, en pourpoint, la tête levée : un bras tendu vers le bâton du milieu (posé sans marge,
  // comme ceux du barbu), l'autre levé sur le sien ; une jambe vers la gauche derrière le jeune homme à pois, l'autre
  // vers la droite
  const right = [
    blob([[598, 410], [606, 400], [622, 396], [638, 402], [645, 418], [642, 436], [634, 448], [618, 454], [604, 448],
      [598, 432]]),
    limb(618, 450, 10, 624, 466, 12),
    limb(672, 464, 14, 712, 424, 11),
    blob([[604, 458], [640, 452], [672, 458], [696, 474], [700, 520], [698, 580], [702, 636], [666, 640], [640, 630],
      [622, 580], [610, 520]]),
    leg([682, 632], [691, 700], [702, 732], 1),
    blob([[692, 728], [706, 728], [720, 738], [732, 748], [716, 754], [696, 754], [690, 744]]),
    leg([648, 634], [620, 702], [584, 758], -1),
    blob([[574, 754], [590, 754], [592, 770], [580, 782], [556, 782], [541, 778], [552, 768]]),
  ];
  const rightArm = limb(600, 470, 16, 552, 440, 11);
  // le jeune homme de gauche, de trois quarts dos, la tête de profil vers la droite : un bras levé sur son bâton,
  // l'autre replié contre le flanc, la jupe plissée, une jambe tendue en arrière, l'autre qui s'avance derrière le
  // jeune homme au chapeau
  const left = [
    blob([[289, 426], [297, 424], [308, 427], [316, 434], [319, 444], [324, 453], [319, 459], [319, 467], [311, 475],
      [300, 479], [287, 476], [278, 468], [273, 454], [276, 438]]),
    limb(302, 474, 9, 306, 492, 12),
    blob([[289, 485], [306, 484], [322, 484], [336, 490], [350, 506], [355, 537], [350, 564], [344, 576], [287, 579],
      [281, 569], [270, 553], [263, 532], [270, 510], [280, 495]]),
    blob([[324, 494], [334, 470], [342, 444], [352, 422], [366, 410], [378, 424], [372, 442], [362, 472], [352, 506],
      [338, 502]]),
    blob([[287, 576], [345, 572], [371, 590], [381, 606], [376, 616], [355, 624], [329, 629], [302, 632], [281, 627],
      [273, 616], [278, 592]]),
    leg([302, 628], [288, 684], [279, 737], -1),
    blob([[270, 735], [292, 733], [305, 760], [306, 778], [290, 783], [262, 781], [258, 773], [270, 766]]),
    limb(355, 618, 14, 398, 655, 12),
  ];
  // le jeune homme au chapeau, penché vers la droite, qui pousse la grande diagonale de ses deux mains, une jambe
  // fendue en arrière
  const hat = [
    blob([[392, 434], [400, 425], [410, 416], [430, 412], [452, 413], [466, 420], [470, 430], [466, 440], [440, 440],
      [415, 438]]),
    blob([[412, 438], [440, 440], [444, 450], [449, 457], [442, 462], [441, 470], [432, 477], [420, 476], [410, 466],
      [407, 450]]),
    blob([[397, 476], [430, 474], [470, 476], [486, 486], [506, 500], [508, 518], [486, 526], [486, 580], [490, 618],
      [470, 627], [430, 627], [392, 620], [386, 570], [386, 525], [390, 490]]),
    leg([446, 622], [412, 676], [395, 725], -1),
    blob([[384, 722], [408, 720], [414, 745], [412, 770], [395, 772], [375, 771], [372, 760], [384, 748]]),
    leg([466, 622], [455, 678], [440, 728], 1),
    blob([[430, 724], [448, 724], [460, 736], [466, 748], [452, 756], [425, 756], [420, 744]]),
  ];
  // le jeune homme au premier plan, de dos, en tunique à pois (les pois sont omis) : le poing gauche en garde, le
  // bras droit levé vers le bâton de droite, les jambes écartées
  const front = [
    blob([[584, 506], [588, 490], [602, 482], [618, 484], [628, 496], [628, 512], [620, 526], [604, 530], [590, 524]]),
    limb(605, 522, 11, 603, 538, 13),
    blob([[556, 542], [575, 532], [600, 528], [628, 530], [645, 538], [652, 560], [650, 600], [646, 630], [652, 660],
      [654, 684], [600, 688], [546, 684], [544, 655], [548, 630], [546, 600], [550, 560]]),
    blob([[553, 540], [538, 550], [530, 566], [536, 584], [556, 588], [566, 572], [566, 552]]),
    limb(642, 548, 14, 692, 494, 11),
    leg([570, 672], [542, 740], [514, 800], -1),
    blob([[504, 796], [520, 796], [522, 812], [510, 822], [484, 822], [468, 818], [478, 808]]),
    leg([628, 672], [645, 736], [652, 794], 1),
    blob([[640, 790], [656, 790], [668, 802], [682, 814], [666, 822], [644, 822], [638, 810]]),
  ];
  // les mains qui serrent les bâtons, posées en dernier
  const hands = [[368, 422, 12], [500, 510, 12], [520, 386, 11], [552, 412, 11], [712, 420, 11], [546, 438, 11],
    [697, 490, 11]].map(([x, y, r]) => circle(x, y, r));
  return [
    // le terrain bosselé où ils se battent
    poly([[257, 928], [257, 738], [272, 726], [290, 714], [312, 706], [330, 703], [352, 697], [372, 701], [398, 705],
      [430, 702], [462, 706], [500, 709], [530, 704], [560, 707], [596, 702], [630, 705], [660, 709], [690, 703],
      [718, 708], [743, 716], [743, 928]]),
    // d'arrière en avant : le bâton du milieu, le bâton en travers (passé devant lui, alors qu'il passe derrière sur la
    // carte, pour qu'il se lise d'un seul tenant), le barbu, l'homme de droite, le jeune homme de gauche, le jeune
    // homme au chapeau, la grande diagonale, le jeune homme à pois, le bâton de droite, celui de gauche
    w3,
    halo(w2), w2,
    halo(bearded), bearded, beardedArms,
    halo(right), right, rightArm,
    halo(left), left,
    halo(hat), hat,
    halo(w4), w4,
    halo(front), front,
    halo(w5), w5,
    halo(w1), w1,
    hands,
  ];
}
