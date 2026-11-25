import dimsJson from "./img-dims.json";

const dims = dimsJson as unknown as Record<string, readonly [number, number]>;

/** Intrinsic width/height for a /images/* URL, or undefined when unknown. */
export function imgDims(src: string): { width: number; height: number } | undefined {
  const d = dims[src];
  return d ? { width: d[0], height: d[1] } : undefined;
}
