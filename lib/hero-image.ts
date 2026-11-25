// Static LCP hero stills (scripts/process-images.mjs → public/images/hero/).
// Served as plain <img> + manual preload to skip the image optimizer's
// cold-variant latency on the LCP path. WebP chosen over AVIF — roughly 3x
// faster decode on throttled mobile CPUs, worth more than ~7KB of bytes.
// Widths must match HERO_WIDTHS in the script.
export const HERO_SRC = "/images/hero/corridor-1080.webp";
export const HERO_SRCSET =
  "/images/hero/corridor-640.webp 640w, /images/hero/corridor-768.webp 768w, " +
  "/images/hero/corridor-1080.webp 1080w, /images/hero/corridor-1600.webp 1600w";
export const HERO_SIZES = "(min-width: 900px) 55vw, 100vw";
