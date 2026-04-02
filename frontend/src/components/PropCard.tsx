import type { NormalizedProp } from "../lib/api";

interface Props {
  prop: NormalizedProp;
}

export function PropCard({ prop }: Props) {
  return (
    <article style={styles.card}>
      <div style={styles.topRow}>
        <div>
          <h4 style={styles.title}>{prop.player}</h4>
          <p style={styles.meta}>{prop.market} • Line: {prop.line ?? "—"}</p>
        </div>
        <div style={styles.badge}>{prop.sport.toUpperCase()}</div>
      </div>

      <div style={styles.metaRow}>
        <span><strong>Matchup:</strong> {prop.matchup ?? `${prop.team ?? "?"} vs ${prop.opponent ?? "?"}`}</span>
        {prop.team ? <span><strong>Team:</strong> {prop.team}</span> : null}
      </div>

      <div>
        <strong>Analysis hints</strong>
        <ul style={styles.list}>
          {prop.hints.map((hint, idx) => <li key={idx}>{hint}</li>)}
        </ul>
      </div>

      <p style={styles.source}>Source row: {prop.sourceRow}</p>
    </article>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: "white",
    borderRadius: 16,
    padding: 18,
    boxShadow: "0 10px 20px rgba(15,23,42,0.08)",
    border: "1px solid #e5e7eb",
  },
  topRow: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 },
  title: { margin: 0 },
  meta: { margin: "4px 0 0", color: "#4b5563" },
  badge: {
    background: "#dbeafe",
    color: "#1d4ed8",
    padding: "4px 10px",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 700,
  },
  metaRow: { display: "flex", gap: 16, flexWrap: "wrap", marginTop: 12, color: "#374151", fontSize: 14 },
  list: { paddingLeft: 18, color: "#374151" },
  source: { marginBottom: 0, color: "#6b7280", fontSize: 12 },
};
