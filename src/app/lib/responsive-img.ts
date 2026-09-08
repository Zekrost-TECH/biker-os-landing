// ============================================================================
// Responsive <img> helper — thin wrapper around the kit's `image()` helper.
//
// The kit's `image()` (from @elurjs/kit) returns a ElurTemplate that:
//   - registers the image for the build-time two-pass sharp pipeline
//     (consumeImageRegistry → processImageBatch → manifest),
//   - emits a <picture> with <source> per format (webp/avif) and hashed
//     variant URLs when a manifest is active (second build pass / SSR),
//   - falls back to a plain <img> (no srcset) when no manifest is set.
//
// Returns the ElurTemplate directly so it can be interpolated inside `html```
// (which renders ElurTemplates as HTML, unlike plain strings which are escaped).
// ============================================================================

import type { ElurTemplate } from "@elurjs/core";
import { image, type ImageOptions } from "@elurjs/kit";

export type ResponsiveImgOptions = ImageOptions;

export function responsiveImg(opts: ResponsiveImgOptions): ElurTemplate {
  return image(opts);
}
