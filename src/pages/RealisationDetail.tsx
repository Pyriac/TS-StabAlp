import { type MetaArgs, useLocation } from "react-router";
import prestations from "../assets/data/prestations";
import realisations from "../assets/data/realisations";
import DetailPage from "../components/DetailPage";
import { SITE_URL, breadcrumb, businessRef, excerpt, findByPath, pageMeta } from "../seo";

const parent = { name: "Mes réalisations", path: "/realisations" };

export const meta = ({ location }: MetaArgs) => {
  const { slug, subTitle, localisation, description, image } = findByPath(realisations, location.pathname);
  const path = `${parent.path}/${slug}`;
  return pageMeta({
    path,
    title: `${subTitle} | Stab'Alp`,
    description: excerpt(`Réalisation Stab'Alp, ${localisation} : ${description}`),
    jsonLd: [
      breadcrumb({ name: "Réalisations", path: parent.path }, { name: subTitle, path }),
      {
        "@type": "CreativeWork",
        name: subTitle,
        description,
        url: `${SITE_URL}${path}`,
        image: image.map(({ src }) => `${SITE_URL}${src}`),
        locationCreated: { "@type": "Place", name: localisation.replace(/^commune (de |d')/, "") },
        creator: businessRef,
      },
    ],
  });
};

export default function RealisationDetail() {
  const realisation = findByPath(realisations, useLocation().pathname);
  const related = {
    title: "Des prestations pour votre projet",
    links: prestations
      .filter((prestation) => prestation.realisations.includes(realisation.slug))
      .map(({ slug, name }) => ({ name, path: `/prestations/${slug}` })),
  };
  return (
    <DetailPage parent={parent} items={realisations} current={realisation} related={related}>
      <h1 className="presta-titre subTitle">{realisation.subTitle}</h1>
      <p>{realisation.localisation}</p>
      <p className="presta-desc">{realisation.description}</p>
    </DetailPage>
  );
}
