# Stratégica - Interiores & Branding
**Web in Live:** https://strategia-int-br.vercel.app/

Plataforma informativa web para **Stratégica**, una agencia dedicada al diseño de interiores, branding y comunicación visual. Construida con un enfoque _mobile-first_ y estética moderna.

## 🚀 Características

- **Diseño Mobile First:** Optimizado para una experiencia fluida en dispositivos móviles y escritorio.
- **Hero dinámico:** Slider de fondo con efectos de transición suave utilizando Swiper.js.
- **Formulario Funcional:** Sistema de contacto integrado con Web3Forms que envía correos reales sin necesidad de backend propio.
- **Arquitectura Standalone:** Uso de componentes independientes de Angular para un código más modular y ligero.
- **Angular Signals:** Gestión de estado moderna para el formulario de contacto.

## 🛠️ Tech Stack

- **Framework:** [Angular 19+](https://angular.dev/) (Standalone Components)
- **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/) & [DaisyUI v5](https://daisyui.com/)
- **Slider:** [Swiper.js](https://swiperjs.com/)
- **Backend de Contacto:** [Web3Forms API](https://web3forms.com/)

## 📦 Estructura de Componentes

- `Navbar`: Navegación pegajosa con efecto glassmorphism.
- `Hero`: Sección de impacto con slider de proyectos.
- `About`: Información sobre la esencia de la marca.
- `Services`: Catálogo de soluciones (Stands, Señalética, Interiorismo, etc.).
- `ConceptsGallery`: Galería visual de conceptos y visión de diseño.
- `ContactForm`: Formulario validado y funcional.
- `Footer`: Redes sociales y marcas asociadas.

## 💻 Desarrollo

### Servidor de desarrollo

Para iniciar el proyecto localmente, ejecuta:

```bash
ng serve -o
```

Navega a `http://localhost:4200/`.

### Producción

Para generar el bundle de producción:

```bash
npm run build
```

## 🔑 Configuración

El formulario de contacto requiere una **Access Key** de Web3Forms. Se configura en el archivo:
`src/app/components/contact-form/contact-form.ts`

```typescript
private readonly WEB3FORMS_KEY = 'tu-clave-aqui';
```
