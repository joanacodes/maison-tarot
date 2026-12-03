// As de Pentacles (Ace of Pentacles), d'après la carte de Pamela Colman Smith, 1909 : la main sortie d'une nuée à
// gauche porte le grand denier sur sa paume ouverte, au-dessus du jardin et de sa haie percée d'une arche.
import { blob, circle, cut, line, poly } from '../kit/silhouettes/lib.mjs';
import { pentacle } from '../suits.mjs';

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

// la main ouverte, la même sur l'as de coupes et l'as de pentacles, faite aux mesures du poing des bâtons et des
// épées : (x, y) le point de la paume où pose l'enseigne, m = 1 quand le bras vient de la droite, -1 de la gauche ;
// une mitaine, le bord lointain de la paume en haut, le bord proche en bas, le poignet aminci, l'avant-bras qui
// rentre dans la nuée ; les doigts sont donnés à part, relevés ici contre le bord du denier
const PALM = [[-40, -62], [20, -66], [70, -60], [120, -44], [160, -38], [270, -40], [270, 40], [160, 38], [110, 46],
  [50, 56], [0, 58], [-40, 54]];
const FINGERS = [[-40, -62], [-80, -64], [-112, -74], [-124, -104], [-134, -128], [-148, -140], [-162, -136],
  [-168, -116], [-166, -78], [-156, -36], [-138, 4], [-108, 34], [-70, 52], [-40, 54], [-10, 0]];
const palm = (x, y, m, fingers) => [PALM, fingers].map((pts) => blob(pts.map(([u, v]) => [x + m * u, y + v])));

export function draw() {
  // le denier assez haut sur la paume pour que les deux pointes basses de l'étoile restent entières au-dessus d'elle
  const coin = pentacle(565, 366, 122, { ring: true });
  const hand = palm(560, 534, -1, FINGERS);
  const puffs = [[252, 292, 32], [304, 330, 74], [288, 414, 48], [300, 490, 52], [246, 470, 32], [322, 586, 52],
    [264, 612, 52], [370, 640, 32]];
  // la haie du jardin, au bord moussu, et l'arche taillée dedans, d'où le chemin descend ; la pelouse, les lys et la
  // montagne vue par l'arche sont omis
  const hedge = [
    poly([[238, 792], [762, 792], [762, 896], [238, 896]]),
    blob([[548, 800], [546, 760], [556, 732], [574, 712], [600, 700], [626, 697], [654, 705], [676, 722], [690, 748],
      [694, 790]]),
    [[250, 788, 16], [276, 780, 18], [304, 790, 15], [330, 782, 19], [360, 788, 16], [388, 778, 18], [416, 790, 16],
      [444, 782, 19], [474, 790, 15], [500, 780, 18], [528, 788, 16], [552, 754, 15], [560, 728, 16], [580, 708, 15],
      [606, 698, 16], [634, 697, 15], [658, 706, 16], [678, 724, 15], [690, 752, 16], [712, 782, 18], [740, 774, 16],
      [752, 790, 14]].map(([x, y, r]) => circle(x, y, r)),
  ];
  return [
    // la haie et sa porte
    hedge,
    cut(poly([[578, 904], [584, 800], [588, 780], [596, 764], [608, 754], [622, 750], [636, 754], [648, 764], [656, 780],
      [660, 800], [666, 904]])),

    // le denier debout dans la paume, l'étoile à jour, le cercle gravé autour
    coin,

    // la main, paume en l'air, les doigts relevés contre le bord du denier, devant son bas ; le rayonnement autour
    // d'elle est omis
    hand.map(halo),
    hand,

    // la nuée à gauche, devant le poignet
    puffs.map(([x, y, r]) => halo(circle(x, y, r))),
    cloud(puffs, [[0, 1, 1], [2, 1, 2], [3, 2, 2], [5, 3, 1], [6, 5, 2], [7, 5, 1]]),
  ];
}
