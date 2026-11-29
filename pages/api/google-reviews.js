// GET /api/google-reviews — expõe dados em cache + diagnóstico do Place ID.
// WHY: facilita validar source/rating/reviews após deploy sem expor a API key.
import { getGoogleBusinessData } from "@/lib/google-business";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const data = await getGoogleBusinessData();

  // CDN Vercel: google real fica 6h fresh + 24h SWR; fallback curto p/ refletir env nova rápido.
  res.setHeader(
    "Cache-Control",
    data.source === "google"
      ? "public, s-maxage=21600, stale-while-revalidate=86400"
      : "public, s-maxage=300, stale-while-revalidate=600"
  );
  return res.status(200).json(data);
}
