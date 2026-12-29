import prestations from "../assets/data/prestations";
import CardGrid from "../components/CardGrid";
import ProjectCta from "../components/ProjectCta";
import { SITE_URL, breadcrumb, businessRef, pageMeta } from "../seo";

const path = "/prestations";

export const meta = () =>
  pageMeta({
    path,
    title: "Plans, permis, DEXEL pour bâtiment d'élevage | Stab'Alp",
    description:
      "De l'esquisse au permis de construire : plans, chiffrage, DEXEL, installations classées et diagnostic de site pour votre stabulation ou bâtiment agricole.",
    jsonLd: [
      breadcrumb({ name: "Prestations", path }),
      {
        "@type": "OfferCatalog",
        name: "Prestations bâtiment agricole",
        provider: businessRef,
        itemListElement: prestations.map(({ name, slug }) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name, url: `${SITE_URL}${path}/${slug}` },
        })),
      },
    ],
  });

export default function Prestations() {
  return (
    <>
      <section className="bloc">
        <h1>Prestations pour votre bâtiment d'élevage</h1>
        <CardGrid
          cards={prestations.map(({ slug, name, resume, photos }) => ({
            to: `${path}/${slug}`,
            title: name,
            text: resume,
            image: photos[0].image,
            isDocument: slug !== "dexel",
          }))}
        />
      </section>
      <ProjectCta title="Par où commencer ?" />
    </>
  );
}
