export function normalizeWhitespace(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

export function normalizeMatchup(raw?: string): string | undefined {
  if (!raw) return undefined;
  const value = normalizeWhitespace(raw).toUpperCase();
  const cleaned = value
    .replace(/\bVS\.\b/g, "VS")
    .replace(/\bVERSUS\b/g, "VS")
    .replace(/\s+@\s+/g, " @ ")
    .replace(/\s+VS\s+/g, " VS ");
  return cleaned;
}

export function buildGameId(matchup?: string, fallback?: string): string {
  return (matchup || fallback || "unknown-game")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
