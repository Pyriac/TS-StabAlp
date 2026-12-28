import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("pages/Home.tsx"),
  route("prestations", "pages/Prestations.tsx"),
  route("realisations", "pages/Realisations.tsx"),
  route("innovations", "pages/Innovations.tsx"),
  route("contact", "pages/Contact.tsx"),
  route("mentions-legales", "pages/Mentions_legales.tsx"),
  route("politique-de-confidentialite", "pages/Politiques_de_confidentialite.tsx"),
  route("*", "pages/NotFound.tsx"),
] satisfies RouteConfig;
