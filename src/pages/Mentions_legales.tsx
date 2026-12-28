import { pageMeta } from "../seo";

export const meta = () =>
  pageMeta({
    path: "/mentions-legales",
    title: "Mentions légales | Stab'Alp",
    description: "Stab'Alp est un bureau d'études spécialisé en bâtiments d’élevage, fondé par Laurent Pineau.",
  });

export default function MentionsLegales() {
  return (
    <div className="mentions-container">
      <h1>Mentions Légales</h1>
      <h2>Editeur du site</h2>
        <p>
            Le site Stab'Alp est édité par Cyriac Pineau, développeur web pour le compte de l'entreprise Stab'Alp, dont l'activité est le conseil en bâtiment d'élevage.
            Le responsable de la publication est Laurent Pineau dans sa qualité de conseiller agricole indépendant.
        </p>
        <p>
            Le représentant légal de Stab'Alp est Laurent Pineau, conseiller agricole indépendant, dont le siège social est situé à : Moulin de Badouillé - Lorcières, 15320
        </p>
        <p>
            Laurent Pineau est entrepreur-salarié de la coopérative d'activité et d'emploi Cabestan, dont le siège social est situé 88 rue Anatole France, 38100 Grenoble, France.
        </p>
        <h2>Hébergement du site</h2>
        <p>
        Hostinger International Ltd <br/>
        Adresse : 61 Lordou Vironos Street, 6023 Larnaca, Chypre <br/>
        Site web : https://www.hostinger.fr  <br/>
        Support : https://www.hostinger.fr/contact 
        </p>
        <h2>Crédits</h2>
        <p>
        Photos : Laurent Pineau (sauf mention contraire)  <br/>
        Développement & design : Cyriac Pineau <br/>
        Contenus : Stab'Alp
        </p>
        <h2>Propriété intellectuelle</h2>
        <p>
        Tous les contenus de ce site (textes, images, illustrations, etc.) sont protégés par le droit d’auteur et sont la propriété exclusive de Laurent Pineau sauf indication contraire.  
        Toute reproduction, diffusion ou utilisation sans autorisation préalable est interdite.
        </p>
        <h2>Responsabilité</h2>
        <p>
        Le contenu de ce site est fourni à titre informatif. Malgré tout le soin apporté à sa rédaction, il peut contenir des erreurs ou des imprécisions. L'éditeur ne peut être tenu responsable d'une mauvaise interprétation ou utilisation du contenu.
        </p>
        <p>
            Pour toute question ou demande d'information complémentaire, veuillez
            nous contacter via notre page de contact.
        </p>
    </div>
  );
}