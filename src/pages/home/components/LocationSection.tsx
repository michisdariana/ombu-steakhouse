import RevealOnScroll from '@/components/base/RevealOnScroll';

export default function LocationSection() {
  return (
    <section id="ubicacion" className="relative bg-background-50 py-16 md:py-20 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        <RevealOnScroll delay={0}>
          <div className="text-center mb-16 md:mb-20">
            <span className="inline-block text-accent-400 text-xs tracking-widest uppercase font-label mb-4">
              Ubicación
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground-50 mb-4">
              Altozano,<br />
              <span className="italic font-light">donde el tiempo encuentra pausa.</span>
            </h2>
            <p className="text-foreground-300 text-sm max-w-xl mx-auto leading-relaxed">
              En la zona residencial más exclusiva de Morelia. Fácil acceso, estacionamiento privado y una ubicación que permite desconectarse sin alejarse.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <RevealOnScroll delay={100} className="lg:col-span-2">
            <div className="rounded-lg overflow-hidden h-[400px] md:h-[500px]">
              <iframe
                src="https://maps.google.com/maps?q=Ombú+Steakhouse,+Blvd.+Juan+Pablo+II+2028,+Morelia,+Michoacán,+Mexico&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ombú Steakhouse — Ubicación en Altozano, Morelia"
                className="w-full h-full"
              ></iframe>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={250} className="flex flex-col">
            <div className="bg-background-900 rounded-lg p-8 flex flex-col justify-between flex-1">
              <div>
                <h3 className="font-heading text-xl font-semibold text-foreground-50 mb-6">
                  Información
                </h3>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs tracking-[0.15em] uppercase text-accent-300 font-label mb-2">Dirección</h4>
                    <p className="text-foreground-50 text-base leading-relaxed">
                      Blvrd. Juan Pablo II 2028<br />
                      Morelia, Michoacán<br />
                      CP 58093
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs tracking-[0.15em] uppercase text-accent-300 font-label mb-2">Estacionamiento</h4>
                    <p className="text-foreground-50 text-base leading-relaxed">
                      Estacionamiento privado.<br />
                      Valet parking disponible.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs tracking-[0.15em] uppercase text-accent-300 font-label mb-2">Contacto</h4>
                    <div className="space-y-2">
                      <a href="tel:+524438560150" className="block text-foreground-50 text-base hover:text-foreground-50 transition-colors duration-300 whitespace-nowrap">
                        <i className="ri-phone-line mr-2 w-4 h-4 inline-flex items-center justify-center text-accent-300"></i>
                        +52 443 856 0150
                      </a>
                      <a href="https://wa.me/524438560150" target="_blank" rel="noopener noreferrer" className="block text-foreground-50 text-base hover:text-foreground-50 transition-colors duration-300 whitespace-nowrap">
                        <i className="ri-whatsapp-line mr-2 w-4 h-4 inline-flex items-center justify-center text-accent-300"></i>
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href="https://maps.app.goo.gl/Jpf415V9jWJZEWxw7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-foreground-400 text-foreground-50 hover:text-foreground-50 hover:border-foreground-300 px-6 py-3 rounded-md text-base font-medium transition-all duration-300 mt-8 whitespace-nowrap cursor-pointer hover:scale-[1.02] btn-premium"
              >
                <i className="ri-map-pin-line w-4 h-4 flex items-center justify-center"></i>
                Abrir en Google Maps
              </a>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}