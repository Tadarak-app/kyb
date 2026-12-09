"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import type { Opportunity } from "@/types/kyb";
import { statusLabel } from "@/data/opportunities";

export function OpportunityCard({ item }: { item: Opportunity }) {
  const label = item.slug === "kenya-chapter" ? "Upcoming · volunteer recruitment opening soon" : statusLabel(item.status);
  return (
    <article className="card opportunity-card">
      <div className="card-meta"><span className="badge">{item.category}</span><span className={`badge${item.status === "upcoming" ? " badge-upcoming" : " badge-pending"}`}>{label}</span></div>
      <h3>{item.title}</h3><p>{item.summary}</p>
      <hr className="rule card-rule" />
      <div className="card-end"><p className="small"><strong>{item.cost}</strong>{item.kind === "program" ? " · supplied program profile" : " · initiative profile"}</p><Link className="inline-link card-link" href={`/opportunities/${item.slug}`}>View profile <ArrowRight size={15} /></Link></div>
    </article>
  );
}

export function OpportunityExplorer({ items }: { items: Opportunity[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All themes");
  const [status, setStatus] = useState("All statuses");
  const categories = ["All themes", ...Array.from(new Set(items.map((item) => item.category)))];
  const filtered = useMemo(() => items.filter((item) =>
    `${item.title} ${item.category} ${item.leader} ${item.summary}`.toLowerCase().includes(query.trim().toLowerCase()) &&
    (category === "All themes" || item.category === category) &&
    (status === "All statuses" || item.status === status),
  ), [items, query, category, status]);
  const hasFilters = Boolean(query.trim()) || category !== "All themes" || status !== "All statuses";
  const reset = () => { setQuery(""); setCategory("All themes"); setStatus("All statuses"); };

  return (
    <>
      <div className="directory-controls">
        <label><span className="field-label">Search opportunities</span><input className="field" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Title, theme, or facilitator" /></label>
        <label><span className="field-label">Theme</span><select className="field" value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label><span className="field-label">Status</span><select className="field" value={status} onChange={(event) => setStatus(event.target.value)}><option>All statuses</option><option value="details-pending">Details pending</option><option value="upcoming">Recruitment upcoming</option></select></label>
      </div>
      {hasFilters && <div className="filter-state"><div className="filter-chips" aria-label="Active filters">
        {query.trim() && <button className="filter-chip" onClick={() => setQuery("")}>Search: “{query.trim()}” <X size={14} aria-hidden="true" /><span className="sr-only">Remove search filter</span></button>}
        {category !== "All themes" && <button className="filter-chip" onClick={() => setCategory("All themes")}>Theme: {category} <X size={14} aria-hidden="true" /><span className="sr-only">Remove theme filter</span></button>}
        {status !== "All statuses" && <button className="filter-chip" onClick={() => setStatus("All statuses")}>Status: {status === "upcoming" ? "Recruitment upcoming" : "Details pending"} <X size={14} aria-hidden="true" /><span className="sr-only">Remove status filter</span></button>}
      </div><button className="reset-button" onClick={reset}>Reset filters</button></div>}
      <p className="result-count" role="status" aria-live="polite" aria-atomic="true">{filtered.length} {filtered.length === 1 ? "profile" : "profiles"} shown</p>
      {filtered.length ? <div className="grid-3">{filtered.map((item) => <OpportunityCard key={item.slug} item={item} />)}</div> : <div className="empty"><h3>No profiles match those filters</h3><p>Try another search or clear the active filters.</p><button className="btn secondary small-btn" onClick={reset}>Reset filters</button></div>}
    </>
  );
}
