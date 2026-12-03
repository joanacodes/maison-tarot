// Sept de Coupes (Seven of Cups), d'après la carte de Pamela Colman Smith, 1909 : l'homme vu de dos lève la main devant
// sept coupes posées sur les nuages, chacune portant sa vision : la tête, la figure voilée rayonnante, le serpent, le
// château, les joyaux, la couronne de laurier, le dragon.
import { blob, circle, cut, ellipse, line, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { cup } from '../suits.mjs';

const rad = (d) => (d * Math.PI) / 180;

// la marge qui détache une forme de ce qui est derrière elle
const halo = (shapes) => [shapes].flat(Infinity).map((s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 }));

// un nuage : un boudin de x1 à x2, épais de h, et ses bosses rondes [x, y, r]
const cloud = (x1, x2, y, h, puffs) => [line([[x1, y], [x2, y]], h), puffs.map(([x, yy, r]) => circle(x, yy, r))];

// un triangle posé à `from` du point (x, y), pointé selon deg : un rayon de gloire, un éclat de lumière
function ray(x, y, deg, from = 14, len = 26, base = 16) {
  const [c, s] = [Math.cos(rad(deg)), Math.sin(rad(deg))];
  const at = (u, v) => [x + u * c - v * s, y + u * s + v * c];
  return poly([at(from, -base / 2), at(from + len, 0), at(from, base / 2)]);
}

// les feuilles d'une couronne de laurier de rayon r centrée en (x, y), sur le bord du dehors : deux branches qui
// montent chacune de son côté depuis le bas, les feuilles couchées de 35° sur la tige vers le haut
function laurel(x, y, r) {
  const leaves = [];
  for (const side of [1, -1]) {
    for (let t = 112; t <= 262; t += 18.75) {
      const a = side > 0 ? t : 180 - t;
      const axis = a + side * 55;
      leaves.push(ellipse(x + (r + 8) * Math.cos(rad(a)) + 6 * Math.cos(rad(axis)),
        y + (r + 8) * Math.sin(rad(a)) + 6 * Math.sin(rad(axis)), 12, 6, axis));
    }
  }
  return leaves;
}

// le bras de l'homme : [t, dehors, dedans]
const ARM = [[0, 24, 22], [0.5, 23, 21], [1, 21, 19]];
const FOREARM = [[0, 21, 19], [0.6, 18, 17], [1, 15, 15]];

