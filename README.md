# Vignesh D — Engineering Portfolio Web Application

- **Live Portfolio (24/7 GitHub Pages):** https://26ec360-hub.github.io/
- **Downloadable Resume PDF:** https://26ec360-hub.github.io/assets/Vignesh_D_Resume.pdf
- **GitHub Profile:** https://github.com/26ec360-hub

Public academic and engineering portfolio for **Vignesh D** (B.E. Electronics and Communication Engineering, 2026–2030, KPR Institute of Engineering and Technology, Coimbatore).

## Stack & Portability

- **Framework:** Next.js 15 (App Router) configured with `output: "export"`
- **Styling:** Tailwind CSS v4 + self-hosted `@fontsource` fonts (no external build-time font network dependency)
- **Output:** Pure static site in `./out` — runs on **any** web server or hosting provider (GitHub Pages, Vercel, Netlify, Cloudflare Pages, Nginx, Apache, S3, or Node.js).

## Local Development & Universal Static Preview

```powershell
pnpm install
pnpm run generate:resume
pnpm run build
pnpm run start
```

`pnpm run build` generates `./out`. `pnpm run start` launches the lightweight Node static server (`scripts/serve-static.mjs`) on port `3000` (or `PORT` / `-p <port>`).

## Deploying to GitHub Pages (`https://github.com/26ec360-hub`)

1. Create a new repository under `https://github.com/26ec360-hub` (for example `vignesh-d-portfolio` or `26ec360-hub.github.io`).
2. Push this folder to the `main` branch:
   ```powershell
   git init -b main
   git add .
   git commit -m "Initial portfolio application for Vignesh D"
   git remote add origin https://github.com/26ec360-hub/<your-repo-name>.git
   git push -u origin main
   ```
3. In your GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
4. The included workflow (`.github/workflows/deploy.yml`) automatically detects the repository subpath (`NEXT_PUBLIC_BASE_PATH`), builds `./out`, and publishes your live GitHub Pages site.

## Deploying to Any Other Host

- **Vercel / Netlify / Cloudflare Pages:** Connect the GitHub repo; build command `pnpm run build`, output directory `out` (pre-configured in `vercel.json` and `netlify.toml`).
- **Nginx / Apache / Shared Static Hosting:** Run `pnpm run build` and upload the contents of `./out`.
- **Node.js Host:** Run `pnpm run build && pnpm run start`.

## Updating Content

- Edit verified personal info, projects, events, certifications, and links in `src/data/portfolio.ts`.
- Regenerate or replace `public/assets/Vignesh_D_Resume.pdf` (source script: `scripts/generate-resume.mjs`).
