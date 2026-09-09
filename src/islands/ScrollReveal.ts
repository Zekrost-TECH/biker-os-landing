// ============================================================================
// ScrollReveal island — animaciones de aparición al hacer scroll
// ============================================================================

import { html, effect } from "@elurjs/core";

function ScrollReveal() {
  effect(() => {
    const elements = Array.from(document.querySelectorAll(".reveal"));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -50px 0px" },
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  });

  return html``;
}

export default ScrollReveal;
