import { useState } from "react";
import Portrait from "../assets/images/Portrait_Laurent_Pineau.jpg?portrait";
import ServiceMap from "../components/ServiceMap";
import { ADRESSE, ADRESSE_LIEN, EMAIL, TELEPHONE, TELEPHONE_LIEN } from "../coordonnees";
import { pageMeta } from "../seo";

export const meta = () =>
  pageMeta({
    path: "/contact",
    title: `Contacter Stab'Alp, Laurent Pineau : ${TELEPHONE}`,
    description:
      "Un projet de stabulation ou de bâtiment agricole ? Appelez Laurent Pineau, conseiller indépendant en Savoie, Haute-Savoie, Cantal, Haute-Loire, Lozère et Aveyron.",
  });

export default function Contact() {
  const [copyLabel, setCopyLabel] = useState("Copier l'adresse e-mail");
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyLabel("Adresse e-mail copiée");
    } catch {
      setCopyLabel("Copie impossible sur cet appareil");
    }
  };

  return (
    <div className="contact">
      <div className="contact-colonne">
        <section className="bloc tete-contact">
          <img
            sizes="108px"
            srcSet={Portrait.srcSet}
            src={Portrait.src}
            width={Portrait.width}
            height={Portrait.height}
            alt="Laurent Pineau"
          />
          <div>
            <h1>Contacter Stab'Alp</h1>
            <p>Laurent Pineau vous répond pour tout projet de bâtiment d'élevage.</p>
          </div>
        </section>
        <section className="bloc boutons" aria-label="Téléphone et e-mail">
          <a className="btn plein grand" href={TELEPHONE_LIEN}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6.6 3.5 9.5 3l1.8 4.4-2 1.6a12 12 0 0 0 5.7 5.7l1.6-2 4.4 1.8-.5 2.9c-.2 1.5-1.5 2.6-3 2.6C10 20 4 14 4 6.5c0-1.5 1.1-2.8 2.6-3Z" />
            </svg>
            <span>
              Appeler <small>{TELEPHONE}</small>
            </span>
          </a>
          <a className="btn cadre grand" href={`mailto:${EMAIL}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 6h18v12H3zM3 7l9 6 9-6" />
            </svg>
            <span>
              Écrire <small>{EMAIL}</small>
            </span>
          </a>
          <button type="button" className="lien" onClick={copyEmail} aria-live="polite">
            {copyLabel}
          </button>
        </section>
      </div>

      <section className="bloc teinte zones">
        <h2>Où intervient Stab'Alp ?</h2>
        <ServiceMap />
      </section>

      <div className="contact-colonne">
        <section className="bloc">
          <h2>Utile à avoir sous la main</h2>
          <ul className="coches">
            <li>La commune et la parcelle du projet</li>
            <li>Le type d'animaux et la taille du troupeau</li>
            <li>Neuf, extension, rénovation ou mise aux normes</li>
          </ul>
        </section>
        <section className="bloc">
          <h2>Adresse</h2>
          <p>{ADRESSE}</p>
          <a className="lien" href={ADRESSE_LIEN} target="_blank" rel="noopener noreferrer">
            Ouvrir dans Google Maps
          </a>
        </section>
      </div>
    </div>
  );
}
