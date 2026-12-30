import prestations from "../assets/data/prestations";
import type { PrestationSlug } from "../assets/data/slugs";
import CardGrid from "../components/CardGrid";
import ProjectCta from "../components/ProjectCta";
import { SITE_URL, breadcrumb, businessRef, pageMeta } from "../seo";

const path = "/prestations";

const groupes = [
  { id: "conception", titre: "Concevoir le bâtiment" },
  { id: "dossiers", titre: "Monter les dossiers" },
] as const;

// Leur première image est une photo ou une vue 3D : elle remplit la carte
const photoSlugs: PrestationSlug[] = ["plans-et-esquisses", "dexel"];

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
        {groupes.map(({ id, titre }) => (
          <div key={id} className="groupe">
            <h2>{titre}</h2>
            <CardGrid
              cards={prestations
                .filter(({ groupe }) => groupe === id)
                .map(({ slug, name, resume, photos }) => ({
                  to: `${path}/${slug}`,
                  title: name,
                  text: resume,
                  image: photos[0].image,
                  isDocument: !photoSlugs.includes(slug),
                  heading: "h3",
                  isCompact: true,
                }))}
            />
          </div>
        ))}
      </section>
      <ProjectCta title="Par où commencer ?" />
    </>
  );
}
