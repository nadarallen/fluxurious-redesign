# Production checklist

Completed from the owner's *Website Production Readiness Checklist* on 24 December 2026, against commit `04513f8` as a local production build, then on the live site.

| Release sign-off | |
|---|---|
| Project | Fluxurious redesign (assignment) |
| Environment | Production: https://allen-fluxurious-redesign.vercel.app, from commit `6bdc95d` (same site code) |
| Checked by | Claude Code; owner sign-off pending |
| Decision | **Go**, on the owner's instruction, with the risks below open |
| Known risks | F7, F8 and F9 below |

**87 verified, 68 not applicable, 10 open**, out of 165 items. No Critical or High findings. This is not a full security audit: it covers automated scans and browser tests, not an outside penetration test.

`[x]` verified by running it · `[-]` does not apply, with the reason · `[ ]` still open

## Findings

| ID | Severity | Status | Finding | What was done or is next |
|---|---|---|---|---|
| F1 | Medium | Fixed | No security policy or protective headers | Added in `next.config.ts` with a test |
| F2 | Medium | Fixed | With JavaScript off, submitting the form put the typed details in the page address | The policy now blocks every form submission; 0 requests carried the text |
| F3 | Low | Fixed | No page for unexpected errors | Added `error.tsx` and `global-error.tsx` |
| F4 | Low | Fixed | Quick answers covered the search tools on landscape phones | It shrinks to its icon on short screens |
| F5 | Low | Fixed | No share picture or Apple icon, and the server named its framework | Added both; header removed |
| F6 | Low | Open | The policy allows inline scripts, which prerendered Next.js pages need | Acceptable while no visitor text is shown on the page; revisit if a backend is added |
| F7 | Medium | Open | Firefox, Safari, Edge and real phones are untested | Owner to try them, or allow a test browser install |
| F8 | Medium | Open | No independent review yet | Released first at the owner's request; review to follow |
| F9 | Medium | Open | No error tracking or uptime alerts | Owner to choose a service |
| F10 | Low | Open | No privacy policy or terms | Needed only if the site goes live for real |
| F11 | Low | Open | The team, quotes and prices are samples | Labelled as samples; replace before any real use |

## Lighthouse, local build

| Page | Performance (phone) | Accessibility | Best practices |
|---|---|---|---|
| Home | 95 | 100 | 100 |
| About | 99 | 100 | 100 |
| Services | 96 | 100 | 100 |
| Projects | 93 | 100 | 100 |
| Case study | 97 | 100 | 100 |
| Pricing | 95 | 100 | 100 |
| Contact | 97 | 100 | 100 |

Desktop: Home 99, Contact 100. SEO reads 60 to 63 because the site is hidden from search on purpose. Live scores are in the README.

## 1. UI/UX & Design

- [x] **Consistent typography, font sizes, weights, and spacing**: One type scale in `globals.css`, two font families, documented in `docs/DESIGN_SYSTEM.md`.
- [x] **Consistent color palette, borders, shadows, and radii**: Colour, line and shadow tokens; white and gold only.
- [x] **All components follow a common design system**: Shared parts in `ui.tsx` and `docs/DESIGN_SYSTEM.md`.
- [x] **Buttons have default, hover, active, disabled, and loading states**: Hover, press and focus states checked. No button needs a disabled or loading state, because nothing waits on a server.
- [x] **Forms have clear labels, validation, and error messages**: Labels on all fields; an empty form moves focus to the first error; a bad email shows its own message.
- [-] **Loading skeletons or progress indicators are implemented**: Pages are prerendered and load no data; 3D areas show a still picture until ready.
- [x] **Empty states are designed (no data, no search results)**: Search for "zzzz" shows a "No projects match" message.
- [x] **Error states are designed (404, 403, 500, network errors)**: 404 page, plus new `error.tsx` and `global-error.tsx`. A forced crash showed the page, hid the details, and "Try again" recovered. No 403 case exists. A full page load while offline shows the browser's own page.
- [-] **Confirmation dialogs for destructive actions**: Nothing can be deleted.
- [x] **No overlapping, clipped, or misaligned elements**: Screens viewed at phone, landscape phone, tablet, laptop, 1920 and 3440 px. Fixed: the Quick answers button covered the search tools on landscape phones.
- [x] **Images, icons, and logos render correctly**: All drawings and stills load; no request failed.
- [-] **Dark mode and light mode work correctly, if supported**: One light theme by design.
- [x] **No placeholder text, broken links, or debug UI**: 14 pages crawled, 0 broken links or anchors. Team, quotes and prices are labelled sample content.

