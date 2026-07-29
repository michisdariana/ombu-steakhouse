# Ombú Steakhouse — Sitio Web Premium (v3)

## 1. Descripción del Proyecto
Sitio web de una sola página (landing page) para Ombú, un steakhouse contemporáneo de alta gama ubicado en Altozano, Morelia. Próxima apertura: Julio. El sitio transmite sofisticación, calidez y hospitalidad premium. Posiciona a Ombú como el steakhouse de referencia para cenas de negocio, celebraciones y reuniones familiares de alto nivel.

- **Público objetivo:** 30–60 años, nivel socioeconómico medio-alto y alto, zona Altozano/Tres Marías
- **Valor central:** Experiencia gastronómica sofisticada, cálida, íntima y contemporánea donde el fuego se convierte en experiencia

## 2. Estructura de Páginas
- `/` — Landing page con todas las secciones (single-page con scroll)

## 3. Sistema Tipográfico (v3)
- **Headings:** Playfair Display (rol Makino) — elegante, editorial, orgánica, refinada. Tracking negativo, evitar mayúsculas sostenidas, mucho espacio vertical.
- **UI / Cuerpo:** DM Sans (rol Articulat CF) — navegación, botones, formularios, menú, reservas. Pesos regular y medium, líneas limpias, alta legibilidad.

## 4. Navegación (v3)
- Navbar: OMBÚ | Inicio | Experiencia | Menú | Vinos | Espacios | Reservar
- CTA fijo: Reservar (integrado en los items de navegación)
- Scroll: navbar translúcido color nogal (primary-800/88 + backdrop-blur-lg)

## 5. Funcionalidades Principales
- [x] Navbar elegante con navegación actualizada, nogal translúcido al scroll
- [x] Hero a pantalla completa con fotografía cinematográfica, badge "Próxima apertura · Julio"
- [x] Sección Nuestra Historia — narrativa del árbol Ombú con cita poética
- [x] Sección Experiencia Gastronómica — editorial con cortes, técnica, vinos y servicio
- [x] Sección Menú — 9 categorías, badge "Carta en desarrollo", botón WhatsApp "Consultar disponibilidad"
- [x] Sección Carta de Vinos — "Carta en curaduría final", cava para ~442 botellas, 10 categorías
- [x] Sección Espacios — Comedor principal, Barra, Cava, Privado (130 personas total)
- [x] Sección Reservaciones — Flujo WhatsApp: formulario → mensaje automático → confirmación manual. Campos: Nombre, Teléfono, Fecha, Hora, Personas, Área (General/Barra/Privado), Comentarios. Restricción Privado ≤12 personas.
- [x] Sección Ubicación — Google Maps, dirección Blvrd. Juan Pablo II 2028
- [x] Footer — Dirección, horario 1PM-1AM, contacto, Instagram @ombu.morelia, frase "Origen. Familia. Fuego."
- [x] Animaciones suaves orgánicas tipo fade y desplazamiento
- [x] Smooth scroll navigation entre secciones
- [x] SEO optimizado para búsquedas locales en Morelia

## 6. Paleta de Color (StyleSystem)
- **Background:** Marfil cálido → Arena clara
- **Primary:** Nogal (#8A6340) — CTAs y acentos cálidos
- **Accent:** Verde Ombú (#5A6650) — solo acentos puntuales
- **Secondary:** Carbón profundo (#2B241F) — secciones oscuras
- **Foreground:** Escala de texto desde carbón
- **Reglas:** Sin negro absoluto, sin blanco puro, sin colores saturados

## 7. Modelo de Datos
No se requiere base de datos. Las reservaciones se manejan mediante flujo WhatsApp (formulario cliente → WhatsApp → confirmación manual).

## 8. Integraciones Backend / Terceros
- **WhatsApp:** Flujo de reservaciones vía wa.me/524438560150
- **Google Maps:** iframe embed para ubicación
- **Supabase:** No requerido
- **Shopify:** No aplica
- **Stripe:** No aplica

## 9. Plan de Fases de Desarrollo

### Fase 1: Sitio completo v1 ✅
- Hero, Historia, Experiencia, Parrilla, Vinos, Espacios, Reservaciones, Ubicación, Footer

### Fase 2: Rediseño v2 ✅
- Nueva paleta cromática completa, Hero reimaginado, nueva sección Menú, Vinos en curaduría, 4 subsecciones de Espacios, formulario ampliado

### Fase 3: Reservas + UX + Tipografía v3 ✅
- Sistema tipográfico definitivo (DM Sans + Playfair Display)
- Navegación actualizada (Inicio reemplaza Historia, Reservar integrado)
- Navbar nogal translúcido al scroll
- Flujo de reservas por WhatsApp con mensaje automático
- Restricción de Privado ≤12 personas
- Menú con aviso temporal y botón WhatsApp
- Footer actualizado: horario 1PM-1AM, Instagram, frase final