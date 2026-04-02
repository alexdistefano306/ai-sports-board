export type Sport = "nba" | "nhl" | "unknown";

export interface NormalizedProp {
  id: string;
  sport: Sport;
  player: string;
  market: string;
  line: number | null;
  team?: string;
  opponent?: string;
  matchup?: string;
  gameTime?: string;
  sourceRow: number;
  raw: Record<string, unknown>;
  hints: string[];
}

export interface GameGroup {
  id: string;
  matchup: string;
  teamA?: string;
  teamB?: string;
  props: NormalizedProp[];
}

export interface BoardResponse {
  boardId: string;
  ingestedAt: string;
  games: GameGroup[];
  summary: {
    games: number;
    props: number;
    players: number;
  };
}
