# KYB website delivery ToDo

## Public site, navigation and responsive behavior
- [ ] Build a responsive, accessible website with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.
- [ ] Implement routes for `/`, `/opportunities`, `/opportunities/[slug]`, `/about`, `/about/people`, `/about/affiliation`, `/impact`, `/partners`, `/stories`, `/stories/[slug]`, `/resources`, `/contact`, `/safeguarding`, `/privacy`, and `/accessibility`; provide a custom not-found route for `/404` and unknown URLs.
- [ ] Include semantic landmarks, skip link, visible keyboard focus, keyboard-operable mobile navigation and filters, descriptive accessible labels, and `prefers-reduced-motion` support.
- [ ] Match the blueprint at mobile, tablet, and desktop sizes (320px, 768px, 1440px); prevent horizontal overflow and preserve reading order.
- [ ] Use the supplied palette: ink `#142B2B`, primary teal `#145C5A`, hover teal `#0F4947`, warm ivory `#FAF8F2`, white `#FFFFFF`, sage `#E7EFEB`, amber `#D69A36`, muted text `#526361`, border `#D8E1DC`, success `#226847`, and error `#A12D2D`. Use white text on teal, ink text on amber, and keep amber out of small text.
- [ ] Use no unapproved logos, third-party photography, synthetic event imagery, invented identity marks, partner endorsement, or unlicensed fonts. The supplied materials contain no approved visual assets, so use a text wordmark and CSS-only decorative elements.

## KYB facts, opportunity listings and content integrity
- [ ] State that KYB is youth-led and was founded in 2024 by Siddiqa Wassan in Khairpur, Pakistan; use only supplied founding and role details for the founder.
- [ ] Present the mission as improving access to global opportunities, especially for underserved and underrepresented youth.
- [ ] Include the supplied Business for Youth (South Korea) / Business For Youth — Khairpur, Pakistan relationship with careful attribution; do not add governance, legal status, parent confirmation, or endorsement not provided.
- [ ] Include profile cards for the Public Speaking Workshop led by Amna Rehman, the KYB Research Cohort led by Ashley Chifamba, and the Climate Change & Sustainability Workshop led by Bisma DJ. Display “Free” only for these listings, which were supplied as free; identify missing dates, format, eligibility, language, schedule, and registration details as unconfirmed rather than inventing them.
- [ ] Include the upcoming KYB Kenya Chapter led by Timothy Peter, with volunteer recruitment marked as upcoming, and the Strategic Expansion Initiative with Eliud Cheruiyot. Attribute titles, affiliations, awards, and credentials to supplied KYB profile information; obtain final permission before public handover.
- [ ] Keep geographic reach claims (including the supplied “32 countries” claim) labeled as supplied profile/network claims, not participant counts or outcomes. Show an editable as-of date and a link to the supplied KYB Instagram profile as the source context.
- [ ] Do not invent metrics, testimonials, donors, legal/registration status, event dates, open applications, participant counts, or outcomes.
- [ ] Build searchable/filterable opportunity cards and opportunity detail pages, with explicit status and no dead application CTA. Add working story search/filter controls and a truthful empty state when approved stories are unavailable.
- [ ] Keep partner, contact, donation, newsletter, application, and resource paths free of fake forms, dead signup flows, or unsupported promises. Use only the supplied Instagram profile as a public social/contact route; do not promise a response time.
- [ ] Keep safeguarding, privacy, and accessibility policy links out of public navigation until approved text and contacts are supplied. Direct policy routes must clearly say approved policy text is pending and must not imply assurances.

## GitHub, Vercel and delivery checks
- [ ] Produce a clean, reproducible project with checked-in configuration, no committed secrets, and no TypeScript or production build errors.
- [ ] Obtain the platform’s required owner confirmation for a new private GitHub repository, transfer the latest accepted project checkpoint to its `main` branch, and complete the canonical repository switch without force-pushing.
- [ ] Connect the GitHub repository to a Vercel project so the production branch deploys and pull requests receive preview deployments where the account plan/settings permit.
- [ ] Verify the published Vercel URL and representative page/route responses; check the opportunity and story filtering implementation, route manifest, keyboard/reduced-motion support, and layout at 320px, 768px, and 1440px.
- [ ] Hand off the GitHub repository URL, live Vercel URL, implemented routes/features, and KYB items still needing approval or real endpoints.
