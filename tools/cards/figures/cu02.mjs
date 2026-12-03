// Deux de Coupes (Two of Cups), d'après la carte de Pamela Colman Smith, 1909 : la jeune femme couronnée de laurier et le jeune homme couronné de roses se tendent leurs coupes et se donnent la main, sous le caducée que surmonte la tête de lion ailée.
import { blob, circle, cut, ellipse, line, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { cup } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

// le reflet d'une liste de points autour de l'axe du caducée
const AXIS = 510;
const mirror = (pts) => pts.map(([x, y]) => [2 * AXIS - x, y]);

// une ligne brisée recoupée en pas réguliers, puis hérissée de mèches : la crinière (comme le lion de la Force)
function dense(list, step) {
  const out = [list[0]];
  for (let i = 1; i < list.length; i += 1) {
    const [x1, y1] = list[i - 1];
    const [x2, y2] = list[i];
    const n = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / step));
    for (let j = 1; j <= n; j += 1) out.push([x1 + ((x2 - x1) * j) / n, y1 + ((y2 - y1) * j) / n]);
  }
  return out;
}
function tufts(list, depth) {
  const out = [];
  for (let i = 0; i < list.length - 1; i += 1) {
    const [x1, y1] = list[i];
    const [x2, y2] = list[i + 1];
    const d = Math.hypot(x2 - x1, y2 - y1);
    const h = depth * (1 + 0.35 * Math.sin(i * 2.3));
    out.push([x1, y1], [(x1 + x2) / 2 + ((y2 - y1) / d) * h, (y1 + y2) / 2 - ((x2 - x1) / d) * h]);
  }
  return out;
}

// un des deux serpents du caducée : il croise la hampe en y0 puis à chacune des hauteurs de `knots`, et s'en écarte
// entre deux croisements de ce que dit `amp` ; `side` le fait partir à gauche (-1) ou à droite (1)
function serpent(side, y0, knots, amp) {
  const pts = [];
  let from = y0;
  knots.forEach((to, k) => {
    for (let i = 0; i <= 12; i += 1) {
      const t = i / 12;
      pts.push([AXIS + side * (k % 2 ? -1 : 1) * amp[k] * Math.sin(Math.PI * t), from + (to - from) * t]);
    }
    from = to;
  });
  return line(pts, 11);
}

// une amande de (x, y) vers l'angle deg, longue de len, large de 2 w : une feuille de laurier, un œil du lion
function leaf(x, y, deg, len = 26, w = 6.5) {
  const a = (deg * Math.PI) / 180;
  const [c, s] = [Math.cos(a), Math.sin(a)];
  const at = (u, v) => [x + u * c - v * s, y + u * s + v * c];
  return poly([at(0, 0), at(len * 0.3, -w), at(len * 0.65, -w * 0.85), at(len, 0), at(len * 0.65, w * 0.85), at(len * 0.3, w)]);
}

// l'aile gauche de la tête de lion, la droite en est le reflet : l'épaule ronde contre la tête, le bord d'attaque qui
// file jusqu'à la pointe, puis le bord de fuite qui revient vers la tête en festons, un par grande penne, chacun
// tourné vers la pointe de l'aile
const WING = [[454, 178], [446, 152], [431, 133], [412, 125], [392, 127], [370, 135], [346, 146], [324, 160], [306, 180],
  [294, 204], [282, 236], [302, 216], [308, 238], [330, 210], [338, 232], [360, 206], [368, 226], [392, 203], [400, 222],
  [424, 202], [432, 218], [454, 208]];
const COVERTS = [[436, 166], [404, 160], [370, 168], [342, 182], [324, 198]];

// la crinière de la tête de lion vue de face : les joues larges, les oreilles, la barbe en pointe vers le caducée
const MANE = [[510, 136], [530, 140], [548, 134], [564, 146], [568, 168], [574, 192], [570, 216], [560, 238], [542, 252],
  [524, 262], [510, 268], [496, 262], [478, 252], [460, 238], [450, 216], [446, 192], [452, 168], [456, 146], [472, 134],
  [490, 140], [510, 136]];

// les bras des deux jeunes gens : [t, dehors, dedans]
const FOREARM = [[0, 14, 14], [0.6, 12.5, 12.5], [1, 11, 11]];
const THIGH = [[0, 19, 19], [0.5, 18, 17], [1, 16, 15]];
const SHIN = [[0, 16, 15], [0.4, 17, 15], [1, 13, 12]];

