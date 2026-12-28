import { Link } from "react-router";
import type { ResponsiveImage } from "../types/images";

type Card = {
  to: string;
  title: string;
  /** Ligne affichée sous le titre */
  text?: string;
  image: ResponsiveImage;
  alt: string;
};

/** Pages de documents cadrées en haut, logos affichés en entier, photos recadrées. */
function framing({ width, height }: ResponsiveImage) {
  const ratio = width / height;
  if (ratio < 1) return "card-page";
  return ratio > 2 ? "card-logo" : undefined;
}

export default function CardGrid({ cards }: { cards: Card[] }) {
  return (
    <ul className="card-grid">
      {cards.map(({ to, title, text, image, alt }, i) => (
        <li key={to}>
          <Link to={to} className="card">
            <img
              sizes="(min-width: 980px) 28vw, (min-width: 640px) 45vw, 90vw"
              srcSet={image.srcSet}
              src={image.src}
              width={image.width}
              height={image.height}
              loading={i < 3 ? "eager" : "lazy"}
              alt={alt}
              className={framing(image)}
            />
            <h2>{title}</h2>
            {text && <p>{text}</p>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
