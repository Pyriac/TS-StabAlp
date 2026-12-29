import { Link, useLocation } from "react-router";
import { TELEPHONE_LIEN } from "../coordonnees";

/** Barre fixe en bas du téléphone. Absente de Contact, qui a ses propres boutons. */
export default function ActionBar() {
  if (useLocation().pathname.startsWith("/contact")) return null;
  return (
    <div className="actions">
      <a href={TELEPHONE_LIEN} className="btn plein">
        Appeler Laurent
      </a>
      <Link to="/contact" className="btn cadre">
        Écrire
      </Link>
    </div>
  );
}
