"use client";

import { Check, Link2, Printer } from "lucide-react";
import { useState } from "react";

export function ArticleTools() {
  const [copied, setCopied] = useState(false);
  const copyLink = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); window.setTimeout(() => setCopied(false), 1600); } catch { setCopied(false); }
  };
  return <div className="article-tools"><button onClick={copyLink}><span className="tool-icon">{copied ? <Check size={15} /> : <Link2 size={15} />}</span>{copied ? "Copied" : "Copy link"}</button><button onClick={() => window.print()}><span className="tool-icon"><Printer size={15} /></span>Print</button></div>;
}
