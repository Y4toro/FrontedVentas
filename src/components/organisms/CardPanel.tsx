import { Card } from "../molecules/Card";

interface CardPanelProps {
  cards: Array<{
    title: string;
    value: string;
  }>;
}

export function CardPanel({ cards }: CardPanelProps) {
  return (
    <section className="cards-panel-control">
      {cards.map((card, index) => (
        <Card key={index} title={card.title} value={card.value} />
      ))}
    </section>
  );
}
