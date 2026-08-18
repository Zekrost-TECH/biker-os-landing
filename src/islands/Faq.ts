// ============================================================================
// Faq island — acordeón de preguntas frecuentes
// ============================================================================

import { html } from "@deijose/nix-js";

function Faq() {
  const items = Array.from(document.querySelectorAll<HTMLElement>(".faq-item"));
  if (items.length === 0) return html``;

  items.forEach((item) => {
    const question = item.querySelector<HTMLElement>(".faq-question");
    question?.addEventListener("click", () => {
      const isActive = item.classList.contains("active");
      items.forEach((i) => {
        i.classList.remove("active");
        i.querySelector(".faq-question")?.setAttribute("aria-expanded", "false");
      });
      if (!isActive) {
        item.classList.add("active");
        question.setAttribute("aria-expanded", "true");
      }
    });
  });

  return html``;
}

export default Faq;