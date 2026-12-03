// Roi de Bâtons (King of Wands), d'après la carte de Pamela Colman Smith, 1909 : le roi de profil, penché en avant sur son trône au haut dossier, la couronne de flammes, le bâton fleuri dressé dans la main droite, la petite salamandre à ses pieds.
import { blob, chain, circle, cut, limb, line, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { wand } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

export function draw() {
  // le manteau jeté sur le trône, qui tombe dans le dos jusqu'au sol, et le drap posé sur la jambe gauche
  const cloak = blob([[548, 302], [574, 312], [600, 334], [624, 368], [646, 408], [664, 446], [676, 490], [684, 540],
    [690, 600], [696, 660], [710, 730], [730, 790], [760, 846], [720, 853], [660, 850], [620, 840], [580, 833],
    [540, 833], [500, 828], [470, 806], [462, 740], [458, 660], [470, 600], [520, 540], [530, 420]]);
  // la robe, de la poitrine aux pieds : la cuisse vers la gauche, le genou, la jambe qui tombe droit
  const robe = blob([[408, 424], [520, 418], [548, 480], [556, 560], [520, 600], [480, 630], [468, 700], [465, 796],
    [430, 798], [390, 796], [356, 790], [330, 778], [316, 750], [310, 700], [310, 620], [312, 570], [318, 540],
    [340, 522], [380, 512], [410, 500]]);
  // la pèlerine sur les épaules, jusqu'à son bord dentelé
  const cape = blob([[451, 322], [430, 328], [413, 348], [406, 375], [402, 405], [400, 437], [440, 447], [480, 443],
    [520, 432], [556, 424], [578, 380], [584, 330], [566, 306], [530, 300], [495, 308]]);
  // la tête de profil sous la calotte : le front, le nez, le menton, le cou
  const head = blob([[440, 252], [439, 262], [436, 272], [431, 285], [440, 289], [443, 292], [447, 296], [445, 300],
    [446, 305], [451, 310], [453, 322], [480, 324], [505, 306], [520, 300], [526, 290], [526, 270], [525, 252]]);
  // la couronne : le bandeau et ses flammes
  const crown = [
    poly([[434, 234], [532, 234], [528, 254], [437, 254]]),
    poly([[426, 240], [424, 220], [431, 200], [440, 214], [446, 238]]),
    poly([[446, 238], [452, 209], [462, 238]]),
    poly([[474, 238], [480, 212], [485, 190], [491, 204], [497, 193], [503, 212], [507, 238]]),
    poly([[509, 238], [515, 217], [523, 224], [531, 212], [537, 216], [542, 230], [532, 240]]),
  ];
  // le bras droit tendu vers le bâton, sorti de sous la pèlerine : la manche, puis le revers au poignet
  const arm = blob([[440, 446], [410, 444], [386, 448], [372, 458], [362, 476], [362, 512], [392, 508], [440, 504]]);
  // la main fermée sur le bâton, les doigts passés devant le bois
  const fist = blob([[364, 476], [334, 474], [304, 476], [284, 480], [270, 489], [268, 503], [276, 514], [300, 517],
    [334, 515], [364, 512]]);
  // le bras gauche plié, l'avant-bras ramené devant lui, la main posée à plat sur la cuisse
  const forearm = member([[612, 492], [572, 538]], [[[0, 20, 20], [1, 15, 15]]], 1);
  const hand = blob([[578, 528], [552, 526], [524, 529], [500, 536], [484, 548], [490, 564], [514, 574], [544, 577],
    [566, 570], [580, 552]]);
  // les pieds chaussés, pointés vers la gauche, l'un en retrait de l'autre
  const feet = [
    blob([[338, 738], [318, 740], [302, 748], [298, 760], [312, 768], [340, 766]]),
    blob([[396, 790], [370, 784], [340, 784], [318, 792], [306, 806], [316, 816], [352, 817], [394, 812]]),
  ];
  const figure = [cloak, robe, cape, head, crown, arm, forearm, hand, feet];
  const staff = wand(266, 868, 304, 152, 22, { leaves: 2, seed: 3 });
  return [
    // le haut dossier du trône, une dalle droite qui sort du cadre, que le manteau couvre en bas ; ses lions et ses
    // salamandres sont omis
    poly([[516, 72], [730, 72], [730, 700], [516, 700]]),
    // l'estrade de pierre, et l'arête de sa marche qui descend en biais vers le devant
    poly([[236, 768], [700, 768], [764, 820], [764, 930], [236, 930]]),
    cut(line([[302, 832], [440, 930]], 14)),
    // la salamandre sur la dalle, découpée en sombre comme sur la carte : la tête, le corps, deux pattes, la queue
    // un peu relevée au bout
    cut(limb(576, 875, 10, 563, 870, 7)),
    chain([[578, 878, 10], [604, 889, 10], [630, 897, 9], [656, 899, 8], [676, 895, 7], [688, 885, 7]]).map(cut),
    cut(line([[588, 886], [580, 906]], 14)),
    cut(line([[622, 898], [616, 912]], 14)),

    // le roi assis, détaché du dossier et de l'estrade
    figure.flat(Infinity).map(halo),
    figure,
    // ce qui se lit par des jours dans la masse : le bord de la pèlerine, le dessous du bras droit, le bras gauche et
    // la main sur la cuisse, la jambe devant le drap, le bord du manteau sur le trône
    cut(line([[402, 441], [440, 450], [480, 446], [520, 436], [556, 428]], 14)),
    cut(line([[316, 524], [360, 520], [400, 514], [444, 508]], 14)),
    cut(line([[590, 438], [612, 470], [630, 500]], 14)),
    halo(forearm),
    halo(hand),
    forearm,
    hand,
    cut(line([[506, 600], [478, 630], [470, 680], [468, 740], [466, 800]], 14)),
    cut(line([[600, 400], [626, 470], [646, 540], [656, 620], [662, 700], [676, 770], [700, 836]], 14)),

    // le bâton dressé, détaché de la robe, puis la main fermée dessus
    staff.map(halo),
    staff,
    fist,
  ];
}
