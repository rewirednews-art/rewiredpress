import { notFound } from "next/navigation";
import { getPost, fmtDate, stripHtml } from "../../../lib/wp";

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const post = await getPost((await params).slug);
  if (!post) return { title: "Story not found" };
  return { title: stripHtml(post.title), description: stripHtml(post.excerpt).slice(0, 160) };
}

export default async function Article({ params }) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  return (
    <article className="article">
      <div className="meta">
        {post.regions.map((r, i) => (
          <span key={r.id}>{i > 0 && ", "}<a href={`/region/${r.slug}`}>{r.name}</a></span>
        ))}
        {post.regions.length > 0 && " · "}{fmtDate(post.date)}
      </div>
      <h1 dangerouslySetInnerHTML={{ __html: post.title }} />
      <div className="meta">By {post.byline}</div>
      {post.image && <img className="hero" src={post.image} alt="" />}
      <div className="body" dangerouslySetInnerHTML={{ __html: post.content }} />
      {post.topics.length > 0 && (
        <div className="chips" style={{ marginTop: 28 }}>
          {post.topics.map((t) => <a key={t.id} href={`/topic/${t.slug}`}>{t.name}</a>)}
        </div>
      )}
    </article>
  );
}
