// Allow CSS custom properties (e.g. --d, --i, --dc) in style objects,
// which the illustration components use for staggered draw delays.
import "react";

declare module "react" {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
