import type { ReactNode } from 'react';

interface SectionHeaderProps {
  /** The visible section heading (rendered as h2) */
  title: ReactNode;
  /** Optional supporting line under the heading */
  intro?: ReactNode;
}

export default function SectionHeader({ title, intro }: SectionHeaderProps) {
  return (
    <header className="section__head">
      <h2>{title}</h2>
      {intro ? <p>{intro}</p> : null}
    </header>
  );
}
