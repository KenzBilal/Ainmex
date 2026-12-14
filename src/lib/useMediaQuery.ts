"use client";

import { useSyncExternalStore } from "react";

const DEFAULT_MOBILE_QUERY = "(max-width: 767px)";

/** Subscribes to a CSS media query safely without SSR hydration mismatch. */
export function useMediaQuery(query: string = DEFAULT_MOBILE_QUERY): boolean {
  return useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === "undefined") return () => {};
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onStoreChange);
      return () => mql.removeEventListener("change", onStoreChange);
    },
    () => (typeof window === "undefined" ? false : window.matchMedia(query).matches),
    () => false,
  );
}

export function useIsMobileViewport(): boolean {
  return useMediaQuery(DEFAULT_MOBILE_QUERY);
}
