import type { Realisation } from "../../types/content";
import Verthemex1 from "../images/verthemex/Verthemex1.webp?photo";
import Verthemex2 from "../images/verthemex/Verthemex2.webp?photo";
import Verthemex3 from "../images/verthemex/Verthemex3.webp?photo";
import Verthemex4 from "../images/verthemex/Verthemex4.webp?photo";
import Verthemex5 from "../images/verthemex/Verthemex5.webp?photo";
import Verthemex6 from "../images/verthemex/Verthemex6.webp?photo";
import Hauteluce1 from "../images/hauteluce/Hauteluce1.webp?photo";
import Hauteluce2 from "../images/hauteluce/Hauteluce2.webp?photo";
import Hauteluce3 from "../images/hauteluce/Hauteluce3.webp?photo";
import Hauteluce4 from "../images/hauteluce/Hauteluce4.webp?photo";
import Hauteluce5 from "../images/hauteluce/Hauteluce5.webp?photo";
import Hauteluce6 from "../images/hauteluce/Hauteluce6.webp?photo";
import LesChapelles1 from "../images/les_chapelles/LesChapelles1.webp?photo";
import LesChapelles2 from "../images/les_chapelles/LesChapelles2.webp?photo";
import LesChapelles3 from "../images/les_chapelles/LesChapelles3.webp?photo";
import LesChapelles4 from "../images/les_chapelles/LesChapelles4.webp?photo";
import LesChapelles5 from "../images/les_chapelles/LesChapelles5.webp?photo";
import Thones1 from "../images/thones/Thones1.webp?photo";
import Thones2 from "../images/thones/Thones2.webp?photo";
import Thones3 from "../images/thones/Thones3.webp?photo";
import Thones4 from "../images/thones/Thones4.webp?photo";
import Mures1 from "../images/mures/Mures1.webp?photo";
import Mures2 from "../images/mures/Mures2.webp?photo";
import Mures3 from "../images/mures/Mures3.webp?photo";
import Mures4 from "../images/mures/Mures4.webp?photo";
import Mures5 from "../images/mures/Mures5.webp?photo";
import BourgSaintMaurice1 from "../images/bourg_st_maurice/BourgStMaurice1.webp?photo";
import BourgSaintMaurice2 from "../images/bourg_st_maurice/BourgStMaurice2.webp?photo";
import BourgSaintMaurice3 from "../images/bourg_st_maurice/BourgStMaurice3.webp?photo";
import LaRiviereEnverse1 from "../images/la_riviere_enverse/LaRiviereEnverse1.webp?photo";
import LaRiviereEnverse2 from "../images/la_riviere_enverse/LaRiviereEnverse2.webp?photo";
import LaRiviereEnverse3 from "../images/la_riviere_enverse/LaRiviereEnverse3.webp?photo";
import LaRiviereEnverse4 from "../images/la_riviere_enverse/LaRiviereEnverse4.webp?photo";

