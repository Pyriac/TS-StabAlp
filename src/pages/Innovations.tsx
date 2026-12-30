import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { solutions } from "../assets/data/solutions";
import Pente from "../assets/images/hauteluce/Hauteluce5.webp?photo";
import Portrait from "../assets/images/Portrait_Laurent_Pineau.jpg?portrait";
import BuildingSection from "../components/BuildingSection";
import GutterDrawing from "../components/GutterDrawing";
import { pageMeta } from "../seo";

export const meta = () =>
  pageMeta({
    path: "/innovations",
    title: "Concevoir un bâtiment d'élevage en montagne | Stab'Alp",
    description:
      "Grange à l'étage, fosse sous la fumière, caillebotis : comment la pente et le manque de place façonnent un bâtiment d'élevage en montagne.",
  });

const markers = solutions.map(({ id, titre }) => ({ id, title: titre }));

export default function Innovations() {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState<string | null>(null);

  // Repère l'explication en cours de lecture : celle qui croise une bande fine, un peu
  // au-dessus du milieu de l'écran.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          setActive((current) => {
            if (isIntersecting) return target.id;
            return current === target.id ? null : current;
          });
        }
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    for (const item of listRef.current?.children ?? []) observer.observe(item);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="bloc montagne">
        <div>
          <h1>Concevoir un bâtiment d'élevage en montagne</h1>
          <p>
            Un bâtiment agricole part toujours de références établies, comme celles des Chambres
            d'agriculture ou de l'Institut de l'Élevage. Il faut ensuite l'adapter au site. C'est
            pourquoi on trouve en montagne des granges à l'étage et des fosses sous les fumières.
          </p>
          <figure className="citation">
            <img
              sizes="84px"
              srcSet={Portrait.srcSet}
              src={Portrait.src}
              width={Portrait.width}
              height={Portrait.height}
              alt=""
            />
            <div>
              <blockquote>
                «&nbsp;Ces organisations que je ne comprenais pas quand j'ai débarqué de ma Vendée
                natale relèvent aujourd'hui pour moi de l'évidence.&nbsp;»
              </blockquote>
              <figcaption>Laurent Pineau</figcaption>
            </div>
          </figure>
        </div>
        <img
          className="montagne-photo"
          sizes="(min-width: 1200px) 510px, (min-width: 980px) 42vw, calc(100vw - 40px)"
          srcSet={Pente.srcSet}
          src={Pente.src}
          width={Pente.width}
          height={Pente.height}
          fetchPriority="high"
          alt="À Hauteluce, la stabulation neuve prolonge une étable existante, dans la pente"
        />
      </section>

      <section className="bloc solutions">
        <div className="solutions-dessin">
          <h2>Un bâtiment de montagne, vu en coupe</h2>
          <BuildingSection markers={markers} active={active} />
          <p>Chaque numéro mène à son explication.</p>
        </div>
        <ol ref={listRef}>
          {solutions.map(({ id, titre, texte, photo, exemple }, i) => (
            <li key={id} id={id} tabIndex={-1}>
              {photo ? (
                <img
                  sizes="(min-width: 1200px) 440px, (min-width: 980px) 38vw, calc(100vw - 40px)"
                  srcSet={photo.image.srcSet}
                  src={photo.image.src}
                  width={photo.image.width}
                  height={photo.image.height}
                  loading="lazy"
                  alt={photo.alt}
                />
              ) : (
                <GutterDrawing />
              )}
              <h3>
                <span className="rond" aria-hidden="true">
                  {i + 1}
                </span>
                {titre}
              </h3>
              <p>{texte}</p>
              {exemple && (
                <Link to={`/realisations/${exemple.slug}`} className="lien">
                  {exemple.lien}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="bloc teinte contraintes">
        <h2>Votre terrain a ses contraintes&nbsp;?</h2>
        <p>
          Un bâtiment est rarement l'exact semblable de celui du voisin, ou d'un plan repris dans une
          publication. Sa forme dépend&nbsp;:
        </p>
        <ul className="coches">
          <li>de la pente de la parcelle</li>
          <li>des accès</li>
          <li>du soleil et des vents dominants</li>
          <li>des distances au voisinage et aux cours d'eau</li>
          <li>de ce qu'on y produit&nbsp;: élevage, stockage, transformation</li>
          <li>de la taille de l'atelier</li>
        </ul>
        <Link to="/contact" className="btn plein">
          Parler de mon projet
        </Link>
      </section>
    </>
  );
}
