import type { ReactNode } from 'react';
import Reveal from './Reveal';

export default function Section({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section id={id} className="section">
      <Reveal className="wrap">{children}</Reveal>
    </section>
  );
}
