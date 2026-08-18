// ============================================================================
// Marquee — cinta infinita de características
// ============================================================================

import { raw } from "@deijose/nix-js-kit/content";
import type { NixTemplate } from "@deijose/nix-js";
import { marqueeItems } from "../_data/marquee";

export function Marquee(): NixTemplate {
  const items = marqueeItems.map((item) => `<div class="marquee-item">${item.icon} ${item.label}</div>`).join("");
  return raw(`
  <div class="marquee">
    <div class="marquee-track">
      ${items}
      ${items}
    </div>
  </div>
  `);
}