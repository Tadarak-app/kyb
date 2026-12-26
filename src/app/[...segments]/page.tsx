import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock3, Headphones, ShieldCheck } from "lucide-react";
import { ArchiveExplorer } from "@/components/tdr/ArchiveExplorer";
import { ArticleTools } from "@/components/tdr/ArticleTools";
import { AdminLoginForm } from "@/components/tdr/AdminLoginForm";
import { EditorialArt, PullQuote, ReadingMeta, SectionLabel, StoryCard } from "@/components/tdr/Editorial";
import { SubmissionForm } from "@/components/tdr/SubmissionForm";
import { articles, articlesForSection, authors, findArticle, site, topics } from "@/data/tdr";

const staticPaths = [
  "latest", "ideas", "culture", "society", "world", "interviews", "audio", "reviews", "archive", "about", "submit", "membership", "events", "contact", "search", "editorial-team", "independence", "corrections", "conflicts-of-interest", "copyright", "ai-policy", "accessibility", "privacy", "admin/login", "topics/attention", "topics/public-life", "topics/criticism", "topics/cities", "topics/language", "topics/time", "authors/nadia-hassan", "authors/amina-yusuf", "authors/farah-ahmed", "authors/bilal-raza", "authors/tdr-editors", "series/the-public-room", "issues/2027-01", "podcast/the-divan-conversation/episode-01", "newsletters/the-divan-letter",
  ...articles.map((article) => article.route.replace(/^\//, "").replace(/\/$/, "")),
];

export const dynamicParams = false;
export function generateStaticParams() { return staticPaths.map((path) => ({ segments: path.split("/") })); }

function articleFromSegments(segments: string[]) {
  const slug = segments.at(-1);
  return slug ? findArticle(slug) : undefined;
}

function titleForPath(path: string) {
  if (path === "latest") return "Latest";
  if (path === "archive") return "Archive";
  if (path === "about") return "About TDR";
  if (path.startsWith("topics/")) return `${topics.find((topic) => topic.slug === path.split("/")[1])?.name ?? "Topic"} topic`;
  const article = articleFromSegments(path.split("/"));
  return article?.title ?? "The Divan Review";
}

export async function generateMetadata({ params }: { params: Promise<{ segments: string[] }> }): Promise<Metadata> {
  const { segments } = await params;
  const path = segments.join("/");
  const article = articleFromSegments(segments);
  const title = article?.title ?? titleForPath(path);
  const description = article?.dek ?? "Explore essays, criticism, reporting and conversations from The Divan Review.";
  const canonical = `${site.canonical}/${path}/`;
  return { title, description, alternates: { canonical }, openGraph: { title, description, url: canonical, type: article ? "article" : "website", siteName: site.name }, twitter: { card: "summary_large_image", title, description } };
}

function PageIntro({ eyebrow, title, lead, note }: { eyebrow: string; title: string; lead: string; note?: string }) {
  return <header className="page-intro wrap"><div><SectionLabel>{eyebrow}</SectionLabel><h1>{title}</h1></div><div className="page-intro-copy"><p className="lede">{lead}</p>{note && <p className="small muted">{note}</p>}</div></header>;
}

function BackLink({ children = "Back to the archive" }: { children?: React.ReactNode }) {
  return <Link className="back-link" href="/archive/"><ArrowRight size={15} style={{ transform: "rotate(180deg)" }} /> {children}</Link>;
}

function ArticlePage({ article }: { article: NonNullable<ReturnType<typeof articleFromSegments>> }) {
  const related = articles.filter((item) => item.slug !== article.slug).slice(0, 3);
  return <>
    <div className="reading-progress" aria-hidden="true" />
    <article className="article-page">
      <div className="wrap article-top"><BackLink /><ReadingMeta article={article} /><h1>{article.title}</h1><p className="article-dek">{article.dek}</p><div className="article-author"><span className="author-avatar">{article.author.split(" ").map((part) => part[0]).join("")}</span><span>By <Link href={`/authors/${article.authorSlug}/`}>{article.author}</Link><small>{article.date} · {article.readTime}</small></span></div><ArticleTools /></div>
      <div className="wrap article-hero"><EditorialArt variant={article.art} /><p className="image-caption">Editorial visual for {article.title}. TDR visual system / abstract study.</p></div>
      <div className="article-layout wrap"><div className="article-body"><p className="article-status"><CheckCircle2 size={15} /> Original {article.format.toLowerCase()} · Open access</p>{article.body.map((paragraph, index) => <span key={`${article.slug}-${index}`}>{index === 2 && article.pullQuote ? <PullQuote>{article.pullQuote}</PullQuote> : null}<p>{paragraph}</p></span>)}<div className="article-disclosure"><ShieldCheck size={18} /><div><strong>Editorial note</strong><p>This is a TDR launch-edition preview. Any translated, AI-assisted or synthetic-media contribution will carry a clear disclosure on publication.</p></div></div><div className="references"><SectionLabel>Further reading</SectionLabel><h2>Stay with the question</h2><p>Related references and source notes will appear here when an article calls for them.</p></div></div><aside className="article-aside"><div className="aside-box"><SectionLabel>In this piece</SectionLabel><a href="#main">The argument</a><a href="#further-reading">Further reading</a><a href="#related">Related work</a></div><div className="aside-box"><SectionLabel>Share</SectionLabel><ArticleTools /></div></aside></div>
      <section className="related-section" id="related"><div className="wrap"><div className="section-heading"><div><SectionLabel>Continue reading</SectionLabel><h2>Related work</h2></div><Link className="text-link" href="/archive/">All pieces <ArrowRight size={15} /></Link></div><div className="related-grid">{related.map((item) => <StoryCard key={item.slug} article={item} />)}</div></div></section>
    </article>
  </>;
}

function SectionPage({ section }: { section: string }) {
  const items = articlesForSection(section);
  const label = section === "Reviews" ? "Reviews" : section;
  return <><PageIntro eyebrow="Section" title={label} lead={section === "Ideas" ? "Arguments, explainers and essays for making sense of the present." : section === "Culture" ? "Books, film, music, art and the work of criticism." : `A TDR doorway into ${section.toLowerCase()}, with room for context and contradiction.`} note="Sections express what the publication is about. Topics let pieces travel across them." /><section className="wrap section-sm"><div className="section-heading"><div><SectionLabel>{items.length} pieces in preview</SectionLabel><h2>Read from {label.toLowerCase()}</h2></div><Link className="text-link" href="/archive/">Archive index <ArrowRight size={15} /></Link></div><div className="section-story-grid">{items.map((article) => <StoryCard key={article.slug} article={article} />)}</div></section></>;
}

function TopicPage({ slug }: { slug: string }) {
  const topic = topics.find((item) => item.slug === slug);
  if (!topic) notFound();
  const topicArticles = topic.articleSlugs.map((articleSlug) => findArticle(articleSlug)).filter(Boolean);
  return <><PageIntro eyebrow="Topic" title={topic.name} lead={topic.description} note="Topic pages gather work across sections, formats and points of view." /><section className="wrap topic-feature"><div className="topic-definition"><SectionLabel>Editor’s note</SectionLabel><p>Follow this subject through essays, criticism, reporting and conversation. The goal is not to close the topic down, but to make its connections easier to see.</p><Link className="text-link" href="/archive/">Explore all topics <ArrowRight size={15} /></Link></div><div className="topic-article-list">{topicArticles.map((article) => article && <StoryCard key={article.slug} article={article} />)}</div></section></>;
}

function AuthorPage({ slug }: { slug: string }) {
  const author = authors.find((item) => item.slug === slug);
  if (!author) notFound();
  const authorArticles = author.articleSlugs.map((articleSlug) => findArticle(articleSlug)).filter(Boolean);
  return <><PageIntro eyebrow="Author" title={author.name} lead={author.bio} note={author.role} /><section className="wrap author-page-grid"><div className="author-card"><div className="author-avatar author-avatar-large">{author.name.split(" ").map((part) => part[0]).join("")}</div><SectionLabel>Contributor profile</SectionLabel><p>Author pages make a contributor’s work, role and related topics visible without reducing a person to a byline.</p></div><div><div className="section-heading"><div><SectionLabel>{authorArticles.length} pieces in preview</SectionLabel><h2>Selected work</h2></div></div><div className="section-story-grid">{authorArticles.map((article) => article && <StoryCard key={article.slug} article={article} />)}</div></div></section></>;
}

function ArchivePage() {
  return <><PageIntro eyebrow="Archive" title="A searchable memory of the review" lead="Browse the latest stream, then move by date, topic, author, series or issue. TDR keeps the trail visible as the publication grows." note="The launch edition is intentionally small. The system is designed to grow without losing context." /><section className="wrap archive-index"><div className="archive-paths"><Link href="/latest/"><span>01</span><strong>Latest</strong><small>Chronological stream</small></Link><Link href="/topics/attention/"><span>02</span><strong>Topics</strong><small>Editorial subject pages</small></Link><Link href="/authors/nadia-hassan/"><span>03</span><strong>Authors</strong><small>Contributor pages</small></Link><Link href="/issues/2027-01/"><span>04</span><strong>Issues</strong><small>Collected editions</small></Link></div><div className="archive-browser-wrap"><div className="section-heading"><div><SectionLabel>Search and filter</SectionLabel><h2>Find a piece</h2></div></div><ArchiveExplorer /></div></section></>;
}

function AboutPage() {
  return <><PageIntro eyebrow="About The Divan Review" title="A room for serious conversation." lead="The Divan Review is an independent review and ideas publication examining culture, society, politics, literature and public life through critical essays, reporting, reviews and conversations." /><section className="wrap about-grid"><div><SectionLabel>Mission & values</SectionLabel><h2>Open access. Editorial seriousness. A wider conversation.</h2><p>We publish work that is clear about its point of view and careful with its evidence. We welcome emerging writers alongside experienced contributors, and we make the editorial route visible wherever possible.</p><p>“Divan” names a place of gathering, discussion, poetry, reflection and exchange. TDR uses the name as an invitation rather than a claim to final authority.</p></div><div className="about-aside"><div><SectionLabel>At launch</SectionLabel><p>Essays · reviews · briefings · dispatches · conversations · notebooks</p></div><div><SectionLabel>Access model</SectionLabel><p>Open access first, supported by readers, events and future membership products that earn their place.</p></div><div><SectionLabel>Editorial promise</SectionLabel><p>Clear authorship, visible corrections, contributor care and disclosure of material AI assistance.</p></div></div></section><section className="wrap governance-grid"><Link href="/editorial-team/"><SectionLabel>People</SectionLabel><h3>Editorial team <ArrowUpRight size={16} /></h3><p>Who shapes the review.</p></Link><Link href="/independence/"><SectionLabel>Standards</SectionLabel><h3>Independence <ArrowUpRight size={16} /></h3><p>How editorial judgment stays accountable.</p></Link><Link href="/corrections/"><SectionLabel>Trust</SectionLabel><h3>Corrections <ArrowUpRight size={16} /></h3><p>How we repair the record.</p></Link></section></>;
}

function GovernancePage({ slug }: { slug: string }) {
  const pages: Record<string, { eyebrow: string; title: string; lead: string; sections: [string, string][] }> = {
    "editorial-team": { eyebrow: "Governance", title: "The people in the room", lead: "TDR will publish the roles, responsibilities and relevant disclosures of its editorial team.", sections: [["Editorial roles", "Editors commission, develop and fact-check work while keeping the final publishing decision accountable to the publication’s standards."], ["Contributor care", "We aim to make expectations, timelines, rights and accessibility support clear before work begins."]] },
    independence: { eyebrow: "Governance", title: "Editorial independence", lead: "A publication’s credibility depends on readers knowing who can influence its editorial judgment.", sections: [["Our position", "TDR separates editorial decisions from sponsorship, reader support and future membership products. Support does not buy coverage or a favorable review."], ["Transparency", "Material conflicts, funding relationships and relevant corrections will be made visible alongside the work they affect."]] },
    corrections: { eyebrow: "Standards", title: "Corrections are part of the record", lead: "When TDR gets something wrong, the correction should be as legible as the original mistake.", sections: [["What we correct", "We correct factual errors, misleading omissions and attribution problems. We distinguish corrections from updates, clarifications and editorial changes."], ["How to contact us", "Send a specific note with the article URL, the claim in question and a source or explanation. The contact route will be connected before launch."]] },
    "conflicts-of-interest": { eyebrow: "Standards", title: "Conflicts of interest", lead: "Readers should be able to see relationships that could reasonably affect an author’s or editor’s judgment.", sections: [["Disclosure", "Authors and editors will disclose relevant financial, professional, personal or institutional relationships before publication."], ["Editorial response", "A disclosed relationship does not automatically disqualify a piece; it may change who edits, reviews or publishes it."]] },
    copyright: { eyebrow: "Standards", title: "Copyright and reuse", lead: "The work belongs to its authors, and readers deserve clear terms for sharing it.", sections: [["Author rights", "TDR will publish an explicit contributor agreement covering first publication, attribution, edits, archive permanence and reuse."], ["Readers and educators", "We want responsible quotation, linking and educational reuse to be straightforward. Exact licence terms will be added before launch."]] },
    "ai-policy": { eyebrow: "Standards", title: "AI and synthetic media policy", lead: "TDR will not publish undisclosed machine-generated writing, invented citations, synthetic quotations or fabricated reporting.", sections: [["Disclosure", "Material AI assistance in research, translation, editing, image-making, audio or video must be declared to the editor and labelled for readers where relevant."], ["Editorial responsibility", "The named author remains responsible for accuracy, rights, originality and the final work. Tools do not become sources, witnesses or bylines."]] },
    accessibility: { eyebrow: "Access", title: "Accessibility is editorial work", lead: "A publication is not open if its words, forms or media cannot be used by the people it hopes to reach.", sections: [["Product commitments", "TDR targets WCAG 2.2 AA contrast, keyboard access, visible focus, reduced motion, semantic headings, alt text, captions, transcripts and accessible forms."], ["Keep telling us", "Accessibility is an ongoing practice. Contact us with a barrier and, where possible, the route or format that would help you participate."]] },
    privacy: { eyebrow: "Privacy", title: "A small-data publication", lead: "TDR will collect the least personal data needed to publish, communicate and understand how the site is used.", sections: [["What we plan to measure", "Privacy-conscious events may include article views, reading depth, search, newsletter signups, audio play and submissions. We will not trade reader identity for advertising."], ["Future details", "A complete cookie and privacy notice, retention schedule and contact route will be published before any collection beyond this prototype is enabled."]] },
  };
  const page = pages[slug];
  if (!page) notFound();
  return <><PageIntro eyebrow={page.eyebrow} title={page.title} lead={page.lead} /><section className="reading policy-reading">{page.sections.map(([heading, copy]) => <section className="policy-section" key={heading}><SectionLabel>{heading}</SectionLabel><h2>{heading}</h2><p>{copy}</p></section>)}<div className="policy-callout"><ShieldCheck size={18} /><p>This is a structural Stage 1 policy page. Editorial owners should review and approve final wording before public launch.</p></div></section></>;
}

function SubmissionPage() {
  return <><PageIntro eyebrow="Participate" title="Bring us a question worth staying with." lead="TDR welcomes original essays, reviews, briefings, dispatches, conversations and notebooks from emerging and established writers." note="We do not promise publication. We do promise a clear route through the editorial process." /><section className="wrap submission-layout"><div className="submission-guidance"><SectionLabel>Before you send</SectionLabel><h2>What we look for</h2><ul><li>A clear point of view and a real question.</li><li>Readable, well-supported work that respects its subjects.</li><li>Originality, rights clarity and a willingness to revise.</li><li>Disclosure of material AI, translation or synthetic-media assistance.</li></ul><div className="submission-process"><SectionLabel>Our route</SectionLabel><p>Intake → scope check → editor assignment → developmental edit → fact and rights check → copy edit → author review → publication.</p></div></div><div><SubmissionForm /></div></section></>;
}

function MembershipPage() {
  return <><PageIntro eyebrow="Support TDR" title="Keep the room open." lead="The Divan Review begins with an open-access promise. Reader support helps us make time for reporting, editing, contributor care and accessible formats." /><section className="wrap membership-grid"><div className="membership-feature"><SectionLabel>At launch</SectionLabel><h2>Support without a hard paywall.</h2><p>Support TDR as a reader, join a public event or share the work with someone who will argue with it. A future membership layer will only arrive when its benefits are reliable and worth the ask.</p><Link className="button button-accent" href="/contact/">Talk to TDR <ArrowUpRight size={16} /></Link></div><div className="benefit-list"><div><Clock3 size={19} /><h3>Time for better work</h3><p>Research and editing do not have to move at the speed of a feed.</p></div><div><Headphones size={19} /><h3>More than articles</h3><p>Future audio, events and dossiers should deepen the reading, not close it off.</p></div><div><ShieldCheck size={19} /><h3>Editorial independence</h3><p>Support helps protect a publication’s ability to make its own choices.</p></div></div></section></>;
}

function AudioPage() {
  return <><PageIntro eyebrow="Audio" title="The Divan Conversation" lead="One dependable show for interviews, roundtables and the questions that keep moving after the recording ends." /><section className="wrap audio-hub"><div className="audio-hub-feature"><div className="audio-hub-art"><EditorialArt variant="signal" /></div><div><SectionLabel>Latest episode</SectionLabel><h2><Link href="/podcast/the-divan-conversation/episode-01/">How a question travels</Link></h2><p>A conversation with Sana Malik about translation, belonging and the patient craft of making an idea available to another person.</p><span className="story-byline">32 min · transcript available · Episode 01</span><Link className="button button-dark" href="/podcast/the-divan-conversation/episode-01/">Open episode <ArrowUpRight size={16} /></Link></div></div><div className="transcript-note"><Headphones size={18} /><p>Every TDR episode will include a transcript, chapter markers, related reading and a clear show identity.</p></div></section></>;
}

function NewsletterPage() {
  return <><PageIntro eyebrow="Newsletter" title="The Divan Letter" lead="One editor’s note, selected reading, one short original observation and what’s coming next." note="Free · weekly · unsubscribe anytime" /><section className="wrap newsletter-page"><div className="newsletter-sheet"><SectionLabel>From the desk</SectionLabel><h2>A note for the week ahead.</h2><p>The Letter is a small way into the wider review: a considered selection rather than a louder inbox.</p><form className="newsletter-form"><label className="sr-only" htmlFor="newsletter-page-email">Email address</label><input id="newsletter-page-email" type="email" placeholder="Your email address" required /><button className="button button-primary" type="submit">Subscribe</button></form></div><div className="newsletter-expect"><SectionLabel>What you’ll receive</SectionLabel><p>One editorial note, three pieces worth your time, one cultural observation and a look at the next conversation or event.</p><div className="newsletter-rule" /><span className="small muted">No daily alerts. No paywall. No selling your address.</span></div></section></>;
}

function SearchPage() {
  return <><PageIntro eyebrow="Search" title="Find a way in." lead="Search will support title, author, topic, format and date as the archive grows." /><section className="reading search-page"><form className="search-form search-page-form" action="/search/"><input name="q" placeholder="Title, author, topic or format" aria-label="Search the review" /><button className="button button-primary" type="submit">Search</button></form><div className="empty-state"><SectionLabel>Try a doorway</SectionLabel><h2>Begin with a subject, not a blank page.</h2><p>Explore a topic, author or the latest stream while search indexing is connected.</p><div className="empty-links"><Link href="/topics/attention/">Attention <ArrowUpRight size={14} /></Link><Link href="/authors/nadia-hassan/">Nadia Hassan <ArrowUpRight size={14} /></Link><Link href="/latest/">Latest <ArrowUpRight size={14} /></Link></div></div></section></>;
}

function MiscPage({ path }: { path: string }) {
  if (path === "events") return <><PageIntro eyebrow="Participate" title="Events that make the publication a community." lead="Public conversations, recordings and accessible event notes will appear here as the programme develops." /><section className="reading empty-state"><SectionLabel>Coming next</SectionLabel><h2>There are no events listed yet.</h2><p>When an event is announced, this page will include speakers, venue or streaming information, accessibility notes and calendar links.</p><Link className="text-link" href="/contact/">Contact TDR <ArrowUpRight size={15} /></Link></section></>;
  if (path === "contact") return <><PageIntro eyebrow="Contact" title="Come into the room." lead="For editorial enquiries, corrections, event ideas and general notes, the contact route will be connected here." /><section className="reading contact-card"><SectionLabel>General contact</SectionLabel><h2>Tell us what you’re reading, noticing or questioning.</h2><p>The public contact address is being configured for launch. For now, use the submission route for pitches and the corrections policy for factual concerns.</p><div className="contact-links"><Link className="button button-dark" href="/submit/">Submit an idea <ArrowUpRight size={16} /></Link><Link className="text-link" href="/corrections/">Report a correction <ArrowRight size={15} /></Link></div></section></>;
  if (path === "latest") return <><PageIntro eyebrow="Latest" title="The latest from TDR" lead="A chronological stream of new essays, reviews, briefings, dispatches and conversations." /><section className="wrap section-sm"><div className="section-story-grid">{articles.map((article) => <StoryCard key={article.slug} article={article} />)}</div></section></>;
  return <SectionPage section={path.charAt(0).toUpperCase() + path.slice(1)} />;
}

export default async function ContentRoute({ params }: { params: Promise<{ segments: string[] }> }) {
  const { segments } = await params;
  const path = segments.join("/");
  const article = articleFromSegments(segments);
  if (article && ["articles", "essays", "reviews", "interviews", "dispatches", "briefings"].includes(segments[0])) return <ArticlePage article={article} />;
  if (path === "archive") return <ArchivePage />;
  if (path === "about") return <AboutPage />;
  if (path === "submit") return <SubmissionPage />;
  if (path === "membership") return <MembershipPage />;
  if (path === "audio") return <AudioPage />;
  if (path === "newsletters/the-divan-letter") return <NewsletterPage />;
  if (path === "search") return <SearchPage />;
  if (path === "admin/login") return <><PageIntro eyebrow="Restricted route" title="Admin sign in" lead="This route is reserved for authorised TDR editors and administrators." /><section className="reading admin-page"><div className="admin-card"><SectionLabel>Stage 1 structural gate</SectionLabel><h2>Sign in to TDR</h2><p>There is no public registration. The authentication provider and protected dashboard will be connected in Stage 2.</p><AdminLoginForm /><p className="small muted">Need editorial access? Contact the project owner.</p></div></section></>;
  if (path.startsWith("topics/")) return <TopicPage slug={segments[1]} />;
  if (path.startsWith("authors/")) return <AuthorPage slug={segments[1]} />;
  if (path === "series/the-public-room") return <><PageIntro eyebrow="Series" title="The Public Room" lead="A recurring dossier on the institutions, rituals and arguments through which a public becomes visible." /><section className="wrap section-sm"><div className="series-intro"><SectionLabel>Series note</SectionLabel><p>Each instalment brings together several forms around one question, allowing a reader to enter through an essay, review, conversation or dispatch.</p></div><div className="section-story-grid">{articles.slice(0, 4).map((item) => <StoryCard key={item.slug} article={item} />)}</div></section></>;
  if (path === "issues/2027-01") return <><PageIntro eyebrow="Issue 01 · January 2027" title="The first issue is a question." lead="A collected edition for the launch season, gathering work on attention, public life, criticism and time." /><section className="wrap issue-page"><div className="issue-note"><SectionLabel>Issue editor’s note</SectionLabel><p>The issue is a way to gather without pretending that a publication’s living archive has to stop moving. Read it as a sequence or follow a single thread.</p></div><div className="section-story-grid">{articles.slice(0, 5).map((item) => <StoryCard key={item.slug} article={item} />)}</div></section></>;
  if (path === "podcast/the-divan-conversation/episode-01") return <><PageIntro eyebrow="The Divan Conversation · Episode 01" title="How a question travels" lead="A conversation with Sana Malik about translation, belonging and the patient craft of making an idea available to another person." /><section className="wrap episode-page"><div className="episode-player"><div className="audio-mark"><Headphones size={21} /></div><div><strong>Episode 01</strong><span>32 min · transcript available</span></div><button className="button button-dark">Play episode <ArrowUpRight size={16} /></button></div><div className="episode-layout"><div><SectionLabel>About this episode</SectionLabel><p>Questions do not stay where they are first asked. They gather context as they move between languages, generations and rooms.</p><SectionLabel>Chapters</SectionLabel><ol className="chapter-list"><li><span>00:00</span>What a question carries</li><li><span>08:42</span>Translation as attention</li><li><span>19:10</span>Making room for uncertainty</li></ol></div><aside className="transcript-note"><Headphones size={18} /><p>Transcript and related reading are part of the episode page, so audio can be entered from more than one direction.</p></aside></div></section></>;
  if (["editorial-team", "independence", "corrections", "conflicts-of-interest", "copyright", "ai-policy", "accessibility", "privacy"].includes(path)) return <GovernancePage slug={path} />;
  if (["latest", "ideas", "culture", "society", "world", "interviews", "reviews", "events", "contact"].includes(path)) return <MiscPage path={path} />;
  notFound();
}
