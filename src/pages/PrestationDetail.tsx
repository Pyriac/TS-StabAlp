import { Link, type MetaArgs, useLocation } from "react-router";
import prestations from "../assets/data/prestations";
import realisations from "../assets/data/realisations";
import CardGrid from "../components/CardGrid";
import DetailPage from "../components/DetailPage";
import ProjectCta from "../components/ProjectCta";
import { SITE_URL, areaServed, breadcrumb, businessRef, findByPath, pageMeta } from "../seo";

const parent = { name: "Toutes les prestations", path: "/prestations" };

export const meta = ({ location }: MetaArgs) => {
  const { slug, name, seo, description } = findByPath(prestations, location.pathname);
  const path = `${parent.path}/${slug}`;
  return pageMeta({
    path,
    ...seo,
    jsonLd: [
      breadcrumb({ name: "Prestations", path: parent.path }, { name, path }),
      {
        "@type": "Service",
        name,
        description,
        url: `${SITE_URL}${path}`,
        provider: businessRef,
        areaServed,
      },
    ],
  });
};

export default function PrestationDetail() {
  const prestation = findByPath(prestations, useLocation().pathname);
  const { slug, titre, photos, description, pourQui, quand, recu } = prestation;
  return (
    <>
      <DetailPage parent={parent} slug={slug} photos={photos} isDocument={slug !== "dexel"}>
        <h1>{titre}</h1>
        <dl className="reperes">
          <div>
            <dt>Pour qui</dt>
            <dd>{pourQui}</dd>
          </div>
          <div>
            <dt>À quel moment</dt>
            <dd>{quand}</dd>
          </div>
          <div>
            <dt>Ce que vous recevez</dt>
            <dd>{recu}</dd>
          </div>
        </dl>
        <p>{description}</p>
      </DetailPage>
      <section className="bloc">
        <h2>Des réalisations à découvrir</h2>
        <CardGrid
          cards={realisations
            .filter((realisation) => prestation.realisations.includes(realisation.slug))
            .map(({ slug, titre, commune, secteur, photos }) => ({
              to: `/realisations/${slug}`,
              title: titre,
              text: `${commune}, ${secteur}`,
              image: photos[0].image,
              heading: "h3",
            }))}
        />
      </section>
      <ProjectCta title="Un projet de bâtiment ?" />
      <nav className="bloc" aria-labelledby="autres">
        <h2 id="autres">Les autres prestations</h2>
        <ul className="pastilles">
          {prestations
            .filter((autre) => autre.slug !== slug)
            .map(({ slug, name }) => (
              <li key={slug}>
                <Link to={`${parent.path}/${slug}`}>{name}</Link>
              </li>
            ))}
        </ul>
      </nav>
    </>
  );
}
