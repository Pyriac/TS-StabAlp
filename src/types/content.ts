import type { PrestationSlug, RealisationSlug } from "../assets/data/slugs";
import type { ResponsiveImage } from "./images";

export type Photo = {
  image: ResponsiveImage;
  /** Affichée sous la photo, et lue par les lecteurs d'écran */
  legende: string;
};

/** Titre et extrait affichés par Google */
type Seo = { title: string; description: string };

export type Prestation = {
  slug: PrestationSlug;
  /** Nom court, pour les cartes et les liens */
  name: string;
  /** Partie de la page Prestations où elle est rangée */
  groupe: "conception" | "dossiers";
  /** Titre de la page */
  titre: string;
  seo: Seo;
  photos: Photo[];
  /** Une phrase, affichée sur la carte de la page Prestations */
  resume: string;
  description: string;
  pourQui: string;
  quand: string;
  recu: string;
  /** Réalisations proposées en exemple ; le lien inverse en est déduit */
  realisations: RealisationSlug[];
};

export type Realisation = {
  slug: RealisationSlug;
  /** Type de bâtiment d'abord, puis ce qui le distingue */
  titre: string;
  commune: string;
  /** Massif ou vallée, puis département */
  secteur: string;
  seo: Seo;
  /** Repères affichés avant le texte */
  faits: string[];
  description: string;
  photos: Photo[];
};
