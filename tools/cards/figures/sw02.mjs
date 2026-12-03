// Deux d’Épées (Two of Swords), d'après la carte de Pamela Colman Smith, 1909 : la femme aux yeux bandés assise sur un banc de pierre, les bras croisés sur la poitrine, tenant deux longues épées dressées en V au-dessus de ses épaules, sous le croissant de lune.
import { blob, cut, ellipse, limb, line, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { sword } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

// le croissant : le disque (c1, r1) moins le disque (c2, r2), contour pris entre leurs deux points de rencontre
function crescent([x1, y1], r1, [x2, y2], r2) {
  const d = Math.hypot(x2 - x1, y2 - y1);
  const toInner = Math.atan2(y2 - y1, x2 - x1);
  const half = Math.acos((r1 * r1 + d * d - r2 * r2) / (2 * r1 * d));
  const tip = [x1 + r1 * Math.cos(toInner + half), y1 + r1 * Math.sin(toInner + half)];
  const other = [x1 + r1 * Math.cos(toInner - half), y1 + r1 * Math.sin(toInner - half)];
  const pts = [];
  const steps = 40;
  for (let i = 0; i <= steps; i += 1) {
    const a = toInner + half + ((2 * Math.PI - 2 * half) * i) / steps;
    pts.push([x1 + r1 * Math.cos(a), y1 + r1 * Math.sin(a)]);
  }
  const a0 = Math.atan2(other[1] - y2, other[0] - x2);
  let a1 = Math.atan2(tip[1] - y2, tip[0] - x2);
  while (a1 > a0) a1 -= 2 * Math.PI;
  for (let i = 1; i < steps; i += 1) {
    const a = a0 + ((a1 - a0) * i) / steps;
    pts.push([x2 + r2 * Math.cos(a), y2 + r2 * Math.sin(a)]);
  }
  return poly(pts);
}

// les deux épées, symétriques autour de x 496 : la pointe dans le coin du haut, la garde à l'épaule, la poignée et le
// pommeau cachés sous les bras croisés
const W = 16;
const LEFT_TIP = [256, 152];
const LEFT_GUARD = [444, 440];
function swordFrom(tip, guard) {
  const len = Math.hypot(guard[0] - tip[0], guard[1] - tip[1]);
  const [ux, uy] = [(guard[0] - tip[0]) / len, (guard[1] - tip[1]) / len];
  const total = len + W * 4.525; // du centre de la garde au pommeau, selon les mesures de suits.mjs
  return { hilt: [tip[0] + ux * total, tip[1] + uy * total], tip, dir: [-ux, -uy] };
}
const mirror = ([x, y]) => [992 - x, y];
const SWORDS = [swordFrom(LEFT_TIP, LEFT_GUARD), swordFrom(mirror(LEFT_TIP), mirror(LEFT_GUARD))];
// un point de la poignée, à u points du pommeau : là où la main la serre
const gripAt = ({ hilt, dir }, u) => [hilt[0] + dir[0] * u, hilt[1] + dir[1] * u];

const FOREARM = [[0, 16, 16], [0.5, 15, 15], [1, 13, 13]];
const ELBOWS = [[438, 534], [554, 534]];

export function draw() {
  // la robe, des épaules aux pieds : les manches tombent droit jusqu'aux coudes, la taille se resserre sous les bras
  // croisés, les genoux l'élargissent, puis elle tombe jusqu'au sol
  const robe = blob([[484, 446], [462, 451], [444, 460], [432, 474], [426, 494], [424, 518], [426, 542], [438, 556],
    [446, 572], [446, 590], [434, 606], [428, 626], [426, 660], [428, 720], [432, 770], [436, 798], [470, 803],
    [496, 804], [522, 803], [556, 798], [560, 770], [564, 720], [566, 660], [564, 626], [558, 606], [546, 590],
    [546, 572], [554, 556], [566, 542], [568, 518], [566, 494], [560, 474], [548, 460], [530, 451], [508, 446]]);
  // les pieds chaussés qui pointent sous l'ourlet, en dehors
  const feet = [blob([[468, 796], [486, 798], [488, 810], [464, 814], [440, 814], [432, 809], [446, 800]]),
    blob([[524, 796], [506, 798], [504, 810], [528, 814], [552, 814], [560, 809], [546, 800]])];
  // la tête de face, ovale, les cheveux courts n'en changent pas le contour
  const head = blob([[496, 350], [514, 354], [527, 366], [532, 384], [531, 404], [525, 420], [515, 432], [505, 439],
    [496, 441], [487, 439], [477, 432], [467, 420], [461, 404], [460, 384], [465, 366], [478, 354]]);
  // les avant-bras croisés : chacun va du coude à l'épaule opposée, où la main serre la poignée de l'épée
  const [gl, gr] = SWORDS.map((s) => gripAt(s, 40));
  const forearms = [
    [member([ELBOWS[0], [gr[0] - 4, gr[1] + 4]], [FOREARM], -1), ellipse(gr[0], gr[1], 18, 14, -36)],
    [member([ELBOWS[1], [gl[0] + 4, gl[1] + 4]], [FOREARM], 1), ellipse(gl[0], gl[1], 18, 14, 36)],
  ];
  // le haut du bras, redessiné après la marge des avant-bras : le coude reste d'un seul tenant, et la main posée sur
  // l'épaule s'y rattache par son bord du dehors
  const upperArms = [limb(440, 474, 14, 438, 534, 16), limb(552, 474, 14, 554, 534, 16)];
  return [
    // le croissant de lune, en haut à droite, les cornes vers le bas à gauche
    crescent([607, 180], 32, [607 + 16 * Math.cos(2.6), 180 + 16 * Math.sin(2.6)], 28),

    // le sol, et le banc de pierre dont on ne voit que les deux bouts de part et d'autre de la robe ; la mer, les
    // rochers et les collines du fond sont omis
    poly([[300, 812], [700, 812], [700, 860], [300, 860]]),
    poly([[390, 668], [602, 668], [602, 690], [594, 692], [594, 812], [398, 812], [398, 692], [390, 690]]),

    // la femme assise dans sa longue robe, les pieds posés au sol
    halo(robe), feet.map(halo),
    robe, feet,
    // la robe tendue d'un genou à l'autre, qui se creuse entre eux
    cut(line([[442, 632], [470, 647], [496, 652], [522, 647], [550, 632]], 14)),

    // les épées dressées en V, la garde posée sur l'épaule
    SWORDS.map(({ hilt, tip }) => sword(...hilt, ...tip, W).map(halo)),
    SWORDS.map(({ hilt, tip }) => sword(...hilt, ...tip, W)),

    // la tête devant les gardes, le cou qui la rattache aux épaules
    halo(head),
    limb(496, 432, 14, 496, 452, 15),
    head,
    // le bandeau sur les yeux : deux traits découpés le détachent des cheveux et du visage, ses bouts dépassent
    cut(line([[440, 375], [552, 375]], 14)),
    cut(line([[440, 407], [552, 407]], 14)),
    poly([[453, 382], [539, 382], [539, 400], [453, 400]]),

    // les bras croisés, le droit (à gauche) devant
    forearms[1].map(halo), forearms[1],
    forearms[0].map(halo), forearms[0],
    upperArms,
  ];
}
