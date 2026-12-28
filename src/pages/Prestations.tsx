import prestations from "../assets/data/prestations";
import CardGrid from "../components/CardGrid";
import { SITE_URL, breadcrumb, businessRef, pageMeta } from "../seo";

const path = "/prestations";

export const meta = () =>
  pageMeta({
    path,
    title: "Prestations bâtiment d’élevage – Stab'Alp | Laurent Pineau",
    description: "Découvrez les services proposés par Laurent Pineau : conception, rénovation et mise aux normes de bâtiments agricoles.",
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
    <div className="main-prestations">
      <h1 className="firstTitle">Mes prestations</h1>
      <CardGrid
        cards={prestations.map(({ slug, name, image, imageAlt }) => ({
          to: `${path}/${slug}`,
          title: name,
          image: image[0],
          alt: imageAlt[0],
        }))}
      />
    </div>
  );
}
