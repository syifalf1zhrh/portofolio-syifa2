# Syifa Alfi Zahrah — Editorial Magazine Portfolio

A black-and-white editorial magazine portfolio for **Syifa Alfi Zahrah** (D4 Teknologi Rekayasa Internet, Universitas Gadjah Mada). Built with Next.js (App Router), TypeScript, and Tailwind CSS.

This is a **separate redesign** from the previous `portfolio-website/` folder. The old colorful version is intentionally left untouched.

## Design direction

- Inspired by the 4 magazine reference images in `public/images/references/`.
- Black-and-white editorial aesthetic: strong serif display typography, spacious layout, magazine columns/spreads, ruled lines, grayscale imagery.
- Fonts: Bodoni Moda (display, closest available to the "Woman Magazine" style Didone masthead), Cormorant Garamond (editorial serif), Outfit (clean sans), Monsieur La Doulaise (script accent).
- The landing page opens with a magazine-cover reveal animation (page-turn effect) that plays once per session and respects `prefers-reduced-motion`.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

> Windows note: this workspace path contains `&`, which can break npm shim resolution. The scripts are configured to run Next/TS via Node directly (`node node_modules/next/dist/bin/next ...`). If `npm run dev` fails on your machine, use:

```powershell
node "node_modules\next\dist\bin\next" dev
```

## Build / quality checks

```bash
npm run build
npm run typecheck
```

## Edit content

All personal/project content is centralized in `src/data/`:

- `src/data/profile.ts` — name, headline, bio, contact, CV path, portrait.
- `src/data/projects.ts` — **add/edit/hide projects here** (single source of truth).
- `src/data/skills.ts` — skill groups, certifications, languages.
- `src/data/experience.ts` — activities/organizational experience.
- `src/data/education.ts` — education.
- `src/data/interests.ts` — technical interests and "Currently Exploring" topics.
- `src/data/navigation.ts` — nav labels and issue metadata.

### Add a new project

1. Add images to `public/images/projects/<your-slug>/`.
2. Copy an existing object in `src/data/projects.ts` and edit it.
3. Set `isActive: true` and `featured: true/false`.
4. Save. The project appears automatically on the homepage and gets a static detail page at `/projects/<slug>`.

### Replace CV / portrait

- CV: replace `public/documents/cv.pdf`.
- Portrait: replace `public/images/profile/portrait-placeholder.svg` (or update `portraitImage` in `src/data/profile.ts`).

## Magazine opening animation

- Component: `src/components/interactions/MagazineCover.tsx`
- Styles: `src/app/globals.css` (`.mag-cover`, `.mag-cover-inner`, `@keyframes pageTurn`)
- Behavior: shows on first homepage load, stores `magazine-opened` in `sessionStorage` so it does not replay on section navigation/refresh within the same tab session. It is skipped when `prefers-reduced-motion: reduce` is enabled.
- To disable it completely, remove `<MagazineCover />` from `src/app/page.tsx`.

## Deploy (Vercel)

1. Push this folder as its own GitHub repository.
2. In Vercel, import the repo.
3. Framework preset: Next.js (auto-detected). Build command: `npm run build`.
4. Deploy. Every push to `main` can auto-deploy.

## Edit content with the CMS dashboard

The site includes a Decap CMS editor at **`/admin/`**. It edits the JSON files in `src/data/content/` through GitHub, so you do not need to edit code manually. After you click Publish in the CMS, GitHub receives a commit and Vercel rebuilds the site automatically.

The CMS script is served locally from `public/admin/decap-cms.js` (pinned to Decap CMS 3.19.0) so the editor does not depend on a slow third-party CDN.

### One-time setup

GitHub does not support browser-only implicit OAuth, so this site includes its own small OAuth broker at `/auth` and `/callback`. The client secret stays on the server.

1. In GitHub, go to **Settings → Developer settings → OAuth Apps → New OAuth App**.
2. Fill in:
   - Application name: `Syifa Portfolio CMS`
   - Homepage URL: your deployed Vercel URL, e.g. `https://portofolio-syifa2.vercel.app`
   - Authorization callback URL: `https://your-domain.vercel.app/callback`
3. Generate a **client secret** and copy both the Client ID and the secret.
4. In Vercel → your project → **Settings → Environment Variables**, add:
   - `GITHUB_CLIENT_ID` = the Client ID
   - `GITHUB_CLIENT_SECRET` = the client secret
5. Redeploy the site so the variables are available to the server.
6. Open `https://your-domain.vercel.app/admin/` and sign in with GitHub.

For local testing, create another OAuth App with callback `http://localhost:3000/callback` and put the same variables in `.env.local`.

### What you can edit in the CMS

- Profile, bio, contact details, CV path, portrait image
- Homepage cover photo, alt text, and caption (the main “image 1” photo)
- Projects: add/edit/hide entries, upload cover and gallery images
- Skills, certificates, languages
- Activities/experience
- Education
- Interests and “Currently Exploring”
- Navigation labels and issue details

### Where the CMS writes

- Content: `src/data/content/*.json`
- Uploaded images: `public/images/cms/`, `public/images/profile/`, `public/images/projects/`

The TypeScript files in `src/data/*.ts` are thin typed wrappers around those JSON files. Components still import from `@/data/...`, so no component changes are needed when content changes.

## Content integrity note

Portfolio content is based on the actual CV and inspected project files in the workspace. No fake employment, metrics, certifications, or fabricated projects were added.
