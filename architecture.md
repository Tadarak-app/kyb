# The Divan Review — architecture and design

## Design direction

**Chosen movement:** editorial modernism with cultural warmth — a quiet digital journal built from paper, ink, marginal notes and deliberate pacing.

### Core principles

1. Make hierarchy through typography, whitespace and rules rather than heavy cards.
2. Let every format lead somewhere else: article → topic → author → audio → newsletter → archive.
3. Keep access generous and editorial context visible.
4. Make the interface feel composed but not precious: useful navigation is always close.

### Color philosophy

Warm paper carries the page like a physical review. Deep aubergine gives the brand a memorable interior space. Pomegranate is a signal rather than a wash: links, active states, labels and actions only. Muted sage keeps explanatory copy quiet. Ink and rule gray provide contrast without visual noise.

### Layout paradigm

Use editorial packages instead of a generic dashboard grid: a dominant lead story, narrow supporting rail, typographic index rows, topic doorways and generous reading columns. On small screens, preserve sequence and priority rather than squeezing desktop columns.

### Signature elements

- TDR monogram in a simple open-page geometric mark.
- CSS editorial collage visuals that feel like abstract field notes, not stock photography.
- Pomegranate micro-signals: section labels, hairlines, index numbers and focused actions.

### Interaction and animation

Interactions should feel like turning a page: small upward shifts, underline reveals and restrained modal surfaces. Respect `prefers-reduced-motion`; no movement carries essential meaning. Search and sign-in open in focused, dismissible surfaces. Article tools provide copy-link and print actions.

### Typography

Literary serif stack: Iowan Old Style, Palatino Linotype, Palatino, Baskerville, Georgia. Grotesk stack: Inter, system-ui, Segoe UI. Headlines are sentence case with tight leading; metadata is compact sans with generous tracking. The stack falls back safely for multilingual content and future RTL support.

### Brand essence and voice

**Positioning:** Ideas, culture and public life—read closely, argued clearly.

**Personality:** serious, generous, searching.

Headlines should make a reader curious without overclaiming. CTAs should be precise and human: “Browse the archive”, “Bring us a question worth staying with”, “Keep the room open.”

### Wordmark

The wordmark pairs a TDR monogram with the full name in a literary serif. The mark is a compact geometric gesture—an open page without literal furniture, seals, crowns or copied mascots.

### Technical shape

The project remains a static-export Next.js App Router site for the existing Vercel pipeline. Content is typed in `src/data/tdr.ts` for this Stage 1 prototype, with stable route templates and public XML/JSON discovery files. Stage 2 can replace typed preview content with a structured CMS/API without changing the public information architecture.
