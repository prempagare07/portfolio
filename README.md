# Prem Pagare, applied AI engineer: portfolio

Personal site built with Next.js 16 (App Router, TypeScript) and deployed on Vercel.

The 2025 static site is preserved on the `original-site` branch.

## What's in it

- **Career trace.** The hero draws school, work and recent projects as spans on a timeline, the way an observability tool draws a request (`components/Trace.tsx`).
- **Projects.** Hand-written highlights live in `lib/content.ts`. Below them, every public GitHub repository is listed live from the GitHub API, refreshed every 6 hours with ISR, with a committed snapshot as fallback (`lib/github.ts`, `lib/repos-snapshot.json`).
- **First-visit tour.** New visitors get an offer to take a five-step tour, with Skip. The choice is remembered in `localStorage`; the tour can be replayed from the header, the footer or the command palette (`components/Tour.tsx`).
- **Command palette.** `⌘K` / `Ctrl K` jumps to sections and projects, copies the email address, switches theme, or starts the tour.
- **Light and dark themes**, following the system setting until the visitor picks one.
- **API routes.** `/api/repos` (the repo list as JSON) and `/api/health`.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # unit tests (vitest)
npm run lint && npm run typecheck && npm run build
```

Edit `lib/content.ts` to change your bio, career entries, highlighted projects or skills.

## Environment variables

See `.env.example`. Both are optional.

| Name | Use |
|---|---|
| `GITHUB_TOKEN` | Raises the GitHub API rate limit for the repo list. A fine-grained token with public read access is enough. |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Contact form key. Defaults to the key the old site used. |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for social previews, for example `https://portfolio-black-six-fp8yw5hirs.vercel.app`. |

## Deploy (Vercel)

1. Push this branch to GitHub and merge it into `main`.
2. In Vercel, choose **Add New → Project**, import `prempagare07/portfolio`, keep the detected Next.js settings, and deploy.
3. From then on, every push to `main` deploys to production and every pull request gets a preview URL.

GitHub Actions (`.github/workflows/ci.yml`) runs lint, type checks, tests and a production build on every pull request and push to `main`.

## Refresh the repo snapshot

The snapshot only matters when GitHub is unreachable during a build.

```bash
curl -s "https://api.github.com/users/prempagare07/repos?per_page=100&sort=pushed" > lib/repos-snapshot.json
```

## Old GitHub Pages address

`index.html` at the repo root is only for GitHub Pages: it redirects `prempagare07.github.io/portfolio` to the Vercel site. Next.js does not use it. Update the URL in it if the Vercel domain changes.
