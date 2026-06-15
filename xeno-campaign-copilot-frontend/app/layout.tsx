import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Xeno Campaign Copilot",
  description:
    "Professional campaign analytics dashboard for Xeno Campaign Copilot.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-slate-950 text-slate-100">
        <header className="border-b border-slate-800/60 bg-slate-950/95 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.32em] text-sky-400/80">Xeno Mini CRM</p>
              <p className="text-lg font-semibold text-white">AI-native shopper engagement</p>
            </div>
            <nav className="flex flex-wrap gap-3 text-sm">
              <Link className="rounded-full border border-slate-700/80 bg-slate-900/80 px-4 py-2 text-slate-100 transition hover:border-slate-500" href="/dashboard">
                Dashboard
              </Link>
              <Link className="rounded-full border border-slate-700/80 bg-slate-900/80 px-4 py-2 text-slate-100 transition hover:border-slate-500" href="/customers">
                Customers
              </Link>
              <Link className="rounded-full border border-slate-700/80 bg-slate-900/80 px-4 py-2 text-slate-100 transition hover:border-slate-500" href="/campaigns">
                Campaigns
              </Link>
              <Link className="rounded-full border border-slate-700/80 bg-slate-900/80 px-4 py-2 text-slate-100 transition hover:border-slate-500" href="/ai-copilot">
                AI Copilot
              </Link>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
