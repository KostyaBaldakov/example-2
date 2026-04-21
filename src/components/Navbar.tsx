import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '#for-whom', label: 'Для кого' },
  { href: '#program', label: 'Программа' },
  { href: '#about', label: 'Об авторе' },
  { href: '#pricing', label: 'Стоимость' },
  { href: '#faq', label: 'FAQ' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-stone-950/95 backdrop-blur-md shadow-xl' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between h-16 md:h-20">
        <a href="#hero" className="text-amber-400 font-bold text-xl tracking-widest uppercase">
          Safari<span className="text-stone-100">Expedition</span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-stone-300 hover:text-amber-400 text-sm uppercase tracking-wider transition-colors duration-200"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#apply"
          className="hidden md:inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold text-sm px-5 py-2.5 rounded-full transition-all duration-300 hover:shadow-[0_0_24px_rgba(245,158,11,0.5)]"
        >
          Оставить заявку
        </a>

        <button
          className="md:hidden text-stone-100 p-1"
          onClick={() => setOpen(!open)}
          aria-label="Меню"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-stone-950/98 backdrop-blur-md border-t border-stone-800 px-4 pb-6 pt-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-stone-300 hover:text-amber-400 text-base py-1 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#apply"
            onClick={() => setOpen(false)}
            className="mt-2 bg-amber-500 text-stone-950 font-semibold text-center py-3 rounded-full"
          >
            Оставить заявку
          </a>
        </div>
      )}
    </nav>
  );
}
