# AdFlow AI 2.1 — campaign planning workspace

Arabic/Darija and English campaign drafts, editable copy, local planning tasks, UTM builder, imported metrics, account-based campaign synchronization and optional AI text generation. No advertising accounts are connected, no ads are published, and no ad budget is spent by this app.

## Local startup (Node 22+)
1. Copy `.env.example` to `.env`.
2. Replace SESSION_SECRET with a randomly generated value: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`.
3. Set `ALLOW_REGISTRATION=true` temporarily.
4. Run `npm start`, visit http://localhost:3000 and create your account (password: at least 12 characters).
5. Set `ALLOW_REGISTRATION=false` and restart after creating the owner.
6. Optional: configure OPENAI_API_KEY privately on the server. Model requests may incur provider charges. Never place it in the frontend.

No npm dependencies are required. Open the application through the Node server; opening index.html as a local file is unsupported. `public/index.html` is the served entry; the root copy is included for compatibility.

## Validation
`npm run check` and `npm test`.
Fourteen automated tests cover concurrent writes, authentication, account isolation, invalid JSON, logout, local generation, budget totals, UI rendering functions, CSV math and escaping. Full browser visual and interaction testing remains required before deployment.

## Deployment
The included Dockerfile and render.yaml configure a single Node service with a persistent data directory. Set secrets in the host environment. The template specifies a starter plan and disk; check the hosting provider's current price before deploying. Do not assume it is free. Without persistent storage, a restart/redeploy can erase server accounts and campaigns.

Use one server instance. File-based storage does not support multi-instance deployments. Back up the entire DATA_DIR securely. TLS should be terminated by the hosting provider. Production requires a private SESSION_SECRET of at least 32 characters.

## Storage and recovery
Campaigns sync to the signed-in account. Tasks, metrics, UTM fields and calculator values are local to the account/browser; export tasks separately. A status indicator reports pending saves or conflicts. Reloading preserves pending local changes. Conflicts stop automatic uploads; export the local copy, load the cloud copy, then restore selected campaigns from backup. Restored campaigns are new drafts and need review.

Signing out leaves account-scoped local drafts available for recovery on that browser. These are not encrypted; avoid shared/public browsers. Old unscoped browser data from previous versions is left untouched but is not automatically attributed to a new account. Export important work in the old version before upgrading. Browser backups omit uploaded image bytes and integration credentials.

## Limits
Private pilot, not a complete public SaaS. No password recovery, email verification, MFA, billing, OAuth publishing, image-generation endpoint or external advertising integration. Configuring a model key is not proof that it works; test a real request in your own deployment. See SECURITY_REVIEW.md and CHANGELOG.md.

## Added workflow tools
Save brand profiles in the campaign builder and apply them to new products. Profiles are local to the signed-in account/browser and have their own JSON export/restore. In campaign results, edit channel amounts or split the total equally, then save. The sum must exactly match the campaign budget; saving requires a new human review. TXT export includes all campaign platforms.
