// ============================================================================
// Carousel island — carrusel de capturas dentro del teléfono del hero
// ============================================================================

import { html } from "@deijose/nix-js";

function Carousel() {
  const images = Array.from(document.querySelectorAll<HTMLImageElement>(".hero-visual .phone-screen img"));
  if (images.length < 2) return html``;

  let current = 0;
  setInterval(() => {
    images[current].classList.remove("active");
    current = (current + 1) % images.length;
    images[current].classList.add("active");
  }, 3500);

  return html``;
}

export default Carousel;