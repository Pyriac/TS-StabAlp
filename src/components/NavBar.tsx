import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import Logo from "../assets/images/logo.png?logo";
import { TELEPHONE, TELEPHONE_LIEN } from "../coordonnees";

const pages = [
  { to: "/", name: "Accueil" },
  { to: "/prestations", name: "Prestations" },
  { to: "/realisations", name: "Réalisations" },
  { to: "/innovations", name: "Innovations" },
  { to: "/contact", name: "Contact" },
];

/** Bandeau du haut : menu déroulant sur téléphone, menu en ligne et numéro sur ordinateur. */
export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <header className="barre-haut">
        <Link to="/" className="marque" onClick={close} aria-label="Stab'Alp, Laurent Pineau : accueil">
          <img
            sizes="112px"
            srcSet={Logo.srcSet}
            src={Logo.src}
            width={Logo.width}
            height={Logo.height}
            alt=""
          />
          <span>
            Stab'Alp
            <small>
              Laurent Pineau<i>, bâtiment d'élevage</i>
            </small>
          </span>
        </Link>
        <button
          type="button"
          className="burger"
          aria-label="Menu"
          aria-expanded={isOpen}
          aria-controls="menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          <i />
          <i />
          <i />
        </button>
        <nav id="menu" className={isOpen ? "menu ouvert" : "menu"} aria-label="Menu du site">
          {pages.map(({ to, name }) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={close}>
              {name}
            </NavLink>
          ))}
        </nav>
        <a className="numero" href={TELEPHONE_LIEN}>
          {TELEPHONE}
        </a>
      </header>
      <div className={isOpen ? "voile ouvert" : "voile"} onClick={close} />
    </>
  );
}
