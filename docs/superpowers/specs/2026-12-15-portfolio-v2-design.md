# Portfolio v2 design

## Intent
Prem asked for a cleaner, more mature portfolio with more of their projects, hosted on Vercel, on a stack that can grow into
later features, plus a first-visit guided tour with a Skip option.

## Goals
- Recruiter-ready in 30 seconds: who Prem is, what they built, how to reach them.
- Every public GitHub repo visible without hand-editing the site.
- A first-visit tour that is easy to skip and never shows again once dismissed.
- Vercel deployment with CI checks on every pull request.

## Non-goals
- A CMS or database (content lives in `lib/content.ts` for now).
- Blog, analytics, auth. These are candidates for the next round.

## Approaches considered
1. **Next.js App Router on Vercel (chosen).** Server components fetch GitHub at build time with ISR, API routes give a
   backend surface for later features, and Vercel deploys it with no config.
2. Astro static site. Lighter, but a weaker fit for the interactive and backend features Prem plans next.
3. Keep the static HTML and add a serverless function. Least work, but nothing to grow on.

## Design calls (Claude's, open to change)
- Signature element: the career drawn as a distributed-trace waterfall, which fits Prem's backend and observability work.
- Each project shows its pipeline as a short chain of steps instead of a stock photo.
- Palette: cool fog background, navy ink, teal (school), amber (work), cobalt (projects). Light and dark themes.
- Type: Bricolage Grotesque for headings, IBM Plex Sans for text, IBM Plex Mono only inside the trace.
- Extras: command palette (Cmd/Ctrl K), `/api/repos` and `/api/health` endpoints.
- Contact form keeps the existing Web3Forms key so it works on day one.
