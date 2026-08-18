// ============================================================================
// ScrollProgress island — barra de progreso de lectura arriba de la página
// ============================================================================

import { html } from "@deijose/nix-js";

function ScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return html``;

  const onScroll = () => {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    bar.style.width = `${progress}%`;
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  return html``;
}

export default ScrollProgress;