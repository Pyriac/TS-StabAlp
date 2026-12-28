import type { PrestationSlug, RealisationSlug } from "../assets/data/slugs";
import type { ResponsiveImage } from "./images";

export type Prestation = {
  slug: PrestationSlug;
  name: string;
  image: ResponsiveImage[];
  /** Un texte alternatif par image, dans le même ordre */
  imageAlt: string[];
  description: string;
};

export type Realisation = Omit<Prestation, "slug"> & {
  slug: RealisationSlug;
  localisation: string;
  subTitle: string;
};
