import { z } from "zod";
import type { NormalizedProp, Sport } from "../types/prop.js";
import { buildHints } from "./buildStatPack.js";
import { normalizeMatchup, normalizeWhitespace } from "../utils/matchup.js";

const AnyRecord = z.record(z.any());

function pickString(row: Record<string, unknown>, candidates: string[]): string | undefined {
  for (const candidate of candidates) {
    const key = Object.keys(row).find((k) => k.toLowerCase() === candidate.toLowerCase());
    const value = key ? row[key] : undefined;
    if (typeof value === "string" && value.trim()) return value.trim();
    if (typeof value === "number") return String(value);
  }
  return undefined;
}

function pickNumber(row: Record<string, unknown>, candidates: string[]): number | null {
  const raw = pickString(row, candidates);
  if (!raw) return null;
  const parsed = Number(String(raw).replace(/[^0-9.-]/g, ""));
  return Number.isFinite(parsed) ? parsed : null;
}

function inferSport(row: Record<string, unknown>): Sport {
  const joined = JSON.stringify(row).toLowerCase();
  if (["shots on goal", "saves", "blocked shots", "nhl"].some((x) => joined.includes(x))) return "nhl";
  if (["points", "rebounds", "assists", "pra", "nba"].some((x) => joined.includes(x))) return "nba";
  return "unknown";
}

function inferOpponent(matchup?: string, team?: string): string | undefined {
  if (!matchup || !team) return undefined;
  const upperTeam = team.toUpperCase();
  const normalized = matchup.toUpperCase();
  if (normalized.includes("@")) {
    const [away, home] = normalized.split("@").map((s) => s.trim());
    if (away === upperTeam) return home;
    if (home === upperTeam) return away;
  }
  if (normalized.includes("VS")) {
    const [a, b] = normalized.split("VS").map((s) => s.trim());
    if (a === upperTeam) return b;
    if (b === upperTeam) return a;
  }
  return undefined;
}

export function normalizeProps(rows: unknown[]): NormalizedProp[] {
  return rows
    .map((row, index) => {
      const parsed = AnyRecord.safeParse(row);
      if (!parsed.success) return null;
      const record = parsed.data as Record<string, unknown>;

      const player = pickString(record, ["player", "name", "athlete"]);
      const market = pickString(record, ["market", "stat", "stat type", "prop", "category"]);
      const line = pickNumber(record, ["line", "value"]);
      const team = pickString(record, ["team", "player team"]);
      const rawMatchup = pickString(record, ["matchup", "game", "opp", "opponent", "teams"]);
      const matchup = normalizeMatchup(rawMatchup);
      const gameTime = pickString(record, ["game time", "start time", "date", "datetime"]);
      const sport = inferSport(record);
      const opponent = pickString(record, ["opponent"]) || inferOpponent(matchup, team);

      if (!player || !market) return null;

      const prop: NormalizedProp = {
        id: `${index + 1}-${player}-${market}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        sport,
        player: normalizeWhitespace(player),
        market: normalizeWhitespace(market),
        line,
        team: team ? normalizeWhitespace(team).toUpperCase() : undefined,
        opponent: opponent ? normalizeWhitespace(opponent).toUpperCase() : undefined,
        matchup,
        gameTime,
        sourceRow: index + 2,
        raw: record,
        hints: [],
      };

      prop.hints = buildHints(prop);
      return prop;
    })
    .filter((prop): prop is NormalizedProp => Boolean(prop));
}
