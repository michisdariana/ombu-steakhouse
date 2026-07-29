import { useState, useEffect, useCallback } from 'react';

const navItems = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Menú', href: '#menu' },
  { label: 'Vinos', href: '#vinos' },
  { label: 'Espacios', href: '#espacios' },
  { label: 'Reservar', href: '#reservaciones' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-secondary-900/90 backdrop-blur-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Naming OMBÚ — solo visible al hacer scroll, entra con fade + slide */}
          <div
            className={`transition-all duration-700 ease-out ${
              scrolled
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 -translate-y-3 pointer-events-none'
            }`}
          >
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, '#hero')}
              className="cursor-pointer block"
            >
              <img
                src="https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/5d3fea5d-ad5c-46ca-962c-a5911e2ce94c_compressed_naming-sin-fondo.webp"
                alt="Ombú"
                className="h-7 md:h-8 w-auto object-contain"
              />
            </a>
          </div>

          {/* Desktop navigation items */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative text-foreground-50/80 hover:text-foreground-50 text-sm tracking-wide transition-colors duration-300 py-1 group whitespace-nowrap ${
                  item.label === 'Reservar'
                    ? 'bg-primary-500 hover:bg-primary-400 text-foreground-50 px-5 py-2 rounded-md text-sm font-medium hover:scale-[1.02] transition-transform duration-300'
                    : ''
                }`}
              >
                {item.label === 'Reservar' ? (
                  <>
                    Reservar
                    <i className="ri-arrow-right-line w-3.5 h-3.5 inline-flex items-center justify-center ml-1.5"></i>
                  </>
                ) : (
                  <>
                    {item.label}
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-primary-300 transition-all duration-300 group-hover:w-full"></span>
                  </>
                )}
              </a>
            ))}
          </div>

          {/* Botón hamburguesa — siempre visible */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="w-10 h-10 flex items-center justify-center bg-secondary-950/70 backdrop-blur-md rounded-lg text-foreground-50 cursor-pointer hover:bg-secondary-950/90 hover:scale-105 transition-all duration-300 border border-foreground-50/10 shadow-sm z-50 relative"
            aria-label="Menú"
          >
            <i className={`text-lg transition-all duration-300 ${mobileOpen ? 'ri-close-line' : 'ri-menu-line'} w-5 h-5 flex items-center justify-center`}></i>
          </button>
        </div>
      </div>

      {/* Menú móvil — full screen premium */}
      <div
        className={`md:hidden fixed inset-0 z-40 bg-secondary-950 backdrop-blur-xl transition-all duration-500 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Botón cerrar — ícono X visible en todo momento */}
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center bg-foreground-50/10 backdrop-blur-sm rounded-full text-foreground-50 cursor-pointer hover:bg-foreground-50/20 transition-all duration-300 z-10"
          aria-label="Cerrar menú"
        >
          <i className="ri-close-line text-xl w-5 h-5 flex items-center justify-center"></i>
        </button>

        <div className="absolute inset-0 flex flex-col items-center justify-center px-8" onClick={() => setMobileOpen(false)}>
          <div className="flex flex-col items-center gap-6">
            {navItems.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`text-foreground-50/80 hover:text-foreground-50 text-lg tracking-wide transition-all duration-300 whitespace-nowrap ${
                  item.label === 'Reservar'
                    ? 'bg-primary-500 hover:bg-primary-400 text-foreground-50 px-8 py-3 rounded-md text-base font-medium mt-4'
                    : ''
                }`}
                style={{
                  transitionDelay: mobileOpen ? `${index * 60}ms` : '0ms',
                  transform: mobileOpen ? 'translateY(0)' : 'translateY(12px)',
                  opacity: mobileOpen ? 1 : 0,
                }}
              >
                {item.label === 'Reservar' ? (
                  <span className="inline-flex items-center gap-2">
                    Reservar
                    <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
                  </span>
                ) : (
                  item.label
                )}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}