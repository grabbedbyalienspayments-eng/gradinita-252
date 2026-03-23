import { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { label: 'Acasă', href: '#acasa' },
  { label: 'Despre grădiniță', href: '#despre' },
  { label: 'Program & activități', href: '#program' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Înscrieri', href: '#inscrieri' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-sm border-b border-[#D6E8F4]/60'
          : 'bg-transparent'
      }`}
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <nav
        className={`relative w-full px-4 sm:px-8 lg:px-16 flex justify-between transition-all duration-500 ${
          scrolled
            ? 'items-center h-[80px] lg:h-[96px]'
            : 'items-start pt-2 pb-4 lg:pb-5'
        }`}
      >
        {/* Mobile spacer — only needed before scroll for centering trick */}
        <div className={`lg:hidden flex-shrink-0 ${scrolled ? 'w-8' : 'w-8'}`} />

        {/* Logo */}
        <a
          href="#acasa"
          onClick={(e) => handleAnchor(e, '#acasa')}
          className={`flex items-center cursor-pointer transition-all duration-500
            absolute left-1/2 -translate-x-1/2
            lg:relative lg:left-auto lg:translate-x-0 lg:translate-y-0
            ${scrolled
              ? 'top-1/2 -translate-y-1/2 lg:top-auto'
              : 'top-2 lg:top-auto'
            }`}
          aria-label="Grădinița Nr. 252 — Acasă"
        >
          <div
            className={`flex-shrink-0 transition-all duration-500 flex items-center justify-center ${
              scrolled
                ? 'w-[72px] h-[72px] lg:w-[96px] lg:h-[96px]'
                : 'w-[144px] h-[144px] lg:w-[192px] lg:h-[192px]'
            }`}
          >
            <img
              src="/images/2276868d167b.webp"
              alt="Logo Grădinița Nr. 252"
              className="w-full h-full object-contain"
            />
          </div>
        </a>

        {/* Desktop nav links */}
        <ul className={`hidden lg:flex items-center gap-7 ${scrolled ? '' : 'self-start mt-5'}`}>
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => handleAnchor(e, item.href)}
                className={`text-[13.5px] tracking-wide transition-all duration-300 cursor-pointer whitespace-nowrap relative group ${
                  scrolled ? 'text-[#2A3C47]' : 'text-white/90'
                } hover:text-[#4B9EC0]`}
              >
                {item.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#4B9EC0] transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          className={`lg:hidden w-8 h-8 flex items-center justify-center cursor-pointer flex-shrink-0 transition-all duration-500 ${
            scrolled ? '' : 'self-start pt-1'
          } ${scrolled ? 'text-[#1A2B3B]' : 'text-white'}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Deschide meniul"
        >
          <i className={`ri-${menuOpen ? 'close' : 'menu'}-line text-xl`} />
        </button>
      </nav>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div
          className="lg:hidden bg-white border-t border-[#D6E8F4]/60 px-6 pb-6 pt-4"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          <ul className="flex flex-col gap-0">
            {NAV_ITEMS.map((item) => (
              <li key={item.href} style={{ borderBottom: '1px solid #EBF5FB' }}>
                <a
                  href={item.href}
                  onClick={(e) => handleAnchor(e, item.href)}
                  className="flex items-center py-3.5 text-[15px] text-[#1A2B3B] hover:text-[#4B9EC0] transition-colors cursor-pointer"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
