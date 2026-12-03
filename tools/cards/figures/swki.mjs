// Roi d’Épées (King of Swords), d'après la carte de Pamela Colman Smith, 1909 : le roi assis de face sur son trône au haut dossier orné d'un papillon, l'épée tenue droite dans la main droite, la main gauche sur le genou.
import { blob, cut, line, poly } from '../kit/silhouettes/lib.mjs';
import { member } from '../shapes.mjs';
import { sword } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

export function draw() {
  // le manteau ouvert, jeté sur les épaules, qui tombe jusqu'au sol derrière la robe ; sa doublure s'évase à
  // droite
  const cloak = blob([[408, 332], [372, 336], [348, 360], [340, 400], [326, 452], [312, 506], [302, 558], [299, 620],
    [298, 700], [297, 780], [296, 856], [500, 858], [700, 856], [688, 836], [666, 812], [652, 780], [646, 720],
    [646, 650], [648, 600], [650, 556], [640, 504], [620, 450], [594, 400], [574, 364], [554, 344], [532, 334]]);
  // la robe : la poitrine entre les pans du manteau, les genoux écartés, la robe qui tombe jusqu'au sol
  const robe = blob([[436, 340], [424, 400], [410, 460], [394, 520], [372, 572], [350, 606], [334, 640], [326, 700],
    [322, 770], [312, 830], [302, 854], [400, 856], [520, 856], [640, 856], [628, 830], [614, 780], [606, 710],
    [602, 650], [598, 604], [588, 556], [574, 500], [556, 440], [538, 390], [522, 342]]);
  // la tête de face dans son capuchon, le col froncé sur les épaules
  const head = blob([[440, 248], [428, 258], [426, 280], [428, 302], [418, 316], [410, 328], [424, 340], [470, 348],
    [510, 346], [530, 338], [530, 318], [526, 300], [527, 278], [526, 258], [514, 248]]);
  // la couronne : le bandeau, trois fleurons arrondis
  const crown = [
    poly([[428, 236], [526, 236], [526, 258], [428, 258]]),
    blob([[432, 240], [434, 222], [444, 214], [454, 224], [462, 212], [476, 199], [490, 212], [498, 224], [508, 214],
      [518, 222], [522, 240]]),
  ];
  // les bras sortis du manteau : le droit plié, le coude en bas, l'avant-bras qui remonte vers l'épée ; le gauche
  // plié, l'avant-bras ramené vers le genou
  const arms = [
    member([[394, 376], [366, 526], [404, 504]], [[[0, 20, 20], [1, 23, 23]], [[0, 23, 23], [1, 17, 17]]], -1),
    member([[550, 376], [592, 516], [578, 546]], [[[0, 20, 20], [1, 23, 23]], [[0, 23, 23], [1, 18, 18]]], 1),
  ];
  const fist = blob([[396, 476], [418, 470], [440, 478], [444, 500], [440, 522], [420, 530], [400, 524], [394, 500]]);
  const hand = blob([[552, 534], [574, 528], [598, 536], [606, 556], [594, 574], [566, 576], [552, 562]]);
  const blade = sword(431, 545, 350, 95, 20);
  return [
    // le haut dossier du trône, qui sort du cadre : on n'en garde que le haut, où est sculpté le papillon, et les
    // montants, pour que la tête s'y découpe sur le vide ; celui de gauche s'arrête où l'épée passe devant. Les
    // croissants de lune et la sylphide qui l'ornent sont omis, comme les nuages, les arbres et les oiseaux du fond
    poly([[387, 72], [616, 72], [616, 600], [592, 600], [592, 178], [411, 178], [411, 250], [387, 250]]),
    // le papillon : les deux grandes ailes, les deux petites, le corps
    cut(blob([[500, 112], [480, 98], [456, 92], [436, 98], [430, 114], [442, 128], [470, 128], [500, 124]])),
    cut(blob([[500, 112], [520, 98], [544, 92], [564, 98], [570, 114], [558, 128], [530, 128], [500, 124]])),
    cut(blob([[498, 126], [482, 132], [470, 146], [476, 160], [492, 156], [500, 140]])),
    cut(blob([[502, 126], [518, 132], [530, 146], [524, 160], [508, 156], [500, 140]])),
    cut(line([[500, 100], [500, 160]], 14)),

    // le sol où pose le trône
    poly([[236, 848], [764, 848], [764, 928], [236, 928]]),

    // le roi assis, détaché du trône et du sol : le manteau, puis la robe devant lui
    [cloak, head, crown].flat().map(halo),
    cloak,
    halo(robe),
    robe,
    // les genoux sous la robe, et le pli qui tombe entre les jambes
    cut(line([[350, 610], [404, 590], [452, 600], [500, 590], [548, 590], [598, 606]], 14)),
    cut(line([[452, 640], [480, 704], [508, 764], [528, 820]], 14)),
    // la tête posée sur les épaules
    halo(head),
    head,
    crown,
    // un trait sous la couronne la pose sur le capuchon, et le visage se découpe dans l'ouverture du capuchon
    cut(line([[418, 263], [478, 267], [538, 263]], 14)),
    cut(line(Array.from({ length: 13 }, (_, i) => [476 + 32 * Math.cos((i * Math.PI) / 12),
      268 + 58 * Math.sin((i * Math.PI) / 12)]), 14)),
    // les bras et la main gauche posée sur le genou
    arms.map(halo),
    halo(hand),
    arms,
    hand,
    // l'épée tenue droite, la lame un peu penchée vers la gauche, détachée du dossier et du manteau ; puis le
    // poing serré sur la poignée
    blade.map(halo),
    blade,
    fist,
  ];
}
