import { posts } from "../lib/wp";
import Card from "../lib/Card";

export const revalidate = 60;

export default async function Home() {
  const all = await posts();
  if (!all.length) return <div className="empty"><h2>No stories yet</h2><p>Publish a post in WordPress and it will appear here.</p></div>;
  const [lead, ...rest] = all;
  return (
    <>
      <section className="lead">
        <Card p={lead} lead />
        <div>{rest.slice(0, 2).map((p) => <Card key={p.id} p={p} />)}</div>
      </section>
      <h2 className="sec-title">Latest</h2>
      <section className="grid">{rest.slice(2).map((p) => <Card key={p.id} p={p} />)}</section>
    </>
  );
}
