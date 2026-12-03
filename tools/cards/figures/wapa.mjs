// Valet de Bâtons (Page of Wands), d'après la carte de Pamela Colman Smith, 1909 : le jeune homme de profil, chapeau à plume et cape jetée sur les épaules, tient des deux mains son bâton dressé et en regarde le bout, debout dans le désert.
import { blob, cut, line, poly } from '../kit/silhouettes/lib.mjs';
import { wand } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

export function draw() {
  // le bâton planté au sol, droit, ses trois paires de feuilles ; les mains le serrent entre les feuilles, la haute
  // à hauteur du visage, la basse à la taille (un peu plus bas que sur la carte, où elle cache des feuilles)
  const staff = wand(630, 902, 621, 146, 22, { leaves: 3, seed: 3 });
  const hands = [
    blob([[606, 266], [618, 256], [634, 254], [648, 260], [652, 274], [650, 290], [640, 302], [622, 306], [608, 300],
      [602, 286]]),
    blob([[606, 486], [620, 478], [638, 478], [652, 486], [654, 500], [646, 512], [628, 516], [610, 512], [602, 500]]),
  ];
  // les bottes à revers, sans leurs découpes en flammes ; celle de gauche, plus bas sur la carte, est la plus
  // proche : son pied passe devant le sol et devant le talon de l'autre
  const nearBoot = blob([[432, 790], [470, 786], [498, 790], [500, 808], [494, 830], [488, 840], [487, 872], [494, 894],
    [512, 906], [532, 914], [538, 924], [520, 930], [490, 930], [464, 928], [456, 912], [452, 880], [450, 840],
    [438, 832], [430, 812]]);
  const nearFoot = blob([[453, 884], [488, 884], [494, 894], [512, 906], [532, 914], [538, 924], [520, 930], [490, 930],
    [464, 928], [456, 912]]);
  const farBoot = blob([[497, 778], [530, 774], [561, 777], [564, 796], [558, 826], [546, 834], [542, 862], [552, 876],
    [574, 886], [592, 894], [590, 903], [552, 905], [516, 905], [509, 876], [509, 836], [500, 828], [494, 802]]);
  return [
    // la cape et la tunique d'un seul tenant : la cape jetée sur les épaules pend dans le dos jusqu'au bas des
    // jambes, la tunique s'arrête au-dessus des genoux
    blob([[452, 306], [478, 302], [500, 302], [526, 308], [550, 318], [570, 330], [584, 346], [590, 380], [592, 430],
      [593, 490], [595, 560], [596, 620], [588, 646], [550, 652], [500, 654], [462, 654], [446, 655], [436, 662],
      [433, 700], [432, 760], [430, 784], [420, 796], [404, 796], [392, 786], [384, 768], [380, 700], [381, 620],
      [384, 540], [388, 460], [392, 390], [398, 340], [410, 318], [430, 308]]),
    // l'autre jambe, un peu en retrait, et sa botte posée sur le sol
    blob([[506, 648], [566, 646], [562, 700], [554, 750], [550, 790], [506, 792], [506, 745], [507, 700]]),
    farBoot,
    // la jambe la plus proche et sa botte, qui cache le talon de l'autre
    halo(nearBoot),
    blob([[454, 648], [500, 648], [496, 690], [490, 740], [487, 792], [448, 794], [449, 740], [451, 690]]),
    nearBoot,

    // le bord de la cape, qui retombe en rond sur le dos puis pend le long de la tunique
    cut(line([[586, 442], [548, 434], [510, 426], [478, 419], [458, 420], [445, 430], [439, 450], [439, 520],
      [439, 600], [439, 655]], 14)),

    // la tête renversée de profil, le nez vers le bout du bâton : le front sous le bord du chapeau, le nez, la bouche,
    // le menton levé, la gorge ; derrière, les cheveux bouclés jusqu'à la nuque
    blob([[400, 244], [430, 232], [456, 222], [476, 222], [484, 236], [490, 242], [502, 247], [495, 254], [499, 260],
      [495, 264], [499, 270], [496, 277], [486, 283], [488, 292], [496, 302], [470, 308], [440, 309], [418, 303],
      [406, 291], [400, 274]]),
    // le chapeau rond, son bord relevé penché vers l'arrière (une ombre le détache des cheveux), et la plume dressée
    // sur la calotte
    cut(line([[386, 271], [404, 268], [422, 262], [440, 255], [456, 247]], 14)),
    blob([[368, 251], [374, 241], [383, 236], [387, 221], [394, 206], [407, 197], [424, 191], [442, 190], [456, 194],
      [464, 202], [469, 208], [481, 206], [490, 208], [493, 215], [486, 223], [472, 231], [456, 239], [438, 247],
      [420, 254], [404, 261], [389, 265], [376, 263], [369, 258]]),
    blob([[450, 204], [446, 190], [440, 176], [433, 158], [442, 159], [452, 165], [460, 175], [466, 188], [468, 203]]),

    // le bras levé vers le haut du bâton : la manche large pend sous l'avant-bras en long pan
    blob([[540, 316], [560, 306], [580, 298], [598, 290], [610, 294], [612, 312], [608, 340], [604, 366], [598, 386],
      [588, 392], [580, 378], [574, 356], [566, 338], [548, 334]]),
    // le bras bas, plié à la taille, la manche serrée au poignet
    blob([[570, 470], [590, 468], [606, 478], [608, 500], [596, 512], [578, 512], [566, 500]]),

    // le bâton passe devant la manche et la tunique : un jour l'en détache, comme les mains qui le serrent
    staff.map(halo),
    hands.map(halo),

    // le sol du désert, plat, posé après ces jours pour que le bâton s'y plante ; le pied le plus proche passe devant
    // lui. Les pyramides du fond sont laissées
    poly([[256, 903], [330, 900], [420, 903], [520, 900], [620, 903], [744, 900], [744, 940], [256, 940]]),
    halo(nearFoot),
    nearBoot,

    staff,
    hands,
    // les poignets, posés après les jours, rattachent les mains aux manches
    line([[598, 298], [612, 288]], 16),
    line([[592, 496], [610, 496]], 18),
  ];
}
