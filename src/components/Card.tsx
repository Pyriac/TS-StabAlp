import { Link } from "react-router";
import type { ResponsiveImage } from "../types/images";

export type CardProps = {
  to: string;
  title: string;
  /** Ligne affichée sous le titre */
  text: string;
  image: ResponsiveImage;
  /** Plan ou formulaire : affiché en entier sur fond blanc au lieu d'être recadré */
  isDocument?: boolean;
  heading?: "h2" | "h3";
  eager?: boolean;
};

export default function Card({
  to,
  title,
  text,
  image,
  isDocument = false,
  heading: Heading = "h2",
  eager = false,
}: CardProps) {
  return (
    <Link to={to} className={isDocument ? "carte-lien document" : "carte-lien"}>
      <span className="carte-photo">
        {/* alt vide : le titre du lien dit déjà ce que montre la photo */}
        <img
          sizes="(min-width: 980px) 360px, (min-width: 640px) 45vw, 90vw"
          srcSet={image.srcSet}
          src={image.src}
          width={image.width}
          height={image.height}
          loading={eager ? "eager" : "lazy"}
          alt=""
        />
      </span>
      <Heading>{title}</Heading>
      <p>{text}</p>
    </Link>
  );
}
