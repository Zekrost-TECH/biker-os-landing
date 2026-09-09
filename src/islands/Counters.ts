// ============================================================================
// Counters island — contadores animados (Rodadas, Km, SOS, días)
// ============================================================================

import { html, effect } from "@elurjs/core";

function Counters() {
  effect(() => {
    const counters = Array.from(document.querySelectorAll("[data-count]"));
    if (counters.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target as HTMLElement;
          const count = parseInt(target.dataset.count ?? "0", 10);
          const suffix = target.dataset.suffix || "";
          const duration = 2000;
          const startTime = performance.now();

          const updateCount = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor((count - 0) * easeOutQuart);
            target.textContent = (count >= 1000 ? current.toLocaleString("es-CO") : String(current)) + suffix;
            if (progress < 1) {
              requestAnimationFrame(updateCount);
            }
          };

          requestAnimationFrame(updateCount);
          observer.unobserve(target);
        });
      },
      { threshold: 0.5 },
    );

    counters.forEach((counter) => observer.observe(counter));

    return () => observer.disconnect();
  });

  return html``;
}

export default Counters;
