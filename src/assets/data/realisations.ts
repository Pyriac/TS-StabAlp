import type { Realisation } from "../../types/content";
import Verthemex1 from "../images/verthemex/Verthemex1.webp?photo"
import Verthemex2 from "../images/verthemex/Verthemex2.webp?photo"
import Verthemex3 from "../images/verthemex/Verthemex3.webp?photo"
import Verthemex4 from "../images/verthemex/Verthemex4.webp?photo"
import Verthemex5 from "../images/verthemex/Verthemex5.webp?photo"
import Verthemex6 from "../images/verthemex/Verthemex6.webp?photo"
import Hauteluce1 from "../images/hauteluce/Hauteluce1.webp?photo"
import Hauteluce2 from "../images/hauteluce/Hauteluce2.webp?photo"
import Hauteluce3 from "../images/hauteluce/Hauteluce3.webp?photo"
import Hauteluce4 from "../images/hauteluce/Hauteluce4.webp?photo"
import Hauteluce5 from "../images/hauteluce/Hauteluce5.webp?photo"
import Hauteluce6 from "../images/hauteluce/Hauteluce6.webp?photo"
import LesChapelles1 from "../images/les_chapelles/LesChapelles1.webp?photo"
import LesChapelles2 from "../images/les_chapelles/LesChapelles2.webp?photo"
import LesChapelles3 from "../images/les_chapelles/LesChapelles3.webp?photo"
import LesChapelles4 from "../images/les_chapelles/LesChapelles4.webp?photo"
import LesChapelles5 from "../images/les_chapelles/LesChapelles5.webp?photo"
import Thones1 from "../images/thones/Thones1.webp?photo"
import Thones2 from "../images/thones/Thones2.webp?photo"
import Thones3 from "../images/thones/Thones3.webp?photo"
import Thones4 from "../images/thones/Thones4.webp?photo"
import Mures1 from "../images/mures/Mures1.webp?photo"
import Mures2 from "../images/mures/Mures2.webp?photo"
import Mures3 from "../images/mures/Mures3.webp?photo"
import Mures4 from "../images/mures/Mures4.webp?photo"
import Mures5 from "../images/mures/Mures5.webp?photo"
import BourgSaintMaurice1 from "../images/bourg_st_maurice/BourgStMaurice1.webp?photo"
import BourgSaintMaurice2 from "../images/bourg_st_maurice/BourgStMaurice2.webp?photo"
import BourgSaintMaurice3 from "../images/bourg_st_maurice/BourgStMaurice3.webp?photo"
import LaRiviereEnverse1 from "../images/la_riviere_enverse/LaRiviereEnverse1.webp?photo"
import LaRiviereEnverse2 from "../images/la_riviere_enverse/LaRiviereEnverse2.webp?photo"
import LaRiviereEnverse3 from "../images/la_riviere_enverse/LaRiviereEnverse3.webp?photo"
import LaRiviereEnverse4 from "../images/la_riviere_enverse/LaRiviereEnverse4.webp?photo"