export function draw() {
  // les deux coupes, tendues l'une vers l'autre à hauteur de poitrine, de part et d'autre de la hampe
  const cups = [cup(448, 373, 122), cup(572, 373, 122)];
  // la main de la femme serre le pied de sa coupe ; celle de l'homme, la sienne
  const herHand = blob([[430, 450], [436, 436], [450, 430], [464, 434], [470, 448], [464, 462], [448, 466], [434, 462]]);
  const hisHand = blob([[592, 450], [586, 436], [572, 430], [556, 434], [551, 448], [557, 462], [574, 466], [588, 462]]);
  return [
    // la tête de lion ailée : les deux ailes, chacune fendue au-dessus des grandes pennes le long du rang des petites
    // plumes, puis la tête par-dessus, détachée des ailes, ses yeux et son mufle découpés à jour
    blob(WING, 0.8),
    blob(mirror(WING), 0.8),
    cut(line(COVERTS, 14)),
    cut(line(mirror(COVERTS), 14)),
    halo(blob(MANE)),
    blob(tufts(dense(MANE, 17), 8), 0.8),
    cut(leaf(476, 186, 22, 28, 7.5)),
    cut(leaf(544, 186, 158, 28, 7.5)),
    cut(poly([[497, 210], [523, 210], [510, 226]])),

    // le caducée : la hampe qui sort de la barbe du lion et s'arrête au-dessus des coupes, ses deux ailes en volutes,
    // les deux serpents qui s'y enroulent en une grande boucle puis en un nœud serré, leurs têtes face à face en haut
    line([[AXIS, 262], [AXIS, 368]], 12),
    line([[AXIS - 2, 290], [492, 284], [478, 274], [472, 262], [476, 252], [486, 250]], 11),
    line(mirror([[AXIS - 2, 290], [492, 284], [478, 274], [472, 262], [476, 252], [486, 250]]), 11),
    serpent(-1, 298, [342, 372], [27, 17]),
    serpent(1, 298, [342, 372], [27, 17]),
    ellipse(AXIS - 14, 296, 10, 7, 30),
    ellipse(AXIS + 14, 296, 10, 7, -30),

    // la jeune femme, de profil vers la droite : la longue cape jetée sur les épaules tombe dans son dos jusqu'à
    // terre, la robe dépasse devant jusqu'aux souliers ; les plis et le bord de la cape sont omis
    blob([[338, 372], [318, 380], [303, 390], [296, 414], [294, 480], [293, 600], [294, 700], [296, 790], [298, 818],
      [300, 834], [330, 838], [360, 840], [384, 845], [404, 845], [418, 838], [430, 828], [432, 800], [430, 720],
      [426, 620], [418, 550], [410, 500], [408, 470], [402, 440], [392, 412], [382, 392], [370, 380]]),
    // la tête un peu baissée, le chignon sur la nuque, le front, le nez, les lèvres et le menton, puis le cou
    blob([[306, 334], [310, 314], [324, 300], [344, 292], [364, 293], [377, 302], [381, 314], [382, 324], [386, 332],
      [393, 342], [386, 347], [387, 352], [383, 355], [385, 360], [380, 366], [372, 370], [370, 380], [350, 384],
      [338, 376], [330, 362], [316, 352]]),
    // la couronne de laurier : ses feuilles couchées sur les cheveux pointent vers la nuque
    [[372, 298, 200], [356, 292, 185], [340, 294, 165], [326, 302, 145], [316, 316, 125]].map(([x, y, deg]) =>
      leaf(x, y, deg, 22)),

    // le jeune homme, de profil vers la gauche, la tête penchée sur les coupes : les jambes et les bottes à revers,
    // la tunique serrée à la taille et sa jupe courte ; les motifs de la tunique et le col sont omis
    member([[624, 640], [627, 722], [638, 800]], [THIGH, SHIN], -1),
    member([[668, 640], [680, 716], [694, 796]], [THIGH, SHIN], 1),
    blob([[612, 744], [662, 738], [668, 772], [666, 806], [666, 830], [668, 846], [640, 850], [606, 850], [584, 848],
      [578, 842], [590, 832], [612, 824], [620, 806], [616, 776]]),
    blob([[668, 726], [704, 720], [710, 760], [714, 800], [718, 832], [704, 842], [680, 842], [670, 834], [680, 816],
      [684, 790], [676, 760]]),
    blob([[608, 350], [592, 360], [582, 376], [578, 400], [580, 440], [584, 480], [586, 506], [576, 550], [568, 600],
      [562, 642], [590, 647], [620, 649], [650, 649], [680, 647], [704, 642], [700, 590], [694, 540], [690, 506],
      [696, 470], [702, 430], [702, 396], [696, 376], [680, 364], [652, 352], [630, 346]]),
    // la tête baissée : les boucles sur la nuque, le front, le nez, la bouche et le menton, puis le cou
    blob([[596, 282], [614, 276], [634, 277], [651, 285], [662, 300], [665, 318], [660, 334], [650, 344], [632, 356],
      [612, 356], [606, 346], [596, 344], [590, 338], [591, 334], [586, 331], [588, 327], [579, 323], [586, 313],
      [586, 300]]),
    // la couronne de roses
    [[591, 291], [603, 280], [619, 274], [636, 276], [650, 284], [660, 298]].map(([x, y]) => circle(x, y, 10)),

    // le bras qu'il tend vers la femme passe derrière sa propre coupe : sa main se pose sur celle de la femme
    member([[590, 424], [544, 440], [476, 446]], [[[0, 14, 14], [1, 12, 12]], FOREARM], 1),

    // les coupes devant les deux jeunes gens et devant le bras tendu
    ...cups.map((c) => c.map(halo)),
    ...cups,

    // l'avant-bras de la femme sort de la cape jusqu'à sa main ; l'autre bras de l'homme, replié devant la tunique,
    // tient sa propre coupe
    member([[392, 474], [434, 452]], [FOREARM], 1),
    herHand,
    member([[666, 474], [594, 452]], [FOREARM], -1),
    hisHand,

    // le sol sous leurs pieds ; la colline, la maison et l'horizon sont omis
    poly([[268, 838], [736, 838], [736, 878], [268, 878]]),
  ];
}
