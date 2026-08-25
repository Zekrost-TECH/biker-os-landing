// ============================================================================
// SvgDefs — gradientes SVG reutilizables
// ============================================================================

import { html, type NixTemplate } from "@deijose/nix-js";

export function SvgDefs(): NixTemplate {
  return html`
  <svg width="0" height="0" style="position: absolute;">
    <defs>
      <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#38BDF8" stop-opacity="0"/>
        <stop offset="50%" stop-color="#38BDF8" stop-opacity="1"/>
        <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
      </linearGradient>
    </defs>
  </svg>
  `;
}
