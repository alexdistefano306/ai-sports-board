import { useState } from "react";
import { ingestFile, ingestGoogleSheet, type BoardResponse } from "../lib/api";

interface Props {
  onLoaded: (data: BoardResponse) => void;
}

export function BoardUpload({ onLoaded }: Props) {
  const [googleSheetUrl, setGoogleSheetUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGoogleSheet() {
    try {
      setLoading(true);
      setError(null);
      const data = await ingestGoogleSheet(googleSheetUrl);
      onLoaded(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load Google Sheet.");
    } finally {
      setLoading(false);
    }
  }

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setLoading(true);
      setError(null);
      const data = await ingestFile(file);
      onLoaded(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load file.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.card}>
      <h2 style={styles.heading}>Ingest Odds Board</h2>
      <p style={styles.subtle}>Use a public Google Sheet URL or upload CSV/XLSX.</p>
      <div style={styles.section}>
        <input
          value={googleSheetUrl}
          onChange={(e) => setGoogleSheetUrl(e.target.value)}
          placeholder="Paste public Google Sheet URL"
          style={styles.input}
        />
        <button onClick={handleGoogleSheet} disabled={!googleSheetUrl || loading} style={styles.button}>
          {loading ? "Loading..." : "Load Google Sheet"}
        </button>
      </div>
      <div style={styles.section}>
        <input type="file" accept=".csv,.xlsx,.xls" onChange={handleFileChange} />
      </div>
      {error ? <p style={styles.error}>{error}</p> : null}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: "#111827",
    color: "#f9fafb",
    borderRadius: 16,
    padding: 20,
    boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
  },
  heading: { marginTop: 0, marginBottom: 8 },
  subtle: { marginTop: 0, color: "#9ca3af" },
  section: { display: "flex", gap: 12, alignItems: "center", marginTop: 14, flexWrap: "wrap" },
  input: {
    flex: 1,
    minWidth: 280,
    padding: 12,
    borderRadius: 10,
    border: "1px solid #374151",
    background: "#0f172a",
    color: "#f9fafb",
  },
  button: {
    padding: "12px 16px",
    borderRadius: 10,
    border: 0,
    background: "#2563eb",
    color: "white",
    cursor: "pointer",
  },
  error: { color: "#fca5a5", marginTop: 10 },
};
