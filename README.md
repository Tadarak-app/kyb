# KYB website

A responsive KYB organization and opportunity prototype built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Local development

```bash
npm install
npm run dev
```

Run `npm run typecheck` for TypeScript validation and `npm run build` for a production build.

## Updating site content

Edit `src/data/organization.ts`, `src/data/opportunities.ts`, `src/data/people.ts`, and `src/data/stories.ts`. Keep availability, pricing, dates, eligibility, biography, and affiliation details aligned with KYB-approved source material. Opportunity profiles with incomplete details remain non-registerable. Stories are intentionally empty until approved content is supplied.

## Project structure

- `src/app/` contains the root layout, home page, shared content router, and 404 page.
- `src/components/layout/` contains navigation and footer.
- `src/components/sections/` contains opportunity and story search/filter interfaces.
- `src/components/ui/` contains reusable interaction controls.
- `src/data/` stores editable, typed KYB content.
- `src/types/` contains shared content types.

## Deployment

The project is configured for Vercel's Next.js build. Connect the GitHub repository to Vercel and deploy the production branch. The site has no server-side form endpoint or required environment variables.
