import type { MouseEvent } from "react";

/** Au clic sur un lien vers une ancre de la page : y défile en douceur, sans changer l'adresse. */
export function scrollToAnchor(event: MouseEvent<HTMLAnchorElement>) {
  const target = document.getElementById(event.currentTarget.hash.slice(1));
  if (!target) return;
  event.preventDefault();
  const isCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: isCalm ? "auto" : "smooth" });
  // La navigation au clavier reprend à cet endroit, si la cible accepte le focus
  target.focus({ preventScroll: true });
}
