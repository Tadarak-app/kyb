import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Instagram } from "lucide-react";
import { opportunities, statusLabel } from "@/data/opportunities";
import { organization } from "@/data/organization";
import { people } from "@/data/people";
import { stories } from "@/data/stories";
import { OpportunityExplorer } from "@/components/sections/OpportunityExplorer";
import { StoryExplorer } from "@/components/sections/StoryExplorer";
import { CopyLink } from "@/components/ui/CopyLink";

function Head({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return <header className="page-hero wrap"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p className="lede">{lead}</p></header>;
}

function Crumb({ items }: { items: [string, string][] }) {
  return <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link>{items.map(([label, url]) => <span key={label}> / <Link href={url}>{label}</Link></span>)}</nav>;
}

function Pending({ title }: { title: string }) {
  return <div className="reading section-sm"><div className="policy-box"><span className="badge badge-upcoming">Approval pending</span><h2 style={{ marginTop: 16 }}>{title}</h2><p>KYB-approved policy text and a reporting or feedback contact have not been supplied for this prototype. This page is not a substitute for an approved policy.</p><p>Do not submit sensitive personal information through this website. For general contact, use the supplied KYB Instagram profile.</p><Link className="inline-link" href="/contact">Contact routes <ArrowRight size={15} /></Link></div></div>;
}

const evidence = [
  ["01", "Activities", "What KYB has delivered, with a date and source."],
  ["02", "Participation", "Who took part, using a stated definition and period."],
  ["03", "Learning outputs and outcomes", "What participants produced or learned."],
  ["04", "Follow-on pathways", "Next steps connected to documented activities."],
  ["05", "Geographic reach", "Profile-reported network reach, kept separate from headcounts."],
];

export const dynamicParams = false;
export function generateStaticParams() {
  return ["opportunities", "about", "about/people", "about/affiliation", "impact", "partners", "stories", "resources", "contact", "safeguarding", "privacy", "accessibility", "404", "opportunities/public-speaking-workshop", "opportunities/kyb-research-cohort", "opportunities/climate-sustainability-workshop", "opportunities/kenya-chapter", "opportunities/strategic-expansion-initiative"].map((path) => ({ segments: path.split("/") }));
}

export default async function ContentRoute({ params }: { params: Promise<{ segments: string[] }> }) {
  const { segments } = await params;
  const path = segments.join("/");

  if (path === "opportunities") return <>
    <Head eyebrow="Find your next opportunity" title="Explore program profiles" lead="Search and filter KYB's supplied program and initiative profiles. Dates and registration details are not confirmed in this prototype." />
    <section className="wrap section-sm"><div className="note" style={{ marginBottom: 24 }}>Three program profiles are listed as free in the supplied KYB material. “Free” does not mean registration is open.</div><OpportunityExplorer items={opportunities} /></section>
  </>;

  if (path.startsWith("opportunities/")) {
    const item = opportunities.find((entry) => entry.slug === segments[1]);
    if (!item) notFound();
    return <section className="wrap detail-hero"><Crumb items={[["Opportunities", "/opportunities"], [item.title, `/opportunities/${item.slug}`]]} />
      <div className="detail-grid"><div><div className="card-meta"><span className="badge">{item.category}</span><span className={`badge${item.status === "upcoming" ? " badge-upcoming" : " badge-pending"}`}>{item.slug === "kenya-chapter" ? "Upcoming · volunteer recruitment opening soon" : statusLabel(item.status)}</span></div>
        <h1>{item.title}</h1><p className="lede">{item.summary}</p><p className="small">Facilitator or lead: <strong>{item.leader}</strong></p><p className="kicker">Profile details supplied by KYB; final public copy and permissions should be confirmed.</p><CopyLink />
      </div><aside className="detail-box sticky"><h2>At a glance</h2><dl><dt>Status</dt><dd>{item.slug === "kenya-chapter" ? "Upcoming · volunteer recruitment opening soon" : statusLabel(item.status)}</dd><dt>Cost</dt><dd>{item.cost}</dd><dt>Schedule, format, language</dt><dd>Not specified</dd><dt>Eligibility and registration</dt><dd>Not specified</dd></dl>{item.credentials.length > 0 && <><h3>Supplied profile details</h3><ul className="list-clean">{item.credentials.map((credential) => <li key={credential}>{credential}</li>)}</ul></>}<p className="small">No application or registration link is available for this profile.</p><Link className="inline-link" href="/safeguarding">Safeguarding information</Link></aside></div>
    </section>;
  }

  if (path === "about") return <>
    <Head eyebrow="About KYB" title="Youth-led. Opportunity-focused." lead="KYB is a youth-led organization founded in 2024 by Siddiqa Wassan in Khairpur, Pakistan." />
    <section className="wrap section-sm split"><article className="card"><span className="eyebrow">Mission</span><h2>Improve access to opportunity</h2><p>{organization.mission}</p><p>Its supplied profile frames the work around Business For Youth — Khairpur, Pakistan, associated with Business for Youth (South Korea).</p><Link href="/about/affiliation" className="inline-link">Read the supplied affiliation framing <ArrowRight size={15} /></Link></article><article className="card"><span className="eyebrow">Local roots</span><h2>Khairpur, Pakistan</h2><p>KYB's supplied profile connects its Khairpur origin with an opportunity-focused youth network. Program reach and outcomes are reported separately from profile claims.</p><p className="small">Explore the program profiles currently supplied by KYB. Unconfirmed dates and application details remain clearly marked.</p><Link className="btn" href="/opportunities">View program profiles <ArrowRight size={16} /></Link></article></section>
  </>;

  if (path === "about/people") return <>
    <Head eyebrow="People" title="People behind KYB profiles" lead="Founder, facilitators, and initiative leads named in the supplied KYB materials." />
    <section className="wrap section-sm"><article className="card founder-card"><span className="badge">Founder</span><h2>{people[0].name}</h2><p>{people[0].bio}</p><p className="kicker">No additional biography or personal details are supplied for this profile.</p></article>
      <h2 style={{ marginTop: 36 }}>Program and initiative leads</h2><div className="grid-3">{opportunities.map((item) => <article className="card person-card" key={item.slug}><span className="badge">{item.kind === "program" ? "Program lead" : "Initiative lead"}</span><h3>{item.leader}</h3><p className="small">{item.title}</p>{item.credentials.length > 0 ? <ul className="list-clean">{item.credentials.map((credential) => <li key={credential}>{credential}</li>)}</ul> : <p className="kicker">No further profile details were supplied.</p>}</article>)}</div>
      <p className="note" style={{ marginTop: 20 }}>Credentials are reproduced as supplied profile information and are not presented as independently measured program outcomes.</p>
    </section>
  </>;

  if (path === "about/affiliation") return <>
    <Head eyebrow="Affiliation" title="KYB and Business for Youth" lead="The supplied profile frames the organization as Business For Youth — Khairpur, Pakistan, associated with Business for Youth (South Korea)." />
    <section className="reading section-sm"><div className="policy-box"><h2>Pakistan branch framing</h2><p>KYB's reference material describes this relationship as an official Pakistan branch of Business for Youth (South Korea). This site repeats the supplied framing only; governance, authorization scope, and parent confirmation have not been provided here.</p><p>For final publication, add an approved parent confirmation link and agreed branch wording.</p></div></section>
  </>;

  if (path === "impact") return <>
    <Head eyebrow="Impact and evidence" title="Show the work. Explain the evidence." lead="This page separates profile claims from activity, participation, and outcomes." />
    <section className="wrap section-sm"><div className="grid-2"><article className="card"><span className="badge badge-upcoming">Supplied profile claim</span><h2 style={{ marginTop: 18 }}>{organization.reachClaim}</h2><p>Geographic reach/network claim reported in supplied KYB material. It is not a participant headcount or a measured outcome.</p><p className="small">As of {organization.reachAsOf}. <a className="inline-link" href={organization.instagram} target="_blank" rel="noreferrer">Source context: KYB profile <ArrowUpRight size={14} /></a></p></article><article className="card"><span className="badge">Evidence status</span><h2 style={{ marginTop: 18 }}>No dated activity metrics published</h2><p>Participation, learning outputs, outcomes, follow-on pathways, and program delivery counts are not supplied in this prototype.</p></article></div>
      <div className="evidence-intro"><h2>Five evidence categories</h2><p>Each measure needs a period, definition, source, and update date before publication.</p></div>
      <ol className="evidence-map" aria-label="Five categories used to distinguish KYB activity and impact evidence">{evidence.map(([number, title, description], index) => <li key={number} className={`evidence-panel${index === 4 ? " is-reported" : ""}`}><span className="evidence-index">{number} / 05</span><h3>{title}</h3><p>{description}</p>{index === 4 && <span className="status-text">Profile claim supplied</span>}</li>)}</ol>
    </section>
  </>;

  if (path === "partners") return <>
    <Head eyebrow="Partners" title="Build more routes to opportunity" lead="Educators, mentors, institutions, and resource partners can explore possible collaboration with KYB." />
    <section className="wrap section-sm"><div className="partner-grid">{[["Educators and mentors", "Share expertise where KYB confirms a program need."], ["Institutions", "Explore aligned opportunities and local coordination."], ["Learning resources", "Discuss materials or program resources without a promise of delivery."]].map(([title, description]) => <article className="card partner-panel" key={title}><span className="eyebrow">Collaboration</span><h2>{title}</h2><p>{description}</p><hr className="rule card-rule" /><p className="small">Specific scope and capacity should be confirmed directly.</p></article>)}</div>
      <div className="note" style={{ marginTop: 24 }}>No inquiry form, donation checkout, or funding claim is configured. For a partnership conversation, use KYB's supplied public profile.</div><a className="btn" style={{ marginTop: 20 }} href={organization.instagram} target="_blank" rel="noreferrer">Visit KYB on Instagram <Instagram size={16} /></a></section>
  </>;

  if (path === "stories") return <><Head eyebrow="Stories and updates" title="Stories from KYB" lead="Dated recaps and participant stories will appear when content, evidence, and permissions are approved." /><section className="wrap section-sm"><StoryExplorer items={stories} /></section></>;
  if (path.startsWith("stories/")) notFound();

  if (path === "resources") return <><Head eyebrow="Resources" title="Learning resources" lead="Approved learning materials will be added with their language, author or source, publication date, accessibility format, and reuse terms." /><section className="reading section-sm"><div className="empty"><h2>No resources published yet</h2><p>There are no approved learning resources in this prototype.</p></div></section></>;
  if (path === "contact") return <><Head eyebrow="Contact KYB" title="Get in touch" lead="Use KYB's supplied Instagram profile for general questions about the organization or its program profiles." /><section className="reading section-sm"><div className="card"><h2>Public profile</h2><p>No email address, form endpoint, or response time is configured for this prototype.</p><a className="btn" href={organization.instagram} target="_blank" rel="noreferrer">Open KYB Instagram <Instagram size={16} /></a></div></section></>;
  if (path === "safeguarding") return <><Head eyebrow="Policy" title="Safeguarding" lead="Policy information for this prototype." /><Pending title="Safeguarding statement pending" /></>;
  if (path === "privacy") return <><Head eyebrow="Policy" title="Privacy" lead="Policy information for this prototype." /><Pending title="Privacy notice pending" /></>;
  if (path === "accessibility") return <><Head eyebrow="Policy" title="Accessibility" lead="Policy information for this prototype." /><Pending title="Accessibility statement pending" /></>;
  if (path === "404") return <><Head eyebrow="404" title="This page isn’t here." lead="The link may be outdated or the page may have moved." /><section className="wrap section-sm"><Link className="btn" href="/">Home</Link> <Link className="btn secondary" href="/opportunities">Opportunities</Link> <Link className="btn secondary" href="/contact">Contact</Link></section></>;
  notFound();
}
