# Astrology V1 (EN/VI)

A mobile-first React + Vite bilingual Western astrology web app scaffold.

## Scripts

- `npm run dev` - local development
- `npm run build` - production build
- `npm run preview` - local preview of built app
- `npm run lint` - TypeScript type check
- `npm run test` - Vitest suite

## Deployment

### Netlify
- Uses `netlify.toml` in this repo.
- SPA deep links are supported via redirect to `index.html`.

### Vercel
- Uses `vercel.json` rewrite config.
- SPA deep links are supported by rewriting all paths to `index.html`.

## Milestone 7 manual QA checklist

1. Open `/` and verify EN/VI toggle works.
2. Pick each route via links and direct deep links:
   - `/daily/aries`
   - `/sign/aries`
   - `/compatibility/aries/leo`
3. Verify localStorage persistence:
   - language preference persists after refresh
   - selected sign persists after refresh
4. Check invalid route handling:
   - `/daily/not-a-sign`
   - `/sign/not-a-sign`
   - `/compatibility/aries/not-a-sign`
5. Validate responsive layout on phone and desktop widths.
