// As d’Épées (Ace of Swords), d'après la carte de Pamela Colman Smith, 1909 : la main sortie d'une nuée à gauche
// tient l'épée dressée, dont la pointe porte la couronne ; l'olivier et la palme en pendent, six flammes tombent.
import { blob, circle, cut, ellipse, limb, line } from '../kit/silhouettes/lib.mjs';
import { sword } from '../suits.mjs';

const rad = (d) => (d * Math.PI) / 180;

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

// la nuée, la même sur les quatre as : des bosses rondes [x, y, r] fondues ensemble ; pour quelques paires [i, j, k]
// (k = 1 ou 2, l'un des deux points où leurs bords se croisent), le bord de la bosse i est tracé en creux dans la
// bosse j sur les trois cinquièmes de leur recouvrement, à partir du creux de leur contour, puis s'enroule vers
// l'intérieur de i, comme le trait de Pamela Colman Smith qui finit en volute
function cloud(puffs, folds) {
  const lines = folds.map(([i, j, k]) => {
    const [[xi, yi, ri], [xj, yj, rj]] = [puffs[i], puffs[j]];
    const d = Math.hypot(xj - xi, yj - yi);
    const half = Math.acos((ri * ri - rj * rj + d * d) / (2 * d * ri));
    const dir = k === 1 ? 1 : -1;
    const start = Math.atan2(yj - yi, xj - xi) - dir * half;
    const end = start + dir * half * 1.2;
    const pts = Array.from({ length: 13 }, (_, n) => {
      const t = start + ((end - start) * n) / 12;
      return [xi + ri * Math.cos(t), yi + ri * Math.sin(t)];
    });
    // la volute : un cercle qui rapetisse, tangent au bord de la bosse là où le trait le quitte ; 23 au moins de
    // rayon, pour que son œil reste attaché à la bosse par un col de 14
    const cr = Math.max(ri * 0.46, 23);
    const [cx, cy] = [xi + (ri - cr) * Math.cos(end), yi + (ri - cr) * Math.sin(end)];
    for (let n = 1; n <= 24; n += 1) {
      const t = end + dir * rad(270) * (n / 24);
      pts.push([cx + cr * (1 - 0.3 * (n / 24)) * Math.cos(t), cy + cr * (1 - 0.3 * (n / 24)) * Math.sin(t)]);
    }
    return cut(line(pts, 14));
  });
  return [puffs.map(([x, y, r]) => circle(x, y, r)), lines];
}

// le poing, le même sur l'as de bâtons et l'as d'épées (la main ouverte des coupes et des pentacles est faite à ses
// mesures) : (x, y) le milieu de la hampe à mi-hauteur du poing, m = 1 quand le bras vient de la droite, -1 de la
// gauche ; une mitaine refermée sur la hampe, les quatre doigts repliés en bosses du côté opposé au bras, le dessus
// de la main qui descend jusqu'au poignet, l'avant-bras qui rentre dans la nuée
function fist(x, y, m) {
  const at = ([u, v]) => [x + m * u, y + v];
  return [
    ...[-51, -17, 17, 51].map((v) => limb(...at([-52, v]), 18, ...at([10, v]), 17)),
    blob([[-50, -64], [20, -68], [62, -60], [96, -30], [130, -14], [190, -12], [190, 68], [120, 70], [40, 69],
      [-50, 66]].map(at)),
  ];
}

// une flamme qui tombe, la pointe en haut, penchée de deg
const flame = ([x, y, deg]) => {
  const [c, s] = [Math.cos(rad(deg)), Math.sin(rad(deg))];
  return blob([[0, -22], [8, -9], [12, 3], [9, 11], [0, 15], [-9, 11], [-12, 3], [-8, -9]].map(([u, v]) => [x + u * c - v * s, y + u * s + v * c]));
};

export function draw() {
  // l'épée de la carte : la pointe en haut, la garde juste au-dessus du poing, le pommeau dessous
  const [pommel, grip, guard, blade] = sword(502, 781, 502, 86, 40);
  const hand = fist(502, 680, -1);
  const puffs = [[304, 432, 50], [250, 452, 34], [298, 510, 50], [248, 520, 38], [290, 562, 40], [326, 588, 40],
    [266, 610, 46], [300, 684, 54], [240, 704, 38], [252, 764, 36], [306, 772, 40], [362, 776, 30]];
  // la couronne : le bandeau vu d'en dessous, quatre fleurons en boule, la pointe de l'épée au milieu ; les rubans
  // qui pendent dessous sont omis
  const crown = [
    blob([[424, 126], [460, 136], [502, 142], [544, 136], [580, 126], [584, 150], [548, 164], [502, 172], [456, 164],
      [420, 150]]),
    [[436, 132], [470, 138], [534, 138], [568, 132]].map(([x, y]) => [limb(x, y, 12, x, y - 24, 6.5), circle(x, y - 30, 11)]),
  ];
  // l'olivier qui pend à gauche de la couronne, ses petites feuilles alternées tournées vers le bas ; ses olives
  // sont omises
  const stem = [[426, 146], [416, 190], [420, 232], [410, 274], [414, 316], [404, 356], [406, 386]];
  const olive = [
    line(stem, 12),
    stem.slice(1).map(([x, y], i) => [-1, 1].map((side) => ellipse(x + side * 13, y + 4 + side * 6, 13, 7.5,
      90 - side * 50 + (i % 2) * 10))),
  ];
  // la palme qui pend à droite : un corps effilé le long de sa nervure, frangé de folioles qui retombent, de plus en
  // plus courtes vers la pointe
  const rib = [[596, 170], [604, 214], [608, 262], [607, 310], [603, 358]];
  const palm = [
    blob([[578, 128], [598, 150], [614, 196], [620, 260], [618, 320], [610, 372], [600, 420], [594, 420], [592, 372],
      [592, 320], [592, 262], [588, 210], [578, 170], [570, 140]]),
    rib.map(([x, y], i) => [-1, 1].map((side) => [0, 18, 36].map((dy) => ellipse(x + side * 16 * (1 - i * 0.1),
      y + dy * (1 - i * 0.1) + 10, 22 * (1 - i * 0.1), 7, 90 - side * 34)))),
  ];
  return [
    // la poignée et le pommeau, puis le poing qui la serre ; le rayonnement autour de la main est omis
    pommel, grip,
    hand.map(halo),
    hand,

    // la nuée à gauche, devant le poignet ; les montagnes du bas, lointaines, sont omises
    puffs.map(([x, y, r]) => halo(circle(x, y, r))),
    cloud(puffs, [[1, 0, 2], [2, 0, 2], [6, 4, 2], [7, 6, 1], [10, 7, 2]]),

    // la garde et la lame, devant le haut du poing
    [guard, blade].map(halo),
    guard, blade,

    // la couronne passée sur la pointe, l'olivier et la palme qui en pendent
    crown.flat(2).map(halo),
    crown,
    olive,
    palm,

    // les six flammes qui tombent autour de la lame
    [[420, 450, -15], [390, 515, 10], [440, 512, -10], [566, 466, 15], [556, 522, -10], [610, 526, 10]].map(flame),
  ];
}
