"use client";

import { useSyncExternalStore } from "react";

const buildYear = new Date().getFullYear();
const subscribe = () => () => {};

/** The page is static, so the year is refreshed in the browser. */
export function CurrentYear() {
  return useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => buildYear);
}
