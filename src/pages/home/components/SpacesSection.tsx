import RevealOnScroll from '@/components/base/RevealOnScroll';

const spaces = [
  {
    title: 'Comedor Principal',
    subtitle: 'El corazón de Ombú',
    description: 'Un espacio de amplitud generosa donde cada mesa respira. Diseñado para que la conversación fluya con la misma naturalidad que el servicio. Iluminación ámbar indirecta, madera ranurada y una paleta de tonos cálidos que crean una atmósfera sofisticada, atemporal y acogedora.',
    image: 'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/bc6b21f5-0436-4ff5-bfe2-16fdaf910c53_compressed_Girls.webp',
  },
  {
    title: 'Barra',
    subtitle: 'Encuentro, espera y maridaje',
    description: 'Un espacio vivo pensado para el ritual previo. Perfecto para una copa antes de la mesa, un encuentro breve o una experiencia completa de maridaje. La barra es el punto donde la energía del restaurante se concentra.',
    image: 'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/b74edad1-7522-43de-ac32-f48d8d559392_compressed_Acabado.webp',
  },
  {
    title: 'Privado',
    subtitle: 'Exclusividad absoluta',
    description: 'Un comedor privado para quienes buscan la experiencia Ombú en total intimidad. Ideal para cenas de negocio de alto nivel, celebraciones familiares o cualquier momento que merezca un escenario a su altura.',
    image: 'https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/c880397a-dbc1-4355-a9ff-4e6041ea5d10_compressed_Levanta.webp',
  },
];

export default function SpacesSection() {
  return (
    <section id="espacios" className="relative bg-background-100 py-16 md:py-20 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        <RevealOnScroll delay={0}>
          <div className="text-center mb-16 md:mb-20">
            <span className="inline-block text-accent-400 text-xs tracking-[0.2em] uppercase font-label mb-5">
              Espacios
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground-50 mb-5">
              Arquitectura que
              <br />
              <span className="italic font-light">acompaña la experiencia.</span>
            </h2>
            <p className="text-foreground-300 text-sm max-w-xl mx-auto leading-relaxed">
              Cada espacio de Ombú fue concebido como parte de una misma historia. La cava, el espacio privado y cada elemento arquitectónico enriquecen la atmósfera del restaurante y forman parte de su identidad visual. Aunque algunos de estos espacios no se encuentran disponibles para el servicio de comensales, todos contribuyen a crear una experiencia elegante, cálida y auténtica.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {spaces.map((space, index) => (
            <RevealOnScroll key={space.title} delay={index * 120} threshold={0.05}>
              <div className="group bg-primary-700 rounded-lg overflow-hidden border border-primary-800/30 shadow-lg shadow-primary-950/10 transition-all duration-300 cursor-default hover-lift">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={space.image}
                    alt={`${space.title} — ${space.subtitle}`}
                    title={`Ombú Steakhouse — ${space.title}: ${space.subtitle}`}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <span className="inline-block text-xs text-primary-200 font-medium font-label tracking-wide mb-2">
                    {space.subtitle}
                  </span>
                  <h3 className="font-heading text-xl font-semibold text-foreground-50 mb-3">
                    {space.title}
                  </h3>
                  <p className="text-foreground-50 text-sm leading-relaxed">
                    {space.description}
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