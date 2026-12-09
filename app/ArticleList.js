import Link from "next/link";
import { fmtDate, stripHtml } from "../lib/wp";

export default function ArticleList({ posts }) {
  if (!posts.length) {
    return <div className="empty">No stories published yet. New wire copy will appear here as soon as it is filed.</div>;
  }
  return (
    <ul className="list">
      {posts.map((p, i) => (
        <li key={p.id} className={`item ${p.image ? "has-img" : ""} ${i === 0 ? "lead" : ""}`}>
          <div>
            <div className="meta">
              {p.regions[0] && <a href={`/region/${p.regions[0].slug}`}>{p.regions[0].name}</a>}
              {p.regions[0] && " · "}{fmtDate(p.date)}
            </div>
            <h2><Link href={`/articles/${p.slug}`} dangerouslySetInnerHTML={{ __html: p.title }} /></h2>
            <p>{stripHtml(p.excerpt).slice(0, 220)}</p>
            <div className="meta" style={{ marginTop: 6 }}>By {p.byline}</div>
          </div>
          {p.image && <img className="thumb" src={p.image} alt="" loading="lazy" />}
        </li>
      ))}
    </ul>
  );
}
