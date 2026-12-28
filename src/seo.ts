import type { MetaDescriptor } from "react-router";

export const SITE_URL = "https://stabalp.fr";
const BUSINESS_ID = `${SITE_URL}/#entreprise`;

/** Référence schema.org vers la fiche de l'entreprise */
export const businessRef = { "@id": BUSINESS_ID };

const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": BUSINESS_ID,
  name: "Stab'Alp",
  description:
    "Bureau d'études spécialisé dans le conseil en bâtiment d'élevage, fondé par Laurent Pineau.",
  image: `${SITE_URL}/logo.png`,
  url: SITE_URL,
  telephone: "+33 6 86 53 42 05",
  email: "laurent.pineau73@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "3 Rue de la Ribeyre",
    addressLocality: "Lorcières",
    postalCode: "15320",
    addressRegion: "Auvergne-Rhône-Alpes",
    addressCountry: "FR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 44.957875622044206,
    longitude: 3.2709880707845542,
  },
  areaServed: { "@type": "AdministrativeArea", name: "Auvergne-Rhône-Alpes" },
  founder: { "@type": "Person", name: "Laurent Pineau" },
  foundingDate: "1996",
};

type PageSeo = {
  path: string;
  title: string;
  description: string;
  /** Données schema.org propres à la page */
  jsonLd?: Record<string, unknown>[];
};

/** Balises <head> d'une page : titre, description, partage, canonical, JSON-LD. */
export function pageMeta({ path, title, description, jsonLd = [] }: PageSeo): MetaDescriptor[] {
  const url = `${SITE_URL}${path}`;
  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:image", content: `${SITE_URL}/og-image.jpg` },
    { name: "geo.region", content: "FR-ARA" },
    { name: "geo.placename", content: "Lorcières" },
    { name: "geo.position", content: "44.957875622044206;3.2709880707845542" },
    { name: "ICBM", content: "44.957875622044206,3.2709880707845542" },
    { "script:ld+json": business },
    ...jsonLd.map((data) => ({
      "script:ld+json": { "@context": "https://schema.org", ...data },
    })),
  ];
}

/** Fil d'Ariane schema.org : Accueil > ... > page courante */
export function breadcrumb(...pages: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Accueil", path: "/" }, ...pages].map(({ name, path }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  };
}

/** Coupe un texte au dernier mot entier, pour la balise description. */
export function excerpt(text: string, max = 155) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, clean.lastIndexOf(" ", max - 1)).replace(/[\s,;:.(]+$/, "")}…`;
}

/** Retrouve l'élément affiché à partir de l'adresse /rubrique/slug */
export function findByPath<T extends { slug: string }>(items: T[], pathname: string): T {
  const slug = pathname.split("/")[2];
  const item = items.find((candidate) => candidate.slug === slug);
  if (!item) throw new Error(`Aucun contenu pour l'adresse ${pathname}`);
  return item;
}
