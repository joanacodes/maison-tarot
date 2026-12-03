// Neuf de Coupes (Nine of Cups), d'après la carte de Pamela Colman Smith, 1909 : l'homme content de lui, assis sur son
// banc, les bras croisés, le bonnet à plume sur la tête ; derrière lui, sur la table en demi-cercle drapée d'une nappe,
// les neuf coupes rangées en arc.
import { blob, cut, line, poly } from '../kit/silhouettes/lib.mjs';
import { cup } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (shapes) => [shapes].flat(Infinity).map((s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 }));

// les neuf coupes en arc : celle du milieu au fond, la plus haute, les autres de plus en plus bas et proches vers les
// bords ; le dessus de la table passe par leurs pieds
const H = 96;
const RIM = (x) => 199 + 0.0014 * (x - 500) ** 2;
const XS = [500, 440, 560, 380, 620, 320, 680, 260, 740];

// le dessus de la table, de x1 à x2 : son bord du fond passe par les pieds des coupes, son bord du devant 52 plus bas
const BACK = (x) => RIM(x) + H;
const FRONT = (x) => RIM(500) + H + 52 + 0.0011 * (x - 500) ** 2;
const along = (f, x1, x2, n = 12) => Array.from({ length: n + 1 }, (_, i) => {
  const x = x1 + ((x2 - x1) * i) / n;
  return [x, f(x)];
});

export function draw() {
  const bench = [
    poly([[352, 646], [648, 646], [648, 668], [352, 668]]),
    poly([[352, 646], [392, 646], [392, 848], [352, 848]]),
    poly([[606, 646], [642, 646], [642, 848], [606, 848]]),
  ];
  const man = [
    // le béret large et plat, penché, la plume qui en sort à droite et retombe jusqu'à l'épaule
    blob([[434, 424], [438, 410], [454, 400], [480, 395], [510, 391], [538, 387], [558, 389], [566, 400], [558, 414],
      [538, 424], [508, 430], [476, 432], [450, 431]]),
    blob([[548, 392], [566, 390], [584, 400], [592, 418], [588, 434], [596, 448], [590, 462], [582, 478], [572, 468],
      [570, 448], [564, 430], [562, 412]]),
    // la tête de face, les cheveux sur les joues, le cou dans le col
    blob([[460, 432], [518, 432], [522, 452], [518, 470], [504, 482], [489, 486], [474, 482], [460, 470], [456, 452]]),
    poly([[472, 476], [506, 476], [508, 496], [470, 496]]),
    // le buste : les épaules, les manches bouffantes, les coudes écartés, la taille ; les bras croisés se lisent entre
    // deux jours
    blob([[489, 488], [456, 491], [428, 500], [408, 516], [396, 540], [392, 566], [398, 590], [414, 604], [440, 610],
      [489, 612], [540, 610], [568, 604], [604, 592], [614, 566], [610, 538], [598, 514], [578, 499], [522, 490]]),
    // la robe sur les genoux écartés, qui tombe jusqu'aux chevilles en s'évasant
    blob([[420, 600], [580, 600], [600, 630], [610, 680], [614, 740], [622, 792], [600, 800], [560, 798], [520, 794],
      [500, 790], [480, 794], [440, 798], [398, 800], [378, 792], [386, 740], [390, 680], [400, 630]]),
    // les chevilles et les souliers tournés en dehors
    poly([[430, 790], [448, 790], [448, 820], [430, 820]]),
    poly([[544, 790], [562, 790], [562, 816], [544, 816]]),
    blob([[392, 838], [410, 818], [440, 810], [466, 816], [470, 834], [460, 848], [400, 848]]),
    blob([[540, 814], [566, 808], [598, 816], [626, 834], [628, 848], [548, 848], [536, 834]]),
  ];
  return [
    // les neuf coupes, du fond vers les bords : chacune se détache de celle qu'elle cache en partie
    XS.map((x) => { const c = cup(x, RIM(x), H); return [halo(c), c]; }),

    // la table et sa nappe d'un seul tenant : le dessus en arc, des pieds des coupes jusqu'au bord du devant, et la
    // nappe qui en pend de chaque côté jusqu'à l'ourlet, ses plis découpés ; derrière l'homme, la nappe est laissée
    // dans l'ombre, pour que l'homme s'en détache
    poly([...along(BACK, 236, 764, 22), [764, 760], [632, 760], ...along(FRONT, 632, 368), [368, 760], [236, 760]]),
    [262, 296, 330, 670, 704, 738].map((x) => cut(line([[x, FRONT(x) + 16], [x, 762]], 14))),

    // le banc de bois sous lui, ses deux bouts de part et d'autre de la robe
    halo(bench),
    bench,
    // le sol sous les souliers
    poly([[330, 846], [670, 846], [670, 864], [330, 864]]),

    // l'homme assis, de face ; les bras croisés se lisent entre deux jours, l'écart des genoux à un pli de la robe
    halo(man),
    man,
    cut(line([[436, 508], [434, 528], [446, 544], [500, 540], [554, 544], [566, 528], [564, 508]], 14)),
    cut(line([[420, 590], [462, 597], [500, 599], [540, 597], [584, 588]], 14)),
    cut(line([[444, 690], [474, 730], [500, 794]], 14)),
    cut(line([[556, 690], [526, 730], [500, 794]], 14)),
  ];
}
