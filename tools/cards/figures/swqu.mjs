// Reine d’Épées (Queen of Swords), d'après la carte de Pamela Colman Smith, 1909 : la reine assise de profil sur son trône de pierre, l'épée dressée dans la main droite, la main gauche levée, ouverte.
import { blob, circle, cut, ellipse, limb, line, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { sword } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

// un croissant : le disque (cx, cy, r) moins le disque de rayon r2 décalé de `dx` (positif : le creux à droite,
// négatif : à gauche), le contour pris entre les deux points où leurs bords se croisent
function crescent(cx, cy, r, dx, r2) {
  const pts = [];
  const half = Math.acos((r * r + dx * dx - r2 * r2) / (2 * r * Math.abs(dx)));
  const toward = dx > 0 ? 0 : Math.PI;
  for (let i = 0; i <= 32; i += 1) {
    const a = toward + half + ((2 * Math.PI - 2 * half) * i) / 32;
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  const b0 = Math.atan2(pts[32][1] - cy, pts[32][0] - (cx + dx));
  let b1 = Math.atan2(pts[0][1] - cy, pts[0][0] - (cx + dx));
  while (b1 > b0) b1 -= 2 * Math.PI;
  for (let i = 1; i < 32; i += 1) {
    const b = b0 + ((b1 - b0) * i) / 32;
    pts.push([cx + dx + r2 * Math.cos(b), cy + r2 * Math.sin(b)]);
  }
  return poly(pts);
}

export function draw() {
  const body = blob([[405, 408], [385, 420], [362, 432], [346, 448], [336, 472], [330, 510], [330, 555], [334, 600],
    [420, 602], [505, 602], [512, 640], [516, 700], [518, 760], [522, 820], [528, 870], [534, 906], [600, 908],
    [650, 912], [702, 906], [698, 876], [688, 836], [674, 786], [662, 740], [654, 700], [650, 660], [650, 630],
    [642, 606], [618, 592], [585, 586], [560, 578], [540, 560], [530, 530], [528, 500], [530, 470], [520, 452],
    [490, 442], [460, 434], [440, 428]]);
  const head = [
    blob([[392, 350], [415, 345], [436, 350], [441, 362], [446, 372], [450, 381], [444, 387], [445, 393], [441, 398],
      [440, 404], [430, 411], [412, 413], [398, 408], [388, 395], [384, 375], [386, 360]]),
    line([[412, 402], [424, 436]], 34),
    // le voile qui tombe de la couronne sur la nuque et les épaules
    blob([[352, 348], [392, 348], [398, 380], [402, 412], [392, 434], [370, 444], [352, 440], [346, 410], [348, 380]]),
  ];
  // la couronne : le bandeau et ses quatre fleurons ronds
  const crown = [
    poly([[358, 353], [360, 333], [445, 333], [444, 353]]),
    ...[[358, 318], [384, 314], [416, 314], [442, 318]].map(([x, y]) => ellipse(x, y, 12.5, 16)),
  ];
  // le bras gauche levé, l'avant-bras dressé, la main ouverte paume en l'air, le pouce écarté
  const raisedArm = [
    member([[515, 456], [584, 494], [597, 432]], [[[0, 20, 20], [0.5, 18, 18], [1, 16, 16]],
      [[0, 16, 16], [0.6, 13, 13], [1, 12, 12]]], -1),
    blob([[586, 438], [596, 420], [606, 404], [610, 390], [618, 386], [624, 394], [638, 382], [654, 372], [665, 374],
      [662, 388], [648, 404], [632, 420], [616, 434], [600, 446]]),
  ];
  const blade = sword(553, 607, 557, 108, 17);
  const fist = blob([[505, 546], [520, 538], [545, 537], [565, 542], [572, 556], [566, 570], [545, 575], [520, 572],
    [506, 562]]);
  return [
    // le trône de pierre, vu de côté : le dossier étroit roulé en volute en haut, le rail du siège, puis le pied
    // sculpté qui se creuse en sablier avant de s'évaser sur le sol ; ses papillons sont omis
    blob([[262, 430], [285, 422], [312, 421], [338, 426], [350, 440], [350, 610], [292, 610], [290, 560], [288, 500],
      [282, 478]]),
    circle(273, 453, 26),
    cut(circle(274, 454, 8)),
    poly([[285, 598], [588, 598], [588, 628], [285, 628]]),
    blob([[292, 628], [548, 628], [540, 660], [522, 700], [500, 740], [494, 780], [500, 820], [518, 860], [532, 906],
      [306, 906], [318, 870], [336, 830], [345, 790], [340, 750], [322, 712], [300, 670]]),
    cut(line([[280, 634], [592, 634]], 14)),
    // ce qui est sculpté dans le pied : le bord de la vasque sous le siège, la tête d'angelot ailée, les deux
    // croissants tournés l'un vers l'autre
    cut(line([[302, 680], [340, 714], [385, 731], [430, 737], [475, 731], [512, 712], [540, 682]], 14)),
    cut(circle(442, 674, 18)),
    cut(ellipse(408, 668, 17, 9, 20)),
    cut(ellipse(476, 668, 17, 9, -20)),
    cut(crescent(410, 790, 23, 13, 19)),
    cut(crescent(474, 790, 23, -13, 19)),
    // le sol ; les nuages, l'oiseau et les arbres du fond sont omis
    poly([[238, 904], [764, 904], [764, 934], [238, 934]]),

    // la reine assise de profil, tournée vers la droite, le manteau qui tombe du siège jusqu'au sol, la robe longue
    // qui descend des genoux sur ses pieds ; fendus dedans, le bord du manteau sur l'épaule et devant les jambes, et le
    // dessus de l'avant-bras droit
    halo(body),
    body,
    cut(line([[414, 446], [406, 500], [400, 560], [398, 600]], 14)),
    cut(line([[596, 640], [592, 720], [592, 800], [596, 880]], 14)),
    cut(line([[404, 528], [460, 530], [500, 536]], 14)),
    // la tête de profil, le voile, la couronne
    head,
    crown.map(halo),
    crown,

    // le bras levé passe derrière l'épée
    raisedArm,
    // l'épée dressée, tenue droite par la poignée ; la main fermée dessus, rattachée à la manche par le poignet
    blade.map(halo),
    blade,
    halo(fist),
    limb(492, 556, 14, 512, 556, 16),
    fist,
    // la garde, que le jour de la main avait entamée, posée de nouveau au-dessus du poing
    blade[2],
  ];
}
