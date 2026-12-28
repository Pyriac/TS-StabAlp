import { Link } from "react-router";
import Logo from "../assets/images/logo-white.png?logo";

export default function Footer() {
  return (
    <footer>
      <div className="footerContainer">
        <div className="footerContact">
        <img sizes="150px" srcSet={Logo.srcSet} src={Logo.src} width={Logo.width} height={Logo.height} loading="lazy" alt="Logo de Stab' Alp société de conseil en bâtiment d'èlevage" />
        <p>Laurent Pineau</p>
        <p>Conseiller agricole</p>
        <div className="phone">
        <p>06 86 53 42 05</p>
        </div>
        <div className="email">
        <p>laurent.pineau73@gmail.com</p>
        </div>
        <div className="adress">
    <a
      href="https://maps.app.goo.gl/gSZ2R41n6dXQPhTP7"
      target="_blank"
      rel="noopener noreferrer"
    >
      3 Rue de la Ribeyre, 15320 Lorcières, Cantal, Auvergne-Rhône-Alpes
    </a>
        </div>
        </div>
        <div>
            <ul>
                <li><Link to="/">Accueil</Link></li>
                <li><Link to="/prestations">Prestations</Link></li>
                <li><Link to="/realisations">Réalisations</Link></li>
                <li><Link to="/innovations">Innovations</Link></li>
                <li><Link to="/contact">Contact</Link></li>
            </ul>
        </div>
        <p>© 2025 Stab'Alp - Laurent Pineau</p>
        <p>
          <Link to="/mentions-legales">Mentions légales</Link> |{" "}
          <Link to="/politique-de-confidentialite">Politique de confidentialité</Link>
        </p>
      </div>
    </footer>
  );
}