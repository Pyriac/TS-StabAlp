import Card, { type CardProps } from "./Card";

export default function CardGrid({ cards }: { cards: CardProps[] }) {
  return (
    <ul className="grille">
      {cards.map((card, i) => (
        <li key={card.to}>
          <Card {...card} eager={i < 3} />
        </li>
      ))}
    </ul>
  );
}
