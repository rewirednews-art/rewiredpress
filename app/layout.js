import "./globals.css";
import Link from "next/link";
import { SITE } from "../lib/site";
import { getRegions } from "../lib/wp";

export const revalidate = 60;
export const metadata = {
  title: { default: `${SITE.name} — ${SITE.tagline}`, template: `%s | ${SITE.name}` },
  description: "Rewired Press is a regional newswire serving online news publishers.",
};

export default async function RootLayout({ children }) {
  const regions = await getRegions();
  return (
    <html lang="en">
      <body>
        <header className="masthead">
          <div className="wrap">
            <Link href="/" className="brand">Rewired<span>Press</span></Link>
            <span className="tag">{SITE.tagline}</span>
          </div>
        </header>
        <div className="wrap">
          <nav aria-label="Regions and pages">
            <Link href="/">Latest</Link>
            {regions.slice(0, 8).map((r) => (
              <Link key={r.id} href={`/region/${r.slug}`}>{r.name}</Link>
            ))}
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <main>{children}</main>
          <footer>© {new Date().getFullYear()} {SITE.name}. A regional newswire for online publishers.</footer>
        </div>
      </body>
    </html>
  );
}
