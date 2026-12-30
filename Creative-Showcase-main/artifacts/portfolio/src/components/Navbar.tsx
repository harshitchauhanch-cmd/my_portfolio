import { Link } from 'wouter';
import { useEffect, useState } from 'react';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#work', label: 'Work' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link
          href="/"
          className="font-heading font-bold text-base md:text-xl tracking-wider text-white hover:text-primary transition-colors"
          onClick={() => setMenuOpen(false)}
        >
          HARSHIT CHAUHAN<span className="text-primary">.</span>
        </Link>

        <nav className="hidden md:flex gap-8 font-medium text-sm tracking-widest uppercase">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-white/70 hover:text-white transition-colors">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a
            href={`${import.meta.env.BASE_URL}resume/Harshit-Chauhan-Resume.pdf`}
            download="Harshit-Chauhan-Resume.pdf"
            className="inline-flex items-center justify-center text-primary px-4 py-2 uppercase tracking-widest text-xs font-bold hover:text-white transition-all"
          >
            Resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center border border-white/20 px-6 py-2 uppercase tracking-widest text-xs font-bold hover:bg-white hover:text-black transition-all"
          >
            Let's Talk
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-[6px]"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className={`block w-6 h-[2px] bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`block w-6 h-[2px] bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-[2px] bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </div>

      {/* Mobile menu panel */}
      <div
        className={`md:hidden fixed inset-x-0 top-20 bottom-0 bg-background/98 backdrop-blur-md border-t border-white/5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          menuOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <nav className="container mx-auto px-6 py-10 flex flex-col gap-8 text-2xl font-heading uppercase tracking-tight">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-white/80 hover:text-primary transition-colors border-b border-white/5 pb-4"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`${import.meta.env.BASE_URL}resume/Harshit-Chauhan-Resume.pdf`}
            download="Harshit-Chauhan-Resume.pdf"
            onClick={() => setMenuOpen(false)}
            className="text-primary hover:text-white transition-colors"
          >
            Download Resume
          </a>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-4 inline-flex items-center justify-center bg-primary text-white px-6 py-4 uppercase tracking-widest text-sm font-bold"
          >
            Let's Talk
          </a>
        </nav>
      </div>
    </header>
  );
}
