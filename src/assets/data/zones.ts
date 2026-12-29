import { departements } from "./departements";

// Zones validées par Laurent le 29 décembre 2026. La carte, les textes de la page
// Contact et les données lues par Google en sont déduits.
const principale = ["12", "15", "43", "48", "73", "74"];
const secondaire = ["01", "38", "63"];

export type Zone = "principale" | "secondaire" | "hors";

export function zoneDe(code: string): Zone {
  if (principale.includes(code)) return "principale";
  return secondaire.includes(code) ? "secondaire" : "hors";
}

const noms = (codes: string[]) => departements.filter(([code]) => codes.includes(code));

export const departementsPrincipaux = noms(principale);
export const departementsSecondaires = noms(secondaire);
