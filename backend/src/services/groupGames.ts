import type { GameGroup, NormalizedProp } from "../types/prop.js";
import { buildGameId } from "../utils/matchup.js";

function fallbackMatchup(prop: NormalizedProp): string {
  if (prop.matchup) return prop.matchup;
  if (prop.team && prop.opponent) return `${prop.team} VS ${prop.opponent}`;
  if (prop.team) return `${prop.team} BOARD CLUSTER`;
  return "UNKNOWN BOARD CLUSTER";
}

export function groupGames(props: NormalizedProp[]): GameGroup[] {
  const groups: GameGroup[] = [];
  let current: GameGroup | null = null;

  for (const prop of props) {
    const matchup = fallbackMatchup(prop);
    if (!current || current.matchup !== matchup) {
      current = {
        id: buildGameId(matchup),
        matchup,
        props: [],
      };
      groups.push(current);
    }
    current.props.push(prop);
  }

  return groups;
}
