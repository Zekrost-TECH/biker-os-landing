// ============================================================================
// HowItWorks — 3 pasos
// ============================================================================

import { raw } from "@deijose/nix-js-kit/content";
import type { NixTemplate } from "@deijose/nix-js";

export function HowItWorks(): NixTemplate {
  return raw(`
  <section class="how" id="como-funciona">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-label">Cómo funciona</div>
        <h2>De WhatsApp caótico a club profesional en 3 pasos</h2>
      </div>
      <div class="how-grid">
        <div class="how-card reveal">
          <div class="how-number">1</div>
          <h3>Escríbenos por WhatsApp</h3>
          <p>Habla con nosotros y crea tu club en menos de 5 minutos. Te ayudamos con el onboarding personalizado.</p>
        </div>
        <div class="how-card reveal reveal-delay-1">
          <div class="how-number">2</div>
          <h3>Invita a tu manada</h3>
          <p>Comparte el link de invitación con tus pilotos. Ellos descargan la app y se unen automáticamente.</p>
        </div>
        <div class="how-card reveal reveal-delay-2">
          <div class="how-number">3</div>
          <h3>Rueda organizado y seguro</h3>
          <p>Crea tu primera rodada, activa el tracking GPS y ten el botón SOS a la mano. Así de simple.</p>
        </div>
      </div>
    </div>
  </section>
  `);
}