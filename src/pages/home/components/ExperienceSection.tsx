import { useState, useEffect } from 'react';
import RevealOnScroll from '@/components/base/RevealOnScroll';

/* ============================================================
   MiniCarousel — carrusel automático con Ken Burns cinematográfico
   ============================================================ */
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
    <div className="aspect-[3/2] overflow-hidden relative">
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
    </div>
  );
}

const experiences = [
  {
    icon: 'ri-knife-line',
    title: 'Cortes Premium',
    description:
      'Seleccionamos personalmente cada corte. Carne madurada, marmoleo excepcional y trazabilidad garantizada desde el origen hasta tu mesa.',
    images: [
      'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/27773a77-61b3-40dc-8939-59c73af3d28d_compressed_Steak.webp',
      'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/e6ec89c3-4136-4609-80f3-29dcf95d04e4_compressed_26_RibEye.webp',
      'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/78c6a300-c484-413f-b684-533a960904da_compressed_18_SteakHand.webp',
      'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/4087c6dd-c71d-407c-ab2e-c94da6d7635f_compressed_17_Steak_Corte.webp',
    ],
  },
  {
    icon: 'ri-fire-line',
    title: 'Técnica de Parrilla',
    description:
      'Precisión absoluta sobre las brasas. Cada corte recibe el tratamiento exacto que merece: temperatura controlada, sellado perfecto y punto de cocción impecable.',
    images: [
      'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/a488eebf-4542-43fe-871b-1009a76fd607_compressed_Entrega.webp',
      'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/2a25b87c-0ff4-4afc-8dfc-5464744eb5e4_compressed_22_SteakChef.webp',
      'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/e453321e-9716-43c2-827b-b33439c2691d_compressed_15_Preparacion_Cocina.webp',
      'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/0aac8243-b350-45b5-8364-b93adf23a217_compressed_20_Parrilla.webp',
    ],
  },
  {
    icon: 'ri-goblet-line',
    title: 'Selección de Vinos',
    description:
      'Una carta diseñada para maridar carne. Desde champagnes de autor hasta tintos estructurados, cada etiqueta potencia la experiencia de cada corte.',
    images: [
      'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/4907022d-d502-4b21-8004-050c3762a3b6_compressed_Brindis.webp',
      'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/f8554b7c-081d-4cc7-85f3-a79fb36507b5_compressed_30_Tuetano.webp',
    ],
  },
  {
    icon: 'ri-user-star-line',
    title: 'Servicio Profesional',
    description:
      'Hospitalidad estructurada sin improvisación. Un equipo formado para anticipar, recomendar y hacer que cada visita sea memorable.',
    images: [
      'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/cdc816c1-a161-418d-8d23-ce9cdcd53db6_compressed_IMG_6033.webp',
      'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/d8e7d61b-abbd-45c5-a16d-d88e327434a6_compressed_01_Acabado.webp',
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experiencia" className="relative bg-background-100 py-16 md:py-20 lg:py-24 overflow-hidden">
      {/* Fondo orgánico decorativo */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] opacity-[0.02] pointer-events-none animate-drift-slow">
        <div className="w-full h-full rounded-full bg-primary-500 blur-3xl"></div>
      </div>

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        <RevealOnScroll delay={0}>
          <div className="text-center mb-16 md:mb-20">
            <span className="inline-block text-primary-400 text-xs tracking-[0.2em] uppercase font-label mb-4">
              Experiencia Gastronómica
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground-50 mb-6">
              Más que una comida,
              <br />
              <span className="italic font-light">un ritual de precisión.</span>
            </h2>
            <p className="text-foreground-300 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              Cuatro pilares sostienen cada experiencia en Ombú. Del origen del corte
              a la copa que lo acompaña, nada queda al azar.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp, index) => (
            <RevealOnScroll key={exp.title} delay={index * 120} threshold={0.05}>
              <div className="group bg-primary-700 rounded-lg overflow-hidden border border-primary-800/30 shadow-lg shadow-primary-950/10 transition-all duration-300 cursor-default hover-lift">
                {/* Carrusel automático para Cortes Premium, Técnica de Parrilla y Vinos */}
                <MiniCarousel images={exp.images} alt={exp.title} />

                <div className="p-6">
                  <div className="w-10 h-10 rounded-md bg-primary-800/40 flex items-center justify-center mb-4 text-primary-200 transition-transform duration-300 group-hover:scale-110">
                    <i className={`${exp.icon} text-lg w-5 h-5 flex items-center justify-center`}></i>
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground-50 mb-3">
                    {exp.title}
                  </h3>
                  <p className="text-foreground-50 text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}