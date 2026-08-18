// ============================================================================
// Tilt island — parallax del teléfono del hero al mover el mouse
// ============================================================================

import { html } from "@deijose/nix-js";

function Tilt() {
  const phone = document.getElementById("heroPhone") as HTMLElement | null;
  const visual = document.querySelector<HTMLElement>(".hero-visual");
  if (!phone || !visual || !window.matchMedia("(pointer: fine)").matches) return html``;

  visual.addEventListener("mousemove", (e) => {
    const rect = visual.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    phone.style.transform = `perspective(1000px) rotateY(${-8 + x * 8}deg) rotateX(${4 - y * 6}deg)`;
  });

  visual.addEventListener("mouseleave", () => {
    phone.style.transform = "perspective(1000px) rotateY(-8deg) rotateX(4deg)";
  });

  return html``;
}

export default Tilt;