# Roadmap de Desarrollo: Plataforma Informativa Stratégica

## Fase 1: Setup y Arquitectura Core
- [ ] Generar la estructura de componentes *standalone*: `Navbar`, `Hero`, `About`, `Services`, `ConceptsGallery`, `ContactForm`, `Footer`.

## Fase 2: Layout y Vaciado de Contenido (Basado en el Brochure)

### 2.1 Componente Header / Navbar
- [ ] [cite_start]Insertar logotipo tipográfico: "Stratégica"[cite: 6, 11].
- [ ] [cite_start]Insertar tagline (slogan secundario): "interiores & branding"[cite: 3, 12].
- [ ] Crear enlaces de anclaje: Inicio | Nosotros | Servicios | Conceptos | Contacto.

### 2.2 Componente Hero (Sección de Impacto)
- [ ] Configurar fondo oscuro o imagen de stock oscurecida (ej. luces de neón o renders 3D arquitectónicos).
- [ ] [cite_start]Insertar titular principal: "Diseño, comunicación y estrategia que transforma marcas."[cite: 32].
- [ ] [cite_start]Insertar subtítulo: "Creamos ideas que inspiran y espacios que comunican."[cite: 33].
- [ ] Botón CTA principal (DaisyUI `.btn-primary`): "Cotizar un Proyecto" -> (Anclado al formulario).

### 2.3 Componente About (Quiénes Somos)
- [ ] [cite_start]Insertar bloque de texto 1: "En STRATEGICA, somos una agencia de publicidad integral dedicada a crear experiencias que comunican, conectan y transforman."[cite: 15].
- [ ] [cite_start]Insertar bloque de texto 2: "Combinamos creatividad, estrategia y producción para ofrecer soluciones que fortalezcan la identidad visual y emocional de cada marca."[cite: 16].
- [ ] [cite_start]Insertar bloque de texto 3: "Nuestro compromiso es convertir ideas en impacto: diseñamos espacios, mensajes y experiencias que inspiran confianza y proyectan profesionalismo."[cite: 17].

### 2.4 Componente Services (Catálogo Operativo)
- [ ] [cite_start]Texto introductorio: "Ofrecemos soluciones integrales en diseño, producción y comunicación visual:"[cite: 19].
- [ ] [cite_start]Crear grid de tarjetas (DaisyUI `.card`) respaldadas por un equipo multidisciplinario[cite: 28], para los siguientes servicios:
    - [ ] [cite_start]**Estrategias:** BTL y activaciones de marca creativas que conectan directamente con el público, generando experiencias memorables.[cite: 20, 21].
    - [ ] **Diseño y construcción:** Diseño y construcción de stands y módulos. [cite_start]Espacios funcionales y visualmente impactantes que reflejan la esencia de cada marca.[cite: 22].
    - [ ] **Exhibidores:** Skin Gloss y exhibidores. [cite_start]Presentaciones modernas y elegantes que realzan productos y promueven presencia visual.[cite: 23].
    - [ ] **Señaléticas:** Señaléticas y letreros de todo tipo. [cite_start]Diseño, fabricación e instalación con precisión y estilo, para orientar y comunicar eficazmente.[cite: 24].
    - [ ] **Fachadas:** Letras corpóreas y fachadas. [cite_start]Soluciones que proyectan identidad y profesionalismo en cada espacio comercial o corporativo.[cite: 25].
    - [ ] [cite_start]**Interiorismo:** Interiorismo comercial - Diseño de ambientes que combinan estética, funcionalidad y coherencia con la imagen de marca.[cite: 26].
    - [ ] **Impresión:** Banners y material gráfico. [cite_start]Producción visual de alto impacto para fortalecer la comunicación en puntos de venta y eventos.[cite: 27].

### 2.5 Componente ConceptsGallery (Sustituto Pragmático del Portafolio)
- [ ] Crear un grid de imágenes responsivo (masonry o grid estándar).
- [ ] Seleccionar y optimizar imágenes de bancos de stock gratuitos (Pexels/Unsplash) sobre: stands modernos, interiores comerciales y letreros luminosos.
- [ ] Añadir etiqueta disuasoria: "Nuestra Visión y Conceptos de Diseño" (Para evitar problemas de atribución falsa).

### 2.6 Componente ContactForm (Formulario y Datos Físicos)
- [ ] Construir formulario (Nombre, Correo, Servicio de interés, Mensaje).
- [ ] Integrar el *endpoint* de envío (ej. Web3Forms) en el método `onSubmit()` de Angular.
- [ ] Insertar sección de información de contacto lateral:
    - [ ] [cite_start]Correo: strategicamentel@gmail.com[cite: 7, 35].
    - [ ] [cite_start]Teléfono: +593 99 412 2398[cite: 5, 35].
    - [ ] [cite_start]Ubicación: Alborada 6ta etapa Mz 660[cite: 8].
    - [ ] [cite_start]Mención adicional: Centro Virtual[cite: 9].

### 2.7 Componente Footer
- [ ] [cite_start]Insertar logos o texto de marcas asociadas si aplica (Bigen, Grupo Luck)[cite: 1, 4].
- [ ] [cite_start]Enlace a redes sociales: Síguenos en Instagram: @strategica_ec[cite: 36].
- [ ] Copyright estandarizado y enlaces legales genéricos.
