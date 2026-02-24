import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="servicios" class="py-20 px-4">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold mb-4">Nuestros Servicios</h2>
          <p class="text-lg opacity-80">
            Ofrecemos soluciones integrales en diseño, producción y comunicación visual:
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            *ngFor="let s of services"
            class="card bg-base-100 shadow-xl border border-base-300 hover:shadow-2xl transition-all duration-300"
          >
            <div class="card-body">
              <h3 class="card-title text-primary uppercase text-sm font-black">{{ s.title }}</h3>
              <p class="text-sm opacity-90">{{ s.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      :host {
        display: block;
      }
    `,
  ],
})
export class ServicesComponent {
  services = [
    {
      title: 'Estrategias',
      description:
        'BTL y activaciones de marca creativas que conectan directamente con el público, generando experiencias memorables.',
    },
    {
      title: 'Diseño y construcción',
      description:
        'Diseño y construcción de stands y módulos. Espacios funcionales y visualmente impactantes que reflejan la esencia de cada marca.',
    },
    {
      title: 'Exhibidores',
      description:
        'Skin Gloss y exhibidores. Presentaciones modernas y elegantes que realzan productos y promueven presencia visual.',
    },
    {
      title: 'Señaléticas',
      description:
        'Señaléticas y letreros de todo tipo. Diseño, fabricación e instalación con precisión y estilo, para orientar y comunicar eficazmente.',
    },
    {
      title: 'Fachadas',
      description:
        'Letras corpóreas y fachadas. Soluciones que proyectan identidad y profesionalismo en cada espacio comercial o corporativo.',
    },
    {
      title: 'Interiorismo',
      description:
        'Interiorismo comercial - Diseño de ambientes que combinan estética, funcionalidad y coherencia con la imagen de marca.',
    },
    {
      title: 'Impresión',
      description:
        'Banners y material gráfico. Producción visual de alto impacto para fortalecer la comunicación en puntos de venta y eventos.',
    },
  ];
}