const realisations: Realisation[] = [
  {
    slug: "stabulation-verthemex-avant-pays-savoyard",
    titre: "Stabulation de 49 vaches laitières, bâtiment bois",
    commune: "Verthemex",
    secteur: "Avant-pays savoyard, Savoie (73)",
    seo: {
      title: "Stabulation 49 vaches laitières, Avant-pays savoyard (73) | Stab'Alp",
      description:
        "Stabulation libre en bois à Verthemex, en Savoie : logettes sur caillebotis et salle de traite en épi de plain-pied. Photos commentées par Laurent Pineau.",
    },
    faits: ["Stabulation libre", "49 vaches laitières", "Logettes sur caillebotis", "Traite en épi"],
    description:
      "Stabulation libre en logettes sur caillebotis, dans un bâtiment en bois sans grange. La salle de traite en épi est de plain-pied, avec un pont basculant pour la sortie des vaches.",
    photos: [
      { image: Verthemex1, legende: "Le bâtiment vu de la route, charpente et bardage en bois." },
      { image: Verthemex2, legende: "La structure en bois traditionnelle, avec un plancher au-dessus de la salle de traite." },
      { image: Verthemex3, legende: "Les logettes sur caillebotis. Une barrière relevable transforme le couloir en aire d'attente." },
      { image: Verthemex4, legende: "Le bardage ajouré ventile le bâtiment, les plaques translucides l'éclairent." },
      { image: Verthemex5, legende: "L'aire d'alimentation, équipée d'un robot qui repousse le fourrage." },
      { image: Verthemex6, legende: "La salle de traite de plain-pied, avec le pont basculant pour la sortie des vaches." },
    ],
  },
  {
    slug: "stabulation-hauteluce-beaufortain",
    titre: "Stabulation de 40 vaches laitières, grange à l'étage",
    commune: "Hauteluce",
    secteur: "Beaufortain, Savoie (73)",
    seo: {
      title: "Stabulation 40 vaches laitières, Beaufortain (73) | Stab'Alp",
      description:
        "Stabulation libre avec grange à l'étage et séchage en grange à Hauteluce, en Savoie. Photos et explications de Laurent Pineau.",
    },
    faits: ["Stabulation libre", "40 vaches laitières", "Séchage en grange", "Fosse couverte"],
    description:
      "Stabulation libre avec grange au-dessus. Le lisier flotte dans des caniveaux sous les caillebotis, puis rejoint une fosse extérieure couverte. Le foin est séché en grange.",
    photos: [
      { image: Hauteluce1, legende: "Le bâtiment vu depuis la prairie, adossé à la pente." },
      { image: Hauteluce2, legende: "L'accès à la laiterie et à la stabulation. Couverture en bac acier avec arrêts de neige." },
      { image: Hauteluce3, legende: "La grange est au-dessus de la stabulation. La dalle devant le bâtiment couvre la fosse à lisier." },
      { image: Hauteluce4, legende: "L'intérieur. La dalle béton du plafond renforce la structure sur ce terrain en pente." },
      { image: Hauteluce5, legende: "La nouvelle stabulation prolonge une étable existante, dans la pente." },
      { image: Hauteluce6, legende: "Le foin en vrac séché en grange, grâce à l'air chaud capté sous le toit." },
    ],
  },
  {
    slug: "stabulation-les-chapelles-tarentaise",
    titre: "Stabulation de 75 vaches laitières, traite par l'arrière",
    commune: "Les Chapelles",
    secteur: "Tarentaise, Savoie (73)",
    seo: {
      title: "Stabulation 75 vaches laitières, Tarentaise (73) | Stab'Alp",
      description:
        "Stabulation de montagne aux Chapelles, en Savoie : logettes sur caillebotis, traite par l'arrière 2 × 6 postes, grange en bout et nurserie en appentis.",
    },
    faits: ["Stabulation libre", "75 vaches laitières", "Traite 2 × 6 postes", "Nurserie"],
    description:
      "Stabulation en logettes sur caillebotis, avec une salle de traite par l'arrière de 2 × 6 postes. La grange est en bout de bâtiment et au-dessus du bloc de traite. La nurserie est en appentis.",
    photos: [
      { image: LesChapelles1, legende: "Le bâtiment en bois sous la neige, en Tarentaise." },
      { image: LesChapelles2, legende: "La stabulation en logettes, sous une couverture en bac acier isolé avec lanterneau translucide." },
      { image: LesChapelles3, legende: "Les logettes retiennent les vaches aux épaules, sans barre au garrot. Au fond, le distributeur de concentrés." },
      { image: LesChapelles4, legende: "Le plancher au-dessus de la salle de traite, où les concentrés sont aussi distribués." },
      { image: LesChapelles5, legende: "La nurserie, en box collectifs paillés." },
    ],
  },
  {
    slug: "stabulation-thones-aravis",
    titre: "Stabulation de 65 vaches laitières, logettes paillées",
    commune: "Thônes",
    secteur: "Aravis, Haute-Savoie (74)",
    seo: {
      title: "Stabulation 65 vaches laitières, Aravis (74) | Stab'Alp",
      description:
        "Stabulation en logettes paillées à Thônes, en Haute-Savoie : grange en L, griffe à fourrage et pailleuse suspendue. Photos commentées par Laurent Pineau.",
    },
    faits: ["Stabulation libre", "65 vaches laitières", "Griffe à fourrage", "Pailleuse suspendue"],
    description:
      "Stabulation en logettes paillées. La grange en L communique avec le couloir d'alimentation, où circule la griffe à fourrage. La pailleuse est suspendue à la charpente.",
    photos: [
      { image: Thones1, legende: "La façade en bois, ornée de cloches d'alpage et de plaques de concours." },
      { image: Thones2, legende: "Le couloir d'alimentation sous la charpente en lamellé-collé, éclairé par le lanterneau." },
      { image: Thones3, legende: "La griffe à fourrage et la pailleuse suspendue." },
      { image: Thones4, legende: "Le monorail accroché à la charpente, sur lequel circule la pailleuse." },
    ],
  },
  {
    slug: "stabulation-mures-albanais",
    titre: "Stabulation de 120 places, traite 2 × 10 postes",
    commune: "Mûres",
    secteur: "Albanais, Haute-Savoie (74)",
    seo: {
      title: "Stabulation 120 places, Albanais (74) | Stab'Alp",
      description:
        "Stabulation de 120 logettes à Mûres, en Haute-Savoie : salle de traite en épi 2 × 10, aspirateur à lisier et aire extérieure sur caillebotis.",
    },
    faits: ["Stabulation libre", "120 places", "Traite en épi 2 × 10", "Aspirateur à lisier"],
    description:
      "Stabulation de 120 logettes, avec une aire raclée par un aspirateur à lisier. La salle de traite en épi compte 2 × 10 postes. Une aire extérieure non couverte, sur caillebotis, prolonge l'aire d'attente.",
    photos: [
      { image: Mures1, legende: "Le bâtiment en bois. La laiterie est en panneaux sandwichs." },
      { image: Mures2, legende: "La stabulation en logettes, avec un filet brise-vent enroulable en façade." },
      { image: Mures3, legende: "La charpente en lamellé-collé et le lanterneau translucide." },
      { image: Mures4, legende: "Le box d'isolement paillé, avec barrières de tri et d'intervention." },
      { image: Mures5, legende: "La salle de traite en épi, 2 × 10 postes." },
    ],
  },
  {
    slug: "etable-entravee-bourg-saint-maurice-tarentaise",
    titre: "Étable entravée de 80 places, fosse sous l'étable",
    commune: "Bourg-Saint-Maurice",
    secteur: "Tarentaise, Savoie (73)",
    seo: {
      title: "Étable entravée 80 places, Tarentaise (73) | Stab'Alp",
      description:
        "Étable entravée sur lisier à Bourg-Saint-Maurice, en Savoie : fosse sous l'étable, traite au lactoduc sur rail et grange en bout de bâtiment.",
    },
    faits: ["Étable entravée", "80 places", "Traite au lactoduc", "Grange en bout"],
    description:
      "Étable entravée sur lisier, avec la fosse sous l'étable. La traite se fait au lactoduc, avec un rail qui porte les griffes. La grange est en bout de bâtiment.",
    photos: [
      { image: BourgSaintMaurice1, legende: "L'étable et sa grange, en bois." },
      { image: BourgSaintMaurice2, legende: "La grange au sol et la nurserie en appentis." },
      { image: BourgSaintMaurice3, legende: "L'étable sur grille à lisier : tapis en caoutchouc, rail qui porte les griffes de traite et fenêtres translucides réglables." },
    ],
  },
  {
    slug: "chevrerie-la-riviere-enverse",
    titre: "Chèvrerie de 100 chèvres avec fromagerie",
    commune: "La Rivière-Enverse",
    secteur: "Haute-Savoie (74)",
    seo: {
      title: "Chèvrerie 100 chèvres et fromagerie, Haute-Savoie (74) | Stab'Alp",
      description:
        "Chèvrerie sur aire paillée à La Rivière-Enverse, en Haute-Savoie, avec atelier de transformation fromagère et magasin de vente à la ferme.",
    },
    faits: ["Aire paillée", "100 chèvres", "Fromagerie", "Vente à la ferme"],
    description:
      "Chèvrerie sur aire paillée, avec atelier de transformation fromagère et magasin de vente à la ferme.",
    photos: [
      { image: LaRiviereEnverse1, legende: "La chèvrerie et son magasin de vente à la ferme." },
      { image: LaRiviereEnverse2, legende: "Structure et bardage en bois, translucide en façade pour la lumière naturelle." },
      { image: LaRiviereEnverse3, legende: "Les portes coulissantes pour la sortie des chèvres et le curage des litières." },
      { image: LaRiviereEnverse4, legende: "Le bardage bois et le lanterneau translucide en toiture." },
    ],
  },
];

export default realisations;
