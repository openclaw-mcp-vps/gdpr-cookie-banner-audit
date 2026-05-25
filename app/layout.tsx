import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GDPR Cookie Banner Audit — Scan for Compliance Violations",
  description: "Crawl websites to detect non-compliant cookie banners, missing consent mechanisms, and generate legal compliance reports."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a98043c1-8fc7-425e-9cc5-4221b8002d16"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
