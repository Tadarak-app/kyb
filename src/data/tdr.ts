export type StoryFormat = "Essay" | "Review" | "Briefing" | "Dispatch" | "Conversation" | "Notebook";

export type Article = {
  slug: string;
  route: string;
  format: StoryFormat;
  section: string;
  title: string;
  dek: string;
  author: string;
  authorSlug: string;
  date: string;
  readTime: string;
  topic: string;
  art: "window" | "paper" | "river" | "room" | "signal" | "archive";
  featured?: boolean;
  body: string[];
  pullQuote?: string;
};

export const site = {
  name: "The Divan Review",
  shortName: "TDR",
  tagline: "Ideas, culture and public life—read closely, argued clearly.",
  origin: "Independent editorial project · Open access",
  canonical: "https://tdr-pk.vercel.app",
  edition: "Launch edition · 01",
  date: "26 December 2026",
} as const;

export const articles: Article[] = [
  {
    slug: "work-of-looking-again",
    route: "/essays/work-of-looking-again/",
    format: "Essay",
    section: "Ideas",
    title: "The work of looking again",
    dek: "Attention is not simply a private resource. It is one of the ways a public makes room for what it would rather not see.",
    author: "Nadia Hassan",
    authorSlug: "nadia-hassan",
    date: "26 December 2026",
    readTime: "9 min read",
    topic: "Attention",
    art: "window",
    featured: true,
    pullQuote: "To look again is to give the world a second chance at being more complicated.",
    body: [
      "There is a particular kind of tiredness that arrives before the day has properly begun. It is not the tiredness of work, exactly, but of being asked to receive too much of the world at once. Headlines, instructions, invitations and alarms compete for the same small patch of mind.",
      "In that atmosphere, attention is often described as a scarce personal asset. We are told to protect it, optimise it, place it in neat blocks. But attention also has a civic life. What we notice together becomes a rough draft of what we are prepared to care for together.",
      "A review publication has a modest role in this arrangement. It cannot make the world slower, and it should not pretend to stand outside its pressures. It can, however, stay with a question after the quickest answer has arrived. It can return to an image, a policy, a book or a voice and ask what the first reading left out.",
      "Looking again is not the same as looking harder. It is a practice of changing the angle. The second look may find evidence of an ordinary life where the first saw only a statistic; a contradiction where the first saw a position; a beginning where the first saw an ending.",
      "This is the work we hope to publish here: not certainty dressed as speed, but clarity earned through time. The Divan Review begins as a place for essays, criticism, reporting and conversation that allow a public subject to remain alive while it is being understood.",
    ],
  },
  {
    slug: "room-for-a-public",
    route: "/essays/room-for-a-public/",
    format: "Essay",
    section: "Society",
    title: "Making a room for a public",
    dek: "Institutions become legible in the small rituals through which people learn whether they are welcome, heard and able to return.",
    author: "Amina Yusuf",
    authorSlug: "amina-yusuf",
    date: "24 December 2026",
    readTime: "7 min read",
    topic: "Public life",
    art: "room",
    body: [
      "A public is not a crowd waiting to be counted. It is a relationship built through repeated invitations: come in, take a seat, read this, tell us what we missed.",
      "The architecture of a room makes some of those invitations before anyone speaks. Light, distance, the possibility of leaving and the presence of another person all tell us how participation might work.",
      "Digital publications have rooms too, even when their walls are made from type, links and time. Their choices about language, access and correction tell readers whether the room is built for display or exchange.",
    ],
  },
  {
    slug: "what-a-review-can-hold",
    route: "/reviews/what-a-review-can-hold/",
    format: "Review",
    section: "Culture",
    title: "What a review can hold",
    dek: "Criticism is not a verdict at the edge of culture. It is a form of company offered to the work and to the reader.",
    author: "Farah Ahmed",
    authorSlug: "farah-ahmed",
    date: "22 December 2026",
    readTime: "6 min read",
    topic: "Criticism",
    art: "paper",
    body: [
      "The best reviews make an object larger without making it vague. They add context, friction and a little more time for the reader to decide what the work is doing.",
      "A review can be generous without being polite. It can be exact without pretending that taste is a laboratory. What matters is the visible route between the thing reviewed and the claims made about it.",
      "This is why criticism belongs at the centre of a publication that takes public life seriously: it teaches us how to disagree while remaining close to the evidence of an encounter.",
    ],
  },
  {
    slug: "the-city-keeps-a-diary",
    route: "/dispatches/the-city-keeps-a-diary/",
    format: "Dispatch",
    section: "World",
    title: "The city keeps a diary",
    dek: "A dispatch on memory, movement and the everyday archives that survive official plans.",
    author: "Bilal Raza",
    authorSlug: "bilal-raza",
    date: "20 December 2026",
    readTime: "8 min read",
    topic: "Cities",
    art: "river",
    body: [
      "Cities remember in materials that are easy to overlook: a repaired step, a hand-painted direction, a shop that keeps the old name after the street has changed.",
      "To walk through a city is to move between official time and lived time. The map says one thing. The body, returning to the same corner years later, knows another.",
      "A dispatch should make that knowledge shareable without flattening it. It is part report, part listening exercise: a record of what a place says when no one is asking it to perform.",
    ],
  },
  {
    slug: "how-a-question-travels",
    route: "/interviews/how-a-question-travels/",
    format: "Conversation",
    section: "Interviews",
    title: "How a question travels",
    dek: "A conversation with Sana Malik about translation, belonging and the patient craft of making an idea available to another person.",
    author: "The Divan Review",
    authorSlug: "tdr-editors",
    date: "18 December 2026",
    readTime: "14 min read",
    topic: "Language",
    art: "signal",
    body: [
      "Questions do not stay where they are first asked. They gather context as they move between languages, generations and rooms.",
      "For Sana Malik, translation is less a bridge between two fixed banks than a way of noticing the water: the pauses, the missing words, the places where one culture’s certainty becomes another’s question.",
      "The conversation that follows has been edited for length and clarity. The meaning of the speaker’s words has not been altered.",
    ],
  },
  {
    slug: "a-briefing-on-the-long-present",
    route: "/briefings/a-briefing-on-the-long-present/",
    format: "Briefing",
    section: "Ideas",
    title: "A briefing on the long present",
    dek: "Three ways to think about decisions whose consequences will outlast the news cycle that produced them.",
    author: "Omar Siddiqui",
    authorSlug: "omar-siddiqui",
    date: "15 December 2026",
    readTime: "5 min read",
    topic: "Time",
    art: "archive",
    body: [
      "The immediate question is often the easiest part of a public decision to see. The harder work is tracing what continues after attention moves elsewhere.",
      "This briefing offers a simple vocabulary for that work: horizon, inheritance and repair. None is a prediction. Each is a prompt to make the future visible inside the present tense.",
      "Read it as a starting point, not a final word. Briefings should leave a reader better equipped to ask the next question.",
    ],
  },
  {
    slug: "notes-on-a-shared-table",
    route: "/articles/notes-on-a-shared-table/",
    format: "Notebook",
    section: "Culture",
    title: "Notes on a shared table",
    dek: "A short notebook on food, conversation and the social choreography of making enough room.",
    author: "Mariam Iqbal",
    authorSlug: "mariam-iqbal",
    date: "12 December 2026",
    readTime: "4 min read",
    topic: "Ritual",
    art: "paper",
    body: [
      "A table is one of the oldest editorial devices: it gathers separate things and asks us to read them in relation.",
      "The shared table is never only about what is served. It is also about who is expected, who is missing and who gets to decide when the conversation has ended.",
      "A notebook is allowed to stop before its argument is complete. Its task is to leave a useful mark on the page for a later reader to pick up.",
    ],
  },
];

