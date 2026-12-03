// Cavalier de Bâtons (Knight of Wands), d'après la carte de Pamela Colman Smith, 1909 : le chevalier en armure, le
// panache en flammes, brandit son bâton feuillu sur son cheval cabré.
import { blob, circle, cut, ellipse, line, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { wand } from '../suits.mjs';

const rad = (d) => (d * Math.PI) / 180;
const toward = (deg) => [Math.cos(rad(deg)), Math.sin(rad(deg))];

// la marge qui détache une forme de ce qui est derrière elle : son contour grossi de 10 tout autour, ôté de ce qui est
// déjà dessiné
const halo = (shapes) => [shapes].flat(Infinity)
  .map((s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: (s.grow ?? 0) + 20 }));

// un trait effilé le long d'une ligne de points, de la demi-largeur w0 au départ à w1 au bout
function taper(points, w0, w1) {
  const n = points.length - 1;
  const w = (k) => w0 + ((w1 - w0) * k) / n;
  return member(points, points.slice(0, -1).map((_, k) => [[0, w(k), w(k)], [0.5, w(k + 0.5), w(k + 0.5)],
    ...(k === n - 1 ? [[1, w1, w1]] : [])]), 1);
}

// des points sur un arc de a à b (a et b exclus), bombé de k à droite du trajet
function bulge([ax, ay], [bx, by], k, n) {
  const [dx, dy] = [bx - ax, by - ay];
  const len = Math.hypot(dx, dy);
  return Array.from({ length: n }, (_, i) => {
    const t = (i + 1) / (n + 1);
    const h = 4 * k * t * (1 - t);
    return [ax + dx * t - (dy / len) * h, ay + dy * t + (dx / len) * h];
  });
}

// LE CHEVAL, le même sous les quatre cavaliers (bâtons, coupes, épées, deniers) : le tronc, l'encolure, la tête et les
// jambes, leurs longueurs et leurs largeurs sont communs ; chaque carte ne lui donne que son allure. Il est bâti tourné
// vers la droite, l'origine au creux du dos sous la selle, puis posé sur la carte : `at` y met cette origine, `scale`
// l'agrandit, `tilt` le cabre (en degrés, l'avant levé), `facing: -1` le tourne vers la gauche. Les angles se lisent sur
// le cheval tourné vers la droite (0 vers l'avant, 90 vers le bas, 180 vers l'arrière) : `neck` [angle, longueur,
// bombé de la crinière], `head`, `ears` (dans le repère de la tête), et pour chaque jambe les angles de ses quatre os
// puis celui du sabot. `mane` hérisse l'encolure de mèches, `tail` trace la queue depuis son attache.

// le tronc : le garrot, le dos, la croupe, la fesse, le ventre, le poitrail
const TRUNK = [[75, -18], [40, -5], [0, 0], [-50, 2], [-100, -2], [-150, -10], [-190, 0], [-213, 20], [-226, 58],
  [-222, 100], [-202, 145], [-152, 200], [-100, 228], [-20, 244], [60, 246], [112, 230], [152, 196], [180, 140],
  [188, 92], [176, 50], [140, 12]];
// la tête, de la nuque (0, 0) au bout du nez (+u), le chanfrein du côté -v, la ganache ronde du côté +v
const HEAD = [[-12, -22], [20, -30], [60, -32], [100, -30], [140, -27], [168, -24], [184, -14], [190, 2], [186, 18],
  [174, 30], [158, 37], [142, 27], [120, 36], [92, 48], [66, 64], [38, 70], [12, 62], [-6, 40], [-14, 10]];
