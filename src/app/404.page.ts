// ============================================================================
// 404 — página de error (SSG, SSR y adaptadores)
// ============================================================================

import { html } from "@deijose/nix-js";
import type { PageMetadata } from "@deijose/nix-js-kit";

export const generateMetadata = (): PageMetadata => ({
  title: "404 — Te perdiste en la ruta | BikerOS",
  robots: "noindex, nofollow",
});

export default function NotFoundPage() {
  return html`
  <main class="notfound">
    <div class="container notfound-inner">
      <p class="notfound-code">404</p>
      <h1>Te perdiste en la ruta</h1>
      <p>La página que buscas no existe o fue movida. Vuelve al camino principal.</p>
      <a href="/" class="btn btn-primary btn-lg">Volver al inicio</a>
    </div>
  </main>
  `;
}