import "./globals.css";
import Link from "next/link";
import { SECTIONS } from "../lib/wp";

export const metadata = {
  title: "Rewired Press | Independent news for Upstate New York",
  description: "Independent news for Upstate New York.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,700;6..72,800&family=Public+Sans:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <div className="ticker"><div className="wrap"><b>Just in</b>Storm closings and breaking news appear here.</div></div>
        <header className="wrap mast">
          <Link href="/" className="logo">REWIRED <b>PRESS</b></Link>
          <div className="tag">Independent news for Upstate New York</div>
        </header>
        <div className="wrap"><nav aria-label="Sections">
          {SECTIONS.map(([s, n]) => <Link key={s} href={`/section/${s}`}>{n}</Link>)}
        </nav></div>
        <main className="wrap">{children}</main>
        <footer><div className="wrap">© {new Date().getFullYear()} Rewired Press. Independent local news for Upstate New York.</div></footer>
      </body>
    </html>
  );
}
