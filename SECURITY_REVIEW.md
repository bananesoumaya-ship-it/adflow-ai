# AdFlow pre-launch security review — 2026-11-22

## Findings addressed in hardened pilot
- Signed, expiring session tokens replace restart-sensitive in-memory session map. Logout revocation remains process-local; tokens expire after 8 hours.
- Closed registration by default; set ALLOW_REGISTRATION=true temporarily for owner onboarding, then false.
- Explicit JSON request content-type, request size cap, origin check, CSP and security headers.
- Serialized writes per campaign file, serialized user registration, campaign/budget validation.
- Optimistic revision check rejects overwrites after another device updates data. Visible sync failure banner.
- No ad publishing, spending, Meta account connection, image upload, or real metrics claimed.
- Health response distinguishes AI configured from Brain connected (false).

## Blocking issues before public customer launch
1. JSON files on one persistent disk are NOT a production multi-tenant database. Move to managed PostgreSQL, transactional per-user ownership rules, backups and restore drills.
2. No verified email, password reset, MFA, abuse prevention provider, session revocation persistence, or audit log.
3. Login limiter is per process/IP only, unsuitable for distributed or adversarial traffic; use edge WAF/rate limiting.
4. Task data and planner are still local browser storage; cross-device task sync not implemented.
5. Need independent penetration testing, end-to-end browser/mobile testing, dependency scans and operational monitoring.
6. No actual Sophia Brain connection; AI is OpenAI API only if key supplied.
7. No payment/billing or actual advertising platform OAuth, publishing, analytics, or creative asset storage.
8. User-visible privacy policy, terms, retention/deletion flows and data protection assessment required before customer onboarding.
9. Disk-backed hosting may require paid plan. No guarantee of zero-cost Render deployment.
10. CSP still permits inline JS/styles because original app is monolithic; move to external assets with nonce/hash and remove unsafe-inline for hardened public launch.
11. Account registration and campaign writes should move to a transactional database for multi-instance scaling.

## Safety
No system can be guaranteed unhackable. Do not expose to public users until above blockers are resolved and tested. This package is an improved **private pilot**, not a production SaaS certification.
