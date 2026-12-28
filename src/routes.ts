import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { prestationSlugs, realisationSlugs } from "./assets/data/slugs";

// Une route par page de détail (plutôt que ":slug") : elles sont toutes pré-rendues,
// et une adresse inconnue tombe sur la page 404.
const detailRoutes = (parent: string, file: string, slugs: readonly string[]) =>
  slugs.map((slug) => route(`${parent}/${slug}`, file, { id: `${parent}/${slug}` }));

export default [
  index("pages/Home.tsx"),
  route("prestations", "pages/Prestations.tsx"),
  ...detailRoutes("prestations", "pages/PrestationDetail.tsx", prestationSlugs),
  route("realisations", "pages/Realisations.tsx"),
  ...detailRoutes("realisations", "pages/RealisationDetail.tsx", realisationSlugs),
  route("innovations", "pages/Innovations.tsx"),
  route("contact", "pages/Contact.tsx"),
  route("mentions-legales", "pages/Mentions_legales.tsx"),
  route("politique-de-confidentialite", "pages/Politiques_de_confidentialite.tsx"),
  route("*", "pages/NotFound.tsx"),
] satisfies RouteConfig;
