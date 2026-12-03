// Valet d’Épées (Page of Swords), d'après la carte de Pamela Colman Smith, 1909 : le jeune homme sur la butte, les cheveux au vent, tient l'épée dressée des deux mains contre l'épaule et se retourne, aux aguets.
import { blob, cut, limb, line, poly } from '../kit/silhouettes/lib.mjs';
import { sword } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

// sur la carte, le jeune homme, plus loin sur sa butte, est un peu plus petit que les trois autres valets : ses
// formes, relevées sur la carte, sont agrandies de 6 % autour de sa taille pour que les quatre aillent ensemble
const K = 1.06;
const S = (pts) => pts.map(([x, y]) => [500 + (x - 500) * K, 520 + (y - 520) * K]);
const L = (x1, y1, r1, x2, y2, r2) => limb(...S([[x1, y1]])[0], r1 * K, ...S([[x2, y2]])[0], r2 * K);

export function draw() {
  // l'épée levée, la lame un peu penchée vers la droite, la pointe en haut, à la place qu'elle a sur la carte ; les
  // deux poings serrent la poignée sous la garde, le pommeau reste dans celui du bas
  const blade = sword(625, 369, 687, 44, 18);
  const fists = blob(S([[604, 314], [618, 304], [640, 303], [655, 313], [657, 330], [649, 345], [640, 350], [640, 366],
    [630, 380], [612, 386], [594, 380], [588, 364], [592, 346], [598, 334]]));
  return [
    // la butte, son dessus inégal ; les nuages, les oiseaux et le paysage du fond sont laissés
    poly([[244, 880], [270, 868], [300, 858], [340, 852], [380, 844], [410, 838], [440, 842], [470, 854], [500, 860],
      [540, 861], [580, 865], [620, 872], [664, 879], [712, 886], [756, 894], [756, 936], [244, 936]]),

    // la jambe de gauche lancée en arrière, la botte jusqu'au genou, le pied posé loin sur la butte
    blob(S([[438, 556], [470, 560], [460, 600], [446, 640], [430, 680], [414, 716], [398, 760], [376, 806], [364, 826],
      [366, 836], [340, 838], [312, 838], [312, 828], [326, 812], [344, 776], [360, 730], [376, 694], [394, 650],
      [412, 600]])),
    // celle de droite, d'aplomb, le pied tourné vers la droite
    blob(S([[498, 566], [546, 566], [536, 620], [526, 664], [518, 700], [520, 740], [520, 800], [528, 820], [548, 828],
      [562, 836], [558, 842], [512, 842], [476, 840], [474, 800], [472, 740], [474, 700], [480, 660], [488, 610]])),

    // la tunique, serrée à la taille, la jupe courte évasée ; les bras repliés sur la poitrine : l'un passe devant
    // elle jusqu'à la poignée, le coude de l'autre pointe sous les poings
    blob(S([[456, 312], [480, 300], [530, 298], [566, 296], [594, 300], [606, 330], [628, 352], [640, 384], [640, 420],
      [632, 444], [612, 450], [590, 452], [588, 480], [594, 516], [604, 552], [580, 568], [547, 582], [500, 576],
      [464, 563], [438, 552], [428, 538], [444, 506], [470, 472], [476, 440], [462, 418], [450, 392], [450, 352]])),
    // le bord de la manche, en travers de la poitrine
    cut(line(S([[470, 424], [500, 420], [532, 408], [560, 396]]), 14)),

    // la tête retournée de profil vers la gauche : le front, le nez, la bouche, le menton, le cou ; les cheveux
    // rejetés en arrière flottent au vent en mèches
    blob(S([[470, 196], [456, 206], [451, 218], [449, 231], [441, 245], [448, 250], [446, 256], [451, 260], [448, 266],
      [454, 276], [468, 283], [486, 290], [492, 302], [530, 302], [540, 282], [548, 258], [548, 230], [540, 205],
      [520, 190], [495, 188]])),
    blob(S([[512, 190], [540, 180], [566, 176], [590, 172], [612, 176], [596, 190], [620, 198], [598, 208], [614, 224],
      [586, 226], [566, 238], [548, 252], [538, 214]])),

    // la garde, la lame et les poings passent devant l'épaule : un jour les en détache ; sous les poings, les
    // poignets les rattachent aux bras
    blade.slice(2).map(halo),
    halo(fists),
    blade,
    fists,
    L(560, 378, 12, 598, 362, 13),
    L(632, 422, 15, 630, 378, 13),
    blob(S([[576, 372], [596, 370], [616, 374], [630, 380], [628, 400], [606, 404], [584, 398], [574, 386]])),
  ];
}
