// Deux de Bâtons (Two of Wands), d'après la carte de Pamela Colman Smith, 1909 : l'homme en long manteau et en bonnet,
// debout sur le rempart, le globe dans une main, l'autre tenant le bâton posé sur le merlon ; le second bâton est fixé
// au mur par un anneau.
import { blob, circle, cut, line, poly } from '../kit/silhouettes/lib.mjs';
import { wand } from '../suits.mjs';

// la marge qui détache une forme (ou une liste de formes) de ce qui est derrière elle
const halo = (s) => (Array.isArray(s) ? s.map(halo) : cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 }));

export function draw() {
  // l'homme, de profil vers la gauche : le manteau d'un seul tenant du col à l'ourlet, son pan de devant qui tombe
  // sous le bras jusqu'au genou ; la jambe et la botte pointue sortent devant le manteau
  const body = blob([[486, 364], [476, 378], [466, 393], [457, 410], [449, 430], [443, 452], [439, 475], [437, 500],
    [436, 560], [436, 640], [437, 720], [437, 780], [438, 814], [446, 818], [455, 812], [462, 760], [476, 744],
    [494, 745], [495, 800], [495, 860], [497, 874], [520, 877], [560, 876], [590, 873], [603, 866], [603, 800],
    [602, 700], [601, 600], [600, 520], [597, 462], [590, 430], [580, 400], [570, 378], [560, 362], [548, 353],
    [530, 350], [510, 353]]);
  const leg = blob([[459, 735], [488, 735], [489, 780], [490, 830], [492, 868], [493, 885], [470, 887], [440, 887],
    [418, 886], [413, 881], [428, 874], [447, 866], [459, 855], [460, 820], [458, 780]]);
  // la tête : le front, le nez, le menton, la nuque sous les cheveux ; le bonnet plat qui déborde derrière
  const head = blob([[484, 322], [480, 333], [473, 342], [479, 346], [480, 352], [481, 359], [488, 364], [500, 368],
    [530, 365], [552, 360], [561, 344], [562, 322], [540, 302], [500, 302]]);
  const cap = poly([[481, 322], [481, 291], [483, 282], [489, 276], [500, 273], [522, 277], [546, 286], [561, 295],
    [569, 304], [572, 316], [568, 329], [557, 337], [530, 332], [505, 327]]);
  // le bâton de droite, fixé au mur par un anneau, devant le bloc de droite
  const rightWand = wand(673, 856, 671, 280, 22, { leaves: 2, seed: 2 });
  return [
    // le rempart : le merlon de gauche, le parapet plus bas, le bloc de droite, et le chemin de ronde au pied ; le
    // paysage derrière (la mer, les collines, le village) est omis
    poly([[257, 928], [257, 630], [372, 630], [372, 731], [651, 731], [651, 636], [743, 636], [743, 928]]),
    // le pied du parapet et le merlon qui avance sur le chemin de ronde ; la croix de roses et de lys du merlon est
    // omise : à cette taille, ses deux tiges croisées se lisaient comme un X
    cut(line([[257, 894], [372, 894], [372, 843], [750, 843]], 14)),

    // le bâton de droite devant le mur, puis l'anneau qui l'y attache
    halo(rightWand),
    rightWand,
    poly([[644, 778], [700, 778], [700, 800], [644, 800]]),

    // le bâton de gauche, posé debout sur le merlon
    wand(350, 656, 345, 155, 22, { leaves: 2, seed: 1 }),

    // l'homme devant le parapet
    halo(body), halo(leg),
    body, leg, head, cap,
    // le bord du manteau derrière la botte
    cut(line([[498, 756], [500, 870]], 14)),

    // le bras tendu vers le bâton de gauche, la main serrée dessus
    blob([[438, 492], [410, 495], [384, 500], [372, 502], [356, 500], [338, 503], [332, 518], [334, 536], [346, 546],
      [372, 544], [392, 540], [418, 538], [440, 538]]),

    // le globe dans l'autre main, tenu devant lui
    halo(circle(424, 384, 32)),
    circle(424, 384, 32),
    blob([[396, 404], [406, 420], [424, 428], [444, 428], [458, 420], [462, 408], [452, 404], [436, 410], [414, 410]]),
  ];
}
