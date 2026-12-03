// Six de Coupes (Six of Cups), d'après la carte de Pamela Colman Smith, 1909 : dans la cour d'un vieux bourg, le garçon
// encapuchonné se penche vers la fillette et lui tend une coupe pleine de fleurs ; une autre sur le socle au blason, quatre
// devant eux.
import { blob, circle, cut, line, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { cup } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (shapes) => [shapes].flat(Infinity).map((s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 }));

// une fleur blanche à cinq pointes, comme une étoile
function flower(x, y, r, deg = 0) {
  return poly(Array.from({ length: 10 }, (_, i) => {
    const a = ((-90 + deg + i * 36) * Math.PI) / 180;
    const k = i % 2 ? r * 0.5 : r;
    return [x + k * Math.cos(a), y + k * Math.sin(a)];
  }));
}

// une coupe fleurie, h de haut, le milieu du bord en (x, y) : au-dessus du bord, un dôme de feuilles en lobes qui
// déborde un peu, et la fleur étoilée posée dessus en (x + dx, y + dy), détachée des feuilles par un jour
function flowered(x, y, h, dx, dy = -30) {
  const w = h * 0.64;
  const leaves = [
    blob([[x - w * 0.52, y + 4], [x - w * 0.5, y - 10], [x - w * 0.3, y - 24], [x, y - 30], [x + w * 0.3, y - 24],
      [x + w * 0.5, y - 10], [x + w * 0.52, y + 4]]),
    [[-0.44, -12], [-0.22, -26], [0, -32], [0.22, -26], [0.44, -12]].map(([k, v]) => circle(x + k * w, y + v, 13)),
  ];
  const star = flower(x + dx, y + dy, 20, 6);
  return [cup(x, y, h), leaves, halo(star), star];
}

// les membres : [t, dehors, dedans]
const THIGH = [[0, 19, 19], [0.5, 17, 17], [1, 14, 14]];
const SHIN = [[0, 14, 14], [0.35, 15, 13], [1, 10, 10]];
const ARM = [[0, 16, 16], [1, 14, 14]];
const FOREARM = [[0, 14, 14], [1, 12, 12]];

export function draw() {
  const front = [[322, 800, 4, -26], [428, 800, -16, -34], [550, 800, 6, -26], [684, 803, -3, -26]]
    .map(([x, y, dx, dy]) => flowered(x, y, 134, dx, dy));
  const held = flowered(545, 550, 124, 27, -30);
  const tunic = blob([[428, 530], [470, 544], [510, 548], [532, 552], [526, 575], [520, 600], [515, 630], [512, 660],
    [505, 676], [475, 680], [440, 676], [405, 668], [378, 660], [382, 632], [392, 600], [406, 568]]);
  return [
    // le socle de pierre à gauche, sa corniche et son pied, le blason à la croix de Saint-André découpé sur sa face ;
    // la tour, les maisons et le garde qui s'éloigne sont omis
    poly([[272, 554], [416, 554], [416, 578], [272, 578]]),
    poly([[284, 578], [404, 578], [404, 812], [284, 812]]),
    poly([[274, 806], [414, 806], [414, 830], [274, 830]]),
    cut(poly([[306, 614], [382, 614], [382, 668], [378, 690], [368, 712], [356, 728], [344, 740], [332, 728], [320, 712],
      [310, 690], [306, 668]])),
    line([[306, 614], [366, 714]], 18),
    line([[382, 614], [322, 714]], 18),
    // la coupe fleurie sur le socle
    flowered(344, 422, 132, 24, -30),

    // le pavé de la cour, où tout le monde se tient
    poly([[250, 830], [750, 830], [750, 934], [250, 934]]),

    // le garçon penché, devant le socle : les jambes en chausses, la tunique évasée, le chaperon qui lui couvre la tête
    // et les épaules, le visage de profil baissé vers la fillette ; le bas du chaperon et le dessous de la manche sont
    // fendus dans la tunique
    halo(tunic),
    member([[440, 660], [436, 740], [432, 808]], [THIGH, SHIN], -1),
    member([[476, 660], [490, 712], [462, 808]], [THIGH, SHIN], 1),
    blob([[418, 800], [446, 800], [460, 814], [462, 830], [418, 830], [414, 814]]),
    blob([[450, 800], [474, 800], [492, 812], [498, 830], [452, 830], [446, 814]]),
    tunic,
    blob([[428, 534], [432, 502], [444, 472], [462, 444], [484, 422], [506, 411], [528, 414], [544, 424], [550, 436],
      [556, 448], [560, 458], [563, 465], [576, 478], [567, 483], [568, 489], [565, 492], [567, 496], [561, 503],
      [550, 507], [544, 520], [540, 536], [532, 548]]),
    cut(line([[430, 540], [462, 552], [500, 557], [524, 556]], 14)),
    cut(line([[458, 596], [500, 620], [532, 644]], 14)),
    member([[488, 570], [522, 598], [548, 616]], [ARM, FOREARM], 1),

    // la fillette, de profil vers lui, la tête levée : la robe jusqu'aux pieds, le capuchon et le châle noués sur les
    // épaules, dont le bord est fendu dans la robe ; sa main gantée, qui ne se lisait pas devant la robe, est omise
    blob([[600, 615], [692, 615], [699, 680], [704, 740], [706, 800], [702, 816], [660, 818], [620, 816], [592, 812],
      [590, 760], [592, 690], [596, 640]]),
    blob([[596, 806], [622, 806], [632, 818], [630, 830], [592, 830], [586, 820]]),
    blob([[640, 510], [646, 503], [660, 497], [678, 501], [692, 514], [699, 534], [699, 556], [696, 572], [705, 594],
      [706, 622], [680, 630], [640, 630], [598, 626], [596, 604], [606, 586], [622, 574], [642, 566], [642, 556],
      [634, 550], [630, 541], [630, 535], [623, 528], [636, 518]]),
    cut(line([[616, 634], [642, 638], [670, 635]], 14)),

    // la coupe qu'il lui tend, devant lui ; la main serrée sur la tige
    halo(held),
    held,
    blob([[538, 606], [556, 602], [570, 610], [572, 628], [562, 640], [544, 638], [536, 624]]),

    // les quatre coupes fleuries du devant, détachées du pavé et des enfants derrière elles
    front.map((c) => [halo(c), c]),
  ];
}
