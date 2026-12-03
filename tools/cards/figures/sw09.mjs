// Neuf d’Épées (Nine of Swords), d'après la carte de Pamela Colman Smith, 1909 : la femme réveillée dans la nuit, assise dans son lit, le visage dans les mains ; au-dessus d'elle, sur le mur noir, neuf épées suspendues à l'horizontale, les unes au-dessus des autres.
import { blob, cut, line, poly } from '../kit/silhouettes/lib.mjs';
import { sword } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

export function draw() {
  // les neuf épées couchées, la poignée à gauche, la lame jusqu'au bord droit : un pas de 62 entre elles, et les
  // gardes décalées d'une épée à l'autre, pour que chacune reste à part et se compte
  const swords = Array.from({ length: 9 }, (_, i) => {
    const y = 92 + i * 62;
    const x = i % 2 ? 251 : 279;
    return sword(x, y, 750, y, 14);
  });

  // la femme assise de profil, penchée en avant : le dos rond sous la chemise de nuit, la manche jusqu'au coude posé
  // sur les genoux, la tête baissée, l'avant-bras qui remonte et la main qui couvre le visage
  const body = blob([[522, 500], [548, 496], [566, 518], [582, 566], [598, 618], [602, 644], [588, 656], [560, 660],
    [520, 672], [480, 692], [446, 708], [428, 716], [430, 680], [436, 630], [444, 584], [456, 546], [474, 518],
    [496, 504]]);
  const head = blob([[536, 482], [540, 462], [556, 448], [578, 444], [598, 452], [610, 470], [608, 492], [596, 506],
    [572, 512], [548, 508], [536, 496]]);
  const forearm = line([[592, 640], [604, 586], [608, 540]], 22);
  const hand = blob([[592, 500], [596, 480], [608, 468], [622, 470], [630, 488], [628, 520], [620, 546], [602, 552],
    [592, 532]]);

  // le lit : le matelas et l'oreiller à gauche, l'édredon qui couvre ses genoux et retombe jusqu'au sol à droite ;
  // les sculptures du bois et les roses de l'édredon sont omises
  const bed = poly([[252, 676], [300, 668], [330, 690], [486, 690], [506, 668], [540, 654], [600, 648], [660, 654],
    [748, 676], [748, 922], [252, 922]]);

  return [
    swords,
    [body, head, forearm, hand].map(halo),
    body,
    head,
    // l'avant-bras, détaché de la manche sauf au coude ; la main se confond avec le visage qu'elle couvre
    halo(line([[602, 598], [608, 540]], 22)),
    forearm,
    hand,
    bed,
    // le bord de l'édredon qui pend, le dessus du bois du lit et son panneau, fendus dans la masse
    cut(line([[492, 704], [482, 780], [474, 860], [470, 922]], 14)),
    cut(line([[252, 752], [478, 752]], 14)),
    cut(line([[282, 784], [440, 784], [440, 892], [282, 892], [282, 784]], 14)),
  ];
}
