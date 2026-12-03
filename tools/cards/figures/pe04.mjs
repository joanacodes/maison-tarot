// Quatre de Pentacles (Four of Pentacles), d'après la carte de Pamela Colman Smith, 1909 : l'avare couronné, assis
// de face sur un bloc de pierre, serre un denier contre sa poitrine ; un autre est posé sur sa couronne, les deux
// derniers sont couchés sous ses pieds.
import { blob, cut, ellipse, poly } from '../kit/silhouettes/lib.mjs';
import { pentacle } from '../suits.mjs';

const rad = (d) => (d * Math.PI) / 180;

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

// un denier couché sur le sol, vu en perspective : celui de suits.mjs, aplati de k dans la hauteur puis penché de deg
function lying(x, y, r, k, deg) {
  const [c, s] = [Math.cos(rad(deg)), Math.sin(rad(deg))];
  const at = ([u, v]) => [x + u * c - v * k * s, y + u * s + v * k * c];
  const [, star] = pentacle(0, 0, r);
  const n = star.d.match(/-?\d+(\.\d+)?/g).map(Number);
  const corners = Array.from({ length: n.length / 2 }, (_, i) => at([n[2 * i], n[2 * i + 1]]));
  return [ellipse(x, y, r, r * k, deg), cut(poly(corners))];
}
const FLAT = 0.56;

export function draw() {
  // les deux deniers sous ses pieds, un peu écartés l'un de l'autre pour qu'un jour les sépare
  const floorCoins = [[407, 826, 67, -8], [557, 823, 67, 8]];
  // l'homme : le manteau sur les larges épaules et les bras repliés, ouvert sur le cou, la robe sur les genoux
  // jusqu'à l'ourlet
  const body = blob([[452, 470], [432, 468], [414, 478], [402, 500], [399, 540], [400, 583], [398, 620], [393, 642],
    [393, 700], [396, 748], [440, 753], [480, 753], [520, 752], [558, 750], [578, 758], [594, 760], [596, 700],
    [600, 640], [605, 600], [609, 557], [606, 503], [597, 474], [578, 456], [556, 450], [536, 458], [516, 468],
    [500, 478], [468, 478]]);
  // les pieds chaussés, qui sortent sous l'ourlet et se posent sur le haut des deniers
  const feet = [
    blob([[428, 746], [458, 746], [462, 764], [454, 782], [444, 798], [432, 810], [420, 808], [422, 792], [426, 776],
      [426, 760]]),
    blob([[504, 746], [536, 746], [540, 762], [542, 778], [548, 794], [552, 808], [540, 810], [528, 798], [516, 782],
      [506, 766]]),
  ];
  return [
    // le sol, une bande sous les deniers couchés ; la ville du fond est omise
    poly([[262, 878], [738, 878], [738, 918], [262, 918]]),
    // le bloc de pierre sur lequel il est assis : on n'en voit que les côtés, de part et d'autre de la robe, jusqu'aux
    // deniers posés devant lui
    poly([[366, 656], [404, 657], [404, 830], [366, 830]]),
    poly([[588, 666], [622, 668], [622, 830], [588, 830]]),
    floorCoins.map(([x, y, r, deg]) => halo(ellipse(x, y, r, r * FLAT, deg))),
    floorCoins.map(([x, y, r, deg]) => lying(x, y, r, FLAT, deg)),

    // l'homme, détaché du bloc
    halo(body),
    body,
    feet.map(halo),
    feet,

    // le cou, la tête de face, les cheveux gonflés de chaque côté, la couronne carrée
    poly([[470, 456], [496, 456], [498, 484], [468, 484]]),
    blob([[448, 412], [518, 412], [527, 426], [528, 442], [520, 454], [508, 461], [496, 468], [483, 471], [470, 468],
      [458, 461], [446, 454], [438, 442], [439, 426]]),
    poly([[434, 392], [532, 392], [526, 418], [440, 418]]),

    // le denier serré contre la poitrine ; les bras qui l'enserrent restent dans la masse du manteau, et ses mains,
    // posées sur le bord du denier, sont omises : elles l'ouvriraient en croissant
    halo(ellipse(494, 537, 45, 45)),
    pentacle(494, 537, 45),

    // le denier posé sur la couronne, qu'il touche
    pentacle(483, 349, 46),
  ];
}
