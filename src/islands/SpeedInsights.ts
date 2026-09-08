// ============================================================================
// SpeedInsights island — inyecta @vercel/speed-insights
// ============================================================================

import { html } from "@elurjs/core";

function SpeedInsights() {
  import("@vercel/speed-insights").then((mod) => {
    mod.injectSpeedInsights();
  }).catch(() => {
    // No bloquea la página si el paquete no resuelve
  });

  return html``;
}

export default SpeedInsights;