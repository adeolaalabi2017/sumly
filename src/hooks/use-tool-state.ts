"use client";

import { useState, useEffect, useLayoutEffect, useCallback, useRef } from "react";
import { recordRecentCalculation } from "@/lib/tool-history";

// Parse share-link query params over the defaults; null when the URL carries none
function readUrlState<T extends Record<string, string | number | boolean>>(defaults: T): T | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const initial: Record<string, string | number | boolean> = { ...defaults };
    let hasCustom = false;

    Object.keys(defaults).forEach((key) => {
      if (params.has(key)) {
        const raw = params.get(key);
        if (raw !== null) {
          const defaultVal = defaults[key];
          if (typeof defaultVal === "number") {
            const numVal = Number(raw);
            if (!isNaN(numVal)) {
              initial[key] = numVal;
              hasCustom = true;
            }
          } else if (typeof defaultVal === "boolean") {
            initial[key] = raw === "true" || raw === "1";
            hasCustom = true;
          } else {
            initial[key] = raw;
            hasCustom = true;
          }
        }
      }
    });

    return hasCustom ? (initial as T) : null;
  } catch {
    return null;
  }
}

function buildUrlFromState<T extends Record<string, string | number | boolean>>(
  state: T,
  defaults: T
): string {
  const params = new URLSearchParams();
  Object.entries(state).forEach(([k, v]) => {
    if (v !== defaults[k] && v !== undefined && v !== "") {
      params.set(k, String(v));
    }
  });
  const query = params.toString();
  return query ? `${window.location.pathname}?${query}` : window.location.pathname;
}

export const FLUSH_TOOL_STATE_EVENT = "sumly:flush-tool-state";

export function useToolState<T extends Record<string, string | number | boolean>>(
  defaults: T
): [
  state: T,
  setState: (updates: Partial<T> | ((prev: T) => T)) => void,
  resetState: () => void,
  getShareUrl: () => string
] {
  // Start from defaults so the first client render matches the prerendered HTML
  const [state, setStateInternal] = useState<T>(defaults);

  // Only visitor edits write to the URL, not defaults or share-link params on load.
  const editedRef = useRef(false);
  const defaultsRef = useRef(defaults);
  const stateRef = useRef(state);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    defaultsRef.current = defaults;
  }, [defaults]);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  // Apply share-link params after hydration but before paint, so defaults never flash
  useLayoutEffect(() => {
    const fromUrl = readUrlState(defaultsRef.current);
    // URL is only readable after hydration
    if (fromUrl) {
      stateRef.current = fromUrl;
      setStateInternal(fromUrl);
    }
    // Defaults are usually inline literals; read the URL once on mount
  }, []);

  const flushUrl = useCallback(() => {
    if (!editedRef.current || typeof window === "undefined") return;
    clearTimeout(timerRef.current);
    const newUrl = buildUrlFromState(stateRef.current, defaultsRef.current);
    window.history.replaceState(null, "", newUrl);
    if (newUrl.includes("?")) {
      recordRecentCalculation(newUrl);
    }
  }, []);

  // Debounced URL state update
  useEffect(() => {
    if (!editedRef.current) return;
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(flushUrl, 300);
    return () => clearTimeout(timerRef.current);
  }, [state, flushUrl]);

  // Flush pending URL updates immediately when a share menu or link copy triggers
  useEffect(() => {
    window.addEventListener(FLUSH_TOOL_STATE_EVENT, flushUrl);
    return () => window.removeEventListener(FLUSH_TOOL_STATE_EVENT, flushUrl);
  }, [flushUrl]);

  const setState = useCallback((updates: Partial<T> | ((prev: T) => T)) => {
    editedRef.current = true;
    setStateInternal((prev) => {
      const next = typeof updates === "function" ? updates(prev) : { ...prev, ...updates };
      stateRef.current = next;
      return next;
    });
  }, []);

  // Reset to default parameters
  const resetState = useCallback(() => {
    editedRef.current = false;
    clearTimeout(timerRef.current);
    stateRef.current = defaultsRef.current;
    setStateInternal(defaultsRef.current);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);

  // Get current permalink, reflecting any un-flushed edits
  const getShareUrl = useCallback(() => {
    if (typeof window === "undefined") return "";
    if (editedRef.current) {
      return `${window.location.origin}${buildUrlFromState(stateRef.current, defaultsRef.current)}`;
    }
    return window.location.href;
  }, []);

  return [state, setState, resetState, getShareUrl];
}
