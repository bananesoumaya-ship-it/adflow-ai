# Security and deployment review — version 2.0

Implemented: async salted scrypt password hashes, signed expiring sessions, constant-time signature comparison, same-origin mutation checks, strict script-src self, output escaping, JSON/body limits, bounded inputs, atomic file writes, serialized optimistic concurrency, account-scoped local caches, rate limiting, explicit unconfigured integration responses, CSV formula protection, and production session-secret requirement.

Remaining constraints:
- Single-process JSON-file storage; no multi-node transactions or database migrations.
- Rate limits use the socket peer, not untrusted forwarded headers; reverse-proxy users may share a quota. Use trusted edge throttling before wider deployment.
- Session tokens are in sessionStorage, not HttpOnly cookies; scripts on this origin can read them. Revocations are memory-only and a restart clears them until token expiry (8 hours). Restarting does not invalidate existing sessions; rotate SESSION_SECRET when needed.
- Local browser drafts remain after logout and are not encrypted. Prefer private devices and export backups.
- No account verification, password reset, MFA, billing, roles, audit retention or public-service compliance workflow.
- AI usage has per-minute limits but no durable account spending quota. Configure provider-side budgets before enabling access for others.
- The disk must be persistent and backed up. API keys must remain in the server environment.
- Rich text is rendered as text by application templates; arbitrary AI output is not executed. AI responses still require human review.
- Full browser testing and live provider validation remain pending.

The application prepares drafts only. Buttons for future integrations do not imply a working advertising connection.
