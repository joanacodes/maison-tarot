// Roi de Coupes (King of Cups), d'après la carte de Pamela Colman Smith, 1909 : le roi assis de face sur son trône de pierre qui flotte sur la mer, la coupe dans la main droite, le sceptre court dans la gauche, le poisson qui saute à gauche.
import { blob, circle, cut, line, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { cup } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

// une vague : une ligne ondulée de x0 à x1 autour de y, d'amplitude a et de période p
function wave(x0, x1, y, a, p, width) {
  const pts = [];
  for (let x = x0; x <= x1 + 0.1; x += 6) pts.push([x, y + a * Math.sin(((x - x0) / p) * 2 * Math.PI)]);
  return line(pts, width);
}

export function draw() {
  // le dossier du trône, une large arche dont les deux bouts s'enroulent en volutes ; on n'en garde que le bord,
  // pour que la tête et les épaules s'y découpent sur le vide
  const back = blob([[356, 356], [346, 365], [331, 367], [319, 358], [315, 344], [319, 328], [331, 313], [352, 299],
    [382, 284], [420, 268], [460, 256], [500, 249], [545, 248], [585, 256], [625, 274], [652, 289], [676, 307],
    [695, 326], [703, 345], [700, 360], [689, 369], [674, 369], [664, 362], [650, 380], [600, 420], [420, 420],
    [370, 380]], 0.8);
  const hollow = blob([[366, 352], [374, 330], [398, 313], [432, 298], [470, 288], [510, 283], [550, 284], [590, 292],
    [624, 307], [646, 326], [652, 348], [630, 420], [390, 420]]);
  // l'accoudoir droit, un rouleau de pierre sur sa colonne
  const armrest = [
    blob([[648, 556], [700, 552], [728, 558], [741, 576], [732, 594], [712, 602], [652, 600]]),
    poly([[674, 596], [712, 596], [712, 802], [674, 802]]),
  ];
  // le roi : le manteau jeté sur l'épaule droite, qui tombe à gauche jusqu'à l'estrade, et la robe sur les genoux ;
  // le poisson pendu à son cou est omis
  const cloak = blob([[436, 340], [404, 350], [380, 372], [358, 410], [338, 450], [316, 495], [302, 540], [299, 600],
    [299, 700], [300, 780], [302, 812], [330, 828], [400, 832], [436, 816], [440, 600], [450, 420]]);
  const robe = blob([[470, 312], [552, 312], [584, 334], [618, 354], [640, 380], [650, 440], [652, 520], [664, 590],
    [676, 660], [682, 740], [686, 826], [640, 842], [560, 845], [490, 842], [420, 838], [404, 820], [412, 700],
    [424, 600], [436, 450], [430, 340]]);
  // la tête de face, élargie en haut par les rabats de la coiffe, le menton un peu tourné vers la droite
  const head = blob([[460, 256], [566, 256], [567, 282], [560, 300], [546, 314], [524, 322], [502, 319], [486, 311],
    [470, 300], [461, 282]]);
  // la couronne évasée, plate sur le dessus, ses boutons aux coins et au milieu
  const crown = [
    poly([[446, 208], [576, 208], [558, 256], [454, 256]]),
    blob([[446, 210], [476, 202], [510, 197], [544, 199], [574, 208], [544, 214], [476, 214]]),
    circle(446, 210, 9), circle(574, 210, 9), circle(513, 196, 8),
  ];
  // le bras droit plié, le coude écarté sur le manteau ; le bras gauche plié, la main au sceptre
  const rightArm = member([[404, 390], [352, 492], [400, 530]],
    [[[0, 22, 22], [1, 24, 22]], [[0, 24, 22], [1, 18, 18]]], -1);
  const leftArm = member([[616, 384], [646, 488], [676, 514]],
    [[[0, 24, 24], [1, 24, 22]], [[0, 22, 20], [1, 17, 17]]], 1);
  // les mains : la droite serrée sur la tige de la coupe, la gauche sur le sceptre
  const rightHand = blob([[388, 508], [410, 502], [438, 505], [452, 518], [448, 538], [432, 550], [404, 549],
    [388, 536]]);
  const leftHand = blob([[668, 496], [688, 492], [704, 500], [706, 520], [700, 536], [684, 540], [668, 530]]);
  // le sceptre court, fini en fleur évasée
  const sceptre = [
    poly([[668, 400], [718, 400], [700, 424], [688, 424]]),
    circle(694, 440, 11),
    poly([[684, 430], [704, 430], [702, 552], [686, 552]]),
  ];
  // les pieds : le droit pend au bord de l'estrade, le gauche posé, la pointe tournée en dehors
  const feet = [
    blob([[494, 818], [530, 814], [540, 840], [534, 872], [518, 888], [500, 880], [492, 850]]),
    blob([[628, 818], [660, 818], [686, 836], [680, 850], [650, 848], [628, 840]]),
  ];
  const figure = [cloak, robe, rightArm, leftArm, feet];
  const theCup = cup(436, 424, 150, 0, { rim: true });
  const platform = poly([[312, 828], [712, 800], [762, 862], [762, 880], [300, 880], [300, 866]]);
  return [
    // la mer : des vagues de part et d'autre du trône, la plus basse à gauche seulement, où l'estrade ne la cache
    // pas ; le navire du fond est omis
    [730, 760, 790, 820, 850].map((y) => wave(236, 752, y, 5, 70, 14)),
    wave(236, 284, 880, 5, 70, 14),
    // le poisson qui saute à gauche, la tête hors de l'eau, l'œil découpé
    blob([[238, 676], [252, 664], [276, 662], [292, 672], [296, 688], [284, 698], [262, 700], [244, 698]]),
    cut(circle(272, 680, 7)),

    // l'estrade de pierre, posée sur l'eau, et la vague qui passe dessous
    halo(platform),
    platform,
    wave(236, 764, 912, 5, 70, 14),

    // le trône : le bord du dossier en arche, l'œil de ses volutes, l'accoudoir droit
    back,
    cut(hollow),
    cut(circle(336, 343, 9)),
    cut(circle(684, 348, 9)),
    armrest.map(halo),
    armrest,

    // le roi assis, détaché du trône et de l'estrade
    [...figure, head, crown].flat(Infinity).map(halo),
    figure,
    // la tête détachée du col, et la couronne posée dessus
    halo(head),
    head,
    crown,
    cut(line([[452, 263], [572, 263]], 14)),
    // ce qui se lit par des jours dans la masse : l'avant-bras droit sur le manteau, le bord du manteau, les genoux,
    // la jambe gauche sous la robe
    cut(line([[370, 448], [338, 490], [350, 534], [388, 552]], 14)),
    cut(line([[442, 600], [430, 700], [418, 820]], 14)),
    cut(line([[480, 606], [540, 600], [600, 596], [650, 590]], 14)),
    cut(line([[556, 626], [552, 720], [552, 812]], 14)),
    // la coupe tenue par sa tige, et le sceptre, détachés du manteau et de la robe ; puis les mains
    [...theCup, ...sceptre, rightHand, leftHand].filter((s) => !s.cut).map(halo),
    theCup,
    sceptre,
    rightHand,
    leftHand,
  ];
}
