import { SITE } from "../../lib/site";
export const metadata = { title: "Contact" };
export default function Contact() {
  return (
    <div className="article">
      <h1>Contact the desk</h1>
      <p>For syndication, licensing, corrections, or story tips, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
    </div>
  );
}
