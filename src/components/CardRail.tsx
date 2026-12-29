import { type ReactNode, useState } from "react";
import Card, { type CardProps } from "./Card";

type CardRailProps = {
  cards: CardProps[];
  /** Lien affiché sous les cartes */
  children: ReactNode;
};

/** Cartes à balayer sur téléphone, côte à côte sur ordinateur. */
export default function CardRail({ cards, children }: CardRailProps) {
  const [current, setCurrent] = useState(0);

  const updateCurrent = (rail: HTMLElement) => {
    const max = rail.scrollWidth - rail.clientWidth;
    setCurrent(max > 0 ? Math.round((rail.scrollLeft / max) * (cards.length - 1)) : 0);
  };

  return (
    <>
      <ul className="rail" onScroll={(event) => updateCurrent(event.currentTarget)}>
        {cards.map((card) => (
          <li key={card.to}>
            <Card {...card} heading="h3" />
          </li>
        ))}
      </ul>
      <div className="rail-pied">
        <span className="points" aria-hidden="true">
          {cards.map(({ to }, i) => (
            <i key={to} className={i === current ? "ici" : undefined} />
          ))}
        </span>
        {children}
      </div>
    </>
  );
}
