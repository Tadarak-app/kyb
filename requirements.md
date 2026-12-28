# The Divan Review — Stage 1 requirements

## Product

- Rebuild the existing the former publication repository as The Divan Review (TDR), with no the former publication branding, routes, copy, data, mascots or placeholders remaining.
- Position TDR as an independent, open-access review of ideas, culture and public life.
- Preserve a compact primary navigation: Latest, Ideas, Culture, Society, World, Interviews, Audio, Archive and About.
- Provide secondary discovery through sections, formats, topics, authors, series, issues, newsletters, audio and participation pages.
- Build a modular homepage: lead package, latest analysis, topic doorway, editor's selection, reviews, conversations, audio, newsletter, archive and support.
- Provide stable editorial routes for essays, reviews, briefings, dispatches, interviews, articles, authors, topics, series, issues, podcast episodes and newsletters.
- Provide a calm article template with metadata, reading-time, author link, editorial status, progress indicator, copy-link, print styling, pull quote, disclosure note, related work and further-reading placeholder.
- Provide a structured submission form covering title, format, author, email, biography, affiliation, length, topic, sample, conflicts, accessibility and AI disclosure.
- Provide an admin-only Stage 1 sign-in UI and `/admin/login/`; no public registration or CMS CRUD is included.
- Keep Support TDR open-access-first, with no hard paywall or payment integration in Stage 1.

## Editorial and accessibility

- Use the TDR palette: warm paper `#F5F1E8`, ink `#171717`, aubergine `#3A2038`, pomegranate `#B83A45`, muted sage `#748477`, rule gray `#D7D1C5`.
- Use a literary serif for editorial text and a restrained sans for navigation, labels and metadata.
- Use typographic rules and whitespace rather than dense boxed cards.
- Support keyboard focus, semantic headings, reduced motion, accessible labels, visible form states, print styling and non-color-only signals.
- Treat sample content as launch-edition preview material; editorial policy pages are structural Stage 1 drafts pending owner approval.

## Discoverability

- Canonical deployment target is `https://tdr-pk.vercel.app`.
- Include route metadata, canonical URLs, Open Graph/Twitter metadata, sitemap, robots, RSS and a public route manifest.
- Keep `/admin/` disallowed in robots.
