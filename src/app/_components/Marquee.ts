// ============================================================================
// Marquee — cinta infinita de características
// ============================================================================

import { html, type ElurTemplate } from "@elurjs/core";
import { raw } from "@elurjs/kit/content";
import { marqueeItems } from "../_data/marquee";

export function Marquee(): ElurTemplate {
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
