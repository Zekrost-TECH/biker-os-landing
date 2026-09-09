// ============================================================================
// ScrollProgress island — barra de progreso de lectura arriba de la página
// ============================================================================

import { html, effect } from "@elurjs/core";

function ScrollProgress() {
  effect(() => {
    const bar = document.getElementById("scrollProgress");
    if (!bar) return;

    const onScroll = () => {
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      bar.style.width = `${progress}%`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  });

  return html``;
}

export default ScrollProgress;