// une oreille pointue dressée sur la nuque, sa base en (bu, bv), tournée de deg dans le repère de la tête
function ear(bu, bv, deg, len) {
  const [eu, ev] = toward(deg);
  const p = (a, b) => [bu + eu * a - ev * b, bv + ev * a + eu * b];
  return [p(0, 13), p(len * 0.5, 9), p(len, 0), p(len * 0.5, -9), p(0, -13)];
}
// les jambes, de l'épaule ou de la hanche au sabot : les os [bras, avant-bras, canon, paturon] et [cuisse, jambe,
// canon, paturon], et leurs demi-largeurs [t, devant, derrière] ; elles s'amincissent jusqu'au canon (30 de large au
// plus mince), le boulet fait un nœud
const FORE = {
  top: [132, 118],
  bones: [95, 115, 85, 32],
  widths: [[[0, 40, 40], [1, 33, 32]], [[0, 31, 29], [0.2, 28, 26], [0.65, 21, 19], [1, 19, 18]],
    [[0, 18, 17], [0.5, 15, 14.5], [1, 17, 17]], [[0, 16, 16], [1, 15, 15]]],
};
const HIND = {
  top: [-150, 58],
  bones: [110, 140, 120, 32],
  widths: [[[0, 52, 58], [0.5, 50, 56], [1, 42, 48]], [[0, 40, 46], [0.4, 29, 34], [0.85, 19, 22], [1, 18, 24]],
    [[0, 18, 21], [0.5, 15, 15], [1, 17, 17]], [[0, 16, 16], [1, 15, 15]]],
};
// le sabot, de la couronne (0, 0) à la sole (+u), la pince du côté -v
const HOOF = [[0, -15], [28, -26], [29, 17], [2, 14]];

