import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  onInquire: () => void;
}

const links = [
  { label: 'PORTFOLIO', id: 'portfolio' },
  { label: 'RESIDENCES', id: 'residences' },
  { label: 'ABOUT', id: 'about' },
  { label: 'CONTACT', id: 'contact' },
];

const Navigation: React.FC<NavigationProps> = ({ onInquire }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = links.map((l) => document.getElementById(l.id));
      const y = window.scrollY + 120;
      let current = '';
      sections.forEach((s) => {
        if (s && s.offsetTop <= y) current = s.id;
      });
      setActive(current);
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#F8F6F3]/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`font-serif text-xl md:text-2xl tracking-[0.3em] ${
            scrolled ? 'text-[#2C2C2C]' : 'text-white'
          }`}
        >
          INFINITY
        </button>

        <nav className="hidden lg:flex items-center gap-12">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className={`text-xs tracking-[0.25em] font-light transition-colors duration-300 relative ${
                scrolled ? 'text-[#2C2C2C] hover:text-[#C9A961]' : 'text-white/90 hover:text-white'
              } ${active === link.id ? 'text-[#C9A961]' : ''}`}
            >
              {link.label}
              {active === link.id && (
                <span className="absolute -bottom-2 left-0 right-0 h-px bg-[#C9A961]" />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={onInquire}
            className={`hidden md:block px-8 py-3 text-xs tracking-[0.25em] border transition-all duration-300 ${
              scrolled
                ? 'border-[#2C2C2C] text-[#2C2C2C] hover:bg-[#2C2C2C] hover:text-white'
                : 'border-white text-white hover:bg-white hover:text-[#2C2C2C]'
            }`}
          >
            INQUIRE
          </button>
          <button
            onClick={() => setOpen(!open)}
            className={`lg:hidden ${scrolled ? 'text-[#2C2C2C]' : 'text-white'}`}
            aria-label="Menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-[#F8F6F3] border-t border-[#D4C5B9]/30">
          <div className="flex flex-col py-6 px-8 gap-6">
            {links.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-left text-sm tracking-[0.25em] text-[#2C2C2C] hover:text-[#C9A961]"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                onInquire();
              }}
              className="self-start px-8 py-3 text-xs tracking-[0.25em] border border-[#2C2C2C] text-[#2C2C2C]"
            >
              INQUIRE
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navigation;
