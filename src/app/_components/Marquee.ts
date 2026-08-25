// ============================================================================
// Marquee — cinta infinita de características
// ============================================================================

import { html, type NixTemplate } from "@deijose/nix-js";
import { raw } from "@deijose/nix-js-kit/content";
import { marqueeItems } from "../_data/marquee";

export function Marquee(): NixTemplate {
  const items = marqueeItems.map((item) => html`<div class="marquee-item">${raw(item.icon)} ${item.label}</div>`);
  return html`
  <div class="marquee">
    <div class="marquee-track">
      ${items}
      ${items}
    </div>
  </div>
  `;
}
