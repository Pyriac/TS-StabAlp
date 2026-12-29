import { Link } from "react-router";
import Logo from "../assets/images/logo-white.png?logo";
import { ADRESSE, EMAIL, TELEPHONE, TELEPHONE_LIEN } from "../coordonnees";

export default function Footer() {
  return (
    <footer className="pied">
      <img
        sizes="110px"
        srcSet={Logo.srcSet}
        src={Logo.src}
        width={Logo.width}
        height={Logo.height}
        loading="lazy"
        alt=""
      />
      <p>
        <b>Stab'Alp</b>, Laurent Pineau
        <br />
        Conseil en bâtiment d'élevage, {ADRESSE}
      </p>
      <div className="pied-contact">
        <a href={TELEPHONE_LIEN}>{TELEPHONE}</a>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </div>
      <div className="pied-liens">
        <Link to="/mentions-legales">Mentions légales</Link>
        <Link to="/politique-de-confidentialite">Confidentialité</Link>
      </div>
    </footer>
  );
}
