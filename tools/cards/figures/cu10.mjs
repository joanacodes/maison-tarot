// Dix de Coupes (Ten of Cups), d'après la carte de Pamela Colman Smith, 1909 : l'homme et la femme, vus de dos, enlacés,
// lèvent le bras vers l'arc-en-ciel où sont rangées les dix coupes ; à côté d'eux, leurs deux enfants dansent en se
// tenant les mains.
import { blob, circle, cut, line, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { cup } from '../suits.mjs';

const rad = (d) => (d * Math.PI) / 180;

// l'arc-en-ciel, autour de (500, 410) : les dix coupes y rayonnent, le pied vers le centre, le bord vers le ciel,
// entre une bande du dehors et deux bandes du dedans ; les hachures de la carte sont omises
const C = [500, 410];
const FOOT = 190;
const H = 56;
const at = (r, deg) => [C[0] + r * Math.cos(rad(deg)), C[1] + r * Math.sin(rad(deg))];
const band = (r, w) => line(Array.from({ length: 49 }, (_, i) => at(r, -185 + (190 * i) / 48)), w);

// les membres : [t, dehors, dedans]
const ARM = [[0, 12, 12], [0.5, 11, 11], [1, 10, 10]];
const LEG = [[0, 11, 11], [1, 10, 10]];
const CHILD_ARM = [[0, 6.5, 6.5], [1, 6, 6]];
const CHILD_LEG = [[0, 8.5, 8.5], [1, 7, 7]];

// une main levée, paume ouverte, du poignet (x, y) vers deg : les doigts joints, le pouce écarté du côté `thumb`
function hand(x, y, deg, thumb) {
  const [c, s] = [Math.cos(rad(deg)), Math.sin(rad(deg))];
  const p = (u, v) => [x + u * c - v * s, y + u * s + v * c];
  return [
    blob([p(-4, -10), p(10, -12), p(24, -10), p(32, -5), p(34, 2), p(30, 8), p(18, 10), p(4, 10), p(-4, 8)]),
    line([p(6, thumb * 6), p(14, thumb * 16), p(20, thumb * 22)], 12),
  ];
}

export function draw() {
  const man = [
    // la tête vue de dos, le cou
    blob([[378, 588], [380, 570], [390, 561], [404, 561], [415, 570], [417, 588], [411, 601], [397, 606], [384, 601]]),
    poly([[389, 598], [406, 598], [408, 612], [387, 612]]),
    // la tunique, l'épaule gauche qui monte avec le bras levé
    blob([[376, 640], [370, 620], [380, 609], [396, 607], [416, 608], [430, 614], [436, 640], [438, 690], [442, 738],
      [408, 742], [374, 738], [374, 690]]),
    member([[380, 622], [348, 596], [320, 572]], [ARM, ARM], -1),
    hand(320, 572, -140, 1),
    // les jambes en chausses, les bottes
    member([[394, 738], [394, 806]], [LEG], -1),
    member([[424, 738], [426, 806]], [LEG], 1),
    blob([[382, 796], [406, 796], [408, 832], [412, 846], [376, 846], [380, 832]]),
    blob([[414, 796], [438, 796], [440, 832], [448, 846], [412, 846], [414, 832]]),
  ];
  const woman = [
    blob([[456, 594], [457, 576], [466, 566], [480, 566], [490, 576], [491, 594], [486, 606], [474, 610], [462, 606]]),
    poly([[466, 602], [482, 602], [484, 616], [464, 616]]),
    // le corsage, la jupe longue qui s'évase, la traîne qui s'étale à droite
    blob([[456, 616], [474, 612], [492, 616], [500, 630], [496, 660], [494, 690], [500, 740], [508, 790], [524, 820],
      [556, 836], [574, 852], [520, 852], [440, 850], [442, 800], [448, 740], [452, 690], [452, 650], [452, 626]]),
    member([[494, 624], [520, 602], [542, 582]], [ARM, ARM], 1),
    hand(542, 582, -40, -1),
  ];
  const boy = [
    circle(608, 690, 14),
    blob([[596, 704], [620, 704], [630, 730], [636, 760], [642, 778], [584, 780], [588, 750], [590, 724]]),
    member([[622, 716], [638, 728], [652, 732]], [CHILD_ARM, CHILD_ARM], 1),
    member([[596, 716], [584, 744]], [CHILD_ARM], -1),
    member([[600, 776], [596, 840]], [CHILD_LEG], -1),
    member([[624, 776], [640, 804], [628, 832]], [CHILD_LEG, CHILD_LEG], 1),
  ];
  const girl = [
    circle(681, 714, 15),
    blob([[668, 730], [694, 730], [702, 760], [710, 798], [648, 800], [654, 764], [660, 740]]),
    member([[666, 738], [652, 732]], [CHILD_ARM], -1),
    member([[664, 798], [660, 840]], [CHILD_LEG], -1),
    member([[692, 798], [696, 838]], [CHILD_LEG], 1),
  ];
  return [
    // l'arc-en-ciel et ses dix coupes
    band(FOOT + H + 23, 18),
    band(FOOT - 21, 14),
    band(FOOT - 49, 14),
    Array.from({ length: 10 }, (_, i) => -90 + (i - 4.5) * 13).map((d) => cup(...at(FOOT + H, d), H, d + 90)),

    // le chemin où ils se tiennent ; la rivière, les arbres, la maison et les collines sont omis
    poly([[290, 844], [720, 844], [720, 864], [290, 864]]),

    // l'homme et la femme, de dos, serrés l'un contre l'autre, chacun levant le bras du dehors, la main ouverte ; un jour
    // les sépare sous le bras de l'homme passé autour de sa taille
    man,
    woman,
    cut(line([[449, 668], [446, 740], [441, 800], [440, 834]], 14)),
    member([[430, 650], [452, 656], [470, 662]], [[[0, 10, 10], [1, 9, 9]], [[0, 9, 9], [1, 8, 8]]], 1),

    // les enfants qui dansent en se tenant la main
    boy,
    girl,
  ];
}
