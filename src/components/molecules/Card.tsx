import { Heading } from "../atomics/Heading";

interface CardProps {
  title: string;
  value: string;
}

export function Card({ title, value }: CardProps) {
  return (
    <article className="card">
      <header>
        <Heading level={3}>{title}</Heading>
      </header>
      <div>{value}</div>
    </article>
  );
}
