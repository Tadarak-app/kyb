"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Globe2, Leaf, Mic2, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { organization } from "@/data/organization";
import { opportunities } from "@/data/opportunities";
import { OpportunityCard } from "@/components/sections/OpportunityExplorer";

const themes = [
  ["Digital skills", Sparkles],
  ["Communication & creativity", Mic2],
  ["Climate & health", Leaf],
  ["Languages", BookOpen],
  ["Entrepreneurship & experience", Globe2],
] as const;

const journey = [
  ["Discover", "Browse program profiles and initiatives."],
  ["Check", "Review eligibility, format, and timing when published."],
  ["Contact", "Use the contact route shown on a confirmed listing."],
  ["Follow up", "Look for next steps after a real program call opens."],
];

function PathwayIllustration() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="pathway-card">
      <div className="pathway-caption">
        <span className="eyebrow">Opportunity in motion</span>
        <p>Local roots. Connected pathways.</p>
      </div>
      <svg className="pathway-art" viewBox="0 0 540 360" role="img" aria-labelledby="pathway-title pathway-desc">
        <title id="pathway-title">KYB pathways from Khairpur to learning and opportunity</title>
        <desc id="pathway-desc">A connected route links Khairpur, learning, and opportunity.</desc>
        <circle className="pathway-orbit" cx="270" cy="180" r="144" />
        <circle className="pathway-orbit orbit-inner" cx="270" cy="180" r="104" />
        <motion.path
          className="pathway-track"
          d="M64 270 C140 250 142 113 250 166 S385 265 466 76"
          initial={reduceMotion ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.9, ease: "easeInOut", delay: 0.15 }}
        />
        <motion.circle
          className="pathway-accent"
          r="8"
          animate={reduceMotion ? { cx: 64, cy: 270 } : { cx: [64, 250, 466], cy: [270, 166, 76] }}
          transition={reduceMotion ? { duration: 0 } : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <circle className="pathway-node" cx="64" cy="270" r="12" />
        <circle className="pathway-node" cx="250" cy="166" r="12" />
        <circle className="pathway-node" cx="466" cy="76" r="12" />
        <text className="pathway-label" x="42" y="312">Khairpur</text>
        <text className="pathway-label" x="216" y="132">Learning</text>
        <text className="pathway-label" x="408" y="48">Opportunity</text>
      </svg>
      <div className="pathway-footer"><span>Business For Youth</span><span>Khairpur, Pakistan</span></div>
    </div>
  );
}

export default function Home() {
  const reduceMotion = useReducedMotion();
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.42, ease: "easeOut" }}
            >
              <span className="eyebrow">Youth-led · Khairpur, Pakistan</span>
              <h1>Open a path to <em>what’s next.</em></h1>
              <p className="lede">KYB shares learning and opportunity profiles for young people—starting from Khairpur and connecting outward.</p>
            </motion.div>
            <motion.div
              className="hero-actions"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.42, delay: reduceMotion ? 0 : 0.08, ease: "easeOut" }}
            >
              <Link className="btn" href="/opportunities">Explore opportunities <ArrowRight size={17} /></Link>
              <Link className="btn secondary" href="/partners">Partner with KYB</Link>
            </motion.div>
            <p className="small origin-line">Business For Youth — Khairpur, Pakistan · Founded in {organization.founded} by {organization.founder}</p>
          </div>
          <PathwayIllustration />
        </div>
      </section>

      <section className="wrap reach-section" aria-labelledby="reach-heading">
        <article className="reach-tile">
          <div><span className="eyebrow">Profile-reported geographic reach</span><h2 id="reach-heading">{organization.reachClaim}</h2></div>
          <div className="reach-definition">
            <p>This is a supplied profile/network claim about geographic reach. It is not a participant headcount or a measured outcome.</p>
            <p className="small">Profile information supplied {organization.reachAsOf} · <a className="inline-link" href={organization.instagram} target="_blank" rel="noreferrer">Source profile <ArrowUpRight size={14} /></a></p>
          </div>
        </article>
      </section>

      <section className="section feature-section">
        <div className="wrap">
          <div className="section-head">
            <div><span className="eyebrow">Explore KYB</span><h2>Program profiles</h2><p>Three programs are listed as free in the supplied KYB material. Schedules and registration details are not listed.</p></div>
            <Link className="btn secondary" href="/opportunities">All five profiles <ArrowRight size={16} /></Link>
          </div>
          <div className="grid-3">{opportunities.slice(0, 3).map((item) => <OpportunityCard key={item.slug} item={item} />)}</div>
        </div>
      </section>

      <section className="section">
        <div className="wrap"><span className="eyebrow">Areas of interest</span><h2>Skills and experience</h2>
          <div className="themes">{themes.map(([label, Icon]) => <Link className="theme" href="/opportunities" key={label}><Icon className="icon-line" size={20} aria-hidden="true" /><span>{label}</span><ArrowRight className="theme-arrow" size={15} aria-hidden="true" /></Link>)}</div>
        </div>
      </section>

      <section className="section feature-section">
        <div className="wrap"><div className="section-head"><div><span className="eyebrow">How to take part</span><h2>Start with the details</h2><p>Each listing explains what is confirmed and what still needs clarification.</p></div></div>
          <ol className="steps">{journey.map(([title, description], index) => <li className="step" key={title}><span className="step-number">0{index + 1}</span><h3>{title}</h3><p>{description}</p></li>)}</ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap partner-callout"><div><span className="eyebrow">Partners</span><h2>Build more routes to opportunity</h2><p>Educators, mentors, institutions, and resource partners can explore collaboration. Specific capacity and support needs should be confirmed directly.</p><Link className="btn" href="/partners">Discuss a partnership <ArrowUpRight size={16} /></Link></div>
          <aside className="note"><strong>Evidence comes first.</strong><p>This site does not publish participation totals, learning outcomes, testimonials, or open applications. See how supplied profile claims are kept separate from evidence.</p><Link className="inline-link" href="/impact">Explore impact and evidence <ArrowRight size={15} /></Link></aside>
        </div>
      </section>
    </>
  );
}
