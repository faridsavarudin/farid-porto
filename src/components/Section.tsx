import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  /** "raised" sets the section on the deepest surface step. */
  tint?: 'base' | 'raised';
  children: ReactNode;
}

export default function Section({ id, tint = 'base', children }: SectionProps) {
  return (
    <section id={id} className={tint === 'raised' ? 'section section--deep' : 'section'}>
      <div className="wrap">{children}</div>
    </section>
  );
}
