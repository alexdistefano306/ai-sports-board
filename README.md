# Prop Intel Starter

A starter monorepo for a prop-board analysis app you can deploy on Render.

## What it does
- Ingests public Google Sheets, CSV, or XLSX odds boards
- Normalizes props into a consistent schema
- Groups props by matchup/game
- Shows props in a readable frontend grouped by game
- Adds lightweight market-specific analysis hints so you can quickly identify props worth deeper review

## Stack
- Frontend: React + Vite + TypeScript
- Backend: Node + Express + TypeScript
- Deploy: Render Static Site + Render Web Service

## Local development

### Backend
```bash
cd backend
npm install
npm run dev
```
Runs on `http://localhost:3001` by default.

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Runs on `http://localhost:5173` by default.

Set the API base URL in `frontend/.env`:
```bash
VITE_API_BASE_URL=http://localhost:3001
```

## Render deployment
This repo includes a `render.yaml` Blueprint.

### Steps
1. Push this repo to GitHub.
2. In Render, choose **New +** -> **Blueprint**.
3. Point Render at the GitHub repo.
4. Render will create:
   - `prop-intel-api` (Node web service)
   - `prop-intel-web` (static site)

## Supported board formats
The parser looks for common columns such as:
- `player`, `name`
- `market`, `stat`, `stat type`
- `line`
- `team`
- `matchup`, `game`, `opponent`

It also tries to infer matchup grouping from rows that are already clustered by game.

## MVP roadmap
- Better market-specific stat packs
- Opportunity flags (role bump, teammate-out usage bump, low threshold)
- Result tracking and postmortem dashboards
- Deeper Google Sheets support for named tabs / gid selection

## Notes
This is a starter scaffold. You will probably want to refine the normalization logic to match your exact board formats.
