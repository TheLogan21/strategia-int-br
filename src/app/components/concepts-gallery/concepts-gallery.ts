import { Component } from '@angular/core';

@Component({
  selector: 'app-concepts-gallery',
  standalone: true,
  template: `
    <section id="conceptos" class="py-20 bg-base-200 px-4">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold mb-2">Nuestra Visión y Conceptos de Diseño</h2>
          <p class="text-sm opacity-60">Galería conceptual de nuestras áreas de especialidad</p>
        </div>

        <div class="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          @for (img of images; track img.alt) {
            <div class="break-inside-avoid">
              <img
                [src]="img.url"
                [alt]="img.alt"
                loading="lazy"
                class="rounded-xl w-full object-cover shadow-lg hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
          }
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
export class ConceptsGalleryComponent {
  images = [
    {
      url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop',
      alt: 'Diseño de interiores moderno',
    },
    {
      url: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=2070&auto=format&fit=crop',
      alt: 'Interiorismo comercial minimalista',
    },
    {
      url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop',
      alt: 'Espacio corporativo de branding',
    },
    {
      url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=2070&auto=format&fit=crop',
      alt: 'Mobiliario y exhibición',
    },
    {
      url: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2069&auto=format&fit=crop',
      alt: 'Oficina y espacio corporativo',
    },
    {
      url: 'https://images.unsplash.com/photo-1604014237800-1c9102c219da?q=80&w=2070&auto=format&fit=crop',
      alt: 'Render arquitectónico interior',
    },
  ];
}