function horse({ at: [x0, y0], scale: k = 1, tilt = 0, facing = 1, neck: [neckDeg, neckLen, arch], head: headDeg,
  ears = [214, 244], legs, mane = [], tail }) {
  const [c, s] = toward(-tilt);
  // du repère du cheval à la carte, puis le retournement quand il regarde à gauche
  const body = ([u, v]) => [x0 + k * (u * c - v * s), y0 + k * (u * s + v * c)];
  const flip = ([x, y]) => [facing === 1 ? x : 2 * x0 - x, y];

  // la tête, la nuque au bout de l'encolure
  const [nx, ny] = toward(neckDeg);
  const root = body([125, 20]);
  const poll = [root[0] + nx * neckLen * k, root[1] + ny * neckLen * k];
  const [hc, hs] = toward(headDeg);
  const inHead = ([u, v]) => [poll[0] + k * (u * hc - v * hs), poll[1] + k * (u * hs + v * hc)];
  const headAt = (p) => flip(inHead(p));

  // l'encolure : du poitrail à la gorge par-dessous, de la nuque au garrot par le haut, bombée de `arch`
  const chest = body([178, 60]);
  const throat = inHead([18, 54]);
  const crestLine = [inHead([-14, 4]), ...bulge(inHead([-14, 4]), body([75, -18]), arch * k, 4), body([75, -18])];
  const neck = [chest, ...bulge(chest, throat, 8 * k, 2), throat, inHead([-6, 26]), ...crestLine, body([80, 10]),
    body([120, 70])];

  // une jambe : les os bout à bout selon leurs angles, le sabot au bout ; une jambe sans angles n'est pas dessinée
  const leg = ({ top, bones, widths }, angles) => {
    if (!angles) return [];
    const joints = [body(top)];
    bones.forEach((len, i) => {
      const [dx, dy] = toward(angles[i]);
      const [px, py] = joints.at(-1);
      joints.push([px + dx * len * k, py + dy * len * k]);
    });
    const [[cx, cy], [hx, hy]] = [joints.at(-1), toward(angles[4])];
    const hoof = HOOF.map(([u, v]) => flip([cx + k * (u * hx - v * hy), cy + k * (u * hy + v * hx)]));
    return [member(joints.map(flip), widths.map((seg) => seg.map(([t, a, b]) => [t, a * k, b * k])), facing), poly(hoof)];
  };

  // la crinière : pour chaque mèche, sa place sur l'encolure (0 à la nuque, 1 au garrot), sa longueur, son penchant
  // vers l'arrière (degrés) et sa demi-largeur ; elle monte puis se recourbe vers l'arrière, comme une flamme
  const locks = mane.map(([t, len, lean, w]) => {
    const x = t * (crestLine.length - 1);
    const i = Math.min(Math.floor(x), crestLine.length - 2);
    const [[ax, ay], [bx2, by2]] = [crestLine[i], crestLine[i + 1]];
    const d = Math.hypot(bx2 - ax, by2 - ay);
    const [bx, by] = [(bx2 - ax) / d, (by2 - ay) / d];
    const [px, py] = [ax + (bx2 - ax) * (x - i), ay + (by2 - ay) * (x - i)];
    const dir = (a) => [-by * Math.cos(rad(a)) + bx * Math.sin(rad(a)), bx * Math.cos(rad(a)) + by * Math.sin(rad(a))];
    const [d1, d2] = [dir(lean), dir(lean + 35)];
    const [mx, my] = [px + d1[0] * len * k * 0.5, py + d1[1] * len * k * 0.5];
    const tip = [mx + d2[0] * len * k * 0.5, my + d2[1] * len * k * 0.5];
    const side = (qx, qy, f) => [qx + bx * w * k * f, qy + by * w * k * f];
    const [qx, qy] = [px - d1[0] * 6 * k, py - d1[1] * 6 * k];
    return blob([side(qx, qy, -1), side(mx, my, -0.65), tip, side(mx, my, 0.5), side(qx, qy, 1)].map(flip));
  });

  // la queue : des écarts depuis son attache, puis ses demi-largeurs au départ et au bout
  const dock = body([-213, 22]);
  const [path, w0, w1] = tail;

  return {
    tail: taper([dock, ...path.map(([dx, dy]) => [dock[0] + dx * k, dock[1] + dy * k])].map(flip), w0 * k, w1 * k),
    trunk: blob(TRUNK.map((p) => flip(body(p)))),
    neck: blob(neck.map(flip)),
    mane: locks,
    // la tête et ses deux oreilles en V, l'une un peu plus dressée que l'autre
    head: [blob(HEAD.map(headAt)), blob(ear(-2, -14, ears[0], 48).map(headAt)), blob(ear(4, -18, ears[1], 44).map(headAt))],
    // l'œil, assez grand pour rester ouvert, et la muserolle de la bride, découpés dans la tête
    eye: cut(ellipse(...headAt([52, -8]), 11, 8, facing === 1 ? headDeg : 180 - headDeg)),
    noseband: cut(line([headAt([128, -40]), headAt([124, 0]), headAt([128, 44])], 14)),
    farFore: leg(FORE, legs.farFore),
    nearFore: leg(FORE, legs.nearFore),
    farHind: leg(HIND, legs.farHind),
    nearHind: leg(HIND, legs.nearHind),
    // la commissure, où les rênes rejoignent la bouche
    mouth: headAt([150, 24]),
  };
}

