// Sept de Bâtons (Seven of Wands), d'après la carte de Pamela Colman Smith, 1909 : sur le haut d'une colline, le jeune homme en tunique tient son bâton en travers à deux mains contre les six bâtons qui montent d'en bas vers lui.
import { blob, circle, cut, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { wand } from '../suits.mjs';

// ce qui passe devant est détaché de ce qui est derrière par une marge de g / 2 tout autour
const halo = (shapes, g = 20) => [shapes].flat(Infinity)
  .map((s) => cut(s.stroke ? { ...s, width: s.width + g } : { ...s, grow: (s.grow ?? 0) + g }));

// une main fermée sur un bâton : un rectangle arrondi long de 2a le long du bâton (deg), épais de b vers le poignet et
// de c vers les jointures
function fist(x, y, deg, a, b, c) {
  const t = (deg * Math.PI) / 180;
  const at = ([u, v]) => [x + u * Math.cos(t) - v * Math.sin(t), y + u * Math.sin(t) + v * Math.cos(t)];
  return blob([[-a, -c * 0.6], [-a * 0.6, -c], [0, -c * 1.05], [a * 0.6, -c], [a, -c * 0.6], [a * 1.05, 0], [a, b * 0.6],
    [a * 0.6, b], [0, b * 1.05], [-a * 0.6, b], [-a, b * 0.6], [-a * 1.05, 0]].map(at));
}

// les membres : [t, dehors, dedans]
const UPPER_ARM = [[0, 21, 21], [0.5, 19, 19], [1, 17, 17]];
const FOREARM = [[0, 17, 17], [0.5, 15, 15], [1, 13, 13]];
const THIGH = [[0, 22, 22], [0.5, 19, 19], [1, 17, 17]];
const SHIN = [[0, 17, 17], [0.35, 17, 16], [1, 13, 13]];
const BOOT_SHIN = [[0, 17, 17], [0.4, 20, 20], [1, 18, 18]];

export function draw() {
  // le haut de la colline où il se tient, jusqu'au bas de la carte ; son bord passe sous ses semelles
  const hill = poly([[250, 860], [280, 852], [320, 848], [360, 850], [400, 844], [450, 838], [500, 840], [560, 846],
    [610, 848], [660, 852], [710, 856], [752, 862], [752, 928], [250, 928]]);

  // les jambes écartées : la droite (à gauche) tendue en arrière, le soulier pointé vers la gauche ; la gauche
  // (à droite) en avant, bottée, le pied tourné vers la droite (les deux chaussures dépareillées ne se lisent pas en
  // silhouette)
  const legs = [
    member([[388, 636], [352, 734], [324, 812]], [THIGH, SHIN], -1),
    blob([[306, 800], [334, 800], [346, 818], [342, 838], [318, 848], [292, 852], [268, 848], [264, 836], [282, 822]]),
    member([[520, 636], [556, 736], [588, 806]], [THIGH, BOOT_SHIN], 1),
    blob([[564, 788], [604, 790], [616, 808], [628, 822], [632, 840], [604, 848], [574, 846], [560, 830]]),
  ];
  // la tunique courte aux manches courtes, l'ourlet inégal au-dessus des genoux
  const tunic = blob([[492, 420], [462, 394], [440, 374], [420, 372], [408, 410], [408, 456], [404, 530], [384, 566],
    [370, 596], [364, 628], [368, 644], [400, 640], [430, 652], [462, 642], [492, 648], [522, 642], [552, 634],
    [556, 590], [560, 540], [566, 500], [596, 500], [606, 470], [594, 444], [566, 430], [548, 428]]);
  // le bras levé, plié au coude, qui tient le haut du bâton ; l'autre bras descend le long du bâton
  const raisedArm = member([[432, 392], [350, 386], [386, 306]], [UPPER_ARM, FOREARM], -1);
  const lowerArm = member([[582, 468], [610, 540], [632, 588]], [UPPER_ARM, FOREARM], 1);
  // la tête de profil vers la gauche, tournée vers ceux qui montent, les cheveux en broussaille
  const head = [
    blob([[540, 322], [556, 318], [572, 326], [588, 334], [596, 352], [600, 372], [594, 392], [580, 404], [572, 418],
      [570, 434], [538, 436], [538, 420], [532, 412], [524, 408], [526, 398], [520, 392], [516, 386], [510, 380],
      [518, 372], [520, 360], [520, 346], [526, 332]]),
    [[532, 328, 10], [549, 320, 10], [567, 320, 10], [583, 328, 10], [594, 343, 10], [598, 362, 10], [595, 381, 10],
      [585, 396, 9]].map(([x, y, r]) => circle(x, y, r)),
  ];

  // son bâton, de la main levée au poing qui le tient bas, en travers du corps ; les deux poings fermés dessus
  const his = wand(718, 706, 338, 207, 22, { leaves: 1, seed: 7 });
  const fists = [fist(396, 285, 52, 19, 22, 16), fist(645, 612, 52, 19, 20, 16)];

  // les six bâtons qui montent d'en bas, plantés devant la colline et devant ses jambes
  const attackers = [
    wand(241, 935, 304, 512, 22, { leaves: 1, seed: 1 }),
    wand(381, 935, 343, 588, 22, { leaves: 1, seed: 2 }),
    wand(456, 935, 436, 703, 22, { leaves: 1, seed: 3 }),
    wand(520, 935, 484, 726, 22, { leaves: 1, seed: 4 }),
    wand(648, 935, 582, 605, 22, { leaves: 1, seed: 5 }),
    wand(704, 935, 674, 683, 22, { leaves: 1, seed: 6 }),
  ];

  return [
    hill,
    legs,
    tunic,
    raisedArm,
    lowerArm,
    halo(head),
    head,
    halo(his, 28),
    his,
    halo(fists),
    fists,
    attackers.map((w) => [halo(w), w]),
  ];
}
