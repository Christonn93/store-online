import { useEffect, useState } from "react";

const round = (n) => Math.round(n * 100) / 100;

const normalize = (p) => {
 const price = p.price;
 const discountedPrice =
  p.discountedPrice ?? (p.discountPercentage ? round(price * (1 - p.discountPercentage / 100)) : price);

 return {
  ...p,
  price,
  discountedPrice,
  imageUrl: p.thumbnail ?? p.images?.[0] ?? p.image?.url ?? p.imageUrl ?? "",
  imageAlt: p.title,
  rating: p.rating ?? 0,
  tags: p.tags ?? [],
  reviews: (p.reviews ?? []).map((r, i) => ({
   id: r.id ?? `${p.id}-${i}`,
   username: r.username ?? r.reviewerName ?? "Anonymous",
   rating: r.rating,
   description: r.description ?? r.comment ?? "",
  })),
 };
};

const parse = (json) => {
 const payload = json?.products ?? json?.data ?? json;
 if (Array.isArray(payload)) return payload.map(normalize);
 if (payload && typeof payload === "object" && payload.id !== undefined) return normalize(payload);
 return [];
};

const ApiHook = (url) => {
 const [data, setData] = useState([]);
 const [isLoading, setIsLoading] = useState(true);
 const [isError, setIsError] = useState(false);

 useEffect(() => {
  const controller = new AbortController();

  async function getData() {
   try {
    setIsLoading(true);
    setIsError(false);

    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const json = await response.json();
    setData(parse(json));
   } catch (error) {
    if (error.name === "AbortError") return;
    console.log(error);
    setIsError(true);
   } finally {
    if (!controller.signal.aborted) setIsLoading(false);
   }
  }

  getData();
  return () => controller.abort();
 }, [url]);

 return { data, isLoading, isError };
};

export default ApiHook;