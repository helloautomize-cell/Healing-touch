import { DEV } from "@/lib/site-config";

/**
 * [CONFIRM] chip: shows in development, hidden in production, and fails
 * `npm run launch-check` if any reach production markup (kit Part 9).
 */
export function Confirm({ children }: { children?: React.ReactNode }) {
  if (!DEV) return null;
  return <span className="confirm">[CONFIRM{children ? `: ${children}` : ""}]</span>;
}
