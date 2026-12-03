// Roi de Pentacles (King of Pentacles), d'après la carte de Pamela Colman Smith, 1909 : le roi assis de face sur son trône aux têtes de taureau, couronné de fleurs, dans sa robe semée de grappes, le sceptre au globe dans la main droite, le denier posé sur le genou sous la main gauche, le pied en armure.
import { blob, chain, circle, cut, ellipse, line, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { pentacle } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

// une tête de taureau vue de face : le front entre les cornes, le long chanfrein jusqu'au mufle, les oreilles
// tendues de côté (`ears`), les cornes en croissant, plus ou moins ouvertes (`spread`)
function bull(cx, top, { spread = 1, ears = true } = {}) {
  const horn = (side) => chain([[16, 6, 10], [16 + 18 * spread, 0, 8], [16 + 28 * spread, -18, 7]]
    .map(([u, v, r]) => [cx + side * u, top + v, r]));
  return [
    blob([[-18, 0], [18, 0], [26, 14], [22, 32], [16, 50], [14, 64], [0, 70], [-14, 64], [-16, 50], [-22, 32],
      [-26, 14]].map(([u, v]) => [cx + u, top + v])),
    ears ? [ellipse(cx - 32, top + 22, 13, 7, 25), ellipse(cx + 32, top + 22, 13, 7, -25)] : [],
    horn(-1),
    horn(1),
  ];
}

// une grappe de raisin pendue à sa queue : quatre grains, trois, deux, un, serrés, découpés dans la robe
function grapes(cx, cy) {
  const rows = [[-19.5, -6.5, 6.5, 19.5], [-13, 0, 13], [-6.5, 6.5], [0]];
  return [
    ...rows.flatMap((row, k) => row.map((u) => circle(cx + u, cy + k * 11.3, 7.5))),
    line([[cx, cy - 6], [cx + 6, cy - 18]], 14),
  ].map(cut);
}

export function draw() {
  // le roi : la robe, des épaules au sol, les genoux écartés, la jambe gauche avancée
  const robe = blob([[480, 360], [446, 366], [420, 382], [404, 404], [396, 440], [394, 500], [400, 560], [408, 620],
    [408, 700], [404, 800], [398, 856], [400, 886], [500, 890], [590, 888], [620, 864], [636, 820], [660, 776],
    [684, 720], [694, 660], [696, 612], [680, 556], [664, 500], [654, 450], [640, 412], [620, 386], [596, 368],
    [566, 360]]);
  // la tête de face, le bonnet rond, le capuchon qui l'enveloppe et tombe sur les épaules
  const cap = blob([[470, 286], [468, 268], [480, 256], [500, 250], [522, 249], [542, 252], [558, 261], [565, 276],
    [563, 290]]);
  const hood = blob([[462, 330], [466, 300], [480, 288], [518, 286], [556, 288], [570, 300], [574, 330], [578, 360],
    [560, 376], [520, 382], [482, 376], [462, 360]]);
  // la couronne de fleurs, une guirlande en arc au-dessus du bonnet, semée de roses
  const wreath = [
    line([[438, 250], [452, 228], [474, 213], [503, 206], [532, 211], [556, 222], [574, 240]], 14),
    circle(438, 252, 12), circle(470, 216, 11), circle(504, 205, 13), circle(540, 214, 11), circle(573, 240, 12),
  ];
  // les bras : le droit le long du corps jusqu'au sceptre, le gauche plié, la main posée sur le bord du denier
  const arms = [
    member([[424, 396], [402, 494], [376, 534]], [[[0, 22, 22], [1, 22, 20]], [[0, 20, 19], [1, 16, 16]]], -1),
    member([[630, 398], [664, 466], [634, 468]], [[[0, 22, 22], [1, 22, 20]], [[0, 19, 18], [1, 16, 16]]], 1),
  ];
  const hand = blob([[642, 466], [630, 454], [610, 451], [591, 456], [582, 468], [585, 480], [600, 484], [620, 483],
    [636, 478]]);
  // le sceptre au globe, tenu droit, et le poing serré dessus
  const sceptre = [circle(365, 444, 24), line([[368, 466], [391, 588]], 14)];
  const fist = blob([[352, 524], [372, 518], [392, 524], [396, 542], [390, 558], [370, 562], [354, 552]]);
  // la jambe gauche en armure qui sort de la robe, le soleret pointé ; la hure de sanglier sous le pied est omise
  const foot = blob([[606, 748], [636, 750], [642, 784], [668, 800], [698, 820], [690, 832], [640, 834], [608, 826],
    [600, 790]]);
  const bulls = [bull(362, 230), bull(631, 230)];
  const armrests = [poly([[298, 598], [400, 598], [400, 880], [298, 880]]),
    poly([[652, 598], [724, 598], [724, 880], [652, 880]])];
  return [
    // le trône de pierre : on ne garde du dossier que ses deux montants coiffés d'une tête de taureau, pour que la
    // tête du roi s'y découpe sur le vide ; puis les accoudoirs, deux blocs posés devant, le taureau sculpté sur
    // celui de gauche ; la vigne, le jardin et le château du fond sont omis
    poly([[316, 300], [408, 300], [408, 612], [316, 612]]),
    poly([[592, 300], [670, 300], [670, 612], [592, 612]]),
    bulls.flat(Infinity).map(halo),
    bulls,
    armrests.map(halo),
    armrests,
    bull(349, 664, { spread: 0.5, ears: false }).flat(Infinity).map(cut),
    // le sol
    poly([[236, 880], [764, 880], [764, 928], [236, 928]]),

    // le roi assis, détaché du trône et du sol
    [robe, cap, hood, wreath, foot].flat().map(halo),
    robe,
    // les genoux sous la robe, et le pli de la jambe gauche qui s'avance
    cut(line([[414, 620], [470, 608], [530, 616], [580, 608], [640, 606], [688, 616]], 14)),
    cut(line([[540, 640], [566, 700], [596, 752]], 14)),
    // les grappes de raisin semées sur la robe
    grapes(458, 436), grapes(462, 664), grapes(616, 650), grapes(470, 790),
    // la tête posée sur les épaules, le bonnet détaché du capuchon par un trait, la couronne de fleurs
    halo(hood),
    hood,
    cap,
    cut(line([[466, 292], [516, 296], [568, 292]], 14)),
    // le visage, dans l'ouverture du capuchon
    cut(line(Array.from({ length: 13 }, (_, i) => [521 + 32 * Math.cos((i * Math.PI) / 12),
      294 + 44 * Math.sin((i * Math.PI) / 12)]), 14)),
    wreath,
    // la jambe en armure
    foot,
    // le bras gauche, puis le denier posé sur le genou, détaché du bras et de la robe ; la main posée sur son bord
    // s'y soude, pour que le disque reste entier
    [...arms, hand].map(halo),
    arms,
    halo(circle(597, 527, 49)),
    pentacle(597, 527, 49),
    hand,
    // le sceptre, détaché de l'épaule, et le poing serré dessus
    [...sceptre, fist].map(halo),
    sceptre,
    fist,
  ];
}
