import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, Sparkles } from "lucide-react";
import { AudioCard, EditorialArt, SectionLabel, StoryCard } from "@/components/tdr/Editorial";
import { articles, site, topics } from "@/data/tdr";

export default function Home() {
  const lead = articles[0];
  const supportStories = articles.slice(1, 4);
  const latest = articles.slice(4, 7);
  return (
    <>
      <section className="home-intro wrap">
        <div><span className="section-label">A new review for a changing public</span><h1>Ideas, culture and public life—<em>read closely, argued clearly.</em></h1></div>
        <div className="home-intro-note"><p>The Divan Review is an independent editorial project for essays, criticism, reporting and conversations that stay with the question.</p><Link className="text-link" href="/about/">What we’re building <ArrowUpRight size={15} /></Link></div>
      </section>

      <section className="lead-package wrap" aria-labelledby="lead-heading">
        <article className="lead-story">
          <Link href={lead.route} className="lead-art-link"><EditorialArt variant={lead.art} /></Link>
          <div className="lead-story-copy"><div className="story-meta"><SectionLabel>{lead.section}</SectionLabel><span>{lead.format}</span><span>{lead.readTime}</span></div><h2 id="lead-heading"><Link href={lead.route}>{lead.title}</Link></h2><p className="lead-dek">{lead.dek}</p><div className="story-byline"><span>By {lead.author}</span><span className="dot-separator">·</span><span>{lead.date}</span></div></div>
        </article>
        <div className="supporting-stories">{supportStories.map((article) => <StoryCard key={article.slug} article={article} />)}</div>
      </section>

      <section className="section section-rule" aria-labelledby="latest-heading"><div className="wrap"><div className="section-heading"><div><SectionLabel>Keep reading</SectionLabel><h2 id="latest-heading">Latest analysis</h2></div><Link className="text-link" href="/latest/">See all latest <ArrowRight size={15} /></Link></div><div className="latest-grid">{latest.map((article) => <StoryCard key={article.slug} article={article} />)}</div></div></section>

      <section className="section topic-section" aria-labelledby="topics-heading"><div className="wrap"><div className="section-heading"><div><SectionLabel>Doorways into the review</SectionLabel><h2 id="topics-heading">Topics</h2></div><p className="section-heading-note">A subject is not a tag here. It is an invitation to follow an idea across forms.</p></div><div className="topic-grid">{topics.slice(0, 6).map((topic, index) => <Link className="topic-tile" href={`/topics/${topic.slug}/`} key={topic.slug}><span className="topic-index">0{index + 1}</span><h3>{topic.name}</h3><p>{topic.description}</p><ArrowUpRight className="tile-arrow" size={18} /></Link>)}</div></div></section>

      <section className="section section-rule" aria-labelledby="selection-heading"><div className="wrap selection-grid"><div><SectionLabel>Editor's selection</SectionLabel><h2 id="selection-heading">A slower route through the week.</h2><p className="lede">A small, considered set of pieces for readers who want to follow an argument rather than only catch up with a feed.</p><Link className="button button-dark" href="/archive/">Browse the archive <ArrowRight size={16} /></Link></div><div className="selection-list">{articles.slice(0, 3).map((article, index) => <Link className="selection-item" href={article.route} key={article.slug}><span>0{index + 1}</span><div><SectionLabel>{article.format}</SectionLabel><h3>{article.title}</h3><p>{article.author} · {article.readTime}</p></div><ArrowUpRight size={16} /></Link>)}</div></div></section>

      <section className="section reviews-section" aria-labelledby="reviews-heading"><div className="wrap"><div className="section-heading"><div><SectionLabel>Objects, works, arguments</SectionLabel><h2 id="reviews-heading">Reviews & criticism</h2></div><Link className="text-link" href="/reviews/">The review desk <ArrowRight size={15} /></Link></div><div className="review-feature"><div className="review-feature-art"><EditorialArt variant="paper" /></div><div><div className="story-meta"><SectionLabel>Culture</SectionLabel><span>Review · 6 min read</span></div><h3><Link href="/reviews/what-a-review-can-hold/">What a review can hold</Link></h3><p>Criticism is not a verdict at the edge of culture. It is a form of company offered to the work and to the reader.</p><Link className="text-link" href="/reviews/what-a-review-can-hold/">Read the review <ArrowUpRight size={15} /></Link></div></div></div></section>

      <section className="section section-rule" aria-labelledby="conversation-heading"><div className="wrap conversation-grid"><div><SectionLabel>Conversation</SectionLabel><h2 id="conversation-heading">Questions that travel.</h2><p className="lede">Interviews and roundtables with people who make, study and reimagine public life.</p><Link className="text-link" href="/interviews/">Browse conversations <ArrowRight size={15} /></Link></div><StoryCard article={articles[4]} /></div></section>

      <section className="section media-strip" aria-label="Audio and newsletter"><div className="wrap media-grid"><AudioCard /><div className="newsletter-card"><div className="newsletter-icon"><Mail size={19} /></div><SectionLabel>The Divan Letter</SectionLabel><h2>A note for the week ahead.</h2><p>One editor’s note, selected reading, one short observation and what’s coming next.</p><form className="newsletter-form"><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" type="email" placeholder="Your email address" aria-label="Your email address" required /><button className="button button-primary" type="submit">Subscribe</button></form><span className="small muted">Free · weekly · unsubscribe anytime</span></div></div></section>

      <section className="archive-doorway wrap" aria-labelledby="archive-heading"><div className="archive-stamp"><Sparkles size={19} /><span>Est. 2026</span></div><div><SectionLabel>Archive</SectionLabel><h2 id="archive-heading">A publication is also a memory.</h2><p>Browse by date, topic, author, series or issue. The latest stream keeps moving; the archive keeps the trail.</p></div><Link className="button button-dark" href="/archive/">Browse the archive <ArrowUpRight size={16} /></Link></section>

      <section className="support-panel"><div className="wrap support-grid"><div><SectionLabel>Support TDR</SectionLabel><h2>Keep the room open.</h2><p className="lede">TDR begins as an open-access publication. Your support funds time for research, editing, contributor care and accessible formats.</p></div><div className="support-actions"><Link className="button button-accent" href="/membership/">Support the review <ArrowUpRight size={16} /></Link><span>Open access first · no hard paywall</span></div></div></section>
    </>
  );
}
