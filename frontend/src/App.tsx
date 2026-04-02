import { useMemo, useState } from "react";
import { BoardUpload } from "./components/BoardUpload";
import { GameList } from "./components/GameList";
import { PropCard } from "./components/PropCard";
import type { BoardResponse, GameGroup } from "./lib/api";

export default function App() {
  const [board, setBoard] = useState<BoardResponse | null>(null);
  const [selectedGame, setSelectedGame] = useState<GameGroup | null>(null);
  const [sportFilter, setSportFilter] = useState<string>("all");

  const visibleProps = useMemo(() => {
    if (!selectedGame) return [];
    return selectedGame.props.filter((prop) => sportFilter === "all" || prop.sport === sportFilter);
  }, [selectedGame, sportFilter]);

  function handleLoaded(data: BoardResponse) {
    setBoard(data);
    setSelectedGame(data.games[0] ?? null);
  }

  return (
    <div style={styles.app}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Prop Intel</h1>
        <p style={styles.heroText}>Upload a board, group props by game, and build cleaner analysis packets for deeper Kyle-style review.</p>
      </div>

      <BoardUpload onLoaded={handleLoaded} />

      {board ? (
        <div style={styles.layout}>
          <GameList board={board} activeGameId={selectedGame?.id ?? null} onSelectGame={setSelectedGame} />
          <main style={styles.main}>
            <div style={styles.toolbar}>
              <div>
                <h2 style={{ margin: 0 }}>{selectedGame?.matchup ?? "Board"}</h2>
                <p style={styles.toolbarText}>Board ingested at {new Date(board.ingestedAt).toLocaleString()}</p>
              </div>
              <select value={sportFilter} onChange={(e) => setSportFilter(e.target.value)} style={styles.select}>
                <option value="all">All sports</option>
                <option value="nba">NBA</option>
                <option value="nhl">NHL</option>
                <option value="unknown">Unknown</option>
              </select>
            </div>

            <div style={styles.grid}>
              {visibleProps.map((prop) => (
                <PropCard key={prop.id} prop={prop} />
              ))}
            </div>
          </main>
        </div>
      ) : null}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  app: {
    minHeight: "100vh",
    background: "#f3f4f6",
    color: "#111827",
    padding: 24,
    fontFamily: "Inter, system-ui, sans-serif",
  },
  hero: { marginBottom: 20 },
  heroTitle: { marginBottom: 8 },
  heroText: { marginTop: 0, color: "#4b5563", maxWidth: 780 },
  layout: { display: "flex", gap: 20, alignItems: "flex-start", marginTop: 20 },
  main: { flex: 1 },
  toolbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
    flexWrap: "wrap",
  },
  toolbarText: { marginTop: 4, color: "#6b7280" },
  select: { padding: "10px 12px", borderRadius: 10, border: "1px solid #d1d5db" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 16 },
};
