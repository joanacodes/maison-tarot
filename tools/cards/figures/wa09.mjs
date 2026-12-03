// Neuf de Bâtons (Nine of Wands), d'après la carte de Pamela Colman Smith, 1909 : l'homme à la tête bandée monte la garde, serré sur son bâton, devant la palissade des huit autres plantés en rang derrière lui.
import { blob, cut, ellipse, poly } from '../kit/silhouettes/lib.mjs';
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

// les jambes dans leurs chausses, de la hanche au genou puis à la cheville, la botte au revers évasé
const THIGH = [[0, 26, 26], [0.5, 24, 24], [1, 22, 22]];
const LEFT_SHIN = [[0, 22, 22], [0.15, 27, 27], [0.4, 23, 23], [1, 19, 19]];
const RIGHT_SHIN = [[0, 22, 22], [0.35, 21, 21], [0.5, 27, 27], [0.7, 22, 22], [1, 19, 19]];
const FOREARM = [[0, 15, 15], [0.5, 14, 14], [1, 13, 13]];

export function draw() {
  // la palissade : cinq bâtons à sa gauche, trois à sa droite, plantés au bord du dallage. Ils sont si serrés que
  // leurs feuilles toucheraient le voisin : seuls les plus libres en portent, et le voisin de devant rogne celles qui
  // le gêneraient
  const left = [
    wand(283, 792, 283, 150, 24, { leaves: 1, seed: 1 }),
    wand(328, 792, 328, 248, 24, { leaves: 0, seed: 2 }),
    wand(398, 792, 398, 205, 24, { leaves: 1, seed: 3 }),
    wand(442, 792, 442, 270, 22, { leaves: 0, seed: 4 }),
    wand(505, 792, 505, 148, 24, { leaves: 1, seed: 5 }),
  ];
  const right = [
    wand(724, 792, 724, 216, 20, { leaves: 1, seed: 9 }),
    wand(691, 792, 691, 222, 20, { leaves: 0, seed: 8 }),
    wand(657, 792, 657, 176, 20, { leaves: 0, seed: 7 }),
  ];
  // le dallage n'est dit que par ses deux bords : au fond, la ligne où la palissade est plantée ; devant, celle où il
  // pose les pieds et le bout de son bâton
  const back = poly([[257, 788], [743, 788], [743, 806], [257, 806]]);
  const front = poly([[257, 902], [743, 902], [743, 930], [257, 930]]);

  // l'homme, de face, la tête tournée vers la gauche : les jambes bottées, la tunique serrée à la taille, les manches
  // bouffantes aux épaules
  const legs = [
    member([[540, 676], [536, 750], [526, 866]], [THIGH, LEFT_SHIN], -1),
    blob([[506, 852], [546, 852], [552, 876], [548, 902], [516, 904], [488, 904], [482, 892], [496, 874]]),
    member([[624, 676], [626, 764], [630, 866]], [THIGH, RIGHT_SHIN], 1),
    blob([[610, 852], [650, 852], [660, 874], [668, 900], [640, 904], [610, 904], [604, 878]]),
  ];
  const body = blob([[560, 404], [532, 410], [506, 418], [486, 436], [476, 462], [480, 490], [494, 508], [508, 518],
    [508, 552], [500, 592], [496, 640], [494, 682], [532, 688], [582, 690], [630, 688], [672, 684], [668, 640],
    [666, 592], [664, 556], [668, 522], [690, 508], [702, 482], [700, 456], [688, 436], [662, 420], [592, 406]]);
  // la tête de profil vers la gauche, ceinte du bandage qui déborde un peu du crâne
  const head = [
    blob([[560, 404], [554, 394], [548, 384], [546, 376], [538, 368], [544, 360], [546, 348], [548, 336], [556, 318],
      [572, 304], [592, 302], [608, 312], [614, 330], [612, 352], [606, 374], [596, 392], [590, 408]]),
    ellipse(578, 328, 37, 13, -12),
  ];

  // son bâton, tenu droit devant lui, le bout posé entre ses bottes ; les deux mains serrées dessus, l'une à hauteur
  // de la tête, l'autre sous le menton, chacune au bout de son avant-bras croisé sur la poitrine
  const his = wand(545, 920, 632, 205, 22, { leaves: 0, seed: 6 });
  const arms = [
    member([[684, 470], [620, 368]], [FOREARM], 1),
    member([[508, 498], [612, 438]], [FOREARM], -1),
  ];
  const fists = [fist(617, 362, 97, 19, 18, 16), fist(612, 434, 97, 18, 18, 16)];

  return [
    left.map((w) => [halo(w, 28), w]),
    right.map((w) => [halo(w, 28), w]),
    back,
    halo([legs, body, head]),
    legs,
    body,
    head,
    halo(arms),
    arms,
    halo(his, 28),
    his,
    halo(fists),
    fists,
    front,
  ];
}
