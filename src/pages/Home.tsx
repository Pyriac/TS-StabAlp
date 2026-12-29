import type { MouseEvent } from "react";
import { Link } from "react-router";
import Back from "../assets/images/background.webp?hero";
import Portrait from "../assets/images/Portrait_Laurent_Pineau.jpg?portrait";
import { etapes } from "../assets/data/etapes";
import realisations from "../assets/data/realisations";
import type { RealisationSlug } from "../assets/data/slugs";
import CardRail from "../components/CardRail";
import { findByPath, pageMeta } from "../seo";

export const meta = () =>
  pageMeta({
    path: "/",
    title: "Stab'Alp, Laurent Pineau | Conseil en bâtiment d'élevage",
    description:
      "Conception de stabulations, chèvreries et bergeries en Savoie, Haute-Savoie, Cantal, Haute-Loire, Lozère et Aveyron. Plans, chiffrage, permis, DEXEL.",
  });

const vitrine: RealisationSlug[] = [
  "stabulation-hauteluce-beaufortain",
  "stabulation-thones-aravis",
  "chevrerie-la-riviere-enverse",
  "stabulation-mures-albanais",
];

const scrollToSteps = (event: MouseEvent) => {
  const steps = document.getElementById("etapes");
  if (!steps) return;
  event.preventDefault();
  const isCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  steps.scrollIntoView({ behavior: isCalm ? "auto" : "smooth" });
};

export default function Home() {
  return (
    <>
      <section className="hero">
        <img
          className="fond"
          sizes="(min-width: 980px) 100vw, max(100vw, 500px)"
          srcSet={Back.srcSet}
          src={Back.src}
          width={Back.width}
          height={Back.height}
          fetchPriority="high"
          alt="Bâtiment d'élevage en bois dans une prairie, au pied des montagnes"
        />
        <div className="hero-texte">
          <img
            className="visage"
            sizes="136px"
            srcSet={Portrait.srcSet}
            src={Portrait.src}
            width={Portrait.width}
            height={Portrait.height}
            alt="Laurent Pineau"
          />
          <h1>
            Stab'Alp <span className="par">par Laurent Pineau</span>{" "}
            <span className="metier">Conseiller en bâtiment d'élevage depuis 1996</span>
          </h1>
          <p>
            Stabulations, chèvreries, bergeries : conception, rénovation et mise aux normes en
            Savoie, Haute-Savoie, Cantal, Haute-Loire, Lozère et Aveyron.
          </p>
          <p>Une quinzaine d'années de conseil en Savoie, indépendant depuis 2013.</p>
          <a href="#etapes" className="btn clair" onClick={scrollToSteps}>
            Comment ça se passe
          </a>
        </div>
      </section>

      <section className="bloc">
        <h2>Stabulations et chèvrerie réalisées</h2>
        <CardRail
          cards={vitrine.map((slug) => {
            const path = `/realisations/${slug}`;
            const { titre, commune, secteur, photos } = findByPath(realisations, path);
            return { to: path, title: titre, text: `${commune}, ${secteur}`, image: photos[0].image };
          })}
        >
          <Link to="/realisations" className="lien">
            Voir les {realisations.length} réalisations
          </Link>
        </CardRail>
      </section>

      <section className="bloc teinte" id="etapes">
        <h2>Votre bâtiment agricole, étape par étape</h2>
        {/* Une étape à la fois sur téléphone, toutes sur une ligne sur ordinateur :
            le CSS n'affiche que la version adaptée à l'écran. */}
        <div className="etapes-mobile">
          {etapes.map(([titre, texte], i) => (
            <details key={titre} name="etape" open={i === 0}>
              <summary>{titre}</summary>
              <p>{texte}</p>
            </details>
          ))}
        </div>
        <ol className="etapes-ligne">
          {etapes.map(([titre, texte]) => (
            <li key={titre}>
              <h3>{titre}</h3>
              <p>{texte}</p>
            </li>
          ))}
        </ol>
        <Link to="/contact" className="btn plein">
          Parler de mon projet
        </Link>
      </section>

      <section className="bloc parcours">
        <h2>Laurent Pineau, conseiller depuis 1996</h2>
        <ol className="frise">
          <li>
            <b>1996</b>
            <span>
              Conseiller en bâtiments d'élevage à la Chambre d'agriculture de Loire-Atlantique.
            </span>
          </li>
          <li>
            <b>Puis la Savoie</b>
            <span>Des basses vallées à la haute montagne, jusqu'à 1 700 m.</span>
          </li>
          <li>
            <b>2013</b>
            <span>Il s'installe comme indépendant et crée Stab'Alp.</span>
          </li>
        </ol>
        <p>
          Vaches laitières surtout, mais aussi troupeaux allaitants, brebis, chèvres avec fromagerie,
          et quelques projets en fruits, noix et viticulture.
        </p>
      </section>

      <section className="bloc plis">
        <details open>
          <summary>
            <h2>Pourquoi «&nbsp;Stab'Alp&nbsp;»&nbsp;?</h2>
          </summary>
          <p>
            <b>S</b>ervices <b>T</b>echniques pour l'<b>A</b>ménagement des <b>B</b>âtiments{" "}
            <b>A</b>gricoles <b>L</b>aurent <b>P</b>ineau. «&nbsp;Stab&nbsp;» comme stabulation, «&nbsp;Alp&nbsp;» comme
            les Alpes et la montagne.
          </p>
        </details>
        <details>
          <summary>
            <h2>Le lien avec Cabestan</h2>
          </summary>
          <p>
            Laurent est associé de Cabestan, une coopérative d'environ 250 artisans et concepteurs du
            bâtiment. Elle gère l'administratif et son assurance de concepteur.{" "}
            <a href="https://www.cabestan.fr/" target="_blank" rel="noopener">
              Voir le site de Cabestan
            </a>
          </p>
        </details>
      </section>
    </>
  );
}
