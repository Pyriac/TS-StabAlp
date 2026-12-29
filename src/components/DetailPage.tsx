import type { ReactNode } from "react";
import { Link } from "react-router";
import type { Photo } from "../types/content";
import Gallery from "./Gallery";

type DetailPageProps = {
  /** Page qui liste tous les éléments */
  parent: { name: string; path: string };
  slug: string;
  photos: Photo[];
  isDocument?: boolean;
  /** Texte affiché à côté des photos */
  children: ReactNode;
};

/** Haut d'une page de détail : retour, photos et texte. */
export default function DetailPage({ parent, slug, photos, isDocument, children }: DetailPageProps) {
  return (
    <article className="fiche">
      <Link to={parent.path} className="retour">
        {parent.name}
      </Link>
      <Gallery key={slug} photos={photos} isDocument={isDocument} />
      <div className="fiche-texte">{children}</div>
    </article>
  );
}
