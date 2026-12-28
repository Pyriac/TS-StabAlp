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
        <h2>Collecte des données</h2>
        <p>
        Ce site ne collecte des données personnelles que via : <br/>
        - le formulaire de contact (nom, prénom, email, message)<br/>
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
        Les données collectées via le formulaire sont conservées pendant une durée maximale de 12 mois, sauf obligation légale contraire.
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
        <p>Ce site n'utilise pas de cookies à des fins de traçage ou de publicité. Des cookies techniques peuvent être utilisés pour le bon fonctionnement du site.</p>
        <h2>Contact</h2>
        <p>
        Pour toute question concernant la confidentialité de vos données, vous pouvez nous contacter par email à : cyriacpineau@gmail.com
        </p>
    </div>
  );
}