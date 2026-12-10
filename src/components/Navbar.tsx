'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const navItems = [
  { name: 'Projects', href: '#projects' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="mast">
      <nav className="wrap mast__inner" aria-label="Primary">
        <Link href="/" className="mast__name" aria-label="Farid Savarudin, home">
          Farid Savarudin
        </Link>
        <button
          ref={buttonRef}
          type="button"
          className="mast__menu"
          aria-expanded={open}
          aria-controls="primary-links"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <ul id="primary-links" className="mast__links" data-open={open}>
          {navItems.map((item) => (
            <li key={item.name}>
              <a href={item.href} className={item.name === 'Contact' ? 'mast__cta' : undefined} onClick={() => setOpen(false)}>
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
