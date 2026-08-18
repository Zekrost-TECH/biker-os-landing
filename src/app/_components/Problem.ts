// ============================================================================
// Problem — caos vs BikerOS
// ============================================================================

import { raw } from "@deijose/nix-js-kit/content";
import type { NixTemplate } from "@deijose/nix-js";

export function Problem(): NixTemplate {
  return raw(`
  <section class="problem" id="problema">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-label">El problema</div>
        <h2>¿Tu club sigue rodando en el caos?</h2>
        <p>Los grupos de WhatsApp, las hojas de Excel y las llamadas desesperadas no son una herramienta de gestión. Son una fuente de estrés para los líderes y un riesgo para la seguridad de la manada.</p>
      </div>
      <div class="problem-layout">
        <div class="problem-col chaos reveal">
          <h3>Así se organiza hoy</h3>
          <div class="problem-card">
            <div class="problem-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M17 18a5 5 0 0 0-10 0"/>
                <line x1="12" x2="12" y1="9" y2="2"/>
                <line x1="4.22" x2="5.64" y1="10.22" y2="11.64"/>
                <line x1="1" x2="3" y1="18" y2="18"/>
                <line x1="21" x2="23" y1="18" y2="18"/>
                <line x1="18.36" x2="19.78" y1="11.64" y2="10.22"/>
                <line x1="23" x2="1" y1="22" y2="22"/>
              </svg>
            </div>
            <div>
              <h4>Mensajes perdidos en WhatsApp</h4>
              <p>El punto de encuentro cambió 5 veces, pero solo 3 pilotos se enteraron. El resto llegó tarde o a otro lugar.</p>
            </div>
          </div>
          <div class="problem-card">
            <div class="problem-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div>
              <h4>"¿Dónde estás?" en cada rodada</h4>
              <p>Se pierden pilotos, no sabes quién va al frente y quién hace barredora. La comunicación se desintegra.</p>
            </div>
          </div>
          <div class="problem-card">
            <div class="problem-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/>
                <path d="M12 9v4"/>
                <path d="M12 17h.01"/>
              </svg>
            </div>
            <div>
              <h4>Emergencias sin protocolo</h4>
              <p>Un pinchazo, un accidente o un piloto descompuesto: nadie sabe quién está cerca, qué tipo de sangre es ni a quién llamar.</p>
            </div>
          </div>
        </div>
        <div class="problem-arrow reveal">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M5 12h14"/>
            <path d="m12 5 7 7-7 7"/>
          </svg>
        </div>
        <div class="problem-col solution reveal reveal-delay-1">
          <h3>Así se organiza con BikerOS</h3>
          <div class="problem-card solution">
            <div class="problem-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
                <line x1="16" x2="16" y1="2" y2="6"/>
                <line x1="8" x2="8" y1="2" y2="6"/>
                <line x1="3" x2="21" y1="10" y2="10"/>
              </svg>
            </div>
            <div>
              <h4>Rodadas con punto de encuentro claro</h4>
              <p>Crea eventos con fecha, hora, dificultad, RSVP y roles. Todos reciben recordatorios automáticos.</p>
            </div>
          </div>
          <div class="problem-card solution">
            <div class="problem-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            </div>
            <div>
              <h4>Radar de la manada en tiempo real</h4>
              <p>Ve dónde está cada piloto durante la rodada. Nunca más se pierde nadie ni queda atrás sin saberlo.</p>
            </div>
          </div>
          <div class="problem-card solution">
            <div class="problem-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
              </svg>
            </div>
            <div>
              <h4>SOS con ubicación y ficha médica</h4>
              <p>Un toque alerta a la manada con tu GPS, tipo de sangre, alergias y contacto de emergencia. Seguridad real.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  `);
}