## 2. Responsive Design

- [x] **Test mobile, tablet, laptop, desktop, and ultrawide displays**: 320 to 3440 px, 11 sizes, 7 pages each.
- [x] **Test portrait and landscape orientations**: Phone at 844x390 and 667x375, tablet at 768x1024 and 1024x768.
- [x] **No horizontal overflow or unintended scrolling**: 0 px sideways scroll at all 11 sizes.
- [x] **Navigation adapts correctly to screen size**: Phone menu opens, fits and closes with Escape.
- [x] **Images and videos scale without distortion**: Checked in screenshots; no videos used.
- [x] **Grids, cards, and tables adapt to smaller screens**: Checked at 320 to 3440 px.
- [x] **Modals and dropdowns fit within the viewport**: Phone menu and Quick answers stay inside the screen.
- [x] **Text remains readable at all screen sizes**: 200% text at 360 px causes no sideways scroll.
- [x] **Buttons and touch targets are comfortable to use**: No control under 24 px on a phone; main buttons are 44 to 48 px.
- [x] **Test browser zoom up to 200%**: 720x450 (1440x900 at 200%) has no overflow.
- [x] **Test common aspect ratios, not just device presets**: 16:9, 16:10, 21:9, 4:3 and tall phone shapes.

## 3. Functionality & User Experience

- [x] **All navigation links and buttons work**: Crawler: 14 pages, all 200, all anchors exist.
- [-] **Authentication, registration, and logout work**: No accounts, sign-in or roles.
- [-] **Password reset and email verification work**: No accounts, sign-in or roles.
- [x] **Form validation works on frontend and backend**: Browser checks work. There is no server side because the form sends nothing.
- [-] **CRUD operations work correctly**: No backend, API or database in this site.
- [x] **Search, filters, sorting, and pagination work**: Project search and filters work; 8 items need no pages.
- [-] **File uploads validate type, size, and content**: No uploads.
- [-] **Payment success, failure, cancellation, and retry flows work**: No payments.
- [x] **Refresh and direct URL navigation work**: All 14 addresses load directly; refresh on a case study works.
- [x] **Back and forward browser navigation work**: Projects, case study, back, forward, refresh.
- [-] **Session expiration and unauthorized access are handled**: No accounts, sign-in or roles.
- [x] **Double-clicking actions does not cause duplicate operations**: Double-clicking submit shows one message and sends nothing.
- [x] **No dead ends in user journeys**: Every page ends with a link onward; 404 and error pages link back.

## 4. Security

- [x] **HTTPS enforced everywhere**: Live address is HTTPS with HSTS.
- [x] **HTTP redirects to HTTPS**: http:// returns 308 to https://.
- [-] **Secure, HttpOnly, and appropriate SameSite cookie settings**: The site sets no cookies and stores nothing (checked in the browser).
- [-] **Server-side authorization on every protected operation**: No accounts, sign-in or roles.
- [-] **Role-based access control enforced server-side**: No accounts, sign-in or roles.
- [-] **Input validation and sanitization on the backend**: No backend, API or database in this site.
- [-] **Protection against SQL/NoSQL injection**: No backend, API or database in this site.
- [x] **Protection against XSS**: Script text typed in the form did not run; no typed text is put into the page as HTML; security policy added.
- [-] **CSRF protection where applicable**: No action changes anything on a server.
- [-] **Rate limiting on login, registration, OTP, and sensitive APIs**: No backend, API or database in this site.
- [x] **Secure CORS allowlist**: No API or private data to protect. Vercel lets other sites read these public pages; the site makes no outside requests.
- [x] **Content Security Policy configured and tested**: Added and tested on 7 pages with 0 violations. Prerendered pages still need inline scripts (finding F6).
- [x] **Security headers configured (HSTS, frame restrictions, nosniff, etc.)**: HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, opener policy; guarded by a test.
- [-] **Secrets stored in environment variables or a secrets manager**: The site needs no secrets.
- [x] **No API keys, passwords, or tokens in Git history or client bundles**: gitleaks: 40 commits, 0 leaks. Built files searched for keys, emails and home paths: none except the public contact details.
- [-] **File upload restrictions and storage access controls**: No uploads.
- [x] **Dependencies scanned for known vulnerabilities**: npm audit 0, trivy 0, semgrep 80 rules 0.
- [-] **Admin endpoints and internal APIs protected**: No admin area or API.
- [x] **Error responses do not expose stack traces or secrets**: Forced crash showed no details; the framework header is removed.
- [-] **Backups and recovery access are protected**: No data to back up; the code is in git.
- [-] **Audit logs for sensitive actions**: No sensitive actions.

