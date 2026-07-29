import { useState, useEffect } from 'react';

const heroSlides = [
  {
    src: 'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/bc6b21f5-0436-4ff5-bfe2-16fdaf910c53_compressed_Girls.webp',
    alt: 'Ambiente social en Ombú Steakhouse',
  },
  {
    src: 'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/4907022d-d502-4b21-8004-050c3762a3b6_compressed_Brindis.webp',
    alt: 'Celebración en Ombú Steakhouse',
  },
  {
    src: 'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/27773a77-61b3-40dc-8939-59c73af3d28d_compressed_Steak.webp',
    alt: 'Proceso de cocina en Ombú Steakhouse',
  },
  {
    src: 'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/494dcf08-b0f3-4ca0-b678-276c290333f9_compressed_23_Cooking.webp',
    alt: 'Parrilla en acción — Ombú Steakhouse',
  },
  {
    src: 'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/c880397a-dbc1-4355-a9ff-4e6041ea5d10_compressed_Levanta.webp',
    alt: 'Cócteles en Ombú Steakhouse',
  },
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      {/* Carrusel cinematográfico con Ken Burns */}
      <div className="absolute inset-0">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 overflow-hidden transition-opacity duration-[2500ms] ease-in-out ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              className="w-full h-full object-cover object-center animate-ken-burns-slow"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-secondary-950/65 via-secondary-950/40 to-secondary-950/70 z-20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-secondary-950/35 via-transparent to-secondary-950/35 z-20"></div>
      </div>

      {/* Contenido centrado — minimalista y atemporal */}
      <div className="relative z-30 w-full max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 text-center pt-16 pb-24">
        <img
          src="https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/5d3fea5d-ad5c-46ca-962c-a5911e2ce94c_compressed_naming-sin-fondo.webp"
          alt="Ombú"
          className="w-auto h-20 md:h-28 lg:h-36 mx-auto mb-10 animate-hero-reveal object-contain"
        />

        <h2 className="font-heading text-2xl md:text-4xl lg:text-5xl font-light italic text-foreground-50/90 mb-16 leading-tight animate-hero-line animate-delay-400 max-w-3xl mx-auto">
          El fuego revela<br />el carácter de cada corte.
        </h2>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-hero-line animate-delay-600">
          <a
            href="#reservaciones"
            className="inline-flex items-center justify-center gap-2 bg-primary-500 hover:bg-primary-400 text-foreground-50 px-8 py-3.5 rounded-md text-sm font-medium tracking-wide transition-all duration-300 whitespace-nowrap cursor-pointer group hover:scale-[1.02] btn-premium"
          >
            Reservar
            <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1"></i>
          </a>
          <a
            href="#historia"
            className="inline-flex items-center justify-center gap-2 border border-foreground-50/15 hover:border-foreground-50/30 text-foreground-50/70 hover:text-foreground-50 px-8 py-3.5 rounded-md text-sm font-medium tracking-wide transition-all duration-300 whitespace-nowrap cursor-pointer hover:scale-[1.02]"
          >
            Conocer Ombú
            <i className="ri-arrow-down-line w-4 h-4 flex items-center justify-center"></i>
          </a>
        </div>
      </div>

      {/* Indicador de scroll */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 animate-fade-in animate-delay-900">
        <div className="flex flex-col items-center gap-2 text-foreground-50/25 text-xs tracking-[0.25em] uppercase">
          <span>Descubrir</span>
          <i className="ri-arrow-down-s-line text-lg w-5 h-5 flex items-center justify-center animate-bounce"></i>
        </div>
      </div>
    </section>
  );
}