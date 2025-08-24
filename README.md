# Homeefy

A Next.js 15 (App Router) project for an interior design / luxury home design site.

## Prerequisites

- Node.js 18.18+ or 20+ (LTS recommended)
- pnpm (v8 or later). If you only have npm, install pnpm globally:

```powershell
npm install -g pnpm
```

## Install Dependencies

```powershell
pnpm install
```

## Run in Development

Launch the dev server (hot reload):

```powershell
pnpm dev
```

Then open: http://localhost:3000

## Build for Production

```powershell
pnpm build
```

## Start Production Server

After building:

```powershell
pnpm start
```

## Run via VS Code Tasks

Press `Ctrl+Shift+B` and pick one of:
- Dev Server
- Build
- Start (Prod)

## Environment Variables

Create a `.env.local` for secrets (automatically git-ignored). Example:

```
# NEXT_PUBLIC_API_BASE=https://api.example.com
```

## Project Structure (key parts)

- `app/` – App Router entry (`layout.js`, `page.js`)
- `components/` – UI + sections
- `hooks/` – Reusable hooks
- `lib/` – Utility functions
- `public/` – Static assets
- `styles/` – Global styles

## Linting

```powershell
pnpm lint
```

(ESLint build errors are currently ignored during `next build` per `next.config.mjs`).

## TypeScript

Type checking is strict at editor time, but build errors are ignored (`ignoreBuildErrors: true`). Adjust in `next.config.mjs` before deploying to production for safer builds.

## Deployment

Any standard Next.js host works (Vercel recommended):
1. Push to a Git repo.
2. Connect the repo in your hosting provider.
3. Ensure `pnpm install && pnpm build` is the build command, `pnpm start` (or framework preset) is the run command.

## Troubleshooting

- If port 3000 is busy: `pnpm dev -- -p 3001`
- Clear cache: delete `.next` folder.
- Reinstall deps: `pnpm install --force`

## License

Private project (no explicit license). Add one if you plan to distribute.
