import Link from "next/link";
import { ArrowUpRight, Clock3, Play, Quote } from "lucide-react";
import type { Article } from "@/data/tdr";

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return <span className="section-label">{children}</span>;
}

export function EditorialArt({ variant = "paper", compact = false }: { variant?: Article["art"]; compact?: boolean }) {
  return (
    <div className={`editorial-art art-${variant}${compact ? " is-compact" : ""}`} aria-hidden="true">
      <span className="art-sun" />
      <span className="art-frame art-frame-one" />
      <span className="art-frame art-frame-two" />
      <span className="art-line art-line-one" />
      <span className="art-line art-line-two" />
      <span className="art-block art-block-one" />
      <span className="art-block art-block-two" />
      <span className="art-caption">TDR / field note</span>
    </div>
  );
}

export function StoryCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  return (
    <article className={`story-card${featured ? " story-card-featured" : ""}`}>
      <Link href={article.route} className="story-art-link" aria-label={`Read ${article.title}`}>
        <EditorialArt variant={article.art} compact={!featured} />
      </Link>
      <div className="story-card-copy">
        <div className="story-meta"><SectionLabel>{article.section}</SectionLabel><span>{article.format}</span></div>
        <h3><Link href={article.route}>{article.title}</Link></h3>
        <p>{article.dek}</p>
        <div className="story-byline"><span>By {article.author}</span><span className="dot-separator">·</span><span>{article.readTime}</span></div>
      </div>
    </article>
  );
}

export function AudioCard() {
  return (
    <article className="audio-card">
      <div className="audio-mark"><Play size={17} fill="currentColor" aria-hidden="true" /></div>
      <div>
        <div className="story-meta"><SectionLabel>The Divan Conversation</SectionLabel><span>Episode 01 · 32 min</span></div>
        <h3><Link href="/podcast/the-divan-conversation/episode-01/">How a question travels</Link></h3>
        <p>A conversation about translation, belonging and the craft of making an idea available to another person.</p>
      </div>
      <Link className="text-link" href="/podcast/the-divan-conversation/episode-01/">Listen <ArrowUpRight size={15} /></Link>
    </article>
  );
}

export function PullQuote({ children }: { children: React.ReactNode }) {
  return <blockquote className="pull-quote"><Quote size={22} aria-hidden="true" /><p>{children}</p></blockquote>;
}

export function ReadingMeta({ article }: { article: Article }) {
  return <div className="reading-meta"><span>{article.section}</span><span>{article.format}</span><span><Clock3 size={14} aria-hidden="true" /> {article.readTime}</span><span>{article.date}</span></div>;
}
