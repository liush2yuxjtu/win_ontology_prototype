# Win Ontology Prototype

A public, frontend-only prototype inspired by the WinBrain main-branch workspace design.

This repo intentionally contains no private backend code, private Git history, credentials, or internal API configuration. It recreates the interaction model with local mock data so reviewers can click through the product surface safely.

## Run locally

```bash
pnpm install
pnpm dev
```

Open http://localhost:4174.

## Included flows

- Workspace sidebar and route switching
- Chat thread with streaming response simulation
- Ontology graph workbench with editable nodes and filters
- Asset manager with preview and type filters
- Usage analytics
- Configuration center, dispatch center, message center, help, and settings dialog
