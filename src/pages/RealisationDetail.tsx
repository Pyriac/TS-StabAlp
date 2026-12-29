import { Link, type MetaArgs, useLocation } from "react-router";
import prestations from "../assets/data/prestations";
import realisations from "../assets/data/realisations";
import DetailPage from "../components/DetailPage";
import ProjectCta from "../components/ProjectCta";
import { SITE_URL, breadcrumb, businessRef, findByPath, pageMeta } from "../seo";

const parent = { name: "Toutes les réalisations", path: "/realisations" };

export const meta = ({ location }: MetaArgs) => {
  const { slug, titre, commune, seo, description, photos } = findByPath(realisations, location.pathname);
  const path = `${parent.path}/${slug}`;
  return pageMeta({
    path,
    ...seo,
    jsonLd: [
      breadcrumb({ name: "Réalisations", path: parent.path }, { name: titre, path }),
      {
        "@type": "CreativeWork",
        name: titre,
        description,
        url: `${SITE_URL}${path}`,
        image: photos.map(({ image }) => `${SITE_URL}${image.src}`),
        locationCreated: { "@type": "Place", name: commune },
        creator: businessRef,
      },
    ],
  });
};

export default function RealisationDetail() {
  const realisation = findByPath(realisations, useLocation().pathname);
  const { slug, titre, commune, secteur, faits, description, photos } = realisation;
  const next = realisations[(realisations.indexOf(realisation) + 1) % realisations.length];
  const { image } = next.photos[0];
  return (
    <>
      <DetailPage parent={parent} slug={slug} photos={photos}>
        <h1>
          {titre}{" "}
          <span className="lieu">
            {commune}, {secteur}
          </span>
        </h1>
        <ul className="faits">
          {faits.map((fait) => (
            <li key={fait}>{fait}</li>
          ))}
        </ul>
        <p>{description}</p>
        <nav className="voir-aussi" aria-labelledby="voir-aussi">
          <h2 id="voir-aussi">Des prestations pour votre projet</h2>
          <ul>
            {prestations
              .filter((prestation) => prestation.realisations.includes(slug))
              .map(({ slug, name }) => (
                <li key={slug}>
                  <Link to={`/prestations/${slug}`} className="lien">
                    {name}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </DetailPage>
      <ProjectCta title="Un projet qui y ressemble ?" />
      <Link to={`${parent.path}/${next.slug}`} className="suivante">
        <img
          sizes="100vw"
          srcSet={image.srcSet}
          src={image.src}
          width={image.width}
          height={image.height}
          loading="lazy"
          alt=""
        />
        <span>
          Réalisation suivante <b>{next.titre}</b>
        </span>
      </Link>
    </>
  );
}
