import { useSyncExternalStore } from "react";

export type Mode = "light" | "dark" | "system";
export type Theme = "light" | "dark";
export type Accent = "violet" | "blue" | "emerald" | "rose" | "amber";

export const ACCENTS: { id: Accent; name: string; swatch: Record<Theme, string> }[] = [
  { id: "violet", name: "Royal Violet", swatch: { dark: "#8b7cf6", light: "#6d4fe0" } },
  { id: "blue", name: "Electric Blue", swatch: { dark: "#4c9aff", light: "#1f64e0" } },
  { id: "emerald", name: "Emerald", swatch: { dark: "#34d399", light: "#047857" } },
  { id: "rose", name: "Rose", swatch: { dark: "#fb7185", light: "#be123c" } },
  { id: "amber", name: "Amber", swatch: { dark: "#fbbf24", light: "#cc6f05" } },
];

const K = { mode: "louisdev-theme", accent: "louisdev-accent", contrast: "louisdev-contrast" } as const;
const BG = { light: "#f7f6f3", dark: "#0e0e10" } as const;

export type Prefs = { mode: Mode; theme: Theme; accent: Accent; highContrast: boolean };

const mq = () => window.matchMedia("(prefers-color-scheme: light)");
const read = (k: string) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const write = (k: string, v: string | null) => {
  try {
    v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v);
  } catch {
    /* storage unavailable: the choice still applies for this visit */
  }
};

function load(): Prefs {
  const m = read(K.mode);
  const mode: Mode = m === "light" || m === "dark" ? m : "system";
  const a = read(K.accent) as Accent | null;
  const accent = ACCENTS.some((x) => x.id === a) ? (a as Accent) : "violet";
  return { mode, theme: mode === "system" ? (mq().matches ? "light" : "dark") : mode, accent, highContrast: read(K.contrast) === "high" };
}

let state: Prefs = load();
const listeners = new Set<() => void>();

function paint(animate: boolean) {
  const root = document.documentElement;
  if (animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.add("theme-switching");
    window.setTimeout(() => root.classList.remove("theme-switching"), 420);
  }
  root.setAttribute("data-theme", state.theme);
  root.setAttribute("data-accent", state.accent);
  state.highContrast ? root.setAttribute("data-contrast", "high") : root.removeAttribute("data-contrast");
  root.style.colorScheme = state.theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", BG[state.theme]);
}

function commit(next: Prefs, animate = true) {
  state = next;
  paint(animate);
  listeners.forEach((l) => l());
}

export function setMode(mode: Mode) {
  write(K.mode, mode === "system" ? null : mode);
  commit({ ...state, mode, theme: mode === "system" ? (mq().matches ? "light" : "dark") : mode });
}
export function setAccent(accent: Accent) {
  write(K.accent, accent);
  commit({ ...state, accent });
}
export function setHighContrast(on: boolean) {
  write(K.contrast, on ? "high" : null);
  commit({ ...state, highContrast: on });
}

if (typeof window !== "undefined") {
  paint(false);
  // Follow the OS only while the visitor hasn't picked light or dark.
  mq().addEventListener("change", () => state.mode === "system" && commit(load()));
  // Keep other open tabs in sync.
  window.addEventListener("storage", (e) => e.key?.startsWith("louisdev-") && commit(load()));
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
export const usePrefs = () => useSyncExternalStore(subscribe, () => state, () => state);
