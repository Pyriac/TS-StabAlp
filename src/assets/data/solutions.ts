import type { ResponsiveImage } from "../../types/images";
import type { RealisationSlug } from "./slugs";
import Grange from "../images/hauteluce/Hauteluce3.webp?photo";
import Fosse from "../images/bourg_st_maurice/BourgStMaurice3.webp?photo";
import Pailleuse from "../images/thones/Thones3.webp?photo";

type Solution = {
  id: string;
  titre: string;
  texte: string;
  /** Sans photo, la page affiche le dessin du caniveau */
  photo?: { image: ResponsiveImage; alt: string };
  exemple?: { slug: RealisationSlug; lien: string };
};

// L'ordre suit les numéros placés sur la coupe du bâtiment (BuildingSection)
export const solutions: Solution[] = [
  {
    id: "grange",
    titre: "La grange à l'étage",
    texte:
      "Quand la place manque au sol, le fourrage se range au-dessus des vaches. À Hauteluce, la dalle en béton qui sépare les deux niveaux renforce aussi la structure, sur un terrain en pente.",
    photo: {
      image: Grange,
      alt: "À Hauteluce, la grange en bois posée sur la stabulation en béton",
    },
    exemple: {
      slug: "stabulation-hauteluce-beaufortain",
      lien: "Voir la stabulation de Hauteluce",
    },
  },
  {
    id: "fosse",
    titre: "La fosse sous la fumière",
    texte:
      "On manque souvent de place pour faire la fosse à purin ailleurs que sous la plateforme. Autant y mettre des caillebotis : le fumier s'égoutte mieux. À Bourg-Saint-Maurice, c'est sous l'étable elle-même que se trouve la fosse.",
    photo: {
      image: Fosse,
      alt: "À Bourg-Saint-Maurice, la grille à lisier au-dessus de la fosse",
    },
    exemple: {
      slug: "etable-entravee-bourg-saint-maurice-tarentaise",
      lien: "Voir l'étable de Bourg-Saint-Maurice",
    },
  },
  {
    id: "caniveaux",
    titre: "Des caniveaux sous le racleur",
    texte:
      "Placés sous la chaîne à fumier ou sous l'axe du racleur, ils séparent les jus des bouses dès le bâtiment. On évite ainsi un fumier trop mou.",
  },
  {
    id: "pailleuse",
    titre: "La pailleuse automatique",
    texte:
      "Elle permet un paillage fréquent et très bien réparti. À Thônes, la pailleuse est suspendue à la charpente et circule sur un monorail.",
    photo: {
      image: Pailleuse,
      alt: "À Thônes, la pailleuse rouge suspendue à la charpente, à droite de la griffe à fourrage",
    },
    exemple: { slug: "stabulation-thones-aravis", lien: "Voir la stabulation de Thônes" },
  },
];
