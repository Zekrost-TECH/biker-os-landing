// ============================================================================
// Faq — acordeón estático; el comportamiento lo cablea el island `Faq`
// ============================================================================

import { raw } from "@deijose/nix-js-kit/content";
import type { NixTemplate } from "@deijose/nix-js";
import { islandMarkerHtml } from "../lib/island-marker";
import { faqItems } from "../_data/faq";

export function Faq(): NixTemplate {
  const items = faqItems
    .map(
      (item, index) => `
      <div class="faq-item reveal${index % 4 ? ` reveal-delay-${index % 4}` : ""}">
        <button
          class="faq-question"
          id="faq-question-${index}"
          aria-expanded="false"
          aria-controls="faq-answer-${index}"
        >
          ${item.question}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m6 9 6 6 6-6"/>
          </svg>
        </button>
        <div class="faq-answer" id="faq-answer-${index}" role="region" aria-labelledby="faq-question-${index}">
          <p>${item.answer}</p>
        </div>
      </div>
    `,
    )
    .join("");

  return raw(`
  <section class="faq" id="faq">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-label">FAQ</div>
        <h2>Preguntas frecuentes</h2>
      </div>
      <div class="faq-list">
        ${items}
      </div>
    </div>
    ${islandMarkerHtml("Faq", {}, "idle")}
  </section>
  `);
}