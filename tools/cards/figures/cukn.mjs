// Cavalier de Coupes (Knight of Cups), d'après la carte de Pamela Colman Smith, 1909 : test du cheval.
import { blob, cut, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';

const rad = (d) => (d * Math.PI) / 180;
const toward = (deg) => [Math.cos(rad(deg)), Math.sin(rad(deg))];

// la marge qui détache une forme de ce qui est derrière elle : son contour grossi de g / 2 tout autour, ôté de ce qui est
// déjà dessiné
const halo = (shapes, g = 20) => [shapes].flat(Infinity).filter(Boolean)
  .map((s) => cut(s.stroke ? { ...s, width: s.width + g } : { ...s, grow: (s.grow ?? 0) + g }));

// un trait effilé le long d'une courbe, de la demi-largeur w0 au départ à w1 au bout (une queue, une mèche, un panache)
function taper(points, w0, w1) {
  const n = points.length - 1;
  const w = (k) => w0 + ((w1 - w0) * k) / n;
  return member(points, points.slice(0, -1).map((_, k) => [[0, w(k), w(k)], [0.5, w(k + 0.5), w(k + 0.5)],
    ...(k === n - 1 ? [[1, w1, w1]] : [])]), 1);
}

// des points sur un arc entre a et b, bombé de k sur la droite du trajet de a vers b (sans a ni b)
function bulge([ax, ay], [bx, by], k, n = 3) {
  const [dx, dy] = [bx - ax, by - ay];
  const len = Math.hypot(dx, dy);
  return Array.from({ length: n }, (_, i) => {
    const t = (i + 1) / (n + 1);
    const h = 4 * k * t * (1 - t);
    return [ax + dx * t - (dy / len) * h, ay + dy * t + (dx / len) * h];
  });
}

// LE CHEVAL, le même sous les quatre cavaliers : le tronc, l'encolure, la tête et les jambes, leurs longueurs et leurs
// largeurs sont communs ; chaque carte ne donne que l'allure. Il est bâti tourné vers la droite, l'origine au creux du dos
// sous la selle, puis posé : `at` place cette origine, `tilt` cabre le tronc (en degrés, l'avant levé), `facing` -1 le
// tourne vers la gauche. Les angles de l'encolure, de la tête, des os des jambes et des sabots sont ceux du cheval tourné
// vers la droite (0 : vers l'avant, 90 : vers le bas, 180 : vers l'arrière).

// le tronc : le garrot, le dos, la croupe, la fesse, le ventre, le poitrail
const TRUNK = [[75, -18], [40, -5], [0, 0], [-50, 2], [-100, -2], [-150, -10], [-190, 0], [-213, 20], [-226, 58],
  [-222, 100], [-200, 140], [-150, 190], [-100, 212], [-20, 228], [60, 230], [112, 214], [152, 182], [180, 132],
  [188, 90], [176, 50], [140, 12]];
// la tête, de la nuque (0, 0) vers le bout du nez (+u), le chanfrein du côté -v, la ganache du côté +v
const HEAD = [[-10, -24], [30, -32], [80, -31], [125, -27], [160, -22], [180, -10], [186, 8], [178, 24], [160, 31],
  [138, 28], [112, 36], [76, 54], [40, 60], [10, 50], [-6, 28]];
// une oreille, longue et pointue, couchée un peu en arrière
const EAR = [[-8, -14], [14, -26], [6, -50], [-14, -76], [-22, -48]];
// les os des jambes, de l'épaule ou de la hanche au sabot : [bras, avant-bras, canon, paturon], [cuisse, jambe, canon,
// paturon] ; et leurs demi-largeurs [t, devant, derrière] : la jambe s'amincit jusqu'au canon, le boulet fait un nœud
const FORE = {
  top: [132, 105],
  bones: [95, 115, 85, 32],
  widths: [[[0, 40, 40], [1, 33, 32]], [[0, 31, 29], [0.2, 28, 26], [0.65, 21, 19], [1, 19, 18]],
    [[0, 18, 17], [0.5, 15, 14.5], [1, 17, 17]], [[0, 16, 16], [1, 15, 15]]],
};
const HIND = {
  top: [-150, 50],
  bones: [110, 140, 120, 32],
  widths: [[[0, 52, 58], [0.5, 50, 56], [1, 40, 46]], [[0, 38, 42], [0.4, 27, 32], [0.85, 18, 21], [1, 17, 23]],
    [[0, 18, 21], [0.5, 15, 15], [1, 17, 17]], [[0, 16, 16], [1, 15, 15]]],
};
// le sabot, de la couronne (0, 0) à la sole (+u), la pince du côté -v
const HOOF = [[0, -15], [28, -26], [29, 17], [2, 14]];

function horse({ at: [x0, y0], facing = 1, tilt = 0, scale: k = 1, neck: [neckDeg, neckLen, arch], head: headDeg,
  legs, mane = [], tail = [] }) {
  const [c, s] = [Math.cos(rad(-tilt)), Math.sin(rad(-tilt))];
  // du repère du cheval au repère de la carte (avant le retournement), puis le retournement
  const body = ([u, v]) => [x0 + k * (u * c - v * s), y0 + k * (u * s + v * c)];
  const flip = ([x, y]) => [facing === 1 ? x : 2 * x0 - x, y];
  const at = (p) => flip(body(p));

  // la tête : la nuque au bout de l'encolure, tournée selon headDeg
  const [nx, ny] = toward(neckDeg);
  const root = body([125, 20]);
  const poll = [root[0] + nx * neckLen * k, root[1] + ny * neckLen * k];
  const [hc, hs] = toward(headDeg);
  const inHead = ([u, v]) => [poll[0] + k * (u * hc - v * hs), poll[1] + k * (u * hs + v * hc)];
  const headAt = (p) => flip(inHead(p));

  // l'encolure : du poitrail à la gorge par-dessous, de la nuque au garrot par la crinière bombée de `arch`
  const chest = body([178, 60]);
  const throat = inHead([18, 54]);
  const crestTop = inHead([-8, -22]);
  const withers = body([75, -18]);
  const crest = bulge(crestTop, withers, arch * k, 4);
  const neckLine = [chest, ...bulge(chest, throat, 8 * k, 2), throat, inHead([-6, 26]), crestTop, ...crest, withers,
    body([80, 10]), body([120, 70])];

  // une jambe : les os mis bout à bout selon leurs angles, le sabot au bout
  const leg = ({ top, bones, widths }, angles, hoofDeg) => {
    const joints = [body(top)];
    bones.forEach((len, i) => {
      const [dx, dy] = toward(angles[i]);
      const [px, py] = joints.at(-1);
      joints.push([px + dx * len * k, py + dy * len * k]);
    });
    const [hx, hy] = toward(hoofDeg);
    const [cx, cy] = joints.at(-1);
    const hoof = HOOF.map(([u, v]) => flip([cx + k * (u * hx - v * hy), cy + k * (u * hy + v * hx)]));
    return [member(joints.map(flip), widths.map((seg) => seg.map(([t, a, b]) => [t, a * k, b * k])), facing), poly(hoof)];
  };

  return {
    trunk: blob(TRUNK.map(at)),
    neck: blob(neckLine.map(flip)),
    head: [blob(HEAD.map(headAt)), blob(EAR.map(headAt)), blob(EAR.map(([u, v]) => headAt([u + 16, v - 3])))],
    farFore: leg(FORE, legs.farFore, legs.farFore[4] ?? 90),
    nearFore: leg(FORE, legs.nearFore, legs.nearFore[4] ?? 90),
    farHind: leg(HIND, legs.farHind, legs.farHind[4] ?? 90),
    nearHind: leg(HIND, legs.nearHind, legs.nearHind[4] ?? 90),
    // des points utiles aux cartes : la bouche (pour les rênes), la nuque, le garrot, l'attache de la queue
    mouth: headAt([150, 24]),
    poll: flip(poll),
    withers: flip(withers),
    crest: [crestTop, ...crest, withers].map(flip),
    dock: at([-213, 22]),
    at,
    headAt,
    flip,
  };
}

export function draw() {
  const h = horse({
    at: [420, 455], scale: 1, neck: [2, 205, 55], head: 125,
    legs: {
      nearFore: [75, 36, 136, 150, 160],
      farFore: [110, 98, 95, 70, 90],
      nearHind: [75, 120, 85, 65, 90],
      farHind: [85, 135, 110, 100, 110],
    },
  });
  return [
    h.farFore, h.farHind,
    halo([h.nearFore, h.nearHind]),
    h.trunk, h.nearFore, h.nearHind,
    h.neck,
    halo(h.head), h.head,
    poly([[130, 915], [770, 915], [770, 940], [130, 940]]),
  ];
}
