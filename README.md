# AdFlow AI — hardened private pilot

**Status:** private pilot only, NOT public-customer production ready. See SECURITY_REVIEW.md.

## Run locally
Node 22+: copy `.env.example` to `.env`, choose a random SESSION_SECRET >=32 chars and set `NODE_ENV=production`, `DATA_DIR=./data`, `ALLOW_REGISTRATION=true` for initial owner registration. `npm start` and open http://localhost:3000. After first account, set `ALLOW_REGISTRATION=false` and restart. In production use HTTPS (Render provides TLS).

## Render
1. Upload all files and folders (NOT ZIP alone) to a private GitHub repository, preserving `public/index.html`.
2. Use Render Blueprint with `render.yaml`, or Docker Web Service with a **persistent disk mounted at `/app/data`**. Render persistent disks generally require a paid plan.
3. Set SESSION_SECRET as a private environment secret. Set ALLOW_REGISTRATION=true temporarily to create owner account; then disable and redeploy.
4. Optional: set OPENAI_API_KEY as a private Render secret. Without it, local templates remain available.
5. Test login, logout, draft creation, save, reload, export, conflict handling and browser/mobile layout before real use. Back up the disk.

## Explicit limitations
- AI key being configured does not prove provider connectivity; test actual generation.
- Sophia Brain is **not connected**.
- Meta/TikTok/Google etc are not connected; no live ads or spending.
- Tasks are browser-local. Campaigns sync per account on one persistent disk with conflict rejection.
- No email verification/password reset/MFA or public-SaaS compliance readiness.
