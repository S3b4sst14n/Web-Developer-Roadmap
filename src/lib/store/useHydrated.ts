"use client";

import { useEffect, useState } from "react";

/** Returns true once the client has mounted — guards localStorage-backed state. */
export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
