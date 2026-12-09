import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader, SiteFooter } from "@/components/layout/SiteShell";

export const metadata: Metadata = {
  title: {
    default: "KYB | Business For Youth — Khairpur",
    template: "%s | KYB",
  },
  description:
    "Youth-led KYB connects young people with learning and opportunity profiles from Khairpur, Pakistan.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml", sizes: "any" }],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
