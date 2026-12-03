// Cavalier d'Épées (Knight of Swords), d'après la carte de Pamela Colman Smith, 1909 : le chevalier en armure, penché
// en avant, l'épée levée, charge au grand galop, la cape et le panache rejetés par le vent.
import { blob, cut, ellipse, line, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { sword } from '../suits.mjs';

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
  // le cheval au grand galop vers la gauche, la tête tendue, les antérieurs lancés en avant au-dessus du tertre, un
  // postérieur ramené sous le ventre, l'autre qui pousse en arrière ; la carte coupe l'arrière-main au cadre : on
  // l'achève au-delà (croupe, postérieurs, queue au vent), sans les étendre en arrière, ce qui sortirait du dessin
  const h = horse({
    at: [637, 492], scale: 0.95, tilt: 5, facing: -1, neck: [-19, 147, 30], head: 32, ears: [200, 228],
    legs: {
      nearFore: [70, 35, 38, 40, 55],
      farFore: [55, 15, 25, 35, 50],
      nearHind: [62, 102, 48, 38, 50],
      farHind: [98, 140, 92, 120, 95],
    },
    mane: [[0.1, 58, 45, 18], [0.32, 64, 45, 19], [0.54, 58, 45, 18], [0.76, 46, 45, 16]],
    tail: [[[-30, -12], [-60, -18], [-88, -10]], 20, 10],
  });

  // la cape rouge qui claque derrière lui
  const cape = blob([[570, 340], [610, 306], [660, 284], [720, 264], [772, 252], [822, 256], [792, 284], [830, 304],
    [800, 336], [834, 368], [796, 398], [820, 438], [778, 456], [784, 504], [740, 498], [732, 530], [700, 484],
    [660, 444], [620, 412], [590, 390]]);
  // le buste penché sur l'encolure, l'épaulière ronde
  const body = [
    blob([[560, 350], [600, 330], [650, 340], [700, 380], [740, 440], [752, 500], [746, 560], [720, 600], [680, 610],
      [650, 590], [630, 540], [600, 470], [570, 420], [552, 385]]),
    ellipse(694, 384, 38, 32, 0),
  ];
  // le casque à visière, le visage de profil tendu vers l'avant, le panache couché par le vent
  const face = blob([[570, 296], [552, 304], [544, 318], [530, 334], [544, 340], [544, 350], [554, 362], [572, 368],
    [590, 358], [598, 334], [590, 306]]);
  const helmet = blob([[514, 292], [530, 270], [552, 254], [582, 246], [610, 252], [630, 268], [640, 292], [636, 318],
    [622, 338], [604, 342], [598, 322], [590, 306], [566, 302], [540, 302]]);
  const plume = blob([[604, 258], [628, 230], [662, 204], [704, 180], [752, 156], [774, 152], [748, 184], [770, 190],
    [730, 214], [742, 228], [700, 238], [664, 260], [634, 276]]);
  // la jambe tendue vers l'avant, le soleret pointé vers le bas
  const leg = [
    member([[705, 575], [642, 612], [566, 752]], [[[0, 30, 30], [1, 24, 24]], [[0, 22, 22], [0.5, 18, 18], [1, 15, 15]]],
      1),
    blob([[580, 742], [566, 760], [548, 776], [526, 794], [552, 792], [580, 784], [600, 772], [596, 752]]),
  ];
  // le bras qui brandit l'épée, le poing sur la poignée
  const arm = member([[540, 360], [482, 322], [410, 284]], [[[0, 22, 22], [1, 18, 18]], [[0, 17, 17], [1, 15, 15]]], 1);
  const fist = blob([[366, 262], [392, 256], [412, 266], [414, 290], [400, 302], [376, 300], [362, 288]]);
  const sign = sword(394, 312, 335, 45, 20);
  // l'autre bras tient les rênes au ras de l'encolure
  const reinArm = [
    member([[680, 395], [640, 430], [604, 440]], [[[0, 21, 21], [1, 18, 18]], [[0, 17, 17], [1, 15, 15]]], 1),
    blob([[612, 424], [594, 422], [580, 432], [580, 450], [594, 458], [612, 454]]),
  ];
  const rider = [cape, body, leg, face, helmet, plume, arm, fist, sign, reinArm];

  return [
    h.tail,
    h.farFore, h.farHind,
    halo([h.nearFore, h.nearHind]),
    h.trunk, h.nearFore, h.nearHind,
    h.neck, h.mane,
    // les rênes, de la main à la bouche, passent derrière la tête
    cut(line([[596, 442], [480, 470], h.mouth], 14)),
    halo(h.head), h.head, h.noseband, h.eye,
    halo(rider),
    cape,
    // le bras droit, du côté caché, passe derrière la tête
    halo([arm, sign, fist]), arm, sign, fist,
    halo(body), body,
    halo(leg), leg,
    halo(face), face,
    halo(helmet), helmet, plume,
    halo(reinArm), reinArm,
    // le tertre sous les antérieurs, puis le sol
    poly([[200, 940], [206, 904], [236, 878], [280, 864], [330, 860], [384, 868], [428, 886], [462, 908], [520, 922],
      [600, 926], [760, 920], [936, 906], [936, 940]]),
  ];
}
