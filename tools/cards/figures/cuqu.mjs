// Reine de Coupes (Queen of Cups), d'après la carte de Pamela Colman Smith, 1909 : la reine assise de profil au bord de la mer, sur son trône au dais en coquille, contemple la coupe fermée qu'elle tient sur ses genoux.
import { blob, circle, cut, line, poly } from '../kit/silhouettes/lib.mjs';
import { cup } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

// le dessin est relevé sur la carte, puis agrandi à 106 % autour du bas de l'image, pour que les quatre reines
// assises aient la même taille : sur la carte, celle-ci paraît plus petite que les trois autres. L'épaisseur des
// traits et des jours ne change pas.
const SCALE = 1.06;
const ANCHOR = [500, 930];
function resize(shape) {
  const at = (x, y) => [ANCHOR[0] + (x - ANCHOR[0]) * SCALE, ANCHOR[1] + (y - ANCHOR[1]) * SCALE];
  const path = (d) => d.replace(/([MLCa])([^MLCaZ]*)/g, (m, c, args) => {
    const n = args.trim().split(/\s+/).map(Number);
    const out = c === 'a'
      ? n.map((v, i) => ([0, 1, 5, 6].includes(i % 7) ? v * SCALE : v))
      : n.flatMap((v, i) => (i % 2 ? [] : at(v, n[i + 1])));
    return `${c}${out.map((v) => Math.round(v * 10) / 10).join(' ')} `;
  });
  return shape.stroke ? { ...shape, stroke: path(shape.stroke) } : { ...shape, d: path(shape.d) };
}

export function draw() {
  const body = blob([[556, 426], [532, 438], [518, 466], [506, 500], [480, 506], [462, 514], [466, 548], [486, 556],
    [470, 566], [420, 572], [382, 580], [358, 592], [350, 612], [352, 642], [356, 670], [350, 702], [342, 742],
    [333, 782], [324, 816], [320, 838], [380, 843], [450, 846], [530, 846], [590, 843], [594, 800], [596, 742],
    [606, 690], [622, 640], [636, 590], [646, 540], [646, 490], [636, 455], [616, 432], [596, 418]]);
  const head = [
    blob([[508, 350], [530, 343], [560, 341], [588, 344], [602, 358], [605, 376], [600, 393], [588, 405], [570, 410],
      [550, 407], [538, 403], [528, 395], [523, 389], [517, 385], [513, 374], [510, 362]]),
    line([[574, 400], [570, 428]], 44),
  ];
  // la couronne haute, à trois pointes boutonnées, qui avance sur le front
  const crown = [
    poly([[468, 349], [478, 306], [502, 322], [532, 282], [562, 316], [589, 285], [598, 346]]),
    circle(478, 306, 8), circle(532, 283, 9), circle(589, 286, 8),
  ];
  // la coupe fermée : le calice des Coupes, son couvercle en dôme surmonté d'une flèche et d'une croix, et ses deux
  // anses levées en chandelier, que portent deux petits anges (réduits à leur corps et à l'aile en croissant)
  const vessel = [
    ...cup(408, 402, 125),
    poly([[358, 406], [458, 406], [458, 394], [436, 376], [418, 356], [398, 356], [380, 376], [358, 394]]),
    poly([[401, 330], [415, 330], [415, 360], [401, 360]]),
    line([[408, 298], [408, 330]], 12),
    line([[395, 313], [421, 313]], 12),
    line([[392, 458], [346, 458], [346, 436]], 14),
    line([[424, 458], [470, 458], [470, 436]], 14),
    blob([[336, 440], [334, 416], [340, 402], [352, 402], [358, 416], [356, 440]]),
    blob([[460, 440], [458, 416], [464, 402], [476, 402], [482, 416], [480, 440]]),
    line([[348, 404], [334, 398], [330, 384], [338, 372]], 13),
    line([[468, 404], [482, 398], [486, 384], [478, 372]], 13),
  ];
  // les mains l'une sur l'autre sous le pied de la coupe, les doigts vers la gauche, le pouce levé contre le pied
  const hands = blob([[484, 532], [476, 518], [468, 504], [458, 500], [452, 510], [440, 516], [412, 520], [388, 526],
    [372, 536], [378, 547], [398, 553], [428, 557], [458, 556], [478, 549]]);
  return [
    // le trône, à droite : le dais arrondi, que le bord de la carte coupe à droite, le haut pilier, le siège ; le creux
    // en coquille du dais, cannelé, au-dessus de sa tête, et l'ombre entre son dos et le pilier sont découpés ; les
    // deux génies couchés sur le dais ne sont plus que deux bosses, et l'enfant-sirène sculpté sur le siège est omis
    poly([[470, 350], [472, 300], [482, 255], [500, 218], [528, 190], [565, 171], [607, 163], [650, 165], [690, 176],
      [722, 195], [745, 225], [758, 262], [764, 300], [764, 846], [592, 846], [592, 600], [480, 600], [480, 360]]),
    circle(522, 197, 17),
    circle(702, 183, 17),
    cut(blob([[532, 338], [532, 262], [545, 230], [572, 210], [605, 204], [640, 210], [662, 230], [673, 262],
      [673, 338]], 0.6)),
    line([[575, 336], [575, 214]], 12),
    line([[612, 336], [612, 206]], 12),
    line([[648, 336], [648, 216]], 12),
    poly([[660, 296], [764, 296], [764, 322], [660, 322]]),
    cut(poly([[598, 378], [672, 378], [672, 606], [598, 688]])),

    // la grève sous ses pieds et la mer à gauche, d'un seul tenant : le bord de l'eau et les vagues y sont fendus ; le
    // rocher derrière ses genoux est omis
    poly([[238, 704], [262, 697], [286, 704], [310, 697], [334, 704], [362, 700], [362, 842], [500, 845], [600, 847],
      [700, 843], [764, 840], [764, 934], [238, 934]]),
    cut(line([[262, 940], [270, 900], [292, 870], [322, 852], [360, 846]], 14)),
    [732, 768, 804, 840].map((y) => cut(line([[230, y], [254, y - 7], [278, y], [302, y - 7], [326, y],
      [350, y - 7]], 14))),
    cut(line([[230, 880], [250, 874]], 14)),

    // la reine assise de profil, tournée vers la gauche : le manteau sur le dos, les genoux en avant, la robe jusqu'à
    // la grève ; fendus dedans, le dessous de l'avant-bras sur les genoux et le bord du manteau qui tombe du siège
    halo(body),
    body,
    cut(line([[592, 552], [540, 556], [470, 560], [400, 562]], 14)),
    cut(line([[490, 604], [484, 680], [478, 760], [474, 834]], 14)),
    // la tête penchée vers la coupe, détachée du trône, la couronne posée dessus
    head.map(halo),
    crown.map(halo),
    head,
    crown,

    // les mains tendues l'une sur l'autre au bout de l'avant-bras, puis la coupe posée dessus, que détache un jour
    hands,
    vessel.map(halo),
    vessel,
  ].flat(Infinity).map(resize);
}
