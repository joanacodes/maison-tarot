// Huit d’Épées (Eight of Swords), d'après la carte de Pamela Colman Smith, 1909 : la femme aux yeux bandés, ligotée dans sa longue robe, debout dans la boue au milieu des huit épées plantées autour d'elle, trois à gauche, cinq à droite.
import { blob, cut, ellipse, line, poly } from '../kit/silhouettes/lib.mjs';
import { sword } from '../suits.mjs';

// la marge qui détache une forme de ce qui est derrière elle
const halo = (s) => cut(s.stroke ? { ...s, width: s.width + 20 } : { ...s, grow: 20 });

// une épée debout, repérée par le milieu de sa garde (gx, gy), la pointe en bas à `tip`
const standing = (gx, gy, tip, w = 14) => sword(gx, gy - w * 4.525, gx, tip, w);

export function draw() {
  // les cinq épées de droite, en palissade : les gardes alternent haut et bas pour ne pas se toucher ; la dernière,
  // serrée contre sa voisine, passe devant elle, sa garde plus bas sur la lame de l'autre
  const right = [
    standing(719, 392, 806),
    standing(748, 420, 806).map(halo),
    standing(748, 420, 806),
    standing(657, 360, 800),
    standing(595, 392, 800),
    standing(534, 366, 806),
  ];
  // les trois de gauche : la plus avancée, plus bas, croise de sa garde la lame de sa voisine
  const left = [standing(350, 384, 800), standing(288, 410, 800)];
  const front = standing(255, 525, 846);

  // la femme, de face : la tête baissée aux yeux bandés, les mèches qui tombent sur l'épaule gauche, la robe qui
  // tombe droit jusqu'aux pieds, les bras liés au corps par trois tours de corde, serrés, qu'une marge détache
  const woman = [
    ellipse(442, 318, 42, 44),
    blob([[470, 296], [486, 304], [494, 324], [500, 344], [508, 362], [496, 372], [480, 360], [472, 336]]),
    blob([[380, 404], [386, 384], [402, 370], [426, 362], [460, 362], [486, 366], [504, 378], [512, 404], [510, 440],
      [506, 500], [502, 560], [500, 620], [504, 680], [510, 730], [514, 780], [508, 806], [494, 818], [486, 830], [466, 832], [452, 822], [436, 832], [414, 832], [404, 818], [396, 790], [392, 740],
      [390, 680], [388, 620], [386, 560], [384, 500], [382, 440]]),
  ];
  const ropes = [
    line([[386, 442], [500, 436]], 22),
    line([[388, 482], [500, 476]], 22),
    line([[390, 522], [498, 516]], 22),
  ];

  return [
    right,
    left,
    // la femme est détachée des épées ; le sol est posé après sa marge, pour que ses pieds y tiennent
    woman.map(halo),
    // le sol boueux, une bande plate ; les flaques et le château sur son rocher sont omis
    poly([[236, 800], [764, 800], [764, 852], [236, 852]]),
    halo(front[2]),
    front,
    woman,
    // le bandeau sur les yeux, fendu en travers du visage
    cut(line([[398, 312], [442, 318], [486, 312]], 14)),
    ropes.map(halo),
    ropes,
  ];
}
