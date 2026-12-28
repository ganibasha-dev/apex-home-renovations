import { useEffect, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const links = [
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Projects' },
  { href: '#team', label: 'Team' },
  { href: '#testimonials', label: 'Reviews' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-cyan-neon/20 bg-obsidian-950/85 shadow-glow-cyan backdrop-blur-xl'
          : 'bg-obsidian-950/50 backdrop-blur-md'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 font-display text-lg font-bold text-obsidian-950 shadow-glow-amber transition-transform duration-300 group-hover:scale-105">
            A
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-white">
            Apex <span className="hidden sm:inline text-cyan-neon text-glow-cyan">Home Renovations</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-navy-200 transition-colors hover:text-cyan-neon"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#quote"
            className="rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-obsidian-950 shadow-glow-amber transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-400"
          >
            Get a Free Quote
          </a>
        </div>

        <button
          type="button"
          className="rounded-md p-2 text-white transition-colors hover:bg-white/10 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-cyan-neon/20 bg-obsidian-950 px-4 pb-6 pt-2 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-navy-200 transition-colors hover:bg-white/5 hover:text-cyan-neon"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#quote"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-amber-500 px-5 py-3 text-center text-sm font-semibold text-obsidian-950 shadow-glow-amber"
            >
              Get a Free Quote
            </a>
            <a
              href="tel:+15550142000"
              className="mt-1 flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium text-navy-200"
            >
              <Phone className="h-4 w-4" /> (555) 014-2000
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
