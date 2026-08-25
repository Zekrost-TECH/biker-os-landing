// ============================================================================
// Hero — sección principal con teléfono, tarjetas flotantes y CTAs
// El carrusel de capturas y el tilt los cablea el island `Carousel`/`Tilt`
// ============================================================================

import { html, type NixTemplate } from "@deijose/nix-js";
import { island } from "@deijose/nix-js-kit";
import Carousel from "../../islands/Carousel";
import Tilt from "../../islands/Tilt";
import { responsiveImg } from "../lib/responsive-img";

const signupCta = html`
  <a href="/crear-club" class="btn btn-lg btn-primary" data-cta-signup>
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M19 8v6"/>
      <path d="M22 11h-6"/>
    </svg>
    <span>Crear mi club gratis</span>
  </a>
`;

export function Hero(): NixTemplate {
  const shots = [
    responsiveImg({
      src: "/images/screenshots/home.webp",
      alt: "Dashboard de BikerOS",
      width: 343,
      height: 762,
      widths: [343, 480, 640, 686, 800],
      sizes: "(max-width: 768px) 220px, (max-width: 1024px) 260px, 280px",
      priority: true,
      class: "active",
    }),
    responsiveImg({
      src: "/images/screenshots/eventos.webp",
      alt: "Lista de rodadas",
      width: 343,
      height: 762,
      widths: [343, 480, 640, 686, 800],
      sizes: "(max-width: 768px) 220px, (max-width: 1024px) 260px, 280px",
    }),
    responsiveImg({
      src: "/images/screenshots/sos.webp",
      alt: "Emergencia SOS",
      width: 343,
      height: 762,
      widths: [343, 480, 640, 686, 800],
      sizes: "(max-width: 768px) 220px, (max-width: 1024px) 260px, 280px",
    }),
    responsiveImg({
      src: "/images/screenshots/perfil.webp",
      alt: "Perfil del piloto",
      width: 343,
      height: 762,
      widths: [343, 480, 640, 686, 800],
      sizes: "(max-width: 768px) 220px, (max-width: 1024px) 260px, 280px",
    }),
  ];

  return html`
  <section class="hero" id="inicio">
    <div class="route-line">
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M0 60 C 150 120, 300 0, 450 60 S 750 120, 900 60 S 1050 0, 1200 60" />
      </svg>
    </div>
    <div class="container hero-grid">
      <div class="hero-content">
        <div class="hero-badge">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>
            <path d="M2 12h20"/>
          </svg>
          Hecho en Colombia para motociclistas
        </div>
        <h1>
          El sistema operativo de tu
          <span class="highlight">club de motos</span>
        </h1>
        <p>
          Organiza rodadas, protege a tu manada con <strong>SOS en tiempo real</strong> y gestiona tu club como un profesional. Todo en una sola plataforma.
        </p>
        <div class="hero-ctas">
          ${signupCta}
          <a href="#precios" class="btn btn-lg btn-secondary">Ver planes</a>
        </div>
        <div class="hero-trust">
          <div class="hero-trust-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
            </svg>
            <span>21 días de prueba gratis</span>
          </div>
          <div class="hero-trust-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
            </svg>
            <span>Sin tarjeta de crédito</span>
          </div>
          <div class="hero-trust-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
            </svg>
            <span>Cancela cuando quieras</span>
          </div>
        </div>
      </div>
      <div class="hero-visual">
        <div class="float-card float-card-sos">
          <span class="card-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/>
              <path d="M12 9v4"/>
              <path d="M12 17h.01"/>
            </svg>
            SOS activado
          </span>
          <p>Ubicación enviada a la manada</p>
        </div>
        <div class="float-card float-card-track">
          <span class="card-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            GPS en vivo
          </span>
          <p>3 pilotos cerca de ti</p>
        </div>
        <div class="phone" id="heroPhone">
          <div class="phone-notch"></div>
          <div class="phone-screen">
            ${shots}
          </div>
        </div>
      </div>
    </div>
    ${island("Carousel", Carousel, {}, "load", { ssr: false })}
    ${island("Tilt", Tilt, {}, "load", { ssr: false })}
  </section>
  `;
}