export function draw() {
  // la figure voilée : le drap en cloche sur la tête, tendu jusqu'aux deux coins par les bras étendus, l'ourlet en
  // plis ; ses mains, trop petites, restent dans les coins du drap
  const veil = blob([[515, 126], [530, 130], [538, 144], [538, 160], [544, 174], [558, 190], [578, 203], [600, 210],
    [612, 220], [602, 230], [588, 228], [574, 240], [560, 232], [546, 244], [530, 234], [515, 246], [500, 234], [484, 244],
    [470, 232], [456, 240], [442, 228], [428, 230], [418, 220], [430, 210], [452, 203], [472, 190], [486, 174], [492, 160],
    [492, 144], [500, 130]]);
  const man = [
    // le dos, de l'épaule gauche à l'aisselle droite, coupé par le bas de la carte
    blob([[298, 935], [297, 860], [300, 780], [302, 700], [306, 664], [318, 644], [340, 630], [364, 626], [392, 628],
      [418, 636], [438, 650], [446, 690], [446, 760], [448, 820], [452, 880], [455, 935]]),
    // la tête vue de dos, les cheveux sur la nuque, l'oreille droite
    blob([[322, 604], [314, 584], [316, 562], [328, 546], [346, 536], [366, 536], [384, 546], [394, 564], [396, 582],
      [390, 600], [380, 614], [362, 624], [340, 622]]),
    ellipse(396, 590, 7, 12, 10),
    // le bras droit tendu vers les coupes, la main ouverte, le pouce levé
    member([[420, 660], [488, 740], [548, 770]], [ARM, FOREARM], -1),
    blob([[542, 752], [560, 744], [588, 740], [614, 742], [630, 752], [618, 764], [596, 772], [574, 788], [548, 792]]),
    blob([[570, 750], [570, 730], [580, 720], [592, 726], [594, 750]]),
  ];
  return [
    // les nuages sous les coupes : le grand banc du bas, et un nuage sous chacune des trois coupes du haut
    cloud(258, 736, 672, 44, [[262, 652, 22], [298, 640, 24], [340, 636, 22], [380, 640, 20], [466, 640, 22],
      [506, 646, 22], [556, 646, 24], [606, 642, 24], [656, 650, 24], [706, 646, 26], [736, 660, 18],
      [300, 694, 18], [420, 696, 18], [540, 696, 18], [660, 694, 18]]),
    cloud(302, 404, 350, 26, [[304, 344, 14], [326, 335, 18], [354, 331, 20], [382, 335, 18], [404, 345, 13]]),
    cloud(612, 726, 276, 28, [[612, 270, 14], [638, 260, 20], [668, 257, 21], [698, 261, 19], [724, 271, 13]]),
    cloud(490, 540, 392, 20, [[492, 386, 12], [514, 380, 15], [538, 386, 12]]),

    // la tête bouclée, de profil, sortant de sa coupe
    cup(350, 196, 140),
    circle(346, 150, 36),
    [120, 150, 180, 210, 240, 270, 300, 330].map((a) => circle(346 + 36 * Math.cos(rad(a)), 150 + 36 * Math.sin(rad(a)), 13)),
    blob([[372, 128], [382, 140], [386, 150], [395, 162], [387, 166], [388, 172], [383, 182], [372, 186], [378, 198],
      [350, 198], [352, 170]]),

    // la figure voilée dans sa gloire : les rayons, détachés du drap par un jour
    cup(515, 238, 146),
    [[515, 126, -90], [536, 140, -58], [550, 166, -42], [570, 192, -40], [596, 206, -30], [494, 140, -122],
      [480, 166, -138], [460, 192, -140], [434, 206, -150]].map(([x, y, d]) => ray(x, y, d)),
    veil,

    // le serpent sorti de sa coupe, couché sur le bord, la tête pendue au-dehors
    cup(658, 94, 165),
    line([[672, 100], [668, 80], [654, 76], [646, 90], [626, 84], [606, 78], [590, 84], [580, 102], [576, 128],
      [575, 148]], 16),
    ellipse(575, 162, 10, 15, 0),

    // le château sur son rocher escarpé : la grande tour et la tourelle, coiffées en pointe
    cup(290, 478, 150),
    poly([[252, 482], [260, 468], [266, 456], [264, 444], [272, 436], [276, 426], [310, 426], [314, 438], [322, 446],
      [322, 460], [330, 472], [332, 482]]),
    poly([[276, 430], [276, 380], [298, 380], [298, 430]]),
    poly([[270, 384], [287, 344], [304, 384]]),
    poly([[298, 430], [298, 404], [316, 404], [316, 430]]),
    poly([[294, 408], [307, 380], [320, 408]]),

    // les joyaux amoncelés, un diamant au sommet, trois éclats, le collier de perles qui pend
    cup(447, 489, 140),
    [[414, 478], [436, 478], [458, 478], [480, 478], [425, 458], [447, 458], [469, 458]].map(([x, y]) => circle(x, y, 12)),
    poly([[447, 414], [466, 436], [447, 452], [428, 436]]),
    [[447, 414, -90], [418, 432, -160], [476, 432, -20]].map(([x, y, d]) => ray(x, y, d, 14, 22, 14)),
    [[500, 494], [506, 508], [510, 522], [512, 536], [513, 550]].map(([x, y]) => circle(x, y, 7)),

    // la couronne de laurier : l'anneau de la tige, ses feuilles en amandes sur le bord du dehors, penchées vers le haut
    // où les deux branches se rejoignent ; la tête de mort sur la coupe, ses orbites et son nez découpés
    cup(578, 485, 140),
    line(Array.from({ length: 41 }, (_, i) => [578 + 30 * Math.cos(rad(i * 9)), 450 + 30 * Math.sin(rad(i * 9))]), 16),
    laurel(578, 450, 30),
    cut(circle(565, 508, 7)),
    cut(circle(591, 508, 7)),
    cut(poly([[571, 522], [585, 522], [578, 534]])),

    // le dragon qui se dresse de sa coupe : le poitrail, le cou en S, la tête cornue tournée à gauche, la gueule
    // ouverte, l'aile de chauve-souris levée, la queue pendue au bord, sa pointe en fer de lance
    cup(690, 492, 140),
    blob([[674, 494], [680, 476], [696, 466], [716, 468], [726, 482], [726, 494]]),
    line([[704, 476], [726, 452], [726, 428], [712, 410]], 19),
    poly([[726, 404], [718, 390], [702, 382], [682, 382], [660, 388], [682, 394], [698, 398], [682, 404], [666, 412],
      [690, 416], [712, 416]]),
    poly([[708, 388], [732, 366], [722, 394]]),
    poly([[692, 474], [674, 444], [664, 424], [648, 400], [658, 428], [634, 430], [654, 450], [636, 464], [662, 472],
      [678, 486]]),
    line([[676, 490], [656, 498], [646, 516], [642, 536]], 13),
    poly([[632, 532], [652, 532], [642, 554]]),

    // l'homme, vu de dos, devant les nuages : la main levée vers les coupes
    halo(man),
    man,
  ];
}
