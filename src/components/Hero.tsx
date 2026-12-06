import SystemDiagram from './SystemDiagram';

const socials = [
  { href: 'https://github.com/faridsavarudin', label: 'GitHub', itemProp: 'url' as const, external: true },
  { href: 'https://linkedin.com/in/farid-savarudin', label: 'LinkedIn', itemProp: 'sameAs' as const, external: true },
  { href: 'mailto:faridsavarudin@gmail.com', label: 'Email', itemProp: 'email' as const, external: false },
];

export default function Hero() {
  return (
    <section id="home" className="hero" itemScope itemType="https://schema.org/Person">
      <div className="wrap hero__grid">
        <div>
          <p className="muted">
            <span itemProp="name">Farid Savarudin</span>, Bandung, Indonesia
          </p>
          <h1 itemProp="jobTitle">Full-stack and mobile engineer</h1>
          <p className="lead" itemProp="description">
            Nine years shipping Flutter, FastAPI and Android, now with AI agents.
          </p>
          <div className="actions">
            <a href="#projects" className="btn btn--primary">View my work</a>
            <a href="#contact" className="btn">Contact me</a>
          </div>
          <ul className="hero__links">
            {socials.map(({ href, label, itemProp, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  itemProp={itemProp}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer me' } : {})}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <SystemDiagram />
      </div>
    </section>
  );
}
