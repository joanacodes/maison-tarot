// Trois de Bâtons (Three of Wands), d'après la carte de Pamela Colman Smith, 1909 : l'homme vu de dos au sommet de la
// falaise, en longue robe et manteau, regarde la mer ; il tient d'une main le bâton de droite, les deux autres sont
// plantés près de lui.
import { blob, cut, poly } from '../kit/silhouettes/lib.mjs';
import { wand } from '../suits.mjs';

// la marge qui détache une forme (ou une liste de formes) de ce qui est derrière elle
const halo = (s) => (Array.isArray(s) ? s.map(halo) : cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 }));

export function draw() {
  const middle = wand(603, 902, 609, 246, 22, { leaves: 1, seed: 3 });
  return [
    // l'homme de dos : la tête ronde sur la nuque, les épaules larges, la robe qui tombe droit jusqu'aux pieds ; le
    // bandeau dans les cheveux et les motifs de la robe sont omis
    blob([[468, 346], [488, 352], [499, 368], [500, 386], [492, 399], [478, 406], [460, 406], [445, 399], [437, 386],
      [440, 366], [450, 352]]),
    blob([[457, 398], [477, 398], [482, 412], [510, 416], [540, 420], [562, 426], [578, 437], [576, 470], [568, 492],
      [566, 540], [565, 600], [565, 680], [562, 722], [550, 728], [548, 790], [547, 834], [520, 838], [520, 852],
      [488, 852], [486, 838], [466, 838], [466, 852], [428, 852], [430, 836], [400, 834], [377, 832], [377, 760],
      [377, 680], [377, 600], [377, 540], [378, 496], [382, 466], [390, 446], [404, 431], [424, 421], [450, 413]]),
    // le bras tendu vers le bâton de droite, qui passe derrière celui du milieu
    blob([[566, 438], [600, 443], [632, 448], [662, 450], [664, 478], [630, 480], [596, 483], [570, 492]]),
    halo(middle),

    // le sommet rocheux de la falaise ; la mer, ses navires et les collines du fond sont omis
    poly([[257, 928], [257, 893], [280, 884], [310, 873], [345, 862], [380, 853], [420, 848], [470, 845], [520, 846],
      [570, 848], [620, 846], [670, 848], [710, 853], [743, 860], [743, 928]]),

    // les trois bâtons plantés, celui de droite dans la main de l'homme ; ceux du milieu et de droite n'ont que leurs
    // feuilles du haut, comme sur la carte, au-dessus du bras et de la main
    wand(342, 878, 342, 200, 22, { leaves: 2, seed: 1 }),
    middle,
    wand(670, 862, 677, 206, 22, { leaves: 1, seed: 5 }),
    blob([[658, 430], [672, 426], [688, 430], [694, 446], [692, 468], [684, 480], [666, 480], [656, 470]]),
  ];
}
