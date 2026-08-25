// ============================================================================
// Pricing — planes generados desde src/data/pricing.ts
// El toggle mensual/anual lo cablea el island `Pricing`
// ============================================================================

import { html, type NixTemplate } from "@deijose/nix-js";
import { island } from "@deijose/nix-js-kit";
import { raw } from "@deijose/nix-js-kit/content";
import PricingIsland from "../../islands/Pricing";
import { checkIcon, xIcon, pricingPlans } from "../_data/pricing";
import { site } from "../_data/site";

export function Pricing(): NixTemplate {
  const cards = pricingPlans.map((plan) => {
    const cardClass = `pricing-card${plan.popular ? " popular" : ""} reveal${plan.delay ? ` reveal-delay-${plan.delay}` : ""}`;
    const features = plan.features.map(
      (feature) => html`<li class="${feature.available ? "" : "unavailable"}">${feature.available ? raw(checkIcon) : raw(xIcon)} ${feature.text}</li>`,
    );

    const price = plan.customPrice
      ? html`<span class="custom">${plan.customPrice}</span>`
      : html`<span class="amount" data-monthly="${plan.monthly}" data-annual="${plan.annual}">$${plan.monthly}</span>`;

    const cta = plan.selfService
      ? html`<a href="/crear-club" class="${plan.ctaClass}" data-cta-signup>${plan.cta}</a>`
      : html`<a href="${site.whatsappUrl}" class="${plan.ctaClass}" data-cta-whatsapp target="_blank" rel="noopener">${plan.cta}</a>`;

    return html`
      <div class="${cardClass}">
        ${plan.popular ? html`<span class="popular-badge">Más popular</span>` : null}
        <h3>${plan.name}</h3>
        <p class="description">${plan.description}</p>
        <div class="pricing-price">
          ${price}
          ${plan.period ? html`<span class="period">${plan.period}</span>` : null}
        </div>
        <ul class="pricing-features">
          ${features}
        </ul>
        ${cta}
      </div>
    `;
  });

  return html`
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
    ${island("Pricing", PricingIsland, {}, "visible", { ssr: false })}
  </section>
  `;
}
