// Cinq d’Épées (Five of Swords), d'après la carte de Pamela Colman Smith, 1909 : le jeune homme au sourire narquois tient trois épées, deux sur l'épaule et une la pointe au sol, et regarde par-dessus l'épaule les deux vaincus qui s'en vont vers la mer ; deux épées gisent sur la grève.
import { blob, cut, line, poly } from '../kit/silhouettes/lib.mjs';
import { sword } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle ; sur la grève, où tout se détache sur du plein, elle est
// élargie à 14 points, pour que les épées couchées restent lisibles dans les lignes réglées
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });
const wide = (s) => cut(s.stroke ? { ...s, width: s.width + 28 } : { ...s, grow: 28 });

// une épée dont on connaît le centre de la garde et la pointe : le pommeau est reculé de ce que suits.mjs met entre
// eux (4,525 w)
function swordByGuard([gx, gy], [tx, ty], w) {
  const len = Math.hypot(tx - gx, ty - gy);
  const [ux, uy] = [(tx - gx) / len, (ty - gy) / len];
  return sword(gx - ux * w * 4.525, gy - uy * w * 4.525, tx, ty, w);
}

export function draw() {
  // les deux épées qu'il porte sur l'épaule gauche, parallèles, les gardes l'une au-dessus de l'autre : celle de gauche
  // a la garde du bas et sa poignée dans le poing ; de celle de droite, dont la garde passe devant l'autre lame, on ne
  // voit que la garde et la lame
  const lower = swordByGuard([600, 561], [672.5, 216], 14);
  const upper = swordByGuard([634, 540.6], [698.9, 232], 14).slice(2);
  // celle qu'il tient de la main droite, la pointe plantée dans la grève
  const third = sword(469, 574, 562, 930, 14);
  // les deux qui gisent : l'une en bas à gauche, l'autre en travers derrière ses jambes
  const fallen = [sword(275, 840, 462, 940, 16), sword(404, 866, 745, 814, 14)];

  // les deux vaincus, de dos, qui s'en vont : le grand, la tête basse, le coude levé vers le visage, le manteau pendu
  // à l'épaule, les deux jambes ; le petit, plus loin, d'un seul tenant
  const tall = blob([[308, 588], [324, 590], [334, 602], [334, 618], [352, 624], [368, 638], [374, 670], [374, 708],
    [370, 746], [356, 760], [358, 794], [356, 826], [360, 840], [338, 842], [338, 794], [331, 772], [324, 794],
    [324, 828], [328, 842], [304, 842], [304, 794], [306, 764], [290, 754], [288, 710], [280, 694], [278, 664],
    [286, 640], [300, 624], [294, 606], [296, 594]]);
  const small = blob([[446, 680], [456, 682], [460, 694], [468, 704], [470, 738], [466, 768], [462, 796], [438, 796],
    [434, 768], [430, 738], [432, 704], [440, 694], [438, 684]]);

  // le vainqueur : la tunique aux deux manches, évasée et soulevée par le vent à droite ; les jambes dans leurs bottes,
  // la pointe de l'une vers la gauche, de l'autre vers la droite
  const tunic = blob([[558, 404], [540, 414], [524, 428], [512, 450], [505, 480], [502, 520], [502, 560], [505, 592],
    [522, 598], [540, 602], [540, 640], [540, 690], [542, 736], [580, 746], [620, 756], [660, 756], [700, 744],
    [724, 732], [748, 718], [738, 690], [732, 650], [732, 612], [736, 580], [734, 540], [728, 500], [714, 470],
    [696, 446], [672, 430], [644, 416], [614, 404]]);
  const legs = [
    blob([[540, 728], [574, 728], [572, 800], [570, 860], [568, 912], [530, 914], [490, 914], [454, 912], [452, 904],
      [470, 896], [500, 886], [514, 866], [522, 830], [530, 800]]),
    blob([[640, 738], [690, 738], [692, 800], [704, 830], [716, 870], [724, 892], [738, 906], [734, 914], [700, 915],
      [660, 914], [652, 870], [648, 820]]),
  ];
  // la tête de profil tournée vers la gauche, le nez pointé, les cheveux hérissés par le vent vers l'arrière, en
  // trois mèches que la lame de devant arrête
  const head = blob([[532, 342], [535, 328], [546, 317], [562, 310], [580, 306], [598, 304], [628, 298], [612, 316],
    [636, 322], [614, 334], [632, 352], [610, 352], [618, 372], [600, 372], [598, 392], [596, 412], [556, 412],
    [553, 402], [544, 398], [542, 390], [538, 386], [538, 380], [524, 376], [533, 364], [535, 352]], 0.8);
  // la main gauche fermée sur les deux poignées, sous les gardes, le poignet rentrant dans la manche bouffante ; le
  // bas de la manche est redessiné après la marge de la main
  const leftHand = blob([[584, 594], [604, 588], [630, 590], [652, 592], [674, 590], [678, 610], [654, 620], [630, 630],
    [604, 632], [584, 622]]);
  const cuff = blob([[664, 576], [700, 570], [732, 576], [736, 598], [730, 612], [700, 616], [668, 612]]);
  // la main droite serrée sous le pommeau de la troisième épée, le poignet sortant de l'autre manche
  const rightHand = blob([[466, 590], [480, 584], [496, 580], [510, 574], [526, 578], [530, 590], [518, 598], [504, 602],
    [494, 608], [482, 613], [468, 612], [460, 602]]);

  return [
    // la grève ; la mer, la côte lointaine et les nuages sont omis
    poly([[250, 790], [750, 790], [750, 936], [250, 936]]),
    fallen.map((s) => [s.map(wide), s]),
    // les vaincus, posés après les épées tombées : le bout de la garde de celle de gauche, plus loin que les pieds
    // du grand, passe derrière eux
    wide(tall), tall,
    wide(small), small,

    // le vainqueur devant eux ; un trait découpé détache la manche droite de la tunique, la lame de devant détache
    // la gauche, et un autre trait en marque le bas bouffant
    legs.map(wide), halo(tunic), halo(head),
    legs, tunic, head,
    cut(line([[553, 466], [550, 540], [545, 600]], 14)),
    cut(line([[680, 624], [734, 622]], 14)),
    // les deux épées sur l'épaule ; la main se referme sans marge sur la poignée, sous les gardes
    halo(leftHand),
    // entre la garde du bas, celle du haut et le poing, le reste de manche ne serait qu'un éclat : il est ôté
    cut(poly([[636, 566], [666, 556], [670, 594], [636, 594]])),
    lower.map(halo), lower,
    wide(upper[0]), halo(upper[1]), upper,
    leftHand, cuff,
    // la troisième épée, devant la botte ; la main droite s'y referme de même entre le pommeau et la garde
    third.map(wide), third,
    rightHand,
  ];
}
