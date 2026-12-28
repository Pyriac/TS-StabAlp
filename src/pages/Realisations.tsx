import realisations from "../assets/data/realisations.ts"
import Realisation from "../components/Realisation.tsx";
import { useState } from "react";
import { pageMeta } from "../seo";


export const meta = () =>
  pageMeta({
    path: "/realisations",
    title: "Réalisations bâtiments d’élevage – Stab'Alp | Laurent Pineau",
    description: "Exemples de projets accompagnés par Stab'Alp : bâtiments d’élevage, fromageries et ateliers agricoles en montagne.",
  });

export default function Réalisations() {
  const [index, setIndex] = useState(0);
  const setDisplay = (key: number) => {
    setIndex(key);
  };
  return (
    <>
    <div className="main-prestations">
      <h1 className="firstTitle">Mes réalisations</h1>
      <section className="presta-section">
          <Realisation
            key={realisations[index].name}
           realisation={realisations[index]}
          />
      </section>

    </div>
    <div className="menu-prestations">
          {realisations.map((realisation, key) => (
          <h3 key={realisation.name} onClick={() => setDisplay(key)} className={`${key === index ? "presta-active" : "presta-inactive"}`}>{realisation.name}</h3>
    ))}</div>
    </>
  );
}