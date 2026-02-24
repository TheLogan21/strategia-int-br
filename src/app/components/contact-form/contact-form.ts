import { Component } from '@angular/core';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  template: `
    <section id="contacto" class="py-20 px-4">
      <div class="max-w-6xl mx-auto">
        <h2 class="text-3xl font-bold text-center mb-16">Contacto</h2>

        <div class="grid md:grid-cols-2 gap-16">
          <div class="space-y-8">
            <h3 class="text-2xl font-semibold italic text-primary">Impulsemos tu marca juntos</h3>

            <div class="space-y-4">
              <div class="flex items-start gap-4">
                <div class="btn btn-circle btn-primary btn-sm pointer-events-none">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <p class="font-bold">Correo</p>
                  <p class="opacity-70 text-sm">strategicamentel@gmail.com</p>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="btn btn-circle btn-primary btn-sm pointer-events-none">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <p class="font-bold">Teléfono</p>
                  <p class="opacity-70 text-sm">+593 99 412 2398</p>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="btn btn-circle btn-primary btn-sm pointer-events-none">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p class="font-bold">Ubicación</p>
                  <p class="opacity-70 text-sm">Alborada 6ta etapa Mz 660</p>
                  <p class="text-xs opacity-50 uppercase mt-1 tracking-widest font-black">
                    Centro Virtual
                  </p>
                </div>
              </div>
            </div>
          </div>

          <form
            class="card bg-base-200 p-8 space-y-4 shadow-inner"
            (submit)="$event.preventDefault()"
          >
            <div class="form-control">
              <label class="label"><span class="label-text">Nombre</span></label>
              <input type="text" placeholder="Tu nombre" class="input input-bordered w-full" />
            </div>
            <div class="form-control">
              <label class="label"><span class="label-text">Correo</span></label>
              <input
                type="email"
                placeholder="email@ejemplo.com"
                class="input input-bordered w-full"
              />
            </div>
            <div class="form-control">
              <label class="label"><span class="label-text">Servicio de interés</span></label>
              <select class="select select-bordered w-full">
                <option disabled selected>Selecciona un servicio</option>
                <option>Estrategias / BTL</option>
                <option>Diseño y construcción</option>
                <option>Exhibidores</option>
                <option>Señaléticas / Letreros</option>
                <option>Fachadas / Corpóreos</option>
                <option>Interiorismo comercial</option>
                <option>Impresión / Material gráfico</option>
              </select>
            </div>
            <div class="form-control">
              <label class="label"><span class="label-text">Mensaje</span></label>
              <textarea
                class="textarea textarea-bordered h-24"
                placeholder="Cuéntanos tu proyecto"
              ></textarea>
            </div>
            <button class="btn btn-primary w-full mt-4">Enviar Mensaje</button>
          </form>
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
export class ContactFormComponent {}
