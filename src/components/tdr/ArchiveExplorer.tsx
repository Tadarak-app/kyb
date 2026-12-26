"use client";

import Link from "next/link";
import { ArrowUpRight, RotateCcw, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { articles, authors, topics } from "@/data/tdr";
import { SectionLabel } from "@/components/tdr/Editorial";

export function ArchiveExplorer() {
  const [query, setQuery] = useState("");
  const [format, setFormat] = useState("All formats");
  const [topic, setTopic] = useState("All topics");
  const [date, setDate] = useState("All dates");
  const result = useMemo(() => articles.filter((article) => {
    const haystack = `${article.title} ${article.dek} ${article.author} ${article.section} ${article.topic} ${article.format}`.toLowerCase();
    const queryMatch = haystack.includes(query.trim().toLowerCase());
    const formatMatch = format === "All formats" || article.format === format;
    const topicMatch = topic === "All topics" || article.topic === topic;
    const dateMatch = date === "All dates" || article.date.includes(date);
    return queryMatch && formatMatch && topicMatch && dateMatch;
  }), [query, format, topic, date]);
  const reset = () => { setQuery(""); setFormat("All formats"); setTopic("All topics"); setDate("All dates"); };
  return (
    <div className="archive-browser">
      <div className="archive-controls">
        <label className="search-field"><span className="sr-only">Search the archive</span><Search size={18} aria-hidden="true" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search title, author or topic" /></label>
        <label><span className="sr-only">Filter by format</span><select value={format} onChange={(event) => setFormat(event.target.value)}><option>All formats</option>{["Essay", "Review", "Briefing", "Dispatch", "Conversation", "Notebook"].map((value) => <option key={value}>{value}</option>)}</select></label>
        <label><span className="sr-only">Filter by topic</span><select value={topic} onChange={(event) => setTopic(event.target.value)}><option>All topics</option>{topics.map((item) => <option key={item.slug}>{item.name}</option>)}</select></label>
        <label><span className="sr-only">Filter by date</span><select value={date} onChange={(event) => setDate(event.target.value)}><option>All dates</option><option>December 2026</option></select></label>
      </div>
      <div className="archive-result-bar"><span>{result.length} {result.length === 1 ? "piece" : "pieces"}</span><button className="reset-link" onClick={reset}><RotateCcw size={14} /> Reset filters</button></div>
      {result.length ? <div className="archive-list">{result.map((article, index) => <article className="archive-row" key={article.slug}><span className="archive-number">{String(index + 1).padStart(2, "0")}</span><div><div className="story-meta"><SectionLabel>{article.section}</SectionLabel><span>{article.format}</span><span>{article.date}</span></div><h3><Link href={article.route}>{article.title}</Link></h3><p>{article.dek}</p><span className="story-byline">{article.author} · {article.readTime}</span></div><ArrowUpRight className="archive-arrow" size={17} /></article>)}</div> : <div className="empty-state"><SectionLabel>No exact match</SectionLabel><h2>Try a wider doorway.</h2><p>Search by a broad subject, or browse an author and topic from the archive index.</p><div className="empty-links">{authors.slice(0, 2).map((author) => <Link href={`/authors/${author.slug}/`} key={author.slug}>{author.name} <ArrowUpRight size={14} /></Link>)}{topics.slice(0, 2).map((item) => <Link href={`/topics/${item.slug}/`} key={item.slug}>{item.name} <ArrowUpRight size={14} /></Link>)}</div></div>}
    </div>
  );
}
