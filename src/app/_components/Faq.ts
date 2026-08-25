// ============================================================================
// Faq — acordeón estático; el comportamiento lo cablea el island `Faq`
// ============================================================================

import { html, type NixTemplate } from "@deijose/nix-js";
import { island } from "@deijose/nix-js-kit";
import FaqIsland from "../../islands/Faq";
import { faqItems } from "../_data/faq";

export function Faq(): NixTemplate {
  const items = faqItems.map((item, index) => {
    const delay = index % 4;
    const itemClass = `faq-item reveal${delay ? ` reveal-delay-${delay}` : ""}`;
    const questionId = `faq-question-${index}`;
    const answerId = `faq-answer-${index}`;
    return html`
      <div class="${itemClass}">
        <button
          class="faq-question"
          id="${questionId}"
          aria-expanded="false"
          aria-controls="${answerId}"
        >
          ${item.question}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m6 9 6 6 6-6"/>
          </svg>
        </button>
        <div class="faq-answer" id="${answerId}" role="region" aria-labelledby="${questionId}">
          <p>${item.answer}</p>
        </div>
      </div>
    `;
  });

  return html`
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
    ${island("Faq", FaqIsland, {}, "visible", { ssr: false })}
  </section>
  `;
}