## 5. Backend & API

- [-] **All API routes return appropriate HTTP status codes**: No backend, API or database in this site.
- [-] **Backend validation is independent of frontend validation**: No backend, API or database in this site.
- [-] **Authentication middleware works correctly**: No backend, API or database in this site.
- [-] **Authorization checks resource ownership**: No backend, API or database in this site.
- [-] **Database transactions protect critical operations**: No backend, API or database in this site.
- [-] **Duplicate requests and race conditions are handled**: No backend, API or database in this site.
- [-] **API pagination and limits prevent excessive queries**: No backend, API or database in this site.
- [-] **Timeouts and retry policies are sensible**: No backend, API or database in this site.
- [-] **External service failures are handled gracefully**: No backend, API or database in this site.
- [-] **Webhook signatures are verified**: No backend, API or database in this site.
- [-] **Webhook processing is idempotent**: No backend, API or database in this site.
- [x] **Sensitive data is not unnecessarily logged**: Nothing is logged by the site.
- [-] **API documentation is updated**: No backend, API or database in this site.

## 6. Database & Data Integrity

- [-] **Production database is separate from development data**: No backend, API or database in this site.
- [-] **Database migrations are tested and reversible where possible**: No backend, API or database in this site.
- [-] **Indexes exist for frequently queried fields**: No backend, API or database in this site.
- [-] **Database credentials have least-privilege access**: No backend, API or database in this site.
- [-] **Connection pooling is configured appropriately**: No backend, API or database in this site.
- [-] **Foreign keys and constraints protect data integrity**: No backend, API or database in this site.
- [-] **Backups are automated**: No backend, API or database in this site.
- [-] **Backup restoration has been tested**: No backend, API or database in this site.
- [-] **Data retention and deletion policies are defined**: No backend, API or database in this site.
- [-] **Sensitive data is encrypted where appropriate**: No backend, API or database in this site.
- [-] **Database is not publicly exposed unnecessarily**: No backend, API or database in this site.

## 7. Performance & Optimization

- [x] **Images compressed and served in modern formats**: WebP stills; drawings are SVG.
- [x] **Lazy loading for below-the-fold images**: Stills below the fold load lazily.
- [x] **Fonts optimized and unnecessary weights removed**: Two variable fonts, self-hosted, Latin only, swap.
- [x] **JavaScript bundles inspected and reduced**: Page weight 321 to 497 KiB. No package beyond Next and React.
- [x] **Unused CSS and dependencies removed**: Tailwind only ships used classes; 3 runtime packages.
- [x] **Caching configured for static assets**: Build files: one year, immutable. Stills: one day, then refreshed.
- [x] **Compression enabled (Brotli or gzip)**: gzip seen locally; Vercel adds Brotli.
- [x] **CDN configured where appropriate**: Vercel CDN; served from Mumbai in the live test.
- [-] **Database queries optimized**: No backend, API or database in this site.
- [x] **No unnecessary API calls or repeated rendering**: No API calls; 3D and cursor effects rest when nothing moves.
- [x] **Core Web Vitals checked (LCP, INP, CLS)**: Lab: LCP 0.9 to 2.6 s, layout shift 0, blocked time 110 to 330 ms on a phone profile. INP needs real visitors.
- [x] **Large pages and assets tested on slower networks**: Slow 3G: first content at 2.6 s (Home) and 2.5 s (Contact).
- [ ] **Server response times monitored**: Needs hosting; Vercel shows these.
- [x] **Caching does not expose private user data**: No private data exists.

## 8. SEO & Discoverability

