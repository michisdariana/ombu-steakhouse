import RevealOnScroll from '@/components/base/RevealOnScroll';
import { useParallax } from '@/hooks/useScrollReveal';

export default function StorySection() {
  const { ref: parallaxRef, offset } = useParallax(0.12);

  return (
    <section id="historia" className="relative bg-background-50 py-12 md:py-16 lg:py-20 overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] opacity-[0.03] pointer-events-none animate-float-organic">
        <div className="w-full h-full rounded-full bg-accent-500 blur-3xl"></div>
      </div>

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <RevealOnScroll delay={0}>
            <span className="inline-block text-primary-400 text-xs tracking-[0.2em] uppercase font-label mb-6">
              Nuestra Historia
            </span>

            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground-50 mb-10 leading-tight">
              Siete hojas,<br />
              <span className="italic font-light">una misma raíz.</span>
            </h2>

            <div className="space-y-6 text-foreground-300 text-sm md:text-base leading-relaxed">
              <p>
                El Ombú es un árbol legendario. Su sombra generosa ha cobijado 
                generaciones enteras bajo un mismo follaje. Su tronco se ensancha 
                como los lazos familiares: con el tiempo, con la cercanía, con el fuego 
                compartido alrededor de una mesa.
              </p>
              <p className="font-heading text-xl md:text-2xl italic text-foreground-400 leading-relaxed py-2">
                &ldquo;Una mesa crece igual que un árbol: raíces fuertes, ramas abiertas y espacio para compartir.&rdquo;
              </p>
              <p>
                Nuestro logotipo está formado por siete hojas que representan a los 
                siete miembros de una familia, unidas por un mismo tronco que crece 
                y se expande. Su estructura orgánica dibuja la silueta del carbón 
                encendido — el corazón de nuestra cocina.
              </p>
              <p>
                <strong className="text-foreground-200 font-medium">Origen. Familia. Fuego.</strong> Tres conceptos 
                que definen cada corte que servimos, cada copa que recomendamos y 
                cada momento que creamos para ti.
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={200}>
            <div className="relative flex flex-col items-center justify-center py-4 md:py-6 w-full" ref={parallaxRef}>
              <div
                className="parallax-slow"
                style={{ transform: `translateY(${-offset}px)` }}
              >
                <img
                  src="https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/9170c34b-9e25-43b1-9c57-76680ee166c6_compressed_logo-blanco-sin-fondo.webp"
                  alt="Logo Ombú — símbolo oficial"
                  className="w-64 h-64 md:w-[26rem] md:h-[26rem] lg:w-[32rem] lg:h-[32rem] object-contain opacity-85"
                />
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}