import { notFound } from "next/navigation";
import Link from "next/link";
import ArticleList from "../../ArticleList";
import { getPosts, getTerm } from "../../../lib/wp";

export const revalidate = 60;

export default async function Archive({ params, searchParams }) {
  const slug = (await params).slug;
  const page = Math.max(1, Number((await searchParams)?.page) || 1);
  const term = await getTerm("categories", slug);
  if (!term) notFound();
  const { posts, totalPages } = await getPosts({ page, category: term.id });
  return (
    <>
      <div className="meta">Region</div>
      <h1>{term.name}</h1>
      <ArticleList posts={posts} />
      <div className="pager">
        {page > 1 ? <Link href={`/region/${slug}?page=${page - 1}`}>← Newer</Link> : <span />}
        {page < totalPages ? <Link href={`/region/${slug}?page=${page + 1}`}>Older →</Link> : <span />}
      </div>
    </>
  );
}
