// Adresses des pages de détail. Pour en ajouter une : ajouter son slug ici, puis
// l'entrée correspondante dans realisations.ts ou prestations.ts.
// Ce fichier ne doit rien importer : il est lu par la configuration des routes.
export const realisationSlugs = [
  "stabulation-verthemex-avant-pays-savoyard",
  "stabulation-hauteluce-beaufortain",
  "stabulation-les-chapelles-tarentaise",
  "stabulation-thones-aravis",
  "stabulation-mures-albanais",
  "etable-entravee-bourg-saint-maurice-tarentaise",
  "chevrerie-la-riviere-enverse",
] as const;

export const prestationSlugs = [
  "plans-et-esquisses",
  "chiffrage-estimatif",
  "permis-de-construire",
  "dexel",
  "installations-classees",
  "diagnostic-de-site",
] as const;

export type RealisationSlug = (typeof realisationSlugs)[number];
export type PrestationSlug = (typeof prestationSlugs)[number];