export function draw() {
  // le cheval cabré vers la gauche, assis sur ses jarrets, un antérieur replié haut et l'autre plus bas, la tête ramenée
  // sous la crinière en flammes ; la carte coupe l'arrière-main au cadre : on l'achève au-delà (jarret, queue). Le
  // postérieur du côté caché, replié derrière l'autre, n'en laisserait voir qu'une lanière : il n'est pas dessiné
  const h = horse({
    at: [585, 495], scale: 1.05, tilt: 26, facing: -1, neck: [-25, 161, 40], head: 106, ears: [150, 176],
    legs: {
      nearFore: [40, -25, 95, 115, 125],
      farFore: [80, 40, 110, 125, 135],
      nearHind: [80, 160, 35, 60, 80],
    },
    mane: [[0.1, 64, 35, 22], [0.28, 72, 35, 24], [0.46, 70, 35, 23], [0.64, 60, 35, 21], [0.82, 46, 35, 18]],
    tail: [[[-35, 30], [-75, 80], [-100, 150], [-108, 220]], 20, 12],
  });

  // le chevalier, tourné vers la tête du cheval : le casque rond à visière levée, le visage de profil, le panache de
  // flammes qui s'échappe vers l'arrière
  const face = blob([[566, 258], [550, 256], [540, 264], [532, 280], [540, 284], [540, 294], [546, 304], [560, 310],
    [578, 306], [590, 290], [584, 270]]);
  const helmet = blob([[542, 262], [538, 238], [548, 216], [566, 204], [592, 202], [614, 212], [628, 232], [632, 260],
    [628, 286], [616, 304], [598, 306], [592, 290], [576, 276], [558, 266]]);
  const plume = blob([[596, 214], [620, 196], [650, 184], [692, 174], [676, 196], [716, 194], [746, 208], [716, 222],
    [740, 250], [734, 282], [710, 256], [692, 272], [688, 306], [668, 266], [640, 248], [618, 240]]);
  // le buste sous la tunique, et la tunique qui s'étale sur la croupe, son bord découpé en flammes
  const body = [
    blob([[552, 300], [600, 300], [610, 320], [604, 336], [556, 336], [546, 320]]),
    blob([[520, 340], [556, 328], [604, 328], [650, 336], [690, 360], [702, 400], [698, 450], [684, 500], [660, 540],
      [620, 560], [580, 556], [548, 530], [528, 490], [516, 440], [512, 390]]),
    blob([[580, 540], [640, 530], [690, 524], [718, 564], [736, 620], [742, 664], [734, 706], [714, 684], [700, 708],
      [682, 686], [660, 700], [646, 678], [620, 662], [598, 640], [580, 610]]),
  ];
  // la jambe qui pend le long du flanc, le soleret pointé vers l'avant
  const leg = [
    member([[606, 590], [542, 688], [514, 846]], [[[0, 32, 32], [1, 26, 26]], [[0, 25, 25], [0.5, 20, 20], [1, 15, 15]]],
      1),
    circle(542, 690, 25),
    blob([[520, 836], [528, 856], [516, 874], [496, 872], [474, 852], [452, 830], [440, 814], [462, 822], [488, 828]]),
  ];
  // le bras levé qui tient le bâton, le coude plié bas
  const arm = [
    member([[548, 355], [508, 425], [470, 358]], [[[0, 22, 22], [1, 18, 18]], [[0, 17, 17], [1, 15, 15]]], 1),
    ellipse(548, 352, 30, 26, -20),
  ];
  const hand = blob([[446, 312], [466, 304], [484, 312], [488, 340], [482, 364], [462, 370], [446, 360], [442, 336]]);
  const sign = wand(458, 432, 490, 82, 24, { leaves: 3, seed: 3 });
  // l'autre bras, plié devant la tunique, tient les rênes
  const reinArm = [
    member([[682, 388], [700, 492], [568, 490]], [[[0, 22, 22], [1, 19, 19]], [[0, 18, 18], [1, 15, 15]]], 1),
    blob([[566, 472], [546, 466], [526, 474], [520, 490], [528, 506], [548, 510], [566, 502]]),
  ];
  const rider = [body, leg, face, helmet, plume, arm, hand, sign, reinArm];

  return [
    h.tail,
    h.farFore,
    halo([h.nearFore, h.nearHind]),
    h.trunk, h.nearFore, h.nearHind,
    h.neck, h.mane,
    // les rênes, de la main à la bouche, passent derrière la tête
    cut(line([[530, 490], [440, 520], h.mouth], 14)),
    halo(h.head), h.head, h.noseband, h.eye,
    halo(rider),
    body,
    halo(leg), leg,
    halo(face), face,
    halo(helmet), helmet, plume,
    halo(reinArm), reinArm,
    halo([arm, sign]), arm, sign, hand,
    // le sol
    poly([[200, 908], [880, 908], [880, 936], [200, 936]]),
  ];
}
