import realisations from "../assets/data/realisations";
import CardGrid from "../components/CardGrid";
import { breadcrumb, pageMeta } from "../seo";

const path = "/realisations";

export const meta = () =>
  pageMeta({
    path,
    title: "Réalisations bâtiments d’élevage – Stab'Alp | Laurent Pineau",
    description: "Exemples de projets accompagnés par Stab'Alp : bâtiments d’élevage, fromageries et ateliers agricoles en montagne.",
    jsonLd: [breadcrumb({ name: "Réalisations", path })],
  });

export default function Realisations() {
  return (
    <div className="main-prestations">
      <h1 className="firstTitle">Mes réalisations</h1>
      <CardGrid
        cards={realisations.map(({ slug, subTitle, localisation, image, imageAlt }) => ({
          to: `${path}/${slug}`,
          title: subTitle,
          text: localisation,
          image: image[0],
          alt: imageAlt[0],
        }))}
      />
    </div>
  );
}
