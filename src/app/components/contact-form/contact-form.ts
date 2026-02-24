import { Component, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';
type FormFields = { name: string; email: string; service: string; message: string };

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section id="contacto" class="py-20 px-4">
      <div class="max-w-6xl mx-auto">
        <h2 class="text-3xl font-bold text-center mb-16">Contacto</h2>

        <div class="grid md:grid-cols-2 gap-16">
          <!-- ── Información de contacto ─────────────────────────── -->
          <div class="space-y-8">
            <h3 class="text-2xl font-semibold italic text-primary">Impulsemos tu marca juntos</h3>

            <div class="space-y-4">
              <!-- Correo -->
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
                  <p class="opacity-70 text-sm">strategicamentel&#64;gmail.com</p>
                </div>
              </div>

              <!-- Teléfono -->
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

              <!-- Ubicación -->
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
                </div>
              </div>
            </div>
          </div>

          <!-- ── Formulario ──────────────────────────────────────── -->
          <form
            class="card bg-base-200 p-8 space-y-4 shadow-inner"
            (ngSubmit)="onSubmit()"
            #contactFormRef="ngForm"
          >
            <!-- Nombre -->
            <div class="form-control">
              <label class="label"><span class="label-text">Nombre *</span></label>
              <input
                name="name"
                type="text"
                placeholder="Tu nombre completo"
                class="input input-bordered w-full"
                [(ngModel)]="name"
                required
                minlength="2"
                #nameInput="ngModel"
              />
              @if (nameInput.invalid && nameInput.touched) {
                <span class="label-text-alt text-error mt-1">Por favor ingresa tu nombre.</span>
              }
            </div>

            <!-- Correo -->
            <div class="form-control">
              <label class="label"><span class="label-text">Correo *</span></label>
              <input
                name="email"
                type="email"
                placeholder="email@ejemplo.com"
                class="input input-bordered w-full"
                [(ngModel)]="email"
                required
                email
                #emailInput="ngModel"
              />
              @if (emailInput.invalid && emailInput.touched) {
                <span class="label-text-alt text-error mt-1">Ingresa un correo válido.</span>
              }
            </div>

            <!-- Servicio -->
            <div class="form-control">
              <label class="label"><span class="label-text">Servicio de interés *</span></label>
              <select
                name="service"
                class="select select-bordered w-full"
                [(ngModel)]="service"
                required
                #serviceInput="ngModel"
              >
                <option value="" disabled>Selecciona un servicio</option>
                <option>Estrategias / BTL</option>
                <option>Diseño y construcción</option>
                <option>Exhibidores</option>
                <option>Señaléticas / Letreros</option>
                <option>Fachadas / Corpóreos</option>
                <option>Interiorismo comercial</option>
                <option>Impresión / Material gráfico</option>
              </select>
              @if (serviceInput.invalid && serviceInput.touched) {
                <span class="label-text-alt text-error mt-1">Selecciona un servicio.</span>
              }
            </div>

            <!-- Mensaje -->
            <div class="form-control">
              <label class="label"><span class="label-text">Mensaje *</span></label>
              <textarea
                name="message"
                class="textarea textarea-bordered h-28"
                placeholder="Cuéntanos sobre tu proyecto..."
                [(ngModel)]="message"
                required
                minlength="10"
                #messageInput="ngModel"
              ></textarea>
              @if (messageInput.invalid && messageInput.touched) {
                <span class="label-text-alt text-error mt-1"
                  >El mensaje debe tener al menos 10 caracteres.</span
                >
              }
            </div>

            <!-- Botón de envío -->
            <button
              type="submit"
              class="btn btn-primary w-full mt-4"
              [disabled]="status() === 'sending' || contactFormRef.invalid"
            >
              @if (status() === 'sending') {
                <span class="loading loading-spinner loading-sm"></span>
                Enviando...
              } @else {
                Enviar Mensaje
              }
            </button>

            <!-- Feedback: éxito -->
            @if (status() === 'success') {
              <div role="alert" class="alert alert-success mt-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-6 w-6 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>¡Mensaje enviado! Te contactaremos pronto.</span>
              </div>
            }

            <!-- Feedback: error -->
            @if (status() === 'error') {
              <div role="alert" class="alert alert-error mt-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-6 w-6 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>Error al enviar. Intenta de nuevo o escríbenos directamente.</span>
              </div>
            }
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
export class ContactFormComponent {
  // ── Web3Forms ─────────────────────────────────────────────────────────────
  // Regístrate gratis en https://web3forms.com y reemplaza esta clave
  private readonly WEB3FORMS_KEY = 'a5c48a87-c5e2-4384-bca5-fb4c2163d1a5';

  // ── Campos de formulario (signals individuales) ────────────────────────────
  name = signal('');
  email = signal('');
  service = signal('');
  message = signal('');

  // ── Estado de envío ────────────────────────────────────────────────────────
  status = signal<FormStatus>('idle');

  constructor(private http: HttpClient) {}

  onSubmit() {
    if (!this.name() || !this.email() || !this.service() || !this.message()) return;

    this.status.set('sending');

    const payload = {
      access_key: this.WEB3FORMS_KEY,
      subject: `Nuevo contacto de ${this.name()} – Stratégica`,
      from_name: 'Stratégica Web',
      name: this.name(),
      email: this.email(),
      service: this.service(),
      message: this.message(),
    };

    this.http.post('https://api.web3forms.com/submit', payload).subscribe({
      next: () => {
        this.status.set('success');
        // Limpiar campos
        this.name.set('');
        this.email.set('');
        this.service.set('');
        this.message.set('');
        setTimeout(() => this.status.set('idle'), 6000);
      },
      error: () => {
        this.status.set('error');
        setTimeout(() => this.status.set('idle'), 6000);
      },
    });
  }
}
