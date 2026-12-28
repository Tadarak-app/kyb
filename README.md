# The Divan Review (TDR)

The Divan Review is an editorial publication prototype for beyond manufactured consensus. This repository is the rebuilt successor to the previous the former publication site and intentionally contains no the former publication content or routes.

## Stack

- Next.js App Router with static export
- TypeScript and React
- Tailwind CSS import plus project CSS design system
- Lucide React icons
- No runtime database or required environment variables in Stage 1

## Local development

```bash
npm install
npm run dev
```

Validate with:

```bash
npm run typecheck
npm run build
```

## Public routes

The site includes the homepage, section hubs, archive, article templates for essays/reviews/briefings/dispatches/interviews/articles, author and topic pages, a series and issue route, podcast and newsletter routes, about/submission/membership/contact pages, governance pages, and the Stage 1 admin gate at `/admin/login/`.

## Content and architecture

- `src/data/tdr.ts` contains the typed Stage 1 editorial preview content.
- `src/components/layout/SiteShell.tsx` contains the masthead, navigation, search surface, sign-in modal and footer.
- `src/components/tdr/` contains reusable editorial cards, archive filters, article tools, submission form and admin login form.
- `architecture.md` records the visual system and technical direction.
- `requirements.md` records the product requirements.
- `public/sitemap.xml`, `public/robots.txt`, `public/rss.xml` and `public/manus-routes.json` support discovery.

## Vercel handoff

The canonical target used in metadata and discovery files is `https://tdr-pk.vercel.app`. Connect this GitHub repository to the existing Vercel project and deploy the `main` branch. Stage 1 does not include CMS CRUD, live authentication, newsletter delivery, payments or a submission backend; their UI states are intentionally connection-ready placeholders.
