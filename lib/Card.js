import Link from "next/link";
import { strip, image, section, when, mins } from "./wp";

export default function Card({ p, lead }) {
  const img = image(p), sec = section(p);
  const Tag = lead ? "h1" : "h3";
  return (
    <article className={lead ? "" : "card"}>
      <Link href={`/story/${p.slug}`}>
        {img && <img src={img} alt="" />}
        {sec && <div className="kicker">{sec.name}</div>}
        <Tag dangerouslySetInnerHTML={{ __html: p.title.rendered }} />
        <p>{strip(p.excerpt?.rendered).slice(0, lead ? 240 : 130)}</p>
        <div className="meta">{when(p.date)} · {mins(p)} min read</div>
      </Link>
    </article>
  );
}
