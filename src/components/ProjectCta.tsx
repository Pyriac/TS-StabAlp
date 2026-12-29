import { Link } from "react-router";

/** Bande qui mène à la page Contact, en fin de page. */
export default function ProjectCta({ title }: { title: string }) {
  return (
    <section className="bloc teinte appel">
      <h2>{title}</h2>
      <p>Parlez-en directement à Laurent, même si ce n'est encore qu'une idée.</p>
      <Link to="/contact" className="btn plein">
        Parler de mon projet
      </Link>
    </section>
  );
}
