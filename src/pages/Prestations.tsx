import prestations from "../assets/data/prestations.ts"
import Prestation from "../components/Prestation.tsx";
import { useState } from "react";
import { pageMeta } from "../seo";


export const meta = () =>
  pageMeta({
    path: "/prestations",
    title: "Prestations bâtiment d’élevage – Stab'Alp | Laurent Pineau",
    description: "Découvrez les services proposés par Laurent Pineau : conception, rénovation et mise aux normes de bâtiments agricoles.",
    jsonLd: {
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Prestations bâtiment agricole",
        itemListElement: [
          "Conception de bâtiments agricoles",
          "Rénovation de bâtiments d'élevage",
          "Mise aux normes",
          "DEXEL",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
  });

export default function Prestations() {
  const [index, setIndex] = useState(0);
  const setDisplay = (key: number) => {
    setIndex(key);
  };
  return (
    <>
    <div className="main-prestations">
      <h1 className="firstTitle">Mes prestations</h1>
      <section className="presta-section">
          <Prestation
            key={prestations[index].name}
            prestation={{
              ...prestations[index],
              image: Array.isArray(prestations[index].image)
                ? prestations[index].image
                : [prestations[index].image],
              imageAlt: Array.isArray(prestations[index].imageAlt)
                ? prestations[index].imageAlt
                : [prestations[index].imageAlt],
            }} />
      </section>

    </div>
    <div className="menu-prestations">
          {prestations.map((prestation, key) => (
          <h3 key={prestation.name} onClick={() => setDisplay(key)} className={`${key === index ? "presta-active" : "presta-inactive"}`}>{prestation.name}</h3>
    ))}</div>
    </>
  );
}
