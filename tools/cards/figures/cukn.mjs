// Cavalier de Coupes (Knight of Cups), d'après la carte de Pamela Colman Smith, 1909 : le chevalier en armure, droit sur
// son cheval qui avance au pas, tend la coupe devant lui ; des ailes à son casque et à ses talons.
import { blob, cut, ellipse, line, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { cup } from '../suits.mjs';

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
  // le cheval au pas, la tête ramenée : l'antérieur proche levé, le genou plié, l'autre posé ; la carte coupe la croupe
  // au cadre : on l'achève au-delà (croupe, queue, postérieurs)
  const h = horse({
    at: [420, 455], neck: [2, 205, 55], head: 125, ears: [165, 190],
    legs: {
      nearFore: [75, 30, 135, 150, 165],
      farFore: [120, 100, 92, 70, 90],
      nearHind: [75, 120, 85, 65, 90],
      farHind: [65, 105, 88, 62, 90],
    },
    tail: [[[-20, 30], [-38, 90], [-46, 160], [-44, 225]], 20, 12],
  });

  // le chevalier : le casque rond à visière, ses ailes couchées vers l'arrière, le visage de profil
  const face = blob([[424, 200], [446, 204], [452, 220], [460, 234], [452, 240], [453, 250], [446, 260], [432, 268],
    [414, 264], [408, 240], [412, 214]]);
  const helmet = [
    blob([[356, 262], [350, 236], [352, 205], [362, 180], [380, 162], [404, 150], [432, 147], [452, 154], [464, 168],
      [468, 186], [462, 204], [440, 204], [424, 212], [414, 228], [404, 248], [394, 262], [378, 272]]),
    blob([[384, 166], [360, 148], [330, 136], [296, 128], [266, 125], [250, 131], [266, 141], [292, 145], [274, 156],
      [304, 160], [292, 172], [326, 174], [352, 184], [378, 188]]),
  ];
  const head = [face, helmet];
  // le buste droit, le gorgerin, la cotte qui pend le long du flanc
  const body = [
    blob([[396, 268], [436, 272], [444, 288], [438, 302], [404, 304]]),
    blob([[380, 288], [368, 310], [362, 350], [362, 400], [366, 440], [372, 470], [430, 478], [478, 470], [494, 440],
      [496, 400], [490, 360], [478, 322], [458, 296], [430, 286]]),
    blob([[372, 465], [428, 470], [432, 540], [430, 620], [426, 690], [396, 694], [372, 690], [368, 620], [366, 540]]),
  ];
  // la jambe pliée, le genou en avant, le pied à l'étrier ; l'aile au talon
  const leg = [
    member([[418, 480], [488, 548], [478, 688]], [[[0, 30, 30], [1, 22, 22]], [[0, 20, 20], [0.5, 16, 17], [1, 14, 14]]],
      1),
    blob([[462, 680], [486, 678], [502, 692], [526, 708], [496, 716], [466, 714], [452, 702]]),
    blob([[458, 690], [420, 684], [380, 686], [348, 694], [374, 702], [358, 712], [394, 714], [430, 716], [458, 712]]),
  ];
  // le bras qui tend la coupe, l'épaulière ronde, le gantelet serré sous le nœud
  const arm = [
    member([[414, 330], [446, 388], [548, 382]], [[[0, 24, 24], [1, 19, 19]], [[0, 18, 18], [1, 15, 15]]], 1),
    ellipse(420, 330, 30, 24, 20),
    blob([[540, 364], [560, 360], [580, 362], [594, 370], [596, 386], [588, 398], [566, 400], [546, 396], [538, 382]]),
  ];
  // l'autre main tient les rênes contre l'encolure
  const reinHand = blob([[482, 424], [500, 418], [514, 426], [516, 444], [504, 454], [486, 450]]);
  const rider = [body, leg, head, arm, reinHand];
  const sign = cup(585, 250, 175);

  return [
    h.tail,
    h.farFore, h.farHind,
    halo([h.nearFore, h.nearHind]),
    h.trunk, h.nearFore, h.nearHind,
    h.neck,
    // les rênes, de la main à la bouche, passent derrière la tête
    cut(line([[500, 440], [560, 520], h.mouth], 14)),
    halo(h.head), h.head, h.noseband, h.eye,
    halo([rider, sign]),
    body,
    halo(leg), leg,
    halo(face), face,
    halo(helmet), helmet,
    halo(arm), arm, reinHand,
    sign,
    // le sol
    poly([[140, 910], [770, 910], [770, 938], [140, 938]]),
  ];
}
