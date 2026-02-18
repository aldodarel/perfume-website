import { createClient } from "contentful";

const client = createClient({
  space: import.meta.env.VITE_CONTENTFUL_SPACE_ID,
  accessToken: import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN,
});

export async function getParfumes() {
  const res = await client.getEntries({ content_type: "perfumes" });
  return res.items.map((item) => {
    const f = item.fields || {};
    return {
      id: item.sys.id,
      name: f.name || "",
      // safely extract Contentful rich-text or plain string description
      description: f.description?.content?.[0]?.content?.[0]?.value ?? (typeof f.description === "string" ? f.description : ""),
      price: f.price || "",
      category: f.category || "",
      image: f.image ? `https:${f.image}` : null,
      featured: !!f.featured,
    };
  });
}
