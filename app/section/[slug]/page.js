import { postsBySection, SECTIONS } from "../../../lib/wp";
import Card from "../../../lib/Card";

export const revalidate = 60;

export default async function Section({ params }) {
  const name = (SECTIONS.find(([s]) => s === params.slug) || [])[1] || params.slug;
  const list = await postsBySection(params.slug);
  return (
    <>
      <h1 className="sec-title" style={{ fontSize: "2.2rem" }}>{name}</h1>
      {list.length ? <section className="grid">{list.map((p) => <Card key={p.id} p={p} />)}</section>
        : <div className="empty"><p>No stories in {name} yet.</p></div>}
    </>
  );
}
