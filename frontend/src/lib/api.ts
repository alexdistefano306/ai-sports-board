export interface NormalizedProp {
  id: string;
  sport: string;
  player: string;
  market: string;
  line: number | null;
  team?: string;
  opponent?: string;
  matchup?: string;
  gameTime?: string;
  sourceRow: number;
  hints: string[];
}

export interface GameGroup {
  id: string;
  matchup: string;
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

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";

export async function ingestGoogleSheet(url: string): Promise<BoardResponse> {
  const response = await fetch(`${API_BASE_URL}/api/ingest/google-sheet`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: "Request failed." }));
    throw new Error(error.error || "Failed to ingest Google Sheet.");
  }

  return response.json();
}

export async function ingestFile(file: File): Promise<BoardResponse> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}/api/ingest/file`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: "Request failed." }));
    throw new Error(error.error || "Failed to ingest file.");
  }

  return response.json();
}
