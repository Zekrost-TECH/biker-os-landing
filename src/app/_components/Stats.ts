// ============================================================================
// Stats — contadores animados (los cablea el island `Counters`)
// ============================================================================

import { html, type NixTemplate } from "@deijose/nix-js";
import { island } from "@deijose/nix-js-kit";
import Counters from "../../islands/Counters";

export function Stats(): NixTemplate {
  return html`
  <section class="stats">
    <div class="container">
      <div class="stats-grid">
        <div class="stat-card reveal">
          <div class="stat-value" data-count="300">0</div>
          <div class="stat-label">Rodadas organizadas</div>
        </div>
        <div class="stat-card reveal reveal-delay-1">
          <div class="stat-value" data-count="64200" data-suffix="+">0</div>
          <div class="stat-label">Km recorridos</div>
        </div>
        <div class="stat-card reveal reveal-delay-2">
          <div class="stat-value" data-count="100" data-suffix="%">0</div>
          <div class="stat-label">Alertas SOS atendidas</div>
        </div>
        <div class="stat-card reveal reveal-delay-3">
          <div class="stat-value" data-count="21" data-suffix=" días">0</div>
          <div class="stat-label">De prueba gratis</div>
        </div>
      </div>
    </div>
    ${island("Counters", Counters, {}, "visible", { ssr: false })}
  </section>
  `;
}
