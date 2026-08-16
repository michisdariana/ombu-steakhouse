import { useState, useEffect } from 'react';
import RevealOnScroll from '@/components/base/RevealOnScroll';

function MiniCarousel({ images, alt }: { images: string[]; alt: string }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="w-full aspect-[4/3] rounded-lg overflow-hidden relative group cursor-default">
      {images.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={`${alt} — ${i + 1}`}
          title={`Ombú Steakhouse — ${alt}`}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-[1500ms] ease-in-out ${
            i === current ? 'opacity-100 animate-ken-burns-slow' : 'opacity-0'
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-secondary-950/30 via-transparent to-transparent"></div>
    </div>
  );
}

const wineImages = [
  'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/b675066a-4ae7-4b29-a963-3f5a894cca64_compressed_IMG_6032.webp',
  'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/f8554b7c-081d-4cc7-85f3-a79fb36507b5_compressed_30_Tuetano.webp',
  'https://static.readdy.ai/image/8ba6a0b68279186a63da7c75601ca8a7/15e37a82bd1bcee91a63110ac741e8fb.jpeg',
  'https://static.readdy.ai/image/8ba6a0b68279186a63da7c75601ca8a7/538d27386e33af24d70a19b9458affec.jpeg',
  'https://static.readdy.ai/image/8ba6a0b68279186a63da7c75601ca8a7/eb945fae57ddf795482c6ef5b393dcc2.jpeg',
  'https://static.readdy.ai/image/8ba6a0b68279186a63da7c75601ca8a7/1b17d0646e13c9cb72b54223d9ed09f3.jpeg',
  'https://static.readdy.ai/image/8ba6a0b68279186a63da7c75601ca8a7/02eb2f5969f10d6da26ddd04cd11a856.jpeg',
];

export default function WineSection() {
  return (
    <section id="vinos" className="relative bg-background-50 py-16 md:py-20 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Encabezado centrado */}
        <RevealOnScroll delay={0}>
          <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
            <span className="inline-block text-accent-400 text-xs tracking-[0.2em] uppercase font-label mb-5">
              Carta de Vinos
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground-50 mb-6 leading-tight">
              CARTA DE VINOS<br />
              <span className="italic font-light">Cada corte merece su copa.</span>
            </h2>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          <RevealOnScroll delay={100} className="lg:col-span-5">
            <div className="flex flex-col items-center text-center">
              <p className="text-foreground-300 text-sm md:text-base leading-relaxed max-w-md mb-10">
                Una selección de vinos y licores elegida para acompañar cada momento de la experiencia. Etiquetas nacionales e internacionales que complementan nuestra cocina y enriquecen cada visita.
              </p>
<div className="flex flex-col items-center gap-3">
              <a
                href="/carta-vinos-ombu.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-400 text-foreground-50 px-10 py-4 rounded-md text-sm font-medium tracking-wide transition-all duration-300 whitespace-nowrap cursor-pointer group hover:scale-[1.02] btn-premium"
              >
                <i className="ri-goblet-line w-4 h-4 flex items-center justify-center"></i>
                Ver Carta de Vinos
                <i className="ri-arrow-right-up-line w-4 h-4 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"></i>
              </a> <a
  href="/copas-vino-ombu.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-400 text-foreground-50 px-10 py-4 rounded-md text-sm font-medium tracking-wide transition-all duration-300 whitespace-nowrap cursor-pointer group hover:scale-[1.02] btn-premium"
>
  <i className="ri-goblet-line w-4 h-4 flex items-center justify-center"></i>
  Ver Copas de Vino
  <i className="ri-arrow-right-up-line w-4 h-4 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"></i>
</a>

<a
  href="/cocteleria-ombu.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-400 text-foreground-50 px-10 py-4 rounded-md text-sm font-medium tracking-wide transition-all duration-300 whitespace-nowrap cursor-pointer group hover:scale-[1.02] btn-premium"
>
  <i className="ri-goblet-line w-4 h-4 flex items-center justify-center"></i>
  Ver Coctelería
  <i className="ri-arrow-right-up-line w-4 h-4 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"></i>
</a>

</div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={200} className="lg:col-span-7 flex items-center">
            <MiniCarousel images={wineImages} alt="Coctelería y vinos de Ombú" />
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}