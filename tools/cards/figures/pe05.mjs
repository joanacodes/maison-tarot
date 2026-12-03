// Cinq de Pentacles (Five of Pentacles), d'après la carte de Pamela Colman Smith, 1909 : deux mendiants passent dans la
// neige sous le vitrail éclairé d'une église, où brillent les cinq deniers ; l'homme boite sur ses béquilles, le pied
// bandé levé, la femme marche devant lui, courbée sous son châle.
import { blob, cut, line, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { pentacle } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

// les jambes de l'homme : [t, dehors, dedans]
const THIGH = [[0, 17, 17], [0.6, 15, 15], [1, 13, 13]];
const SHIN = [[0, 13, 13], [0.5, 12, 12], [1, 10, 10]];

export function draw() {
  // la femme, d'un seul contour : le capuchon du châle sur la tête penchée, le dos voûté, la jupe à l'ourlet en
  // lambeaux, les deux jambes dans le pas
  const woman = [
    blob([[644, 470], [654, 458], [672, 452], [692, 455], [705, 466], [710, 482], [709, 496], [716, 508], [709, 514],
      [707, 524], [698, 534], [680, 542], [660, 556], [651, 600], [647, 640], [640, 680], [618, 700], [607, 740],
      [604, 800], [601, 846], [560, 850], [520, 846], [500, 830], [496, 806], [480, 792], [494, 782], [480, 766],
      [500, 756], [506, 740], [514, 708], [522, 668], [530, 628], [540, 590], [556, 552], [576, 522], [600, 500],
      [626, 482]]),
    member([[520, 836], [500, 864]], [[[0, 13, 13], [1, 10, 10]]], -1),
    blob([[488, 856], [504, 856], [510, 868], [500, 876], [486, 874]]),
    member([[570, 840], [578, 880]], [[[0, 14, 14], [1, 11, 11]]], 1),
    blob([[566, 872], [588, 870], [606, 880], [614, 892], [592, 894], [566, 893]]),
  ];
  // l'homme : la tête levée vers le vitrail, la blouse et le châle sur le dos voûté, le bras tendu vers la béquille ;
  // le linge noué sur sa tête, dont le bout se lirait comme un chignon, et la clochette pendue à son cou, trop petite,
  // sont omis
  const man = [
    blob([[364, 570], [367, 548], [380, 530], [400, 521], [420, 523], [434, 533], [440, 548], [446, 560], [452, 572],
      [444, 578], [442, 590], [436, 602], [424, 612], [408, 610], [392, 602], [376, 592]]),
    blob([[398, 598], [376, 600], [348, 604], [322, 618], [305, 646], [297, 682], [298, 718], [306, 748], [318, 778],
      [330, 806], [342, 834], [362, 836], [378, 818], [396, 798], [406, 772], [416, 742], [426, 708], [436, 674],
      [446, 652], [462, 654], [472, 642], [466, 626], [452, 614], [436, 604], [420, 612]]),
    // la jambe d'appui, le pied tourné vers la droite
    member([[386, 796], [400, 840], [424, 886]], [THIGH, SHIN], -1),
    blob([[410, 880], [430, 880], [450, 890], [474, 896], [482, 904], [460, 909], [430, 910], [410, 908]]),
    // la jambe blessée, repliée en arrière à l'horizontale, le pied bandé qui pend au bout
    member([[338, 784], [284, 786]], [[[0, 16, 16], [1, 15, 15]]], 1),
    blob([[268, 768], [288, 766], [300, 782], [298, 806], [290, 826], [272, 834], [258, 824], [256, 796]]),
    // les béquilles : celle de gauche sort sous la blouse, celle de droite part de la main
    line([[343, 772], [299, 904]], 14),
    line([[460, 646], [453, 902]], 14),
  ];
  return [
    // le vitrail dans son embrasure de pierre, qui monte au-delà du haut de la carte : les deux montants et l'appui
    // en saillie, dont le bout de droite passe derrière la femme ; le verre sombre, où brillent les cinq deniers, un en
    // haut, deux et deux en dessous. Les feuillages du vitrail, ses bordures de couleur, le mur et les flocons qui
    // tombent sont omis
    poly([[345, 72], [389, 72], [389, 413], [611, 413], [611, 72], [655, 72], [655, 430], [345, 430]]),
    poly([[333, 430], [655, 430], [655, 490], [333, 490]]),
    pentacle(500, 152, 40),
    pentacle(450, 237, 40),
    pentacle(550, 237, 40),
    pentacle(450, 335, 40),
    pentacle(550, 335, 40),

    // la femme devant le coin de l'appui, puis l'homme
    woman.map(halo),
    // la neige sous leurs pieds, posée après la marge de la femme pour que son pied y tienne
    poly([[262, 930], [262, 906], [330, 910], [400, 910], [450, 904], [500, 896], [560, 890], [620, 890], [680, 893],
      [738, 896], [738, 930]]),
    woman,
    // le bord du châle sur la jupe, ouvert dans le dos ; devant, la robe tient la jupe au châle
    cut(line([[486, 752], [520, 744], [552, 735], [576, 725], [588, 717]], 14)),
    man,
  ];
}
