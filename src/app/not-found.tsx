import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "@/components/tdr/Editorial";

export default function NotFound() {
  return <section className="wrap page-intro"><div><SectionLabel>404 · Not in the archive</SectionLabel><h1>This page has moved, or it has not been written yet.</h1></div><div className="page-intro-copy"><p className="lede">Try the latest stream, browse the archive, or return to the front page.</p><div className="contact-links"><Link className="button button-dark" href="/">TDR home <ArrowRight size={16} /></Link><Link className="text-link" href="/archive/">Browse archive <ArrowRight size={15} /></Link></div></div></section>;
}
