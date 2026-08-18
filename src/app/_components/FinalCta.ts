// ============================================================================
// FinalCta — cierre
// ============================================================================

import { raw } from "@deijose/nix-js-kit/content";
import type { NixTemplate } from "@deijose/nix-js";

export function FinalCta(): NixTemplate {
  return raw(`
  <section class="final-cta">
    <div class="container">
      <div class="final-cta-content reveal">
        <h2>Tu manada te está esperando</h2>
        <p>Empieza gratis durante 21 días. Sin tarjeta de crédito. Sin complicaciones. Solo organización, seguridad y legado para tu club.</p>
        <a href="/crear-club" class="btn btn-lg btn-primary" data-cta-signup>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M19 8v6"/>
            <path d="M22 11h-6"/>
          </svg>
          <span>Crear mi club gratis</span>
        </a>
        <p class="final-cta-note">Tu club queda listo en menos de 2 minutos. Sin tarjeta.</p>
      </div>
    </div>
  </section>
  `);
}