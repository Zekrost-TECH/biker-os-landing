// ============================================================================
// Tilt island — parallax del teléfono del hero al mover el mouse
// ============================================================================

import { html, effect } from "@elurjs/core";

function Tilt() {
  effect(() => {
    const phone = document.getElementById("heroPhone") as HTMLElement | null;
    const visual = document.querySelector<HTMLElement>(".hero-visual");
    if (!phone || !visual || !window.matchMedia("(pointer: fine)").matches) return;

    const onMouseMove = (e: MouseEvent) => {
      const rect = visual.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      phone.style.transform = `perspective(1000px) rotateY(${-8 + x * 8}deg) rotateX(${4 - y * 6}deg)`;
    };

    const onMouseLeave = () => {
      phone.style.transform = "perspective(1000px) rotateY(-8deg) rotateX(4deg)";
    };

    visual.addEventListener("mousemove", onMouseMove);
    visual.addEventListener("mouseleave", onMouseLeave);

    return () => {
      visual.removeEventListener("mousemove", onMouseMove);
      visual.removeEventListener("mouseleave", onMouseLeave);
    };
  });

  return html``;
}

export default Tilt;
