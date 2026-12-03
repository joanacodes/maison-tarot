// Cavalier de Pentacles (Knight of Pentacles), d'après la carte de Pamela Colman Smith, 1909 : le chevalier en armure,
// immobile sur son lourd cheval arrêté, regarde le denier qu'il tient dans sa main ouverte.
import { blob, circle, cut, ellipse, line, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { pentacle } from '../suits.mjs';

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
  // le cheval arrêté, les quatre pieds au sol, l'encolure dressée, la tête presque à la verticale ; la carte coupe la
  // croupe au cadre : on l'achève au-delà (croupe, queue, postérieurs)
  const h = horse({
    at: [445, 455], scale: 0.98, neck: [-49, 168, 28], head: 77, ears: [228, 250],
    legs: {
      nearFore: [100, 90, 90, 62, 90],
      farFore: [80, 80, 87, 60, 90],
      nearHind: [70, 112, 90, 62, 90],
      farHind: [56, 98, 86, 62, 90],
    },
    tail: [[[-20, 30], [-36, 90], [-42, 160], [-40, 225]], 20, 12],
  });

  // le chevalier : la salade à visière levée, le visage de profil, le bouquet de feuilles de chêne à l'arrière
  const face = blob([[430, 222], [452, 226], [462, 238], [470, 252], [462, 258], [464, 268], [456, 278], [440, 284],
    [424, 280], [418, 256], [420, 234]]);
  const helmet = [
    blob([[360, 290], [358, 262], [366, 232], [384, 206], [410, 188], [440, 180], [466, 186], [480, 200], [482, 218],
      [470, 224], [448, 222], [430, 230], [420, 248], [414, 268], [400, 284], [380, 294]]),
    ...[[338, 200, 21], [364, 182, 17], [330, 228, 17], [356, 214, 18]].map(([x, y, r]) => circle(x, y, r)),
  ];
  // le buste, le gorgerin, la ceinture ; la longue cotte qui pend sous le ventre du cheval
  const body = [
    blob([[412, 282], [440, 284], [446, 298], [436, 308], [414, 306]]),
    blob([[384, 294], [362, 330], [358, 380], [362, 430], [372, 466], [440, 476], [468, 472], [488, 446], [498, 404],
      [488, 360], [466, 336], [446, 316], [420, 296]]),
    blob([[420, 486], [470, 496], [506, 540], [516, 560], [518, 680], [506, 776], [470, 782], [440, 780], [420, 776],
      [416, 680], [414, 560]]),
  ];
  // la jambe, le genou en avant, le pied à l'étrier pointé vers l'avant
  const leg = [
    member([[420, 478], [530, 548], [552, 682]], [[[0, 32, 32], [1, 23, 23]], [[0, 21, 21], [0.5, 17, 17], [1, 15, 15]]],
      1),
    blob([[536, 672], [560, 668], [590, 676], [628, 688], [596, 700], [560, 704], [540, 698]]),
  ];
  // le bras tendu, la main ouverte sous le denier
  const arm = [
    member([[428, 326], [486, 396], [548, 380]], [[[0, 25, 25], [1, 19, 19]], [[0, 18, 18], [1, 15, 15]]], 1),
    ellipse(424, 324, 32, 27, 30),
    blob([[540, 364], [566, 361], [590, 362], [614, 363], [618, 376], [592, 386], [566, 392], [544, 394]]),
  ];
  // l'autre main tient les rênes devant la selle
  const reinHand = blob([[494, 438], [514, 432], [530, 442], [532, 462], [518, 472], [498, 468]]);
  const rider = [body, leg, helmet, face, arm, reinHand];
  const sign = pentacle(593, 300, 50);

  return [
    h.tail,
    h.farFore, h.farHind,
    halo([h.nearFore, h.nearHind]),
    h.trunk, h.nearFore, h.nearHind,
    h.neck,
    // les rênes, de la main à la bouche, passent derrière la tête
    cut(line([[516, 452], [600, 482], h.mouth], 14)),
    halo(h.head), h.head, h.noseband, h.eye,
    halo([rider, sign]),
    body,
    halo(leg), leg,
    halo(face), face,
    halo(helmet), helmet,
    halo(arm), arm, reinHand,
    halo(sign), sign,
    // le sol
    poly([[150, 908], [770, 908], [770, 936], [150, 936]]),
  ];
}
