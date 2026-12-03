// Huit de Coupes (Eight of Cups), d'après la carte de Pamela Colman Smith, 1909 : sous la lune éclipsée, l'homme au
// manteau rouge s'en va, son bâton à la main, et laisse derrière lui huit coupes empilées, cinq en bas, trois en haut
// avec une place vide.
import { blob, circle, cut, ellipse, line, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { cup } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (shapes) => [shapes].flat(Infinity).map((s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 }));

// les jambes de l'homme : [t, dehors, dedans]
const THIGH = [[0, 13, 13], [1, 11, 11]];
const SHIN = [[0, 11, 11], [0.4, 12, 11], [1, 9, 9]];

const H = 128;
// la rangée du bas, au premier plan, et celle du haut, posée sur elle entre deux coupes ; la place vide est à droite
const LOW = [304, 402, 500, 598, 696];
const HIGH = [353, 451, 647];

export function draw() {
  const low = LOW.map((x) => cup(x, 800, H));
  return [
    // la lune : le disque et son croissant, séparés par un arc découpé ; son visage est omis
    circle(370, 255, 55),
    cut(line(Array.from({ length: 25 }, (_, i) => {
      const a = ((120 + i * 5) * Math.PI) / 180;
      return [386 + 48 * Math.cos(a), 255 + 48 * Math.sin(a)];
    }), 14)),

    // l'homme qui s'éloigne vers les montagnes, de dos, la tête baissée, voûté sous son manteau, la main droite en haut
    // de son bâton ; il monte sur les rochers, un pied plus haut que l'autre, derrière les coupes. La rivière, les
    // falaises et les montagnes sont omises.
    line([[674, 486], [660, 720]], 12),
    blob([[466, 744], [480, 726], [500, 714], [526, 712], [548, 704], [568, 694], [592, 690], [614, 694], [640, 704],
      [666, 712], [700, 718], [732, 716], [750, 722], [750, 760], [466, 760]]),
    member([[538, 604], [534, 654], [530, 702]], [THIGH, SHIN], -1),
    member([[568, 604], [578, 644], [582, 684]], [THIGH, SHIN], 1),
    blob([[516, 696], [540, 694], [554, 704], [552, 714], [514, 714]]),
    blob([[570, 680], [592, 678], [606, 688], [604, 696], [568, 696]]),
    blob([[566, 456], [590, 456], [612, 464], [632, 474], [646, 486], [652, 504], [646, 528], [634, 552], [622, 574],
      [608, 596], [590, 612], [560, 618], [530, 614], [512, 604], [512, 572], [516, 534], [524, 500], [540, 472]]),
    ellipse(594, 446, 17, 20, 25),
    line([[640, 500], [666, 492]], 18),
    blob([[660, 480], [674, 476], [684, 484], [684, 498], [672, 504], [660, 500]]),

    // les trois coupes du haut, posées sur celles du bas
    HIGH.map((x) => { const c = cup(x, 794 - H, H); return [halo(c), c]; }),

    // les cinq coupes du bas, sur le sable du premier plan
    low.map(halo),
    poly([[250, 926], [750, 926], [750, 942], [250, 942]]),
    low,
  ];
}
