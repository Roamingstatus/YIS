import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Yahweh Is Speaking", template: "%s | Yahweh Is Speaking" },
  description: "Weekly Scripture collections and reflections from Yahweh Is Speaking.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <header className="site-header">
          <div className="shell header-inner">
            <Link className="wordmark" href="/" aria-label="Yahweh Is Speaking home">
              YIS<span>.</span>
              <small>Logo placeholder</small>
            </Link>
            <nav aria-label="Main navigation">
              <Link href="/">Home</Link>
              <Link href="/the-word/">The Word</Link>
            </nav>
          </div>
        </header>
        <main id="main" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="shell footer-inner">
            <p>Yahweh Is Speaking</p>
            <Link href="/the-word/">Scripture collections</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
