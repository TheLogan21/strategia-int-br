import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <section id="inicio" style="position: relative; width: 100%; height: 100vh; overflow: hidden;">
      <!-- Swiper Background Slider (absolute, fills entire section) -->
      <div class="swiper hero-swiper">
        <div class="swiper-wrapper">
          @for (img of slides; track img.url) {
            <div class="swiper-slide" [style.backgroundImage]="'url(' + img.url + ')'"></div>
          }
        </div>
      </div>

      <!-- Dark overlay -->
      <div
        style="position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(0,0,0,.65), rgba(0,0,0,.55)); z-index: 10;"
      ></div>

      <!-- Hero Content -->
      <div
        style="position: absolute; inset: 0; z-index: 20; display: flex; align-items: center; justify-content: center; padding: 1.5rem;"
      >
        <div class="text-center text-white max-w-3xl">
          <p class="uppercase tracking-[0.5em] text-xs font-semibold mb-8 opacity-60">
            interiores &amp; branding
          </p>
          <h1 class="text-4xl md:text-6xl font-bold leading-tight mb-6 drop-shadow-2xl">
            Diseño, comunicación y estrategia que transforma marcas.
          </h1>
          <p class="text-lg md:text-xl mb-10 opacity-85 font-light max-w-xl mx-auto">
            Creamos ideas que inspiran y espacios que comunican.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contacto" class="btn btn-primary btn-lg shadow-xl">Cotizar un Proyecto</a>
            <a
              href="#servicios"
              class="btn btn-outline btn-lg text-white border-white/40 hover:bg-white/10"
              >Ver Servicios</a
            >
          </div>
        </div>
      </div>

      <!-- Swiper Pagination Dots -->
      <div class="swiper-pagination" style="position: absolute; bottom: 2rem; z-index: 30;"></div>
    </section>
  `,
  styles: [
    `
      :host {
        display: block;
      }

      .hero-swiper {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }

      .hero-swiper .swiper-slide {
        width: 100%;
        height: 100%;
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
      }
    `,
  ],
})
export class HeroComponent implements AfterViewInit {
  slides = [
    {
      url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop',
    },
    {
      url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop',
    },
    {
      url: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=2070&auto=format&fit=crop',
    },
    {
      url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop',
    },
    {
      url: 'https://images.unsplash.com/photo-1582037928769-181f2644ecb7?q=80&w=2070&auto=format&fit=crop',
    },
    {
      url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=2070&auto=format&fit=crop',
    },
    {
      url: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2069&auto=format&fit=crop',
    },
    {
      url: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=2070&auto=format&fit=crop',
    },
  ];

  async ngAfterViewInit() {
    const { Swiper } = await import('swiper');
    const { Autoplay, Pagination, EffectFade } = await import('swiper/modules');

    new Swiper('.hero-swiper', {
      modules: [Autoplay, Pagination, EffectFade],
      effect: 'fade',
      fadeEffect: { crossFade: true },
      loop: true,
      speed: 1200,
      autoplay: {
        delay: 4500,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
    });
  }
}
