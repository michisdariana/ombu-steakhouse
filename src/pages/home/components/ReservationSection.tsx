import { useState } from 'react';

const timeSlots = [
  '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
  '19:00', '19:30', '20:00', '20:30', '21:00', '21:30',
  '22:00', '22:30', '23:00',
];

const personOptions = Array.from({ length: 20 }, (_, i) => i + 1);

export default function ReservationSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    persons: '2',
    comments: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const message = `Hola Ombú,

Quiero solicitar una reservación.

Nombre:
${formData.name}

Teléfono:
${formData.phone}

Fecha:
${formData.date}

Hora:
${formData.time}

Personas:
${formData.persons}

Comentarios:
${formData.comments || 'Ninguno'}

Muchas gracias.`;

    const whatsappUrl = `https://wa.me/524438560150?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="reservaciones" className="relative bg-secondary-950 py-16 md:py-20 lg:py-24">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary-500 blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <span className="inline-flex items-center gap-2.5 border border-foreground-50/10 rounded-full px-4 py-2 text-foreground-50/50 text-xs tracking-[0.2em] uppercase mb-8">
              <i className="ri-calendar-line w-3.5 h-3.5 flex items-center justify-center text-primary-400"></i>
              Reservaciones
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground-50 mb-8 leading-tight">
              Tu mesa<br />
              <span className="italic font-light">te espera.</span>
            </h2>

            <div className="mb-10">
              <p className="font-heading text-xl md:text-2xl italic text-foreground-50/40 leading-relaxed mb-6">
                &ldquo;Cada mesa se prepara para recibirse, no solo para ocuparse.&rdquo;
              </p>
              <p className="text-foreground-50/45 text-sm leading-relaxed max-w-md">
                Nuestro equipo confirmará personalmente tu reservación a través de WhatsApp.
              </p>
            </div>

            <div className="space-y-4 text-foreground-50/35 text-sm">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 flex items-center justify-center text-primary-400">
                  <i className="ri-whatsapp-line w-4 h-4 flex items-center justify-center"></i>
                </div>
                <a
                  href="https://wa.me/524438560150"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground-50/55 transition-colors duration-300 whitespace-nowrap"
                >
                  +52 443 856 0150
                </a>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-foreground-50/5">
              <div className="flex items-start gap-3 bg-foreground-50/[0.03] border border-foreground-50/5 rounded-md px-5 py-4">
                <div className="w-4 h-4 flex items-center justify-center text-primary-400 mt-0.5 flex-shrink-0">
                  <i className="ri-information-line w-4 h-4 flex items-center justify-center"></i>
                </div>
                <p className="text-foreground-50/35 text-xs leading-relaxed">
                  ¿Deseas reservar nuestro espacio privado? Escríbenos por WhatsApp y con gusto te ayudaremos a organizar una experiencia personalizada.
                </p>
              </div>
            </div>
          </div>

          <div>
            {submitted ? (
              <div className="bg-secondary-900/60 border border-foreground-50/5 rounded-lg p-10 text-center">
                <div className="w-16 h-16 rounded-full bg-primary-500/10 flex items-center justify-center mx-auto mb-6">
                  <i className="ri-whatsapp-line text-primary-400 text-2xl w-7 h-7 flex items-center justify-center"></i>
                </div>
                <h3 className="font-heading text-2xl font-semibold text-foreground-50 mb-3">
                  Solicitud enviada
                </h3>
                <p className="text-foreground-50/45 text-sm leading-relaxed max-w-sm mx-auto mb-4">
                  Tu solicitud será confirmada por nuestro equipo.
                </p>
                <p className="text-foreground-50/25 text-xs leading-relaxed max-w-sm mx-auto">
                  Si WhatsApp no se abrió automáticamente, puedes contactarnos directamente al +52 443 856 0150.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-primary-400 hover:text-primary-300 text-sm transition-colors duration-300 cursor-pointer whitespace-nowrap"
                >
                  Hacer otra reservación
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-secondary-900/60 border border-foreground-50/5 rounded-lg p-8 md:p-10 space-y-5"
              >
                <div>
                  <label htmlFor="name" className="block text-foreground-50/55 text-xs tracking-[0.15em] uppercase mb-2.5">
                    Nombre
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Tu nombre completo"
                    className="w-full bg-secondary-800/50 border border-foreground-50/8 rounded-md px-4 py-3 text-sm text-foreground-50 placeholder:text-foreground-50/15 focus:outline-none focus:border-primary-500/40 transition-colors duration-300"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-foreground-50/55 text-xs tracking-[0.15em] uppercase mb-2.5">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(443) 000-0000"
                    className="w-full bg-secondary-800/50 border border-foreground-50/8 rounded-md px-4 py-3 text-sm text-foreground-50 placeholder:text-foreground-50/15 focus:outline-none focus:border-primary-500/40 transition-colors duration-300"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="date" className="block text-foreground-50/55 text-xs tracking-[0.15em] uppercase mb-2.5">
                      Fecha
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full bg-secondary-800/50 border border-foreground-50/8 rounded-md px-3 py-3 text-sm text-foreground-50 focus:outline-none focus:border-primary-500/40 transition-colors duration-300 cursor-pointer [color-scheme:dark]"
                    />
                  </div>
                  <div>
                    <label htmlFor="time" className="block text-foreground-50/55 text-xs tracking-[0.15em] uppercase mb-2.5">
                      Hora
                    </label>
                    <select
                      id="time"
                      name="time"
                      required
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full bg-secondary-800/50 border border-foreground-50/8 rounded-md px-3 py-3 text-sm text-foreground-50 focus:outline-none focus:border-primary-500/40 transition-colors duration-300 cursor-pointer"
                    >
                      <option value="" disabled>Selecciona hora</option>
                      {timeSlots.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="persons" className="block text-foreground-50/55 text-xs tracking-[0.15em] uppercase mb-2.5">
                    Número de personas
                  </label>
                  <select
                    id="persons"
                    name="persons"
                    required
                    value={formData.persons}
                    onChange={handleChange}
                    className="w-full bg-secondary-800/50 border border-foreground-50/8 rounded-md px-3 py-3 text-sm text-foreground-50 focus:outline-none focus:border-primary-500/40 transition-colors duration-300 cursor-pointer"
                  >
                    {personOptions.map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? 'persona' : 'personas'}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="comments" className="block text-foreground-50/55 text-xs tracking-[0.15em] uppercase mb-2.5">
                    Comentarios
                  </label>
                  <textarea
                    id="comments"
                    name="comments"
                    rows={3}
                    maxLength={500}
                    value={formData.comments}
                    onChange={handleChange}
                    placeholder="¿Alguna ocasión especial? ¿Prefieres algo en particular?"
                    className="w-full bg-secondary-800/50 border border-foreground-50/8 rounded-md px-4 py-3 text-sm text-foreground-50 placeholder:text-foreground-50/15 focus:outline-none focus:border-primary-500/40 transition-colors duration-300 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-primary-500 hover:bg-primary-400 text-foreground-50 px-6 py-3.5 rounded-md text-sm font-medium tracking-wide transition-all duration-300 whitespace-nowrap cursor-pointer mt-2 btn-premium hover:scale-[1.02]"
                >
                  <i className="ri-whatsapp-line w-4 h-4 flex items-center justify-center"></i>
                  Solicitar reservación
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}