- [x] **Unique page titles and meta descriptions**: Automated test on all pages.
- [x] **Correct heading hierarchy (H1, H2, H3)**: Automated test: one h1, no skipped level.
- [-] **Canonical URLs configured**: Left out on purpose: this copy must not compete with the real site.
- [-] **XML sitemap generated**: Left out on purpose: the site is hidden from search.
- [-] **robots.txt configured correctly**: Left out on purpose: search engines must be able to read the noindex tag.
- [x] **Open Graph and social sharing metadata**: Added, with a share picture that says it is an assignment. The live address was checked.
- [x] **Favicon and app icons configured**: SVG icon and a new 180 px Apple icon; original mark.
- [x] **Images have meaningful alt text**: axe 0 issues; crawler found no image without alt.
- [-] **Structured data added where relevant**: Would describe the real company, so left out.
- [x] **404 pages return actual 404 status codes**: /nope and /projects/nope both return 404.
- [x] **Redirects and trailing slash rules are consistent**: /about/ redirects (308) to /about.
- [x] **No accidental noindex on production pages**: noindex is deliberate and tested. Remove it only if the studio adopts the site.

## 9. Accessibility

- [x] **Semantic HTML elements used**: Header, nav, main, footer, lists and labels.
- [x] **Keyboard navigation works throughout**: Tabbed through Home, Projects, Pricing and Contact with no trap.
- [x] **Visible focus indicators**: Every stop shows a ring; cards and options draw it around the whole card.
- [x] **Sufficient text/background contrast**: axe 0 contrast issues at 360 and 1440 px.
- [x] **Form fields have accessible labels**: axe.
- [x] **Images have appropriate alt attributes**: axe.
- [x] **Screen-reader-friendly buttons and controls**: Icon buttons have names, including the new pause button.
- [x] **ARIA attributes used correctly when necessary**: axe.
- [x] **Focus is managed correctly in dialogs**: Escape closes Quick answers and the menu, and focus returns to the button.
- [x] **Reduced-motion preferences respected**: Still pictures shown; the looping scene has a pause button for everyone else.
- [x] **Information is not communicated through color alone**: Errors have text; selected filters also change shape and state.
- [x] **Accessibility tested with automated tools and keyboard navigation**: axe on 7 pages at 2 sizes, plus keyboard. Not tested with a real screen reader.

## 10. Infrastructure & Deployment

- [-] **Production environment variables configured**: None needed.
- [x] **Correct production build tested**: All results here come from `npm run build` and `npm start`.
- [-] **Domain DNS records configured correctly**: No custom domain by the owner's rule.
- [x] **SSL certificate installed and auto-renewal verified**: Valid on the live address; Vercel renews it.
- [-] **Reverse proxy configured correctly**: Vercel handles it.
- [-] **Firewall exposes only necessary ports**: Vercel handles it.
- [-] **SSH access secured; root login restricted where practical**: No server to sign in to.
- [-] **Docker containers run with appropriate privileges**: No containers.
- [-] **Persistent storage and volumes configured**: No stored data.
- [ ] **Health checks configured**: Set up with uptime monitoring after deployment.
- [-] **Process restart policy configured**: Vercel handles it.
- [x] **Deployment and rollback procedures documented**: `docs/RUNBOOK.md`.
- [-] **Database migration procedure tested**: No backend, API or database in this site.
- [-] **Server time and timezone configured**: No page depends on the time.
- [-] **Disk, RAM, CPU, and connection limits monitored**: Vercel handles it; the pages are static.
- [x] **Development tools and debug endpoints disabled**: Production build only; the temporary crash page returns 404.
- [ ] **Staging environment tested before production**: Released straight to production at the owner's request, after the local production build passed.

## 11. Testing & Quality Assurance

