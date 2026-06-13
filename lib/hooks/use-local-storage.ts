"use client";

import { useSyncExternalStore, useCallback } from "react";

export function useLocalStorage<T>(key: string, fallback: T): [T, (updater: T | ((prev: T) => T)) => void] {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const handler = (e: StorageEvent) => {
        if (e.key === key) onStoreChange();
      };
      window.addEventListener("storage", handler);
      return () => window.removeEventListener("storage", handler);
    },
    [key]
  );

  const getSnapshot = useCallback(() => {
    return window.localStorage.getItem(key);
  }, [key]);

  const getServerSnapshot = useCallback(() => null, []);

  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const parsed: T = raw !== null ? (JSON.parse(raw) as T) : fallback;

  const setValue = useCallback(
    (updater: T | ((prev: T) => T)) => {
      const current = window.localStorage.getItem(key);
      const prev: T = current !== null ? (JSON.parse(current) as T) : fallback;
      const next = typeof updater === "function" ? (updater as (prev: T) => T)(prev) : updater;
      window.localStorage.setItem(key, JSON.stringify(next));
      window.dispatchEvent(new StorageEvent("storage", { key }));
    },
    [key, fallback]
  );

  return [parsed, setValue];
}
