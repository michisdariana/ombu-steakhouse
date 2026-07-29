export default function Footer() {
  return (
    <footer className="bg-secondary-950 text-foreground-50/70">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-4">
            <a href="#hero" className="block mb-6 cursor-pointer">
              <img
                src="https://storage.readdy-site.link/project_files/6e4392dc-6a34-43b1-85a6-df51a40e1f8b/5d3fea5d-ad5c-46ca-962c-a5911e2ce94c_compressed_naming-sin-fondo.webp"
                alt="Ombú"
                className="h-8 w-auto object-contain"
              />
            </a>
            <p className="text-foreground-50/45 text-sm leading-relaxed max-w-xs mb-6">
              Donde el fuego se convierte en experiencia. Un steakhouse contemporáneo inspirado en la tradición argentina, en el corazón de Altozano, Morelia.
            </p>
            <p className="font-heading text-lg italic text-primary-400/70 tracking-wide">
              Origen. Familia. Fuego.
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-foreground-50 text-xs tracking-[0.15em] uppercase mb-4">Navegación</h4>
            <div className="flex flex-col gap-3">
              <a href="#hero" className="text-foreground-50/45 hover:text-foreground-50/70 text-sm transition-colors duration-300 whitespace-nowrap">Inicio</a>
              <a href="#experiencia" className="text-foreground-50/45 hover:text-foreground-50/70 text-sm transition-colors duration-300 whitespace-nowrap">Experiencia</a>
              <a href="#menu" className="text-foreground-50/45 hover:text-foreground-50/70 text-sm transition-colors duration-300 whitespace-nowrap">Menú</a>
              <a href="#vinos" className="text-foreground-50/45 hover:text-foreground-50/70 text-sm transition-colors duration-300 whitespace-nowrap">Vinos</a>
              <a href="#espacios" className="text-foreground-50/45 hover:text-foreground-50/70 text-sm transition-colors duration-300 whitespace-nowrap">Espacios</a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-foreground-50 text-xs tracking-[0.15em] uppercase mb-4">Horario</h4>
            <div className="flex flex-col gap-2 text-sm text-foreground-50/50">
              <p className="whitespace-nowrap">
                <span className="text-foreground-50/70">Comidas y cenas</span><br />
                1:00 PM — 1:00 AM
              </p>
              <p className="text-foreground-50/30 text-xs mt-1 whitespace-nowrap">
                Todos los días
              </p>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-foreground-50 text-xs tracking-[0.15em] uppercase mb-4">Contacto</h4>
            <div className="flex flex-col gap-3 text-sm text-foreground-50/45">
              <p>Blvrd. Juan Pablo II 2028<br />Morelia, Michoacán 58093</p>
              <a href="https://wa.me/524438560150" target="_blank" rel="noopener noreferrer" className="text-foreground-50/45 hover:text-foreground-50/70 transition-colors duration-300 whitespace-nowrap">
                <i className="ri-whatsapp-line mr-2 w-4 h-4 inline-flex items-center justify-center"></i>
                +52 443 856 0150
              </a>
              <div className="flex gap-4 mt-2">
                <a
                  href="https://instagram.com/ombu.morelia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-foreground-50/10 flex items-center justify-center text-foreground-50/50 hover:text-primary-500 hover:border-primary-500/40 transition-all duration-300 cursor-pointer"
                  aria-label="Instagram"
                >
                  <i className="ri-instagram-line text-sm w-4 h-4 flex items-center justify-center"></i>
                </a>
                <a
                  href="https://wa.me/524438560150"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-foreground-50/10 flex items-center justify-center text-foreground-50/50 hover:text-primary-500 hover:border-primary-500/40 transition-all duration-300 cursor-pointer"
                  aria-label="WhatsApp"
                >
                  <i className="ri-whatsapp-line text-sm w-4 h-4 flex items-center justify-center"></i>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-foreground-50/5 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-foreground-50/30 text-xs whitespace-nowrap">
            &copy; {new Date().getFullYear()} Ombú Steakhouse. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-xs text-foreground-50/30">
            <a href="#" className="hover:text-foreground-50/50 transition-colors duration-300 whitespace-nowrap">Aviso de Privacidad</a>
            <a href="#" className="hover:text-foreground-50/50 transition-colors duration-300 whitespace-nowrap">Términos y Condiciones</a>
          </div>
        </div>
      </div>
    </footer>
  );
}