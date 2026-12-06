import Link from 'next/link';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'Projects', href: '#projects' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  return (
    <header className="mast">
      <nav className="wrap mast__inner" aria-label="Primary">
        <Link href="/" className="mast__name" aria-label="Farid Savarudin, home">
          Farid Savarudin
        </Link>
        <ul className="mast__links">
          {navItems.map((item) => (
            <li key={item.name}>
              <a href={item.href}>{item.name}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
