// ============================================================================
// Features — grid de funcionalidades + tarjeta grande "funciona sin internet"
// ============================================================================

import { html, type NixTemplate } from "@deijose/nix-js";
import { raw } from "@deijose/nix-js-kit/content";
import { featureCards, largeFeature } from "../_data/features";
import { responsiveImg } from "../lib/responsive-img";

const checkIcon =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

export function Features(): NixTemplate {
  const loginShot = responsiveImg({
    src: "/images/screenshots/login.webp",
    alt: "App BikerOS funcionando offline",
    width: 343,
    height: 762,
    widths: [343, 480, 640, 686, 800],
    sizes: "(max-width: 768px) 90vw, (max-width: 1024px) 280px, 280px",
  });

  const cards = featureCards.map((feature, index) => {
    const delay = index % 4;
    const cardClass = `feature-card reveal${delay ? ` reveal-delay-${delay}` : ""}`;
    const iconClass = `feature-icon${feature.iconClass ? ` ${feature.iconClass}` : ""}`;
    return html`
      <div class="${cardClass}">
        <div class="${iconClass}">${raw(feature.icon)}</div>
        <h3>${feature.title}</h3>
        <p>${feature.description}</p>
      </div>
    `;
  });

  const largeList = largeFeature.listItems.map(
    (item) => html`<li>${raw(checkIcon)} ${item}</li>`,
  );

  return html`
  <section class="features" id="funcionalidades">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-label">Funcionalidades</div>
        <h2>Todo lo que tu club necesita para rodar seguro y profesional</h2>
        <p>Desde la app móvil para pilotos hasta el panel web para administradores. BikerOS conecta a toda la manada en un solo lugar.</p>
      </div>
      <div class="features-grid">
        ${cards}
        <div class="feature-card large reveal reveal-delay-3">
          <div class="feature-content">
            <div class="feature-icon">${raw(largeFeature.icon)}</div>
            <h3>${largeFeature.title}</h3>
            <p>${largeFeature.description}</p>
            <ul class="showcase-list">
              ${largeList}
            </ul>
          </div>
          <div class="feature-visual">
            ${loginShot}
          </div>
        </div>
      </div>
    </div>
  </section>
  `;
}
