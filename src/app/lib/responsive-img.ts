// ============================================================================
// Responsive <img> helper — thin wrapper around the kit's `image()` helper.
//
// The kit's `image()` (from @deijose/nix-js-kit) returns a NixTemplate that:
//   - registers the image for the build-time two-pass sharp pipeline
//     (consumeImageRegistry → processImageBatch → manifest),
//   - emits a <picture> with <source> per format (webp/avif) and hashed
//     variant URLs when a manifest is active (second build pass / SSR),
//   - falls back to a plain <img> (no srcset) when no manifest is set.
//
// The landing's components use `raw()` with string interpolation, so this
// wrapper extracts the server-rendered HTML string from the NixTemplate via
// the NIX_RENDER_PROTOCOL and returns it for direct interpolation. Calling
// `image()` still has the side effect of registering the image for the
// build pipeline, which is the whole point of migrating off the manual
// scripts/optimize-images.ts approach.
// ============================================================================

import { NIX_RENDER_PROTOCOL } from "@deijose/nix-js";
import { image, type ImageOptions } from "@deijose/nix-js-kit";

export type ResponsiveImgOptions = ImageOptions;

export function responsiveImg(opts: ResponsiveImgOptions): string {
  const tpl = image(opts);
  const protocol = (tpl as unknown as {
    readonly [k: typeof NIX_RENDER_PROTOCOL]: {
      renderServer: () => string | Promise<string>;
    };
  })[NIX_RENDER_PROTOCOL];

  const html = protocol?.renderServer();
  if (typeof html !== "string") {
    throw new Error(
      "[responsive-img] image() did not return a synchronous server string. " +
      "Expected the kit's image() NIX_RENDER_PROTOCOL.renderServer to be sync.",
    );
  }
  return html;
}
