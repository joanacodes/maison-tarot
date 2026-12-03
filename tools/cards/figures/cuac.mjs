// As de Coupes (Ace of Cups), d'après la carte de Pamela Colman Smith, 1909 : la main sortie d'une nuée à droite porte
// la coupe sur sa paume ; la colombe descend y poser l'hostie, l'eau jaillit de la coupe et retombe en filets et en
// gouttes dans l'étang aux nénuphars.
import { blob, circle, cut, ellipse, line, poly } from '../kit/silhouettes/lib.mjs';
import { cup } from '../suits.mjs';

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
// rentre dans la nuée ; les doigts sont donnés à part, tendus ici
const PALM = [[-40, -62], [20, -66], [70, -60], [120, -44], [160, -38], [270, -40], [270, 40], [160, 38], [110, 46],
  [50, 56], [0, 58], [-40, 54]];
const FINGERS = [[-40, -62], [-100, -64], [-150, -58], [-178, -46], [-186, -30], [-178, -16], [-150, -4], [-110, 16],
  [-70, 40], [-40, 54], [-10, 0]];
const palm = (x, y, m, fingers) => [PALM, fingers].map((pts) => blob(pts.map(([u, v]) => [x + m * u, y + v])));

// un filet d'eau qui jaillit de la coupe : il monte de (x, y), passe en demi-cercle de rayon r au-dessus de y 240 et
// retombe droit jusqu'à l'étang, du côté `side` (-1 à gauche, 1 à droite)
function jet(x, y, r, side) {
  const cx = x + side * r;
  const arc = Array.from({ length: 13 }, (_, i) => [cx - side * r * Math.cos(rad(i * 15)), 240 - r * Math.sin(rad(i * 15))]);
  return line([[x, y], ...arc, [cx + side * r, 864]], 12);
}

// une goutte qui tombe, la pointe en haut, penchée de deg
const drop = ([x, y, deg]) => {
  const [c, s] = [Math.cos(rad(deg)), Math.sin(rad(deg))];
  return blob([[0, -17], [6, -7], [9, 2], [7, 8], [0, 11], [-7, 8], [-9, 2], [-6, -7]].map(([u, v]) => [x + u * c - v * s, y + u * s + v * c]));
};
// quatorze des gouttes de la carte, en dehors des filets, de la coupe, de la main et de la nuée
const DROPS = [[360, 398, -15], [350, 452, 10], [470, 418, -10], [648, 410, 15], [652, 470, -10], [356, 640, 10],
  [470, 668, -15], [536, 650, 10], [500, 730, -10], [362, 740, -10], [548, 790, 10], [470, 800, 10], [646, 780, 15],
  [350, 816, 15]];

// les nénuphars [x, y, r] à fleur d'eau, à cheval sur deux rides
const PADS = [[298, 879, 46], [482, 909, 42], [634, 879, 48], [720, 909, 36], [346, 909, 34]];

export function draw() {
  const hand = palm(510, 545, 1, FINGERS);
  const chalice = cup(510, 275, 270, 0, { rim: true });
  const puffs = [[722, 466, 42], [756, 516, 44], [708, 556, 40], [768, 598, 48], [702, 626, 46], [748, 688, 54],
    [682, 712, 42]];
  // la colombe qui descend, la tête en bas : les ailes levées, dentelées de leurs plumes, la queue en éventail entre
  // elles, la tête ronde et le bec qui tient l'hostie ; dessinée la pointe du bec en (0, 212), réduite d'un douzième
  const at = ([u, v]) => [505 + u * 0.92, 204 + (v - 212) * 0.92];
  const WING = [[-14, 168], [-40, 160], [-58, 146], [-70, 128], [-64, 124], [-76, 108], [-70, 104], [-80, 86], [-74, 84],
    [-78, 64], [-60, 74], [-46, 92], [-34, 112], [-22, 128], [-10, 140]];
  const dove = [
    blob(WING.map(at)),
    blob(WING.map(([u, v]) => at([-u, v]))),
    blob([[0, 100], [18, 112], [22, 140], [16, 170], [0, 182], [-16, 170], [-22, 140], [-18, 112]].map(at)),
    [-14, 0, 14].map((u) => ellipse(...at([u, u ? 104 : 98]), 8.3, 14.7, u * 2)),
    circle(...at([0, 186]), 13),
    poly([[-6, 196], [6, 196], [0, 212]].map(at)),
  ];
  const host = circle(505, 231, 27);
  return [
    // l'étang en trois rides d'eau, et les nénuphars qui flottent dessus, chacun fendu de son encoche ; leurs fleurs
    // et la rive du fond sont omises
    [[856, 872], [886, 902], [916, 930]].map(([y1, y2]) => poly([[238, y1], [762, y1], [762, y2], [238, y2]])),
    PADS.map(([x, y, r]) => ellipse(x, y, r, 15)),
    PADS.map(([x, y]) => cut(poly([[x - 9, y + 17], [x + 9, y + 17], [x, y - 1]]))),

    // les filets d'eau, deux de chaque côté, qui montent de la coupe et retombent dans l'étang, le second détaché du
    // premier qu'il croise (la carte en a cinq : un cinquième se mêlerait aux autres) ; les gouttes qui tombent autour
    jet(458, 275, 30, -1), halo(jet(472, 262, 21, -1)), jet(472, 262, 21, -1),
    jet(552, 275, 30, 1), halo(jet(538, 262, 21, 1)), jet(538, 262, 21, 1),
    DROPS.map(drop),

    // la main, paume en l'air, les doigts tendus vers la gauche, devant les filets ; le rayonnement autour d'elle
    // est omis
    hand.map(halo),
    hand,

    // la coupe debout sur la paume, l'ouverture creusée ; la lettre qui la marque est omise
    chalice.filter((s) => !s.cut).map(halo),
    chalice,

    // la nuée à droite, devant le poignet
    puffs.map(([x, y, r]) => halo(circle(x, y, r))),
    cloud(puffs, [[1, 0, 1], [3, 1, 1], [4, 2, 2], [5, 3, 1], [6, 5, 2]]),

    // l'hostie marquée de la croix, et la colombe qui la tient au bec
    halo(host),
    host,
    cut(poly([[498, 216], [512, 216], [512, 246], [498, 246]])),
    cut(poly([[490, 224], [520, 224], [520, 238], [490, 238]])),
    dove.flat().map(halo),
    dove,
  ];
}
