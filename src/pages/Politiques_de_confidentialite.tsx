import { pageMeta } from "../seo";

export const meta = () =>
  pageMeta({
    path: "/politique-de-confidentialite",
    title: "Politique de confidentialité | Stab'Alp",
    description: "Stab'Alp est un bureau d'études spécialisé en bâtiments d’élevage, fondé par Laurent Pineau.",
  });

export default function PolitiqueDeConfidentialite() {
  return (
    <div className="politique-container">
        <h1>Politique de confidentialité</h1>
        <h2>Collecte des données</h2>
        <p>
        Ce site ne comporte ni formulaire ni compte utilisateur. Les seules données personnelles recueillies sont celles que vous transmettez en contactant Laurent Pineau par téléphone ou par email. <br/>
        Ces données sont utilisées uniquement pour répondre aux demandes et ne sont jamais transmises à des tiers.
        </p>
        <h2>
        Responsable du traitement
        </h2>
        <p>
            Laurent Pineau  
            Email : laurent.pineau73@gmail.com
            Entreprise : Stab'Alp (via la CAE Cabestan)
        </p>
        <h2>Durée de conservation</h2>
        <p>
        Les données transmises par téléphone ou par email sont conservées pendant une durée maximale de 12 mois, sauf obligation légale contraire.
        </p>
        <h2>Droits des utilisateurs</h2>
        <p>
        Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez des droits suivants :
        </p>
            <ul>
                <li>
                - Droit d’accès
                </li>
                <li>
                - Droit de rectification
                </li>
                <li>
                - Droit d’effacement
                </li>
                <li>
                - Droit à la limitation du traitement
                </li>
                <li>
                - Droit d’opposition
                </li>
                <li>
                - Droit à la portabilité des données
                </li>
            </ul>
        <p> Pour exercer ces droits, contactez : cyriacpineau@gmail.com</p>

        <h2>Cookies</h2>
        <p>En dehors de la carte Google Maps, chargée à votre demande et décrite ci-dessous, ce site n'utilise pas de cookies à des fins de traçage ou de publicité. Des cookies techniques peuvent être utilisés pour le bon fonctionnement du site.</p>
        <h2>Services tiers</h2>
        <p>
        La page Contact propose une carte Google Maps, chargée uniquement si vous cliquez sur « Afficher la carte ». Google reçoit alors votre adresse IP et peut déposer ses propres cookies. Voir les règles de confidentialité de Google : https://policies.google.com/privacy
        </p>
        <p>
        Le site est hébergé par Netlify, qui traite les données techniques de connexion (adresse IP, navigateur) nécessaires à son fonctionnement.
        </p>
        <h2>Contact</h2>
        <p>
        Pour toute question concernant la confidentialité de vos données, vous pouvez nous contacter par email à : cyriacpineau@gmail.com
        </p>
    </div>
  );
}