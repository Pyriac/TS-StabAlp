import { type ReactNode, useEffect, useRef } from "react";
import { Link } from "react-router";
import type { ResponsiveImage } from "../types/images";
import Carousel from "./Carousel";

type DetailPageProps = {
  /** Page qui liste tous les éléments */
  parent: { name: string; path: string };
  /** Éléments de la barre de navigation du bas */
  items: { slug: string; name: string }[];
  current: { slug: string; image: ResponsiveImage[]; imageAlt: string[] };
  /** Pages de l'autre rubrique à proposer sous le texte */
  related: { title: string; links: { name: string; path: string }[] };
  children: ReactNode;
};

export default function DetailPage({ parent, items, current, related, children }: DetailPageProps) {
  const menuRef = useRef<HTMLElement>(null);

  // Sur mobile la barre défile : on amène l'élément actif dans la zone visible
  useEffect(() => {
    const menu = menuRef.current;
    const active = menu?.querySelector<HTMLElement>("[aria-current]");
    if (menu && active) {
      menu.scrollLeft = active.offsetLeft - (menu.clientWidth - active.offsetWidth) / 2;
    }
  }, [current.slug]);

  return (
    <>
      <div className="main-prestations">
        <p className="firstTitle detail-parent">
          <Link to={parent.path}>{parent.name}</Link>
        </p>
        <section className="presta-section">
          <article className="presta-article-carte">
            <Carousel key={current.slug} images={current.image} alts={current.imageAlt} />
            <div className="presta-text">
              {children}
              <nav className="voir-aussi" aria-labelledby="voir-aussi">
                <h2 id="voir-aussi">{related.title}</h2>
                <ul>
                  {related.links.map(({ name, path }) => (
                    <li key={path}>
                      <Link to={path}>{name}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </article>
        </section>
      </div>
      <nav ref={menuRef} className="menu-prestations" aria-label={parent.name}>
        {items.map(({ slug, name }) => (
          <Link
            key={slug}
            to={`${parent.path}/${slug}`}
            preventScrollReset
            aria-current={slug === current.slug ? "page" : undefined}
            className={slug === current.slug ? "presta-active" : "presta-inactive"}
          >
            {name}
          </Link>
        ))}
      </nav>
    </>
  );
}
