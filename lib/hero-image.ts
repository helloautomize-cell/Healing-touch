// Static LCP hero stills (scripts/process-images.mjs → public/images/hero/).
// Served as plain <img> + manual preload to skip the image optimizer's
// cold-variant latency on the LCP path. Widths must match HERO_WIDTHS there.
export const HERO_SRC = "/images/hero/corridor-1080.avif";
export const HERO_SRCSET =
  "/images/hero/corridor-640.avif 640w, /images/hero/corridor-768.avif 768w, " +
  "/images/hero/corridor-1080.avif 1080w, /images/hero/corridor-1600.avif 1600w";
export const HERO_SIZES = "(min-width: 900px) 55vw, 100vw";
