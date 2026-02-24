import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <section id="nosotros" class="py-20 bg-base-200 px-4">
      <div class="max-w-4xl mx-auto space-y-12">
        <h2 class="text-3xl font-bold text-center mb-10">Quiénes Somos</h2>

        <div class="grid md:grid-cols-3 gap-8">
          <div class="card bg-base-100 shadow-xl p-6">
            <p class="text-pretty">
              En <span class="font-bold">STRATEGICA</span>, somos una agencia de publicidad integral
              dedicada a crear experiencias que comunican, conectan y transforman.
            </p>
          </div>

          <div class="card bg-base-100 shadow-xl p-6">
            <p class="text-pretty">
              Combinamos creatividad, estrategia y producción para ofrecer soluciones que
              fortalezcan la identidad visual y emocional de cada marca.
            </p>
          </div>

          <div class="card bg-base-100 shadow-xl p-6">
            <p class="text-pretty">
              Nuestro compromiso es convertir ideas en impacto: diseñamos espacios, mensajes y
              experiencias que inspiran confianza y proyectan profesionalismo.
            </p>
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
export class AboutComponent {}
