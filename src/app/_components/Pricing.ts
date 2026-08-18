// ============================================================================
// Pricing — planes generados desde src/data/pricing.ts
// El toggle mensual/anual lo cablea el island `Pricing`
// ============================================================================

import { raw } from "@deijose/nix-js-kit/content";
import type { NixTemplate } from "@deijose/nix-js";
import { islandMarkerHtml } from "../lib/island-marker";
import { checkIcon, xIcon, pricingPlans } from "../_data/pricing";
import { site } from "../_data/site";

export function Pricing(): NixTemplate {
  const cards = pricingPlans
    .map((plan) => {
      const features = plan.features
        .map((feature) => {
          const icon = feature.available ? checkIcon : xIcon;
          return `<li class="${feature.available ? "" : "unavailable"}">${icon} ${feature.text}</li>`;
        })
        .join("");

      const price = plan.customPrice
        ? `<span class="custom">${plan.customPrice}</span>`
        : `<span class="amount" data-monthly="${plan.monthly}" data-annual="${plan.annual}">$${plan.monthly}</span>`;

      const cta = plan.selfService
        ? `<a href="/crear-club" class="${plan.ctaClass}" data-cta-signup>${plan.cta}</a>`
        : `<a href="${site.whatsappUrl}" class="${plan.ctaClass}" data-cta-whatsapp target="_blank" rel="noopener">${plan.cta}</a>`;

      return `
      <div class="pricing-card${plan.popular ? " popular" : ""} reveal${plan.delay ? ` reveal-delay-${plan.delay}` : ""}">
        ${plan.popular ? '<span class="popular-badge">Más popular</span>' : ""}
        <h3>${plan.name}</h3>
        <p class="description">${plan.description}</p>
        <div class="pricing-price">
          ${price}
          ${plan.period ? `<span class="period">${plan.period}</span>` : ""}
        </div>
        <ul class="pricing-features">
          ${features}
        </ul>
        ${cta}
      </div>
    `;
    })
    .join("");

  return raw(`
  <section class="pricing" id="precios">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-label">Planes</div>
        <h2>Precios transparentes para clubs de cualquier tamaño</h2>
        <p>Empieza gratis durante 21 días. Sin contratos de permanencia. Paga en pesos colombianos con Wompi.</p>
      </div>
      <div class="pricing-toggle reveal">
        <button class="active" id="monthlyBtn">Mensual</button>
        <button id="annualBtn">Anual</button>
        <span class="savings">Ahorra 2 meses</span>
      </div>
      <div class="pricing-grid" id="pricingGrid">
        ${cards}
      </div>
      <p class="pricing-note reveal">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 16v-4"/>
          <path d="M12 8h.01"/>
        </svg>
        Todos los planes incluyen 21 días de prueba gratis. Paga con tarjeta, Nequi o PSE y recibe factura electrónica válida ante la DIAN. Sin cláusulas de permanencia.
      </p>
    </div>
    ${islandMarkerHtml("Pricing", {}, "idle")}
  </section>
  `);
}