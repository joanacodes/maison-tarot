// Reine de Pentacles (Queen of Pentacles), d'après la carte de Pamela Colman Smith, 1909 : la reine assise de trois quarts sur son trône de pierre sculpté, la tête penchée sur le grand denier qu'elle tient à deux mains sur ses genoux, le lièvre dans l'herbe.
import { blob, circle, cut, ellipse, line, poly } from '../kit/silhouettes/lib.mjs';
import { pentacle } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

export function draw() {
  // la reine et son voile, qui tombe de la couronne dans son dos jusqu'à terre
  const body = blob([[497, 250], [515, 272], [535, 312], [552, 360], [566, 410], [578, 460], [585, 510], [584, 545],
    [562, 575], [538, 600], [532, 650], [530, 700], [524, 760], [514, 798], [470, 802], [420, 798], [385, 796],
    [355, 794], [338, 782], [334, 750], [333, 700], [332, 650], [330, 600], [332, 560], [340, 540], [380, 520],
    [410, 440], [418, 405], [426, 382], [440, 368], [458, 358], [474, 352], [484, 334], [490, 300], [492, 270]]);
  const hands = [
    blob([[346, 508], [358, 506], [370, 516], [380, 532], [382, 548], [370, 556], [356, 550], [344, 534], [340, 518]]),
    blob([[492, 508], [470, 513], [444, 523], [420, 531], [418, 545], [438, 551], [466, 548], [488, 538], [498, 522]]),
  ];
  // la tête penchée de profil vers le denier, le nez et le menton baissés ; les cheveux sur la nuque
  const head = blob([[440, 272], [436, 282], [432, 292], [424, 304], [434, 310], [436, 318], [444, 326], [448, 334],
    [462, 340], [478, 342], [496, 336], [508, 320], [514, 298], [510, 278], [496, 264], [470, 260]]);
  // la couronne penchée avec elle : le bandeau et trois fleurons ronds ; le petit oiseau qui la surmonte est omis
  const crown = [
    poly([[410, 266], [492, 232], [500, 251], [424, 287]]),
    circle(416, 257, 10), circle(445, 245, 10), circle(473, 233, 10),
  ];
  return [
    // le trône de pierre, haut dossier au sommet arrondi qui descend jusqu'à terre : son cadre, et dedans le panneau
    // sculpté découpé d'un seul tenant ; les fruits, les têtes de bouc et les angelots du décor sont omis
    blob([[495, 240], [505, 212], [530, 193], [565, 183], [600, 181], [635, 185], [665, 198], [688, 220], [700, 248],
      [700, 800], [520, 800], [520, 600], [495, 560]], 0.7),
    cut(blob([[524, 548], [524, 264], [536, 232], [561, 214], [600, 207], [639, 214], [662, 232], [673, 264],
      [673, 548]], 0.7)),
    // l'herbe sous ses pieds ; la tonnelle de roses, les montagnes et la rivière du fond sont omises
    poly([[238, 792], [764, 792], [764, 934], [238, 934]]),

    // la reine assise, les genoux vers la gauche, la robe tombant sur ses pieds, le voile dans son dos, dont le bord
    // est fendu le long de la robe ; son bras gauche, fendu dans la robe, descend le long du corps puis vient sous le
    // denier
    halo(body),
    body,
    cut(line([[538, 396], [548, 432], [550, 458], [524, 478], [496, 496]], 14)),
    cut(line([[584, 496], [556, 510], [526, 524], [502, 532]], 14)),
    cut(line([[494, 566], [490, 640], [488, 720], [484, 790]], 14)),
    // la tête, d'un seul tenant avec le voile, et la couronne, qu'un jour sépare de la tête
    head,
    crown.map(halo),
    crown,

    // le grand denier posé sur ses genoux, puis les deux mains qui le tiennent par le bas
    halo(circle(409, 484, 58)),
    pentacle(409, 484, 58),
    hands.map(halo),
    hands,

    // le lièvre assis dans l'herbe, en bas à droite, découpé : le corps rond, la tête, les longues oreilles dressées
    cut(ellipse(708, 866, 34, 24, -10)),
    cut(circle(672, 846, 15)),
    cut(ellipse(664, 820, 7, 18, -20)),
    cut(ellipse(686, 818, 7, 18, 16)),
    cut(ellipse(728, 884, 20, 12, 0)),
  ];
}
