import type { Metadata } from "next";
import { AdminPanel } from "@/components/tdr/AdminPanel";

export const metadata: Metadata = { title: "Admin · The Divan Review", robots: { index: false, follow: false } };
export default function AdminPage() { return <main className="admin-page"><AdminPanel /></main>; }
