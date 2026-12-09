const API = process.env.WP_API || "https://rewiredpress.org/cms/wp-json/wp/v2";

export const SECTIONS = [
  ["local-government", "Local Government"],
  ["schools", "Schools"],
  ["business-farms", "Business & Farms"],
  ["outdoors", "Outdoors"],
  ["events", "Events"],
  ["sports", "Sports"],
  ["opinion", "Opinion"],
];

async function get(path) {
  try {
    const res = await fetch(`${API}${path}`, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

export const posts = (q = "") => get(`/posts?_embed&per_page=20${q}`);

export async function postsBySection(slug) {
  const cats = await get(`/categories?slug=${slug}`);
  if (!cats.length) return [];
  return posts(`&categories=${cats[0].id}`);
}

export async function postBySlug(slug) {
  const r = await get(`/posts?_embed&slug=${slug}`);
  return r[0] || null;
}

export const strip = (h = "") => h.replace(/<[^>]+>/g, "").replace(/&#8217;/g, "’").replace(/&#8211;/g, "–").replace(/&amp;/g, "&").trim();
export const image = (p) => p?._embedded?.["wp:featuredmedia"]?.[0]?.source_url || null;
export const section = (p) => p?._embedded?.["wp:term"]?.[0]?.[0] || null;
export const when = (d) => new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
export const mins = (p) => Math.max(1, Math.round(strip(p.content?.rendered).split(/\s+/).length / 220));
