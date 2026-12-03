// Valet de Pentacles (Page of Pentacles), d'après la carte de Pamela Colman Smith, 1909 : le jeune homme debout dans le pré, coiffé du chaperon dont l'écharpe pend dans son dos, tient le denier levé à deux mains devant ses yeux et le contemple.
import { blob, cut, limb, poly } from '../kit/silhouettes/lib.mjs';
import { pentacle } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

export function draw() {
  const coin = pentacle(602, 218, 49);
  return [
    // le pré sous ses pieds ; les arbres, la montagne, le champ labouré et les fleurs sont laissés
    poly([[250, 882], [750, 882], [750, 936], [250, 936]]),

    // la jambe de gauche, qui descend en biais, le pied tourné vers la gauche ; celle de droite d'aplomb, le pied
    // vers la droite ; les bottes souples s'arrêtent sous le genou
    blob([[428, 640], [474, 646], [466, 692], [453, 730], [441, 762], [424, 790], [416, 830], [414, 862], [414, 884],
      [380, 885], [346, 885], [352, 874], [372, 858], [386, 838], [394, 800], [400, 770], [410, 730], [420, 690]]),
    blob([[470, 648], [532, 648], [528, 700], [517, 750], [510, 790], [504, 840], [512, 862], [532, 872], [554, 878],
      [556, 885], [500, 886], [466, 884], [465, 840], [464, 790], [466, 740], [464, 712], [460, 694]]),

    // l'écharpe du chaperon, qui pend dans le dos, s'écarte de la taille et finit en pointes
    blob([[390, 298], [420, 292], [421, 340], [417, 400], [413, 456], [414, 496], [402, 484], [390, 500], [386, 460],
      [383, 392], [382, 334]]),
    // la tunique serrée à la taille, la jupe plissée jusqu'aux genoux
    blob([[418, 296], [462, 292], [492, 294], [514, 306], [534, 324], [546, 352], [546, 400], [542, 440], [547, 462],
      [546, 500], [549, 540], [556, 590], [563, 630], [527, 652], [476, 655], [425, 642], [391, 625], [374, 598],
      [386, 566], [408, 523], [432, 486], [436, 458], [428, 434], [416, 410], [408, 380], [406, 340], [408, 310]]),
    // les bras levés : le coude du bras lointain pointe sous les mains, l'avant-bras proche passe devant la poitrine
    blob([[528, 324], [556, 330], [580, 340], [598, 352], [604, 390], [602, 424], [592, 440], [572, 438], [556, 420],
      [544, 392]]),
    limb(466, 404, 17, 548, 336, 13),
    // les deux mains ouvertes en coupe, le pouce d'un côté, les doigts de l'autre : le jour du denier y creuse
    // l'arrondi où il repose
    blob([[540, 334], [544, 312], [551, 292], [559, 274], [570, 260], [584, 270], [602, 278], [622, 270], [640, 256],
      [654, 268], [650, 290], [638, 306], [622, 322], [604, 338], [584, 350], [560, 352], [546, 346]]),

    // la tête levée de profil vers le denier : le front sous le chaperon, le nez, la bouche, le menton, la gorge
    blob([[430, 210], [452, 204], [474, 202], [484, 205], [489, 216], [492, 224], [503, 236], [496, 242], [499, 247],
      [495, 251], [498, 255], [496, 264], [486, 270], [481, 280], [486, 296], [440, 300], [430, 280], [426, 250]]),
    // l'écharpe roulée autour du cou
    blob([[438, 288], [468, 283], [494, 286], [512, 296], [514, 312], [496, 319], [468, 317], [442, 312]]),
    // le chaperon : la calotte large, son bourrelet sur le front, et ses plis découpés en pointes qui pendent derrière
    blob([[386, 196], [398, 180], [420, 169], [450, 162], [480, 162], [502, 169], [516, 181], [521, 195], [515, 206],
      [500, 210], [486, 206], [460, 212], [440, 218], [420, 226], [400, 222]]),
    blob([[420, 186], [402, 176], [380, 176], [362, 184], [344, 196], [358, 208], [348, 226], [362, 232], [358, 252],
      [374, 246], [382, 268], [392, 252], [405, 270], [412, 252], [424, 240], [428, 220]]),

    // le denier, détaché des doigts qui le portent
    halo(coin[0]),
    coin,
  ];
}
