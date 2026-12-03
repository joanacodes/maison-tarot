// Quatre de Bâtons (Four of Wands), d'après la carte de Pamela Colman Smith, 1909 : les quatre bâtons plantés au premier
// plan portent une grande guirlande nouée de rubans ; derrière, deux femmes lèvent leurs bouquets devant le château à la
// tour pointue.
import { blob, circle, cut, ellipse, limb, line, poly } from '../kit/silhouettes/lib.mjs';
import { wand } from '../suits.mjs';

// la marge qui détache une forme (ou une liste de formes) de ce qui est derrière elle
const halo = (s) => (Array.isArray(s) ? s.map(halo) : cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 }));

// des feuilles rondes posées le long d'une ligne, pour le bord de la guirlande : un rayon qui varie un peu d'un cercle
// à l'autre, pour que le bord moutonne
function scallops(points, step, r) {
  const out = [];
  for (let i = 0; i < points.length - 1; i += 1) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[i + 1];
    const n = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / step));
    for (let j = 0; j < n; j += 1) {
      const t = j / n;
      out.push(circle(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, r * (1 + 0.22 * Math.sin((out.length + 1) * 2.1))));
    }
  }
  return out;
}

// un bouquet levé : quelques fleurs rondes serrées
const bouquet = (x, y, r) => [circle(x, y, r), circle(x - r * 0.8, y + r * 0.35, r * 0.75),
  circle(x + r * 0.8, y + r * 0.35, r * 0.75), circle(x, y - r * 0.75, r * 0.75)];

export function draw() {
  // les quatre bâtons, plantés dans la plaine au premier plan
  const wands = [
    wand(330, 878, 329, 163, 25, { leaves: 2, seed: 1 }),
    wand(395, 878, 392, 192, 25, { leaves: 2, seed: 2 }),
    wand(617, 878, 611, 207, 25, { leaves: 2, seed: 3 }),
    wand(687, 878, 683, 177, 25, { leaves: 2, seed: 4 }),
  ];
  // les deux femmes : celle de gauche, de face, lève ses deux bouquets à bout de bras ; celle de droite, tournée vers
  // elle, en lève un et tend l'autre main vers le bas
  const women = [
    blob([[468, 652], [480, 652], [486, 660], [505, 664], [504, 700], [500, 730], [492, 760], [484, 796], [455, 797],
      [426, 796], [429, 770], [433, 720], [436, 670], [458, 660]]),
    circle(472, 636, 16),
    limb(441, 666, 8, 431, 600, 7),
    limb(503, 664, 8, 518, 600, 7),
    bouquet(436, 584, 13),
    bouquet(521, 586, 12),
    blob([[540, 656], [562, 652], [576, 664], [576, 700], [574, 740], [572, 770], [570, 796], [540, 797], [516, 796],
      [520, 760], [524, 720], [528, 680]]),
    circle(557, 636, 15),
    limb(536, 664, 8, 552, 604, 7),
    blob([[572, 700], [586, 704], [592, 714], [584, 722], [572, 720]]),
    bouquet(566, 590, 12),
  ];
  return [
    // le château au fond : à gauche les bâtiments en gradins et leurs tourelles, au milieu la tour ronde au toit
    // pointu, à droite le rempart crénelé et le pignon d'une maison ; le pont et les petits personnages de gauche
    // sont omis
    poly([[257, 800], [257, 727], [268, 724], [281, 700], [281, 664], [276, 664], [290, 638], [304, 664], [299, 664],
      [299, 672], [330, 668], [330, 600], [355, 590], [355, 584], [363, 556], [371, 584], [371, 600], [405, 606],
      [405, 597], [419, 597], [419, 606], [487, 606], [487, 528], [478, 528], [528, 448], [580, 528], [572, 528],
      [572, 560], [580, 560], [580, 551], [595, 551], [595, 563], [634, 563], [640, 546], [652, 532], [664, 546],
      [669, 563], [712, 563], [712, 554], [726, 554], [726, 563], [743, 563], [743, 800]]),
    // la fenêtre ronde sous le toit de la tour
    cut(circle(529, 543, 8)),
    // la plaine du premier plan, où sont plantés les bâtons, séparée du pied du château par la ligne d'horizon
    poly([[257, 814], [743, 814], [743, 925], [257, 925]]),
    halo(women),
    women,

    // les bâtons devant le château et la plaine
    halo(wands),
    // la guirlande, nouée en haut des bâtons des bords et qui pend entre ceux du milieu ; posée après leur marge, elle
    // fait corps avec eux, comme un dais (les roses et les fruits qu'elle porte sont omis)
    blob([[336, 226], [352, 234], [372, 250], [394, 266], [412, 274], [440, 270], [470, 278], [500, 282], [530, 276],
      [560, 270], [590, 264], [615, 250], [640, 238], [662, 232], [682, 232], [684, 262], [672, 300], [656, 336],
      [630, 348], [605, 344], [588, 362], [560, 377], [528, 387], [494, 390], [460, 381], [430, 366], [406, 344],
      [392, 320], [374, 298], [356, 274], [338, 254]]),
    scallops([[340, 256], [372, 300], [404, 344], [440, 372], [494, 390], [540, 382], [586, 362], [630, 348],
      [662, 318], [682, 268]], 26, 14),
    scallops([[396, 268], [450, 272], [500, 284], [560, 272], [616, 250]], 30, 11),
    wands,

    // les rubans noués en haut des bâtons des bords : deux boucles et des bouts qui pendent au-dehors
    poly([[315, 214], [345, 214], [345, 232], [315, 232]]),
    ellipse(302, 212, 17, 11, -18),
    ellipse(358, 206, 17, 11, 18),
    line([[316, 230], [304, 252], [300, 276], [294, 300], [298, 318]], 11),
    poly([[669, 224], [698, 224], [698, 242], [669, 242]]),
    ellipse(656, 216, 17, 11, -18),
    ellipse(711, 220, 17, 11, 18),
    line([[696, 240], [708, 262], [712, 288], [720, 312], [716, 326]], 11),
  ];
}
