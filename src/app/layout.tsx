import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter, SiteHeader } from "@/components/layout/SiteShell";
import { site } from "@/data/tdr";

export const metadata: Metadata = {
  metadataBase: new URL(site.canonical),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s | ${site.name}` },
  description: "The Divan Review is an independent, open-access review of ideas, culture and public life.",
  alternates: { canonical: site.canonical, types: { "application/rss+xml": "/rss.xml" } },
  openGraph: { type: "website", siteName: site.name, title: site.name, description: site.tagline, url: site.canonical },
  twitter: { card: "summary_large_image", title: site.name, description: site.tagline },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml", sizes: "any" }] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
