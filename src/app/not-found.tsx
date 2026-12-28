import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="lost">
      <p className="mono accent">404</p>
      <h1 className="display">Nothing here.</h1>
      <p>This page doesn&apos;t exist, or it moved. The portfolio itself is one page, so the way back is short.</p>
      <Link href="/">Back to the portfolio</Link>
    </main>
  );
}
