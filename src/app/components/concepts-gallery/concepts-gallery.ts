import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-concepts-gallery',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="conceptos" class="py-20 bg-base-200 px-4">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold mb-2">Nuestra Visión y Conceptos de Diseño</h2>
          <p class="text-sm opacity-60">Galería conceptual de nuestras áreas de especialidad</p>
        </div>

        <div class="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          <div *ngFor="let img of images" class="break-inside-avoid">
            <img
              [src]="img.url"
              [alt]="img.alt"
              class="rounded-xl w-full object-cover shadow-lg hover:scale-[1.02] transition-transform duration-300"
            />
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
export class ConceptsGalleryComponent {
  images = [
    {
      url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop',
      alt: 'Stand moderno 1',
    },
    {
      url: 'https://images.unsplash.com/photo-1582030006263-ce9550304323?q=80&w=2071&auto=format&fit=crop',
      alt: 'Interiorismo comercial',
    },
    {
      url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop',
      alt: 'Espacio de branding',
    },
    {
      url: 'https://images.unsplash.com/photo-1563906417323-b0c446361271?q=80&w=2070&auto=format&fit=crop',
      alt: 'Stand moderno 2',
    },
    {
      url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop',
      alt: 'Comunicación visual',
    },
    {
      url: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2069&auto=format&fit=crop',
      alt: 'Interiores corporativos',
    },
  ];
}
