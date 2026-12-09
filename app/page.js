import Link from "next/link";
import ArticleList from "./ArticleList";
import { getPosts } from "../lib/wp";

export const revalidate = 60;

export default async function Home({ searchParams }) {
  const page = Math.max(1, Number((await searchParams)?.page) || 1);
  const { posts, totalPages } = await getPosts({ page });
  return (
    <>
      <h1>The wire</h1>
      <p className="tag">Latest stories, ready for your newsroom.</p>
      <ArticleList posts={posts} />
      <div className="pager">
        {page > 1 ? <Link href={`/?page=${page - 1}`}>← Newer</Link> : <span />}
        {page < totalPages ? <Link href={`/?page=${page + 1}`}>Older →</Link> : <span />}
      </div>
    </>
  );
}
