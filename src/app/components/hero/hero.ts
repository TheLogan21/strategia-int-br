import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <div
      id="inicio"
      class="hero min-h-screen"
      style="background-image: url(https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop);"
    >
      <div class="hero-overlay bg-opacity-70 bg-black"></div>
      <div class="hero-content text-center text-neutral-content">
        <div class="max-w-md">
          <h1 class="mb-5 text-5xl font-bold leading-tight">
            Diseño, comunicación y estrategia que transforma marcas.
          </h1>
          <p class="mb-5 text-lg">Creamos ideas que inspiran y espacios que comunican.</p>
          <a href="#contacto" class="btn btn-primary">Cotizar un Proyecto</a>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
    `,
  ],
})
export class HeroComponent {}
