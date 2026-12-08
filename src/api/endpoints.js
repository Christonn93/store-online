export const API_BASE = "https://v2.api.noroff.dev/online-shop";

export const PRODUCTS_URL = API_BASE;
export const productUrl = (id) => `${API_BASE}/${id}`;

// Convert any API response into one shape the UI can rely on
export const normalize = (p) => ({
 id: p.id,
 title: p.title,
 description: p.description,
 price: p.price,
 discountedPrice: p.discountedPrice ?? p.price,
 imageUrl: p.image?.url ?? p.imageUrl ?? "",
 imageAlt: p.image?.alt ?? p.title,
 rating: p.rating ?? 0,
 tags: p.tags ?? [],
 reviews: p.reviews ?? [],
});

export const selectProducts = (json) => {
 const list = Array.isArray(json?.data) ? json.data : Array.isArray(json) ? json : [];
 return list.map(normalize);
};

export const selectProduct = (json) => {
 const item = json?.data ?? json;
 return item && item.id ? normalize(item) : null;
};