const realisations: Realisation[] = [
    {
      slug: "stabulation-verthemex-avant-pays-savoyard",
      name: "Stabul Av.Pays 73",
      image: [Verthemex1, Verthemex2, Verthemex3, Verthemex4, Verthemex5, Verthemex6],
      imageAlt:
        ["Extérieur bâtiment d'élevage à charpente et bardage bois, stabulation vaches laitières dans l'Avant-pays savoyard (73) par Laurent Pineau, conseiller en bâtiments d'élevage Stab'Alp",
         "stabulation libre structure bois traditionnelle, logettes caillebotis pour vaches laitières. Les logettes sont équipées de matelas. Un plancher est constitué sur la salle de traite",
         "stabulation libre en logettes caillebotis avec barrière relevable pour utilisation du couloir entre logettes comme aire d'attente", 
         "bâtiment lumineux et bien ventilé avec son bardage bois ajouré. Couverture fibrociment avec translucide",
         "stabulation libre en logettes caillebotis, équipée d'un robot repousse fourrage",
         "salle de traite de plain pied avec pont basculant pour la sortie des vaches"
],
        localisation : "commune de Verthemex",
        subTitle : "Stabulation vaches laitières dans l'Avant-pays savoyard (73)",
      description:
        "Stabulation libre en logettes caillebotis pour 49 vaches laitières. Bâtiment bois, pas de grange, salle de traite épi de plain pied avec pont basculant.",
    },
    {
        slug: "stabulation-hauteluce-beaufortain",
        name: "Stabul Beaufortain",
        image: [Hauteluce1, Hauteluce2, Hauteluce3, Hauteluce4, Hauteluce5, Hauteluce6],
        imageAlt:
          ["Vue éloignée d'une stabulation vaches laitières avec grange à l'étage dans le Beaufortain (73) par Laurent Pineau, conseiller bâtiments d'élevage Stab'Alp",
           "Accès à la laiterie et à la stabulation, couverture bac acier avec arrêts neige",
           "Façade de stabulation libre de montagne avec grange au-dessus, sortie de la griffe à foin en façade, dalle béton devant le bâtiment recouvrant la fosse à lisier", 
           "Intérieur d'une stabulation libre de montagne avec distribution des concentrés en salle de traite, dalle béton en plafond utilisée pour renforcer la structure dans les terrains en pente",
           "Bâtiment agricole intégré dans la pente, le balcon et la maçonnerie ancienne indiquent que la nouvelle stabulation a été construite en prolongement d'une étable existante",
           "Intérieur d'une grange, stockage de foin vrac avec séchage en grange, le pan Sud du toit est doublé en OSB pour capter l'air chaud entre la tôle et les pannes. L'air récupéré dans cet espace est chaud et permet de sécher le foin plus rapidement par Laurent Pineau, conseiller bâtiments d'élevage Stab'Alp"
  ],
          localisation : "commune de Hauteluce",
          subTitle : "Bâtiment vaches laitières dans le Beaufortain (73)",
        description:
          "Stabulation libre pour 40 vaches laitières avec grange au-dessus. Caniveaux à lisier flottant sous les caillebotis et fosse extérieure couverte. Séchage en grange",
      },
      {
        slug: "stabulation-les-chapelles-tarentaise",
        name: "Stabul Tarentaise",
        image: [LesChapelles1, LesChapelles2, LesChapelles3, LesChapelles4, LesChapelles5],
        imageAlt:
          ["Extérieur bâtiment agricole bois sous la neige en Tarentaise (73)",
           "stabulation libre en logettes caillebotis pour 75 vaches laitières en Tarentaise (73), couverture bac acier isolé et lanterneau de ventilation translucide",
           "stabulation libre à logettes avec dispositif de retenue au niveau des épaules remplaçant la barre au garrot, distributeur automatique de concentrés et abreuvoir basculant", 
           "stabulation libre en logettes caillebotis avec plancher sur salle de traite arrière, distribution de concentrés en salle de traite ",
           "Nurserie en box collectifs paillés par Laurent Pineau, conseiller bâtiment d'élevage Stab'Alp"       
  ],
          localisation : "commune de Les Chapelles",
          subTitle : "Stabulation vaches laitières en montagne, Tarentaise (73)",
        description:
          "Stabulation 75 places sur caillebotis avec salle de traite par l'arrière 2 x 6 postes. Grange en bout et sur bloc traite. Nurserie en appentis du bâtiment",
      },
      {
        slug: "stabulation-thones-aravis",
        name: "Stabul Aravis",
        image: [Thones1, Thones2, Thones3, Thones4],
        imageAlt:
          ["Façade de bâtiment agricole en bois à Thônes (74), ornée de cloches d'alpage et de plaques de concours agricoles",
           "stabulation libre avec charpente lamellé collé, vue du couloir d'alimentation ainsi que de la stalle d'alimentation équipée de bas flancs. La griffe à foin opère un virage pour entrer dans la stabulation et distribue le foin sur toute la longueur du couloir d'alimentation. Un lanterneau éclairant assure la luminosité naturelle et la sortie d'air",
           "Bâtiment agricole avec griffe à fourrage et pailleuse suspendue par Laurent Pineau, conseiller agricole Stab'Alp", 
           "stabulation libre en logettes paillées, un monorail est accroché à la charpente pour circulation de la pailleuse suspendue. Pour la ventilation, les façades sont équipées de fenêtres à lamelles translucides orientables."
  ],
          localisation : "commune de Thônes",
          subTitle : "Stabulation vaches laitières en Haute-Savoie (74)",
        description:
          "Stabulation 65 vaches laitières en logettes paillées. Grange en L avec griffe à fourrage circulant sur le couloir d'alimentation. Pailleuse suspendue",
      },
      {
        slug: "stabulation-mures-albanais",
        name: "Stabul Albanais (74)",
        image: [Mures1, Mures2, Mures3, Mures4, Mures5],
        imageAlt:
          ["Extérieur bâtiment agricole bois et panneaux sandwichs pour la laiterie en Haute-Savoie",
           "stabulation libre en logettes lisier pour vaches laitières avec filet brise vent enroulable en façade",
           "stabulation libre en logettes caillebotis, structure bois lamellé collé et lanterneau translucide par Laurent Pineau, conseiller agricole Stab'Alp", 
           "Box d'isolement paillé avec barrières de tri et d'intervention, plancher au-dessus du box par Laurent Pineau, conseiller bâtiment d'élevage Stab'Alp",
           "Salle de traite épi 2 x 10 postes"       
  ],
          localisation : "commune de Mûres",
          subTitle : "Stabulation vaches laitières dans l'Albanais (74)",
        description:
          "Stabulation logettes caillebotis 120 places avec aire raclée par aspirateur à lisier. Salle de traite épi 2 x 10. Aire extérieure non couverte sur caillebotis en prolongement de l'aire d'attente",
      },
      {
        slug: "etable-entravee-bourg-saint-maurice-tarentaise",
        name: "Entravée Tarentaise",
        image: [BourgSaintMaurice1, BourgSaintMaurice2, BourgSaintMaurice3],
        imageAlt:
          ["Extérieur bâtiment agricole bois en Tarentaise (73)",
           "Vue extérieure d'une grange au sol et nurserie en appentis en zone de montagne (73)",
           "Étable entravée sur grille à lisier de 80 places avec tapis caoutchouc, rail de support des griffes de traite, couverture bac acier isolé et ventilation par fenêtres translucides à ouverture réglable par Laurent Pineau, conseiller bâtiments d'élevage Stab'Alp"
  ],
          localisation : "commune de Bourg-Saint-Maurice",
          subTitle : "Étable entravée en Tarentaise (73)",
        description:
          "Étable entravée lisier 80 places, fosse sous l'étable. Traite au lactoduc avec rail pour porter les griffes. Grange en bout",
      },
      {
        slug: "chevrerie-la-riviere-enverse",
        name: "Chèvrerie Vallée Verte (74)",
        image: [LaRiviereEnverse1, LaRiviereEnverse2, LaRiviereEnverse3, LaRiviereEnverse4],
        imageAlt:
          ["Chèvrerie avec magasin de vente à la ferme en Haute-Savoie",
           "Chèvrerie en structure et bardage bois, portes PVC pour la fromagerie, couverture bac acier isolé et translucide en façade pour l'éclairement naturel",
           "portes coulissantes bois et bardage bois et translucides pour la sortie des chèvres et le curage des litières", 
           "chèvrerie avec bardage bois et translucide en façade, lanterneau translucide en toiture par Laurent Pineau, conseiller bâtiments d'élevage Stab'Alp"
  ],
          localisation : "commune de La Rivière-Enverse",
          subTitle : "Chèvrerie en Haute-Savoie (74)",
        description:
          "100 chèvres sur aire paillée avec atelier de transformation fromagère",
      },
  ];
  
  export default realisations