import realisations from "../assets/data/realisations";
import CardGrid from "../components/CardGrid";
import ProjectCta from "../components/ProjectCta";
import { breadcrumb, pageMeta } from "../seo";

const path = "/realisations";

export const meta = () =>
  pageMeta({
    path,
    title: "Stabulations et chèvrerie réalisées en Savoie | Stab'Alp",
    description:
      "Sept bâtiments d'élevage de montagne en photos : stabulations libres, étable entravée, chèvrerie avec fromagerie. Savoie (73) et Haute-Savoie (74).",
    jsonLd: [breadcrumb({ name: "Réalisations", path })],
  });

export default function Realisations() {
  return (
    <>
      <section className="bloc">
        <h1>Stabulations et chèvrerie réalisées en Savoie et Haute-Savoie</h1>
        <CardGrid
          cards={realisations.map(({ slug, titre, commune, secteur, photos }) => ({
            to: `${path}/${slug}`,
            title: titre,
            text: `${commune}, ${secteur}`,
            image: photos[0].image,
          }))}
        />
      </section>
      <ProjectCta title="Un projet qui y ressemble ?" />
    </>
  );
}
