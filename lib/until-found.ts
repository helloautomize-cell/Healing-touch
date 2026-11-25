"use client";

import { useEffect, type RefObject } from "react";

/**
 * Keeps hidden variant panels crawlable AND openable.
 *
 * Panels are plain elements rendered with `hidden` when inactive, so every
 * variant's text is in the server HTML. React emits `hidden=""` on the server;
 * after mount this effect rewrites the attribute to `hidden="until-found"` so
 * the browser's find-in-page and scroll-to-text can auto-open the panel.
 * When that happens the `beforematch` event fires and `pick(key)` runs, so the
 * component selects the revealed variant instead of showing two.
 *
 * Usage: panels carry `data-uf="<key>"` and `hidden={key !== active}`.
 */
export function useUntilFound(rootRef: RefObject<HTMLElement | null>, pick: (key: string) => void) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.querySelectorAll<HTMLElement>("[data-uf][hidden]").forEach((p) => {
      p.setAttribute("hidden", "until-found");
    });
    const onMatch = (e: Event) => {
      const k = (e.target as HTMLElement).closest?.("[data-uf]")?.getAttribute("data-uf");
      if (k) pick(k);
    };
    root.addEventListener("beforematch", onMatch, true);
    return () => root.removeEventListener("beforematch", onMatch, true);
  });
}
