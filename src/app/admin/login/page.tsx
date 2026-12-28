import type { Metadata } from "next";
import { AdminLoginForm } from "@/components/tdr/AdminLoginForm";

export const metadata: Metadata = { title: "Admin login · The Divan Review", robots: { index: false, follow: false } };
export default function AdminLoginPage() { return <main className="reading admin-page"><div className="admin-card"><span className="section-label">Restricted access</span><h1>Admin login</h1><p>Sign in with an approved TDR editor account.</p><AdminLoginForm /></div></main>; }
