// ============================================================================
// Security — confianza y cifrado
// ============================================================================

import { raw } from "@deijose/nix-js-kit/content";
import type { NixTemplate } from "@deijose/nix-js";

export function Security(): NixTemplate {
  return raw(`
  <section class="security" id="seguridad">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-label">Seguridad</div>
        <h2>Protegemos a tu manada y sus datos</h2>
        <p>Tu información, la ubicación de tus pilotos y las historias de tu club están en buenas manos.</p>
      </div>
      <div class="security-grid">
        <div class="security-card reveal">
          <div class="security-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
            </svg>
          </div>
          <h3>Información cifrada</h3>
          <p>La ubicación, los datos médicos y las contraseñas de tu club viajan y se guardan protegidos con los más altos estándares.</p>
        </div>
        <div class="security-card reveal reveal-delay-1">
          <div class="security-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </div>
          <h3>Privacidad por club</h3>
          <p>Los datos de tu club son solo de tu club. Miembros, rutas y emergencias: ningún otro club puede verlos.</p>
        </div>
        <div class="security-card reveal reveal-delay-2">
          <div class="security-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <path d="M14 2v6h6"/>
              <path d="M16 13H8"/>
              <path d="M16 17H8"/>
              <path d="M10 9H8"/>
            </svg>
          </div>
          <h3>Facturación legal</h3>
          <p>Recibes tu factura electrónica válida ante la DIAN automáticamente después de cada pago.</p>
        </div>
        <div class="security-card reveal reveal-delay-3">
          <div class="security-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
              <path d="m9 12 2 2 4-4"/>
            </svg>
          </div>
          <h3>Tu historia, a salvo</h3>
          <p>Copias de seguridad todos los días. Las rodadas, los kilómetros y el legado de tu club nunca se pierden.</p>
        </div>
      </div>
    </div>
  </section>
  `);
}