- [x] **Unit tests pass**: 13 of 13 (`npm test`).
- [-] **Integration tests pass**: Nothing to integrate; the tests check the built pages.
- [x] **End-to-end critical user journeys pass**: Scripted runs: browse to a case study, estimate a price, copy the phone number, submit the form. Run locally, not yet part of the repository.
- [ ] **Cross-browser testing (Chrome, Firefox, Safari, Edge)**: Chromium 159 and Chrome 153 pass. Firefox, Safari and Edge are not installed here; Brave did not start under automation (finding F7).
- [ ] **Mobile browser testing**: Phone emulation passes; no real phone tested yet.
- [x] **Different resolutions and orientations tested**: 11 sizes, both orientations.
- [-] **Authentication and authorization tested**: No accounts, sign-in or roles.
- [x] **Invalid inputs and malicious payloads tested**: Script and SQL text, 7,000-character message, bad email.
- [-] **Payment sandbox tested, if applicable**: No payments.
- [x] **Network interruption and API failure tested**: Offline and slow 3G tried; no API to fail.
- [x] **Concurrent users and load tested**: 50 at once for 15 s on this laptop: 508 requests a second, 95% under 150 ms, 0 failures.
- [x] **Regression testing completed**: All tests, axe and overflow rerun on the final build.
- [x] **No critical console errors**: 0 on 7 pages.
- [x] **No critical server errors**: 0 in the server log.

## 12. Monitoring & Maintenance

- [x] **Application logs configured**: Vercel keeps build and runtime logs.
- [ ] **Centralized error tracking configured**: Not set up; needs the owner to choose a service.
- [ ] **Uptime monitoring configured**: Not set up; needs the owner to choose a service.
- [-] **Server resource monitoring configured**: Vercel handles it.
- [-] **Database health monitoring configured**: No backend, API or database in this site.
- [ ] **Alerts for critical failures configured**: Comes with uptime monitoring.
- [-] **Payment and webhook failures monitored**: No payments.
- [-] **Log rotation and retention configured**: Vercel handles it.
- [x] **Security updates and dependency updates planned**: Monthly steps in `docs/RUNBOOK.md`.
- [x] **Incident response procedure documented**: `docs/RUNBOOK.md`.
- [-] **Backup restoration periodically tested**: No data; git holds the code.
- [ ] **Rollback process verified**: Written down; try it once after deployment.
- [ ] **Privacy policy and terms published where applicable**: None published. The site collects nothing, but a real launch would need them (finding F10).
- [x] **Support/contact channel available**: The studio's own WhatsApp, phone and email on every page.

## Critical security checks

| Risk | Result | Evidence |
|---|---|---|
| Broken access control | Not applicable | No user records |
| IDOR | Not applicable | No API; the only ID is a public project name, and unknown ones return 404 |
| XSS | Verified | Script text in the form did not run; policy blocks outside scripts |
| SQL/NoSQL injection | Not applicable | No database |
| Brute-force attacks | Not applicable | No login |
| Session hijacking | Not applicable | No sessions or cookies |
| CSRF | Not applicable | No server actions |
| Secret leakage | Verified | gitleaks and a search of the built files: none |
| Payment manipulation | Not applicable | No payments |
| Webhook forgery | Not applicable | No webhooks |
| Privilege escalation | Not applicable | No accounts |

## Deployment sequence

| Step | State | Note |
|---|---|---|
| 1. Development complete | Done | Waiting for the owner's review |
| 2. Code quality | Partly done | Lint, types, audit and tests pass; independent review open |
| 3. Security audit | Partly done | Scans and browser tests done; no outside penetration test |
| 4. Staging deployment | Skipped | Owner asked to go live directly |
| 5. Performance testing | Done | Lighthouse and a local load test |
| 6. Production infrastructure | Partly done | HTTPS and CDN on; monitoring open |
| 7. Production release | Done | Live, smoke test passed |
| 8. Post-deployment | Open | Monitoring not set up |

## Final release gate

- [x] **All Critical and High severity findings are fixed or formally accepted by the release owner**: No Critical or High findings were found.
- [ ] **Critical user journeys pass in the production-like staging environment**: Passed on the local production build and on the live site; there was no staging step.
- [-] **Backups exist and a restoration path has been tested**: No data; the code is in git.
- [ ] **Monitoring, error reporting, and alerting are active**: Error tracking and uptime alerts are not set up.
- [x] **Rollback or recovery steps are documented and available**: `docs/RUNBOOK.md`.
- [-] **Production secrets and access permissions have been reviewed**: No secrets; Vercel access is the owner's account only.
- [x] **Smoke tests pass after deployment**: All pages, 404, headers, banner, form and share picture passed on the live address.

## Tools

Lighthouse 13.9, axe, npm audit, trivy, semgrep, gitleaks and Playwright scripts. A small Node script stood in for k6. OWASP ZAP, Snyk, SonarQube, Sentry, UptimeRobot and BrowserStack were not used, because they need an install or an account.
