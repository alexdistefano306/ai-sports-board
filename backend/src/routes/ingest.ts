import { Router } from "express";
import multer from "multer";
import { parsePublicGoogleSheet, parseWorkbook } from "../services/parseBoard.js";
import { normalizeProps } from "../services/normalizeProps.js";
import { groupGames } from "../services/groupGames.js";
import type { BoardResponse } from "../types/prop.js";

const upload = multer({ storage: multer.memoryStorage() });
export const ingestRouter = Router();

function buildResponse(props: ReturnType<typeof normalizeProps>): BoardResponse {
  const games = groupGames(props);
  return {
    boardId: crypto.randomUUID(),
    ingestedAt: new Date().toISOString(),
    games,
    summary: {
      games: games.length,
      props: props.length,
      players: new Set(props.map((p) => p.player)).size,
    },
  };
}

ingestRouter.post("/api/ingest/file", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "Missing file upload." });
    const rows = parseWorkbook(req.file.buffer, req.file.originalname);
    const props = normalizeProps(rows);
    res.json(buildResponse(props));
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : "Failed to ingest file." });
  }
});

ingestRouter.post("/api/ingest/google-sheet", async (req, res) => {
  try {
    const { url } = req.body as { url?: string };
    if (!url) return res.status(400).json({ error: "Missing Google Sheet URL." });
    const rows = await parsePublicGoogleSheet(url);
    const props = normalizeProps(rows);
    res.json(buildResponse(props));
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : "Failed to ingest Google Sheet." });
  }
});
