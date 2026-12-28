import { useState } from "react";
import { Link } from "react-router";

interface GoogleMapEmbedProps {
  address: string;
}

// Le bouton disparaît au clic : le focus clavier passe à la carte
const focusOnMount = (iframe: HTMLIFrameElement | null) => iframe?.focus();

/** La carte n'est chargée qu'au clic : aucun contact avec Google sans accord du visiteur. */
export default function GoogleMapEmbed({ address }: GoogleMapEmbedProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="map-container">
      {isVisible ? (
        <iframe
          ref={focusOnMount}
          title={`Localisation de ${address}`}
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1199.349107171033!2d3.269596004445094!3d44.957990451052545!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47f627f72ce45775%3A0x8c0374fa3bdbe25c!2s3%20Rue%20de%20la%20Ribeyre%2C%2015320%20Lorci%C3%A8res!5e1!3m2!1sfr!2sfr!4v1756843321820!5m2!1sfr!2sfr"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="map-consent">
          <button type="button" onClick={() => setIsVisible(true)}>
            Afficher la carte
          </button>
          <p>
            La carte est fournie par Google, qui recevra votre adresse IP et pourra déposer des
            cookies. <Link to="/politique-de-confidentialite">En savoir plus</Link>
          </p>
        </div>
      )}
    </div>
  );
}
