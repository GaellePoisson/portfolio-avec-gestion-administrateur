// src/app/(portfolio)/layout.tsx
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/', label: 'Accueil' },
  { href: '/work', label: 'Projets' },
  { href: '/about', label: 'À propos' },
  { href: '/login', label: 'Connexion' },
];

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="portfolio-layout">
      <nav className="portfolio-nav">
        <div className="portfolio-nav-inner">
          <Link href="/" className="nav-logo">Portfolio</Link>
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={pathname === link.href ? 'active' : ''}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <main className="portfolio-main">{children}</main>

      <footer className="portfolio-footer">
        <p>© {new Date().getFullYear()} Portfolio · Construit avec Next.js</p>
      </footer>
    </div>
  );
}
