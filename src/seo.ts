import type { MetaDescriptor } from "react-router";

const SITE_URL = "https://stabalp.fr";

type PageSeo = {
  path: string;
  title: string;
  description: string;
  /** Propriétés schema.org ajoutées à la fiche de l'entreprise */
  jsonLd?: Record<string, unknown>;
};

/** Balises <head> d'une page : titre, description, partage, canonical, JSON-LD. */
export function pageMeta({ path, title, description, jsonLd }: PageSeo): MetaDescriptor[] {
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
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "Stab'Alp",
        description,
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
        ...jsonLd,
      },
    },
  ];
}
