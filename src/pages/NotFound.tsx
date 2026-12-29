import Image404 from '../assets/images/404.jpg';
import { Link } from "react-router";

export const meta = () => [
  { title: "404 – Page non trouvée | Stab'Alp" },
  { name: "robots", content: "noindex" },
];

export default function NotFound() {
  return (
    <div className="bloc introuvable">
      <h1>Oups… La page que vous cherchez n’existe pas.</h1>
        <img src={Image404} alt="Page non trouvée"/>
      <p>Mais ne vous en faites pas... l'herbe est plus verte par ici</p>
      <Link to="/" className="btn plein">Retourner à l'accueil</Link>
    </div>
  );
}