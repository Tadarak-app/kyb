"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Instagram, Menu, X } from "lucide-react";
import { organization } from "@/data/organization";

const links = [
  ["Opportunities", "/opportunities"],
  ["About KYB", "/about"],
  ["Impact", "/impact"],
  ["Partners", "/partners"],
  ["Stories", "/stories"],
  ["Contact", "/contact"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="site-header">
      <div className="wrap nav-row">
        <Link href="/" className="wordmark" aria-label="KYB home">KYB<small>Khairpur · Pakistan</small></Link>
        <button className="menu-button" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
        <nav id="primary-nav" className={`nav-links${open ? " open" : ""}`} aria-label="Main navigation">
          {links.map(([label, url]) => {
            const current = pathname === url || pathname.startsWith(`${url}/`);
            return <Link key={url} href={url} aria-current={current ? "page" : undefined} className={current ? "is-active" : undefined} onClick={() => setOpen(false)}>{label}</Link>;
          })}
        </nav>
        <Link className="btn small-btn nav-action" href="/opportunities">Explore opportunities <ArrowUpRight size={16} /></Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div><div className="wordmark footer-wordmark">KYB<small>Business For Youth — Khairpur, Pakistan</small></div><p className="small footer-tagline">Youth-led. Opportunity-focused.</p><a className="social-link" href={organization.instagram} target="_blank" rel="noreferrer">Instagram <Instagram size={15} /><span className="sr-only"> (opens in a new tab)</span></a></div>
          <div><h3>Explore</h3><Link href="/opportunities">Opportunities</Link><Link href="/stories">Stories</Link><Link href="/resources">Resources</Link></div>
          <div><h3>Organization</h3><Link href="/about">About KYB</Link><Link href="/about/people">People</Link><Link href="/about/affiliation">Affiliation</Link><Link href="/impact">Impact</Link></div>
          <div><h3>Participate</h3><Link href="/partners">Partners</Link><Link href="/contact">Contact</Link><a href={organization.instagram} target="_blank" rel="noreferrer">Follow KYB <ArrowUpRight size={14} /></a></div>
        </div>
        <hr className="rule footer-rule" />
        <small>© {new Date().getFullYear()} KYB · Profile information supplied by KYB. Program details require confirmation.</small>
      </div>
    </footer>
  );
}
