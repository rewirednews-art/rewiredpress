const WP = process.env.WP_URL || "https://rewiredpress.org/cms";
const API = `${WP}/wp-json/wp/v2`;

async function get(path) {
  try {
    const res = await fetch(`${API}${path}`, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    return { data: await res.json(), total: Number(res.headers.get("x-wp-totalpages") || 1) };
  } catch {
    return null;
  }
}

export function normalize(p) {
  const terms = p._embedded?.["wp:term"] || [];
  const regions = (terms[0] || []).filter((c) => c.slug !== "uncategorized");
  const topics = terms[1] || [];
  return {
    id: p.id,
    slug: p.slug,
    title: p.title?.rendered || "",
    excerpt: p.excerpt?.rendered || "",
    content: p.content?.rendered || "",
    date: p.date,
    byline: p._embedded?.author?.[0]?.name || "Rewired Press Staff",
    image: p._embedded?.["wp:featuredmedia"]?.[0]?.source_url || null,
    regions,
    topics,
  };
}

export async function getPosts({ page = 1, perPage = 12, category, tag } = {}) {
  const q = new URLSearchParams({ _embed: "1", per_page: String(perPage), page: String(page) });
  if (category) q.set("categories", String(category));
  if (tag) q.set("tags", String(tag));
  const r = await get(`/posts?${q}`);
  return { posts: (r?.data || []).map(normalize), totalPages: r?.total || 1 };
}

export async function getPost(slug) {
  const r = await get(`/posts?slug=${encodeURIComponent(slug)}&_embed=1`);
  return r?.data?.[0] ? normalize(r.data[0]) : null;
}

export async function getTerm(kind, slug) {
  const r = await get(`/${kind}?slug=${encodeURIComponent(slug)}`);
  return r?.data?.[0] || null;
}

export async function getRegions() {
  const r = await get(`/categories?per_page=50&hide_empty=true`);
  return (r?.data || []).filter((c) => c.slug !== "uncategorized");
}

export function fmtDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

export function stripHtml(html) {
  return html.replace(/<[^>]*>/g, "").replace(/&#8217;/g, "’").replace(/&amp;/g, "&").trim();
}
