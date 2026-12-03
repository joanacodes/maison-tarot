// As de Bâtons (Ace of Wands), d'après la carte de Pamela Colman Smith, 1909 : la main sortie d'une nuée à droite
// serre le bâton dressé, d'où sortent des feuilles ; huit feuilles tombent autour.
import { blob, circle, cut, ellipse, limb, line } from '../kit/silhouettes/lib.mjs';
import { wand } from '../suits.mjs';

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
// le pouce levé le long de la hampe, collé à elle : détaché d'elle par un jour, il faisait un signe de la main
const thumb = (x, y, m) => limb(x + m * 34, y - 50, 17, x + m * 30, y - 112, 15);

// les feuilles qui tombent, de la forme de celles du bâton en plus petit
const LEAVES = [[389, 224, 30], [537, 262, -30], [506, 294, 20], [530, 331, -40], [380, 404, 40], [338, 433, -20],
  [386, 473, 30], [501, 468, -30]];

export function draw() {
  const hand = fist(453, 628, 1);
  const puffs = [[592, 400, 50], [652, 452, 50], [590, 520, 44], [670, 532, 50], [596, 600, 40], [690, 650, 72],
    [632, 690, 50], [560, 794, 62], [650, 770, 52], [720, 748, 48]];
  return [
    // le bâton dressé, ses deux paires de feuilles ; les feuilles qui tombent autour
    wand(450, 832, 460, 128, 34, { leaves: 2, seed: 3 }),
    LEAVES.map(([x, y, deg]) => ellipse(x, y, 16, 9, deg)),

    // la main serrée sur le bâton, le pouce levé le long de la hampe ; le rayonnement autour d'elle est omis
    hand.map(halo),
    hand,
    thumb(453, 628, 1),

    // la nuée à droite, une colonne de bosses qui cache le poignet ; le paysage du bas, lointain (la colline au
    // château, la rivière, les arbres), est omis
    puffs.map(([x, y, r]) => halo(circle(x, y, r))),
    cloud(puffs, [[1, 0, 1], [2, 1, 2], [3, 1, 1], [5, 3, 1], [6, 5, 2], [7, 8, 1]]),
  ];
}
