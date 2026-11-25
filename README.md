# BZ Education

Public website and admin foundation for BZ Education.

**Tagline:** Your Pathway to Achievement.

## Run locally

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env` and add the Supabase project URL and anon key when those credentials are available. The site starts without them.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build into `dist`
- `npm run preview` — preview the production build
- `npm run lint` — oxlint

## Cloudflare Pages

- Build command: `npm run build`
- Output directory: `dist`

`public/_redirects` sends unknown routes to `index.html` so client-side routing works on Cloudflare Pages.
