import type { Prestation } from "../../types/content";
import permisImage from "../images/stab_permis.webp?photo";
import dexelImage from "../images/DEXEL_stab.webp?photo";
import installationClassee1 from "../images/installation-classee1.webp?photo";
import planDeMasse from "../images/plan-de-masse-50m.webp?photo";
import plan1 from "../images/plan1.webp?photo";
import plan2 from "../images/plan2.webp?photo";
import plan3 from "../images/plan3.webp?photo";
import plan4 from "../images/plan4.webp?photo";
import esquisse1 from "../images/esquisse1.webp?photo";
import esquisse2 from "../images/esquisse2.webp?photo";
import esquisse3 from "../images/esquisse3.webp?photo";
import chiffrage1 from "../images/chiffrage1.webp?photo";
import chiffrage2 from "../images/chiffrage2.webp?photo";

// Dans l'ordre où un projet en a besoin
const prestations: Prestation[] = [
  {
    slug: "diagnostic-de-site",
    name: "Diagnostic de site",
    groupe: "conception",
    titre: "Diagnostic de site : ce que votre terrain permet de construire",
    seo: {
      title: "Diagnostic de site et mise aux normes d'élevage | Stab'Alp",
      description:
        "Distances aux habitations, cours d'eau et routes, urbanisme, stockage du fumier et du lisier : l'état des lieux avant de construire ou de se mettre aux normes.",
    },
    photos: [
      {
        image: planDeMasse,
        legende: "Détail d'un plan de masse : le cercle de 50 m tracé autour d'une maison voisine.",
      },
    ],
    resume: "L'état des lieux des contraintes, avant de construire.",
    description:
      "Le diagnostic de site fait le point sur les contraintes réglementaires, environnementales et urbanistiques auxquelles sont soumis les bâtiments de l'exploitation. C'est un état des lieux le plus exhaustif possible concernant les distances d'implantation des bâtiments par rapport aux habitations, aux cours d'eau, aux routes... Il permet aussi de vérifier si vos ouvrages de stockage de fumier ou de lisier présentent les durées nécessaires ou les capacités à réaliser lors d'un projet de construction neuve ou de mise aux normes.",
    pourQui: "Les éleveurs qui cherchent où construire, ou qui doivent se mettre aux normes.",
    quand: "Au début du projet, avant de choisir l'emplacement.",
    recu: "Un état des lieux des distances, des règles d'urbanisme et du stockage.",
    realisations: [
      "stabulation-hauteluce-beaufortain",
      "stabulation-thones-aravis",
      "etable-entravee-bourg-saint-maurice-tarentaise",
    ],
  },
  {
    slug: "plans-et-esquisses",
    name: "Plans et esquisses",
    groupe: "conception",
    titre: "Plans et esquisses de votre bâtiment d'élevage",
    seo: {
      title: "Plan de stabulation et de bâtiment agricole | Stab'Alp",
      description:
        "Esquisses en plusieurs versions, puis plan, coupes et perspective de votre stabulation, chèvrerie ou bergerie, prêts pour les devis et le permis.",
    },
    photos: [
      { image: plan1, legende: "Vue 3D de l'intérieur d'une stabulation, avec ses logettes." },
      { image: plan2, legende: "Autre vue 3D intérieure d'un bâtiment d'élevage." },
      { image: plan3, legende: "Vue 3D extérieure d'un bâtiment d'élevage." },
      { image: plan4, legende: "Autre vue 3D extérieure d'un bâtiment d'élevage." },
      { image: esquisse1, legende: "Esquisse d'une façade." },
      { image: esquisse2, legende: "Coupe d'un bâtiment d'élevage." },
      { image: esquisse3, legende: "Autre esquisse d'un bâtiment d'élevage." },
    ],
    resume: "Des esquisses à comparer, puis le plan définitif de votre bâtiment.",
    description:
      "Après une première rencontre, je réalise d'abord des plans simplifiés de votre projet (en plusieurs versions le plus souvent). Les rencontres suivantes permettent de choisir une version définitive et de la peaufiner. La version finale est transcrite en plan, coupes et perspective, qui permettent de solliciter des entreprises pour obtenir des devis. Ces éléments sont utilisés pour la réalisation du permis de construire.",
    pourQui: "Les éleveurs qui construisent, agrandissent ou rénovent un bâtiment.",
    quand: "Dès la première réflexion, avant de consulter les entreprises.",
    recu: "Des esquisses à comparer, puis le plan, les coupes et la perspective de la version choisie.",
    realisations: [
      "stabulation-verthemex-avant-pays-savoyard",
      "stabulation-hauteluce-beaufortain",
      "chevrerie-la-riviere-enverse",
    ],
  },
  {
    slug: "chiffrage-estimatif",
    name: "Chiffrage estimatif",
    groupe: "conception",
    titre: "Le chiffrage estimatif de votre bâtiment d'élevage",
    seo: {
      title: "Coût d'un bâtiment d'élevage : chiffrage estimatif | Stab'Alp",
      description:
        "Estimation détaillée du coût de votre stabulation ou bâtiment agricole, lot par lot, à partir de références régionales et nationales.",
    },
    photos: [
      { image: chiffrage1, legende: "Le coût estimatif détaillé d'un bâtiment d'élevage." },
      { image: chiffrage2, legende: "Le même type d'estimation, résumé par lot." },
    ],
    resume: "Une estimation du coût de votre bâtiment, lot par lot.",
    description:
      "À la demande, je réalise des chiffrages estimatifs de coût de bâtiment. Je bénéficie d'une base de données de coûts soit régionaux, soit nationaux. Je peux aussi consulter directement des entreprises pour avoir une idée plus précise d'un lot ou d'un équipement.",
    pourQui: "Les éleveurs qui veulent situer le budget de leur projet.",
    quand: "À la demande, une fois le projet dessiné.",
    recu: "Un coût estimatif détaillé, avec un résumé par lot.",
    realisations: [
      "stabulation-verthemex-avant-pays-savoyard",
      "stabulation-les-chapelles-tarentaise",
      "stabulation-thones-aravis",
    ],
  },
  {
    slug: "dexel",
    name: "DEXEL",
    groupe: "dossiers",
    titre: "Diagnostic DEXEL : vos capacités de stockage de fumier et de lisier",
    seo: {
      title: "Diagnostic DEXEL en Savoie, Haute-Savoie et Cantal | Stab'Alp",
      description:
        "Calcul des capacités de stockage de fumier et de lisier de votre exploitation. Laurent Pineau est agréé DEXEL depuis 1996.",
    },
    photos: [{ image: dexelImage, legende: "Une fumière entourée de murets en béton." }],
    resume: "Le calcul de vos capacités de stockage de fumier et de lisier.",
    description:
      "Par le biais de la méthode DEXEL, je vous propose d'estimer la capacité de stockage de fumier et de lisier de votre exploitation. Je suis agréé DEXEL depuis 1996 et répertorié sur les listes du ministère de l'Agriculture.",
    pourQui: "Les exploitations qui stockent du fumier ou du lisier.",
    quand: "Avant une construction neuve ou une mise aux normes.",
    recu: "L'estimation de vos capacités de stockage.",
    realisations: [
      "stabulation-hauteluce-beaufortain",
      "stabulation-mures-albanais",
      "etable-entravee-bourg-saint-maurice-tarentaise",
    ],
  },
  {
    slug: "installations-classees",
    name: "Installations classées",
    groupe: "dossiers",
    titre: "Installations classées (ICPE) : la déclaration de votre élevage",
    seo: {
      title: "Installations classées (ICPE) en élevage | Stab'Alp",
      description:
        "Règlement sanitaire départemental ou installation classée : de quel régime dépend votre élevage, et quand déclarer votre projet de bâtiment.",
    },
    photos: [{ image: installationClassee1, legende: "Le plan de masse d'une installation classée." }],
    resume: "La déclaration demandée avec le permis ou les subventions.",
    description:
      "Les exploitations agricoles dépendent de 2 régimes en fonction de leur taille. Les plus petites ainsi que toutes les exploitations ovines et caprines sont en principe soumises au règlement sanitaire départemental (le RSD, qui comme son nom l'indique diffère dans chaque département). Les exploitations de plus de 50 vaches laitières ou 100 vaches allaitantes dépendent de la législation sur les Installations Classées pour la Protection de l'Environnement (ICPE, règlement national). Dans le cadre d'un projet de construction ou d'extension, la déclaration au titre des Installations Classées est obligatoire pour obtenir un permis d'exploiter. Les justificatifs sont demandés pour toute demande de permis de construire ou de subvention. Aujourd'hui, cette déclaration peut se faire en ligne.",
    pourQui: "Les élevages de plus de 50 vaches laitières ou 100 vaches allaitantes.",
    quand: "Avant la demande de permis de construire ou de subvention.",
    recu: "Le dossier de déclaration au titre des installations classées.",
    realisations: [
      "stabulation-les-chapelles-tarentaise",
      "stabulation-thones-aravis",
      "stabulation-mures-albanais",
    ],
  },
  {
    slug: "permis-de-construire",
    name: "Permis de construire",
    groupe: "dossiers",
    titre: "Le permis de construire de votre bâtiment agricole",
    seo: {
      title: "Permis de construire d'un bâtiment agricole | Stab'Alp",
      description:
        "Dossier complet pour votre stabulation ou bâtiment agricole, avec des architectes partenaires au-delà de 800 m². Savoie, Haute-Savoie, Cantal et alentours.",
    },
    photos: [
      { image: permisImage, legende: "La première page du formulaire de demande de permis de construire." },
    ],
    resume: "Le dossier de demande complet, il ne vous reste qu'à signer.",
    description:
      "Après la phase de conception du projet, je propose en partenariat avec des architectes, dessinateurs ou maîtres d'œuvre la réalisation du dossier de demande de permis de construire. Le travail en partenariat avec des architectes est obligatoire pour tous les bâtiments de plus de 800 m². Cette prestation fournit l'ensemble des éléments nécessaires pour obtenir son permis de construire. Il ne vous reste qu'à signer les formulaires !",
    pourQui: "Les éleveurs dont le projet demande un permis de construire.",
    quand: "Après la conception, une fois le plan définitif choisi.",
    recu: "Le dossier de demande complet, prêt à signer.",
    realisations: [
      "stabulation-les-chapelles-tarentaise",
      "stabulation-mures-albanais",
      "chevrerie-la-riviere-enverse",
    ],
  },
];

export default prestations;