export const topics = [
  { name: "Attention", slug: "attention", description: "How we notice, interpret and make time for the world around us.", articleSlugs: ["work-of-looking-again", "a-briefing-on-the-long-present"] },
  { name: "Public life", slug: "public-life", description: "Institutions, rituals and the shared spaces where a public becomes visible.", articleSlugs: ["room-for-a-public", "the-city-keeps-a-diary"] },
  { name: "Criticism", slug: "criticism", description: "The art of staying close to a work while making an argument about it.", articleSlugs: ["what-a-review-can-hold", "notes-on-a-shared-table"] },
  { name: "Cities", slug: "cities", description: "Urban memory, movement and the ordinary systems that shape belonging.", articleSlugs: ["the-city-keeps-a-diary", "room-for-a-public"] },
  { name: "Language", slug: "language", description: "Translation, voice and the politics of being understood.", articleSlugs: ["how-a-question-travels", "work-of-looking-again"] },
  { name: "Time", slug: "time", description: "What the present inherits, and what it leaves behind.", articleSlugs: ["a-briefing-on-the-long-present", "the-city-keeps-a-diary"] },
];

export const authors = [
  { name: "Nadia Hassan", slug: "nadia-hassan", role: "Writer and editor", bio: "Nadia writes about attention, public language and the ways institutions become part of everyday life.", articleSlugs: ["work-of-looking-again"] },
  { name: "Amina Yusuf", slug: "amina-yusuf", role: "Essayist", bio: "Amina’s work follows the relationship between public space, care and belonging.", articleSlugs: ["room-for-a-public"] },
  { name: "Farah Ahmed", slug: "farah-ahmed", role: "Critic", bio: "Farah writes about books, film and the forms of attention criticism makes possible.", articleSlugs: ["what-a-review-can-hold"] },
  { name: "Bilal Raza", slug: "bilal-raza", role: "Reporter", bio: "Bilal reports from cities and communities, with a focus on memory and movement.", articleSlugs: ["the-city-keeps-a-diary"] },
];

export const sections = ["Ideas", "Culture", "Society", "World", "Interviews", "Reviews"];

export function findArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function articlesForSection(section: string) {
  return articles.filter((article) => article.section.toLowerCase() === section.toLowerCase() || (section === "Reviews" && article.format === "Review"));
}
