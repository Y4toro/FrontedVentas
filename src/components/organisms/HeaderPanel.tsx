import { Heading } from "../atomics/Heading";

interface HeaderPanelProps {
  title: string;
  subtitle: string;
}

export function HeaderPanel({ title, subtitle }: HeaderPanelProps) {
  return (
    <header className="option-selected-head">
      <Heading level={1}>{title}</Heading>
      <small>{subtitle}</small>
    </header>
  );
}
