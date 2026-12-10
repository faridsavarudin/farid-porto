import type { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  /** The visible section heading (rendered as h2) */
  title: ReactNode;
  intro?: ReactNode;
}

export default function SectionHeader({ eyebrow, title, intro }: SectionHeaderProps) {
  return (
    <header className="section__head">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {intro ? <p>{intro}</p> : null}
    </header>
  );
}
