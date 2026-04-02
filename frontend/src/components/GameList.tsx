import type { BoardResponse, GameGroup } from "../lib/api";

interface Props {
  board: BoardResponse;
  activeGameId: string | null;
  onSelectGame: (game: GameGroup) => void;
}

export function GameList({ board, activeGameId, onSelectGame }: Props) {
  return (
    <aside style={styles.sidebar}>
      <h3 style={styles.heading}>Games</h3>
      <p style={styles.meta}>{board.summary.games} games • {board.summary.props} props</p>
      <div style={styles.list}>
        {board.games.map((game) => {
          const active = activeGameId === game.id;
          return (
            <button
              key={game.id}
              onClick={() => onSelectGame(game)}
              style={{ ...styles.gameButton, ...(active ? styles.gameButtonActive : {}) }}
            >
              <strong>{game.matchup}</strong>
              <span>{game.props.length} props</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}

const styles: Record<string, React.CSSProperties> = {
  sidebar: {
    background: "#111827",
    color: "#f9fafb",
    borderRadius: 16,
    padding: 16,
    minWidth: 280,
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
  },
  heading: { marginTop: 0, marginBottom: 6 },
  meta: { marginTop: 0, color: "#9ca3af" },
  list: { display: "flex", flexDirection: "column", gap: 10 },
  gameButton: {
    textAlign: "left",
    border: "1px solid #374151",
    borderRadius: 12,
    background: "#0f172a",
    color: "#f9fafb",
    padding: 12,
    display: "flex",
    flexDirection: "column",
    gap: 4,
    cursor: "pointer",
  },
  gameButtonActive: {
    borderColor: "#60a5fa",
    background: "#172554",
  },
};
