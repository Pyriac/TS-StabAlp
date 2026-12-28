import { type MetaArgs, useLocation } from "react-router";
import prestations from "../assets/data/prestations";
import DetailPage from "../components/DetailPage";
import { SITE_URL, breadcrumb, businessRef, excerpt, findByPath, pageMeta } from "../seo";

const parent = { name: "Mes prestations", path: "/prestations" };

export const meta = ({ location }: MetaArgs) => {
  const { slug, name, description } = findByPath(prestations, location.pathname);
  const path = `${parent.path}/${slug}`;
  return pageMeta({
    path,
    title: `${name} – bâtiment d'élevage | Stab'Alp`,
    description: excerpt(description),
    jsonLd: [
      breadcrumb({ name: "Prestations", path: parent.path }, { name, path }),
      {
        "@type": "Service",
        name,
        description: description.trim(),
        url: `${SITE_URL}${path}`,
        provider: businessRef,
        areaServed: { "@type": "AdministrativeArea", name: "Auvergne-Rhône-Alpes" },
      },
    ],
  });
};

export default function PrestationDetail() {
  const prestation = findByPath(prestations, useLocation().pathname);
  return (
    <DetailPage parent={parent} items={prestations} current={prestation}>
      <h1 className="presta-titre subTitle">{prestation.name}</h1>
      <p className="presta-desc">{prestation.description}</p>
    </DetailPage>
  );
}
