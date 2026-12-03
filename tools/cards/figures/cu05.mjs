// Cinq de Coupes (Five of Cups), d'après la carte de Pamela Colman Smith, 1909 : l'homme dans sa grande cape noire, la tête baissée, pleure les trois coupes renversées devant lui sans voir les deux qui restent debout derrière lui.
import { blob, cut, poly } from '../kit/silhouettes/lib.mjs';
import { cup } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

export function draw() {
  // les trois coupes renversées à gauche, couchées l'ouverture vers la gauche, le pied vers lui, empilées l'une sur
  // l'autre : chacune détachée par un jour de celle qu'elle recouvre, pour qu'on les compte
  const spilled = [cup(322, 722, 110, -64), cup(266, 786, 110, -88), cup(288, 862, 110, -98)];
  // les deux coupes encore debout à droite, l'une derrière l'autre
  const standing = [cup(660, 714, 110), cup(712, 788, 110)];
  const head = blob([[462, 330], [474, 315], [492, 308], [512, 309], [530, 318], [540, 332], [540, 346], [532, 358],
    [516, 366], [496, 372], [478, 370], [466, 358], [460, 344]]);

  return [
    // l'homme vu de dos, tourné vers les coupes renversées : la grande cape tombée droit des épaules jusqu'aux bottes,
    // relevée en capuchon sur la nuque ; la rivière, le pont et le château du fond, et les flaques de ce que les
    // coupes ont versé, sont omis
    blob([[476, 378], [500, 366], [528, 356], [546, 344], [566, 350], [586, 362], [600, 382], [604, 430], [605, 540],
      [606, 660], [608, 760], [610, 818], [592, 834], [550, 842], [510, 840], [478, 828], [458, 818], [459, 700],
      [460, 560], [461, 450], [464, 404]]),
    // trois longs plis de la cape, qui se creusent vers l'ourlet et s'arrêtent avant lui
    [[[498, 470], [490, 800]], [[536, 420], [534, 806]], [[574, 440], [584, 800]]].map(([[x1, y1], [x2, y2]]) =>
      cut(poly([[x1 - 4, y1], [x1 + 4, y1], [x2 + 9, y2], [x2, y2 + 10], [x2 - 9, y2]]))),
    // la tête si basse qu'on n'en voit que le crâne, penchée devant l'épaule : un jour la détache de la cape
    halo(head),
    head,
    // les bottes sous l'ourlet, la pointe vers la gauche
    blob([[532, 836], [590, 836], [592, 868], [596, 898], [560, 902], [520, 901], [498, 896], [494, 888], [506, 880],
      [528, 874], [534, 856]]),

    // les coupes renversées, de la plus haute (derrière) à la plus basse (devant)
    spilled[0],
    spilled[1].map(halo),
    spilled[1],
    spilled[2].map(halo),
    spilled[2],
    // les coupes debout, celle de devant détachée de celle de derrière
    standing[0],
    standing[1].map(halo),
    standing[1],

    // le sol, posé en dernier pour que les marges des coupes ne l'entament pas
    poly([[245, 896], [755, 896], [755, 936], [245, 936]]),
  ];
}
