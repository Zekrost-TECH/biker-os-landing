// ============================================================================
// Marcador de island seguro para SSG — emite el mismo marcado que island()
// sin tocar document.createElement (que no existe en Node/SSG)
// ============================================================================

import { raw } from "@deijose/nix-js-kit/content";

export function islandMarker(
  name: string,
  props: unknown = {},
  directive = "load",
  fallback = "",
) {
  return raw(islandMarkerHtml(name, props, directive, fallback));
}

/** Igual que `islandMarker` pero devuelve un string plano (para interpolarlo
 * dentro de templates `raw`). */
export function islandMarkerHtml(
  name: string,
  props: unknown = {},
  directive = "load",
  fallback = "",
) {
  const escaped = name
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const serialized = JSON.stringify(props ?? null)
    .replace(/</g, "\\u003c").replace(/'/g, "\\u0027");
  return `<div data-nix-js-island="${escaped}" data-directive="${directive}" data-props='${serialized}'>${fallback}</div>`;
}