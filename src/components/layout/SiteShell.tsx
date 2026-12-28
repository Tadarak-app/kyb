"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { site } from "@/data/tdr";

const primaryLinks = [
  ["Latest", "/latest/"],
  ["Statecraft", "/statecraft/"],
  ["Humanities", "/humanities/"],
  ["Tech & Society", "/tech-society/"],
  ["Audio", "/audio/"],
  ["Archive", "/archive/"],
  ["Editorial Policy", "/editorial-policy/"],
] as const;

const menuGroups = [
  { title: "Niches", links: [["Statecraft", "/statecraft/"], ["Humanities", "/humanities/"], ["Tech & Society", "/tech-society/"]] },
  { title: "Read", links: [["Latest", "/latest/"], ["Archive", "/archive/"], ["Editorial Policy", "/editorial-policy/"], ["Charter", "/charter/"]] },
  { title: "About", links: [["About", "/about/"], ["Editorial team", "/editorial-team/"], ["Independence", "/independence/"], ["Corrections", "/corrections/"]] },
] as const;

function SignInModal({ onClose }: { onClose: () => void }) {
  const [status, setStatus] = useState("");
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="signin-title"><button className="icon-button modal-close" onClick={onClose} aria-label="Close sign in dialog"><X size={20} /></button><span className="section-label">Admin access</span><h2 id="signin-title">Sign in to TDR</h2><p className="modal-intro">Editorial administration is restricted to authorised TDR team members. There is no public registration.</p><form onSubmit={(event) => { event.preventDefault(); setStatus("Authentication is ready to connect. No public account was created."); }}><label className="form-label" htmlFor="admin-email">Email or username</label><input className="text-input" id="admin-email" name="email" autoComplete="username" required /><label className="form-label" htmlFor="admin-password">Password</label><input className="text-input" id="admin-password" name="password" type="password" autoComplete="current-password" required /><button className="button button-primary form-submit" type="submit">Continue <ArrowUpRight size={16} /></button><p className="form-status" aria-live="polite">{status}</p></form></section></div>;
}

function SearchPanel({ onClose }: { onClose: () => void }) {
  return <div className="search-panel" role="dialog" aria-label="Search TDR"><div className="search-panel-inner wrap"><div className="search-heading"><span className="section-label">Search the review</span><button className="icon-button" onClick={onClose} aria-label="Close search"><X size={20} /></button></div><form className="search-form" action="/search/"><Search size={21} aria-hidden="true" /><input name="q" placeholder="Title, author, topic or format" aria-label="Search title, author, topic or format" autoFocus /><button className="button button-primary" type="submit">Search</button></form><div className="search-suggestions"><span className="small-caps">Try a doorway</span><Link href="/latest/" onClick={onClose}>Latest <ArrowUpRight size={14} /></Link><Link href="/archive/" onClick={onClose}>Archive <ArrowUpRight size={14} /></Link></div></div></div>;
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false); const [searchOpen, setSearchOpen] = useState(false); const [signInOpen, setSignInOpen] = useState(false); const pathname = usePathname();
  const isCurrent = (href: string) => href === "/" ? pathname === href : pathname.startsWith(href.replace(/\/$/, ""));
  return <><div className="utility-bar"><div className="wrap utility-inner"><span>{site.date} <span className="utility-divider">/</span> {site.edition}</span><div className="utility-links"><button onClick={() => setSearchOpen(true)}><Search size={14} /> Search</button><button onClick={() => setSignInOpen(true)}>Sign in</button></div></div></div><header className="site-header"><div className="wrap masthead-row"><Link href="/" className="brand" aria-label="The Divan Review home"><img className="brand-logo" src="/images/tdr-logo.jpeg" alt="The Divan Review logo" /><span className="sr-only">The Divan Review</span></Link><p className="tagline">{site.tagline}</p><div className="masthead-actions"><button className="icon-button menu-trigger" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="site-navigation" aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button><button className="button support-button" onClick={() => setSignInOpen(true)}>Sign in</button></div></div><div className="wrap nav-row" id="site-navigation"><nav className={`primary-nav${menuOpen ? " is-open" : ""}`} aria-label="Primary navigation">{primaryLinks.map(([label, href]) => <Link key={href} href={href} className={isCurrent(href) ? "is-active" : undefined} aria-current={isCurrent(href) ? "page" : undefined} onClick={() => setMenuOpen(false)}>{label}</Link>)}</nav><button className="menu-label" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>Menu <Menu size={16} /></button></div>{menuOpen && <div className="drawer"><div className="wrap drawer-grid">{menuGroups.map((group) => <section key={group.title}><span className="small-caps">{group.title}</span>{group.links.map(([label, href]) => <Link key={href} href={href} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={13} /></Link>)}</section>)}</div></div>}</header>{searchOpen && <SearchPanel onClose={() => setSearchOpen(false)} />}{signInOpen && <SignInModal onClose={() => setSignInOpen(false)} />}</>;
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="wrap footer-grid"><div className="footer-intro"><Link href="/" className="brand footer-brand"><img className="brand-logo" src="/images/tdr-logo.jpeg" alt="The Divan Review logo" /></Link><p>{site.tagline}</p><p className="footer-note">An independent, open-access review committed to clear argument and public truth.</p></div><div><span className="small-caps">Read</span><Link href="/latest/">Latest</Link><Link href="/archive/">Archive</Link><Link href="/editorial-policy/">Editorial Policy</Link><Link href="/charter/">Charter</Link></div><div><span className="small-caps">About</span><Link href="/about/">About</Link><Link href="/editorial-team/">Editorial team</Link><Link href="/independence/">Independence</Link></div><div><span className="small-caps">Trust</span><Link href="/corrections/">Corrections</Link><Link href="/audio/">Audio</Link></div></div><div className="wrap footer-bottom"><span>© 2026 The Divan Review</span><div><Link href="/corrections/">Corrections</Link><Link href="/accessibility/">Accessibility</Link><Link href="/privacy/">Privacy</Link><a href="/rss.xml">RSS</a></div></div></footer>;
}
