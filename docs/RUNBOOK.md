# Runbook

## Release
1. `npm ci`, `npm run lint`, `npx tsc --noEmit`, `npm run build`, `npm test`. Stop if any fails.
2. Export the commit with `git archive` into a clean folder, so no git history or author email is uploaded, and leave out `docs/`, `tests/` and `AGENTS.md`. Deploy a preview from the tested commit to the Vercel project `allen-fluxurious-redesign`. Do not attach a custom domain.
3. Smoke test the preview, then run `vercel deploy --prod`.

## Smoke test
- Home, About, Services, Projects, one case study, Pricing and Contact return 200; `/nope` returns 404.
- The banner reads "Assignment redesign by Allen, not the official Fluxurious Tech site".
- `curl -I` shows `X-Robots-Tag: noindex, nofollow`, `Content-Security-Policy` and `Strict-Transport-Security`; plain `http://` redirects to `https://`.
- The contact form shows "Nothing was sent" and makes no request.
- The share picture address in the page head uses the deployed address, not localhost.

## Roll back
In Vercel, open Deployments, choose the last good one and select Instant Rollback. There is no data to restore. Then revert the commit and release again.

## If something breaks
1. Roll back first when visitors are affected.
2. Read the Vercel runtime logs and repeat the fault on a local production build.
3. Fix it, add a test to `tests/site.test.mjs`, release, and write what happened in `docs/progress/TASKS.md`.
4. If the studio asks for the site to come down, pause the Vercel project straight away.

## Monthly
Run `npm audit` and `npm outdated`, update Next.js security releases promptly, and repeat the release checks.
