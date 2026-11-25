# 2.1.0 — reusable brands and editable budgets

- Added account/browser-local brand profiles with save, apply, delete, export and validated restore (30 profiles maximum). Applying a profile preserves the product, offer, budget and platform choices.
- Added manual per-platform budget allocation and equal splitting. The total must match the campaign budget in cents; negative and empty amounts are rejected. Saving invalidates the previous approval and strategy analysis and records the change.
- Added a TXT export containing copy for all platforms.
- Enforced campaign/task limits at creation as well as restore to avoid unsyncable workspaces.
- Validation: 14 automated tests passed, including exact budget sums and safe brand field selection. Browser visual validation and live AI testing remain pending as described below.

# 2.0.0 — upgrade of the attached adflow-ai-main project

- Fixed read/compare/write race: a per-account queue now includes the revision check and atomic disk write. Two clients using the same revision cannot silently overwrite each other.
- Rebuilt cloud sync with persistent local checkpoints, visible save states, conflict recovery export, network retries, and unload warnings. Cloud hydration updates the displayed application instead of leaving stale in-memory campaigns.
- Isolated browser campaign/task/form/metrics/planner storage by account. Removed manual token replacement that could mix account identities.
- Replaced blocking password hashing with asynchronous scrypt. Bounded login password length, validated JSON objects, cleaned up expired rate-limit/revocation entries, and added graceful shutdown.
- Restricted browser scripts to same-origin files; split frontend into app.js and auth.js. No external runtime dependency or CDN.
- Added campaign readiness checklist, printable active-platform draft/PDF output, CSV metrics template and task restore with validation.
- Protected exported CSV cells against formula execution. Aligned backup restore with the server's 500-campaign/9-platform limits.
- Fixed AI allocation rounding so totals equal the requested budget in cents. Clearly returns 503 for missing AI configuration.
- Added real .env example and startup loading; removed accidental public/public/public folder.

Validation: npm run check passed; npm test passed (12 tests). Browser launch was blocked by the execution environment's socket restrictions, so visual layout and full browser interaction verification could not be completed. No real AI provider or hosting deployment was tested, because credentials were not supplied. No public deployment was performed.
