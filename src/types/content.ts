import type { PrestationSlug, RealisationSlug } from "../assets/data/slugs";
import type { ResponsiveImage } from "./images";

export type Prestation = {
  slug: PrestationSlug;
  name: string;
  image: ResponsiveImage[];
  /** Un texte alternatif par image, dans le même ordre */
  imageAlt: string[];
  description: string;
  /** Réalisations proposées en exemple ; le lien inverse en est déduit */
  realisations: RealisationSlug[];
};

export type Realisation = Omit<Prestation, "slug" | "realisations"> & {
  slug: RealisationSlug;
  localisation: string;
  subTitle: string;
};
