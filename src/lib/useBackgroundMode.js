import { useSyncExternalStore } from "react";

// Shared background mode so the navbar, canvas, and page content all agree.
let mode = "off";
const listeners = new Set();

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setBackgroundMode(next) {
  if (next === mode) return;
  mode = next;
  listeners.forEach((listener) => listener());
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("bgmodechange", { detail: { mode: next } })
    );
  }
}

export function useBackgroundMode() {
  return useSyncExternalStore(
    subscribe,
    () => mode,
    () => "off"
  );
}
