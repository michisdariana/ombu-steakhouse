import { useState, useEffect } from 'react';
import RevealOnScroll from '@/components/base/RevealOnScroll';

const menuImages = [
  {
    src: 'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/6b90fdc6-462d-456d-88be-73420b651721_compressed_34_Tomate.webp',
    alt: 'Ensalada de tomate con pesto — Ombú Steakhouse',
  },
  {
    src: 'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/dda8df9f-ec98-4ab3-a561-8c849918c320_compressed_35_Pasta.webp',
    alt: 'Pasta artesanal servida en Ombú Steakhouse',
  },
  {
    src: 'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/bbfb3223-1943-4ad3-bb8f-4dabbe11b0bc_compressed_36_Ravioli.webp',
    alt: 'Ravioli con parmesano — Ombú Steakhouse',
  },
  {
    src: 'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/92cb93c2-878e-4c39-b9bd-634880bcc8f1_compressed_32_Mix.webp',
    alt: 'Caprese y parrilla — Ombú Steakhouse',
  },
  {
    src: 'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/56454671-de8d-4f15-8df4-4af89820e4ed_compressed_21_PastaArrabiata.webp',
    alt: 'Pasta Arrabiata — Ombú Steakhouse',
  },
  {
    src: 'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/54d38d70-7caa-44a7-943a-1f4935d06c4f_compressed_24_PastaZoom.webp',
    alt: 'Pasta artesanal con queso — Ombú Steakhouse',
  },
];

function GalleryCarousel({ images }: { images: { src: string; alt: string }[] }) {
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (images.length <= 1 || isHovered) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [images.length, isHovered]);

  const goTo = (index: number) => setCurrent(index);
  const goPrev = () => setCurrent((prev) => (prev - 1 + images.length) % images.length);
  const goNext = () => setCurrent((prev) => (prev + 1) % images.length);

  return (
    <div
      className="relative group/carousel max-w-5xl mx-auto"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] md:aspect-[4/3] overflow-hidden rounded-lg">
        {images.map((img, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
              i === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <img
              src={img.src}
              alt={img.alt}
              title={img.alt}
              className={`w-full h-full object-cover object-center ${
                i === current ? 'animate-ken-burns-slow' : ''
              }`}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-background-50/30 via-transparent to-transparent pointer-events-none z-20"></div>
      </div>

      <button
        type="button"
        onClick={goPrev}
        className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-background-50/50 backdrop-blur-sm border border-foreground-50/10 flex items-center justify-center text-foreground-50 hover:bg-background-50/70 transition-all duration-300 z-30 opacity-100 md:opacity-0 md:group-hover/carousel:opacity-100 cursor-pointer"
      >
        <i className="ri-arrow-left-s-line text-xl w-6 h-6 flex items-center justify-center"></i>
      </button>
      <button
        type="button"
        onClick={goNext}
        className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-background-50/50 backdrop-blur-sm border border-foreground-50/10 flex items-center justify-center text-foreground-50 hover:bg-background-50/70 transition-all duration-300 z-30 opacity-100 md:opacity-0 md:group-hover/carousel:opacity-100 cursor-pointer"
      >
        <i className="ri-arrow-right-s-line text-xl w-6 h-6 flex items-center justify-center"></i>
      </button>

      <div className="flex justify-center gap-2 mt-6">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
              i === current ? 'w-8 bg-accent-500' : 'w-1.5 bg-foreground-50/25 hover:bg-foreground-50/45'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function MenuSection() {
  return (
    <section id="menu" className="relative bg-background-100 py-16 md:py-20 lg:py-24 overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] opacity-[0.02] pointer-events-none animate-float-organic">
        <div className="w-full h-full rounded-full bg-accent-500 blur-3xl"></div>
      </div>

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        <RevealOnScroll delay={0}>
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block text-accent-400 text-xs tracking-[0.2em] uppercase mb-5">
              Menú
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground-50 mb-5">
              La cocina<br />
              <span className="italic font-light">como lenguaje.</span>
            </h2>
            <p className="text-foreground-300 text-sm md:text-base max-w-xl mx-auto leading-relaxed mb-10">
              Cortes premium, ingredientes cuidadosamente seleccionados y una cocina que encuentra el equilibrio entre la tradición, la técnica y el sabor. Cada platillo está pensado para complementar una experiencia gastronómica completa.
            </p>

            <div className="flex flex-col items-center gap-6">
              <a
                href="/menu-ombu.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-400 text-foreground-50 px-10 py-4 rounded-md text-sm font-medium tracking-wide transition-all duration-300 whitespace-nowrap cursor-pointer group hover:scale-[1.02] btn-premium"
              >
                <i className="ri-file-text-line w-4 h-4 flex items-center justify-center"></i>
                Ver Menú
                <i className="ri-arrow-right-up-line w-4 h-4 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"></i>
              </a>
<a
  href="/menu-infantil-ombu.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-400 text-foreground-50 px-10 py-4 rounded-md text-sm font-medium tracking-wide transition-all duration-300 whitespace-nowrap cursor-pointer group hover:scale-[1.02] btn-premium"
>
  <i className="ri-file-text-line w-4 h-4 flex items-center justify-center"></i>
  Ver Menú Infantil
  <i className="ri-arrow-right-up-line w-4 h-4 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"></i>
</a>
            </div>

            <div className="mt-16">
              <p className="font-heading text-xl md:text-2xl italic text-foreground-400 leading-relaxed">
                &ldquo;Cada plato se construye con la misma precisión que un corte en la parrilla. Nada sobra, nada falta.&rdquo;
              </p>
            </div>
          </div>
        </RevealOnScroll>

        {/* Galería premium */}
        <RevealOnScroll delay={150}>
          <div className="mt-20">
            <GalleryCarousel images={menuImages} />
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}