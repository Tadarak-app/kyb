"use client";
import {useState} from "react";import {Link2,Check} from "lucide-react";
export function CopyLink(){const [copied,setCopied]=useState(false);async function copy(){try{await navigator.clipboard.writeText(window.location.href);setCopied(true);window.setTimeout(()=>setCopied(false),1800)}catch{setCopied(false)}}return <button className="copy-button" onClick={copy} aria-label="Copy link to this page">{copied?<Check size={16}/>:<Link2 size={16}/>}<span aria-live="polite">{copied?"Link copied":"Copy link"}</span></button>}
