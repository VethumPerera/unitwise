const STORAGE_KEY = "unitwise:units";
export const DEFAULT_UNITS = 56;
const MAX_UNITS = 9999;

/** Turns a raw string into whole units, or null when it is missing or invalid. */
export function parseUnits(value: string | null | undefined): number | null {
  if (value == null || value.trim() === "") return null;
  const n = Number(value);
  if (!Number.isFinite(n) || n < 0) return null;
  return Math.min(MAX_UNITS, Math.round(n));
}

/** Picks the starting units: the ?u= link first, then the saved value, then the default. */
export function pickInitialUnits(search: string, stored: string | null): number {
  return parseUnits(new URLSearchParams(search).get("u")) ?? parseUnits(stored) ?? DEFAULT_UNITS;
}

/** Returns the query string with u set to the given units. Other params are kept. */
export function withUnits(search: string, units: number): string {
  const params = new URLSearchParams(search);
  params.set("u", String(units));
  return `?${params.toString()}`;
}

export function loadStoredUnits(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function saveUnits(units: number): void {
  try {
    localStorage.setItem(STORAGE_KEY, String(units));
  } catch {
    // Storage can be blocked (private mode). The app still works without it.
  }
}
