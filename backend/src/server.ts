import express from "express";
import cors from "cors";
import { healthRouter } from "./routes/health.js";
import { ingestRouter } from "./routes/ingest.js";

const app = express();
const port = Number(process.env.PORT || 3001);

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(healthRouter);
app.use(ingestRouter);

app.get("/", (_req, res) => {
  res.json({ name: "prop-intel-api", status: "ok" });
});

app.listen(port, () => {
  console.log(`prop-intel-api listening on http://localhost:${port}`);
});
