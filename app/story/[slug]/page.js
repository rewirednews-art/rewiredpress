import { notFound } from "next/navigation";
import { postBySlug, strip, image, section, when, mins } from "../../../lib/wp";

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const p = await postBySlug(params.slug);
  return p ? { title: `${strip(p.title.rendered)} | Rewired Press`, description: strip(p.excerpt?.rendered).slice(0, 160) } : {};
}

export default async function Story({ params }) {
  const p = await postBySlug(params.slug);
  if (!p) notFound();
  const img = image(p), sec = section(p);
  return (
    <article className="article">
      {sec && <div className="kicker">{sec.name}</div>}
      <h1 dangerouslySetInnerHTML={{ __html: p.title.rendered }} />
      <div className="meta">{p._embedded?.author?.[0]?.name} · {when(p.date)} · {mins(p)} min read</div>
      {img && <p><img src={img} alt="" /></p>}
      <div className="body" dangerouslySetInnerHTML={{ __html: p.content.rendered }} />
    </article>
  );
}
