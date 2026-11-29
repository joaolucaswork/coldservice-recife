// Integração real com Google Places API (New) — server-side only.
// WHY: substitui mocks por dados reais da ficha oficial, com cache 6h + stale-on-error.
// Nunca importar este módulo no client: ele lê GOOGLE_PLACES_API_KEY.

import { siteConfig, testimonials, googleReviews } from "@/lib/content";

const PLACES_BASE_URL = "https://places.googleapis.com/v1";
const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 horas
const NETWORK_TIMEOUT_MS = 4000;

function getStore() {
  if (!globalThis.__coldServiceGoogleBusinessCache) {
    globalThis.__coldServiceGoogleBusinessCache = {
      data: null,
      fetchedAt: 0,
      resolvedPlaceId: null,
      inFlight: null,
    };
  }
  return globalThis.__coldServiceGoogleBusinessCache;
}

function getEnvPlaceId() {
  const raw = process.env.GOOGLE_PLACE_ID;
  if (typeof raw === "string" && raw.trim().length > 0) return raw.trim();
  return null;
}

function getApiKey() {
  const raw = process.env.GOOGLE_PLACES_API_KEY;
  if (typeof raw === "string" && raw.trim().length > 0) return raw.trim();
  return null;
}

function buildProfileUrl() {
  return siteConfig.googleMapsUrl || `https://maps.google.com/?cid=${siteConfig.googleMapsCid}`;
}

function buildWriteReviewUrl(placeId, fallbackUrl) {
  if (placeId) return `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`;
  return fallbackUrl;
}

// WHY: fallback garante página funcional sem chave ou com Google fora do ar.
export function buildFallbackGoogleData() {
  const profileUrl = buildProfileUrl();
  const envPlaceId = getEnvPlaceId();
  const fallbackReviews = (testimonials || []).map((t, index) => ({
    id: String(t.id ?? t.name ?? index),
    name: t.name ?? "Cliente",
    rating: typeof t.rating === "number" ? t.rating : 5,
    comment: t.comment ?? "",
    date: t.date ?? null,
    publishTime: null,
    neighborhood: t.neighborhood ?? null,
    service: t.service ?? null,
    authorPhotoUrl: null,
    authorUrl: null,
    reviewUrl: profileUrl,
    isGoogle: false,
  }));

  return {
    source: "fallback",
    placeId: envPlaceId,
    businessName: siteConfig.businessName,
    address: siteConfig.address,
    rating: googleReviews.rating,
    totalReviews: googleReviews.totalReviews,
    url: profileUrl,
    writeReviewUrl: buildWriteReviewUrl(envPlaceId, profileUrl),
    openingHours: null,
    reviews: fallbackReviews,
    fetchedAt: null,
  };
}

function buildFallbackReviewsOnly(profileUrl) {
  return (testimonials || []).map((t, index) => ({
    id: String(t.id ?? t.name ?? index),
    name: t.name ?? "Cliente",
    rating: typeof t.rating === "number" ? t.rating : 5,
    comment: t.comment ?? "",
    date: t.date ?? null,
    publishTime: null,
    neighborhood: t.neighborhood ?? null,
    service: t.service ?? null,
    authorPhotoUrl: null,
    authorUrl: null,
    reviewUrl: profileUrl,
    isGoogle: false,
  }));
}

async function fetchWithTimeout(url, options = {}, timeoutMs = NETWORK_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    return res;
  } finally {
    clearTimeout(timer);
  }
}

// Resolve o Place ID via Text Search (1 chamada extra, depois cacheado).
// WHY: permite operar só com a API key; fixar GOOGLE_PLACE_ID elimina o cold-start extra.
export async function resolvePlaceId(apiKey) {
  const store = getStore();
  const envPlaceId = getEnvPlaceId();
  if (envPlaceId) return envPlaceId;
  if (store.resolvedPlaceId) return store.resolvedPlaceId;

  const res = await fetchWithTimeout(`${PLACES_BASE_URL}/places:searchText`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask": "places.id,places.displayName,places.googleMapsUri",
    },
    body: JSON.stringify({
      textQuery: "Cold Service Refrigeração Camaragibe PE",
      languageCode: "pt-BR",
      maxResultCount: 5,
      locationBias: {
        circle: {
          center: { latitude: siteConfig.geo.latitude, longitude: siteConfig.geo.longitude },
          radius: 500.0,
        },
      },
    }),
  });

  if (!res.ok) {
    throw new Error(`Places Text Search falhou com status ${res.status}`);
  }

  const json = await res.json();
  const places = Array.isArray(json.places) ? json.places : [];
  if (places.length === 0) return null;

  const byCid = places.find(
    (p) => typeof p.googleMapsUri === "string" && p.googleMapsUri.includes(siteConfig.googleMapsCid)
  );
  if (byCid?.id) {
    store.resolvedPlaceId = byCid.id;
    return byCid.id;
  }

  const byName = places.find(
    (p) =>
      typeof p.displayName?.text === "string" &&
      p.displayName.text.toLowerCase().includes("cold service")
  );
  const chosen = byName ?? places[0];
  if (chosen?.id) {
    store.resolvedPlaceId = chosen.id;
    return chosen.id;
  }
  return null;
}

function normalizeReview(raw, profileUrl) {
  const text =
    (typeof raw?.text?.text === "string" && raw.text.text.trim().length > 0
      ? raw.text.text
      : null) ??
    (typeof raw?.originalText?.text === "string" && raw.originalText.text.trim().length > 0
      ? raw.originalText.text
      : null) ??
    "";
  const authorName =
    (typeof raw?.authorAttribution?.displayName === "string" &&
    raw.authorAttribution.displayName.trim().length > 0
      ? raw.authorAttribution.displayName
      : null) ?? "Cliente Google";
  const authorUrl =
    typeof raw?.authorAttribution?.uri === "string" ? raw.authorAttribution.uri : null;
  const authorPhotoUrl =
    typeof raw?.authorAttribution?.photoUri === "string"
      ? raw.authorAttribution.photoUri
      : null;
  const reviewUrl =
    (typeof raw?.googleMapsUri === "string" && raw.googleMapsUri.length > 0
      ? raw.googleMapsUri
      : null) ??
    authorUrl ??
    profileUrl;
  const id =
    (typeof raw?.name === "string" && raw.name.length > 0 ? raw.name : null) ??
    `${authorName}-${reviewUrl}`;

  return {
    id,
    name: authorName,
    rating: typeof raw?.rating === "number" ? raw.rating : 5,
    comment: text,
    date:
      (typeof raw?.relativePublishTimeDescription === "string"
        ? raw.relativePublishTimeDescription
        : null) ?? null,
    publishTime: typeof raw?.publishTime === "string" ? raw.publishTime : null,
    neighborhood: null,
    service: "Avaliação no Google",
    authorPhotoUrl,
    authorUrl,
    reviewUrl,
    isGoogle: true,
  };
}

async function fetchFromGooglePlaces(apiKey) {
  const placeId = await resolvePlaceId(apiKey);
  if (!placeId) return null;

  const res = await fetchWithTimeout(
    `${PLACES_BASE_URL}/places/${encodeURIComponent(placeId)}?languageCode=pt-BR`,
    {
      method: "GET",
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask":
          "id,displayName,formattedAddress,rating,userRatingCount,googleMapsUri,reviews,regularOpeningHours.weekdayDescriptions",
      },
    }
  );

  if (!res.ok) {
    throw new Error(`Places Details falhou com status ${res.status}`);
  }

  const place = await res.json();
  const profileUrl =
    (typeof place.googleMapsUri === "string" && place.googleMapsUri.length > 0
      ? place.googleMapsUri
      : null) ?? buildProfileUrl();

  const rawRating = typeof place.rating === "number" ? place.rating : googleReviews.rating;
  const rating = Math.round(Number(rawRating) * 10) / 10;
  const totalReviews =
    typeof place.userRatingCount === "number"
      ? place.userRatingCount
      : googleReviews.totalReviews;

  const rawReviews = Array.isArray(place.reviews) ? place.reviews : [];
  const mapped = rawReviews.map((r) => normalizeReview(r, profileUrl));
  const withText = mapped.filter(
    (r) => typeof r.comment === "string" && r.comment.trim().length > 0
  );

  // WHY: se o Google retornar nota real mas reviews sem texto, mantém dados reais
  // e usa fallback só na lista (conformidade + UX).
  const reviews =
    withText.length > 0 ? withText : buildFallbackReviewsOnly(profileUrl);

  const openingHours =
    Array.isArray(place.regularOpeningHours?.weekdayDescriptions) &&
    place.regularOpeningHours.weekdayDescriptions.length > 0
      ? place.regularOpeningHours.weekdayDescriptions.filter((d) => typeof d === "string")
      : null;

  return {
    source: "google",
    placeId: typeof place.id === "string" ? place.id : placeId,
    businessName:
      (typeof place.displayName?.text === "string" && place.displayName.text.trim().length > 0
        ? place.displayName.text
        : null) ?? siteConfig.businessName,
    address:
      (typeof place.formattedAddress === "string" && place.formattedAddress.trim().length > 0
        ? place.formattedAddress
        : null) ?? siteConfig.address,
    rating,
    totalReviews,
    url: profileUrl,
    writeReviewUrl: buildWriteReviewUrl(
      typeof place.id === "string" ? place.id : placeId,
      profileUrl
    ),
    openingHours,
    reviews,
    fetchedAt: new Date().toISOString(),
  };
}

// Entrada principal: cache 6h + deduplicação + stale-on-error + fallback.
// WHY: nunca trava o SSR se o Google oscilar (timeout 4s).
export async function getGoogleBusinessData({ forceRefresh = false } = {}) {
  const store = getStore();
  const now = Date.now();

  if (!forceRefresh && store.data && now - store.fetchedAt < CACHE_TTL_MS) {
    return store.data;
  }
  if (store.inFlight) {
    return store.inFlight;
  }

  // WHY: sem chave não há I/O — retorna fallback sem tocar em store.inFlight,
  // para nunca deixar promise pendente presa no cache global.
  const apiKey = getApiKey();
  if (!apiKey) {
    return buildFallbackGoogleData();
  }

  const task = (async () => {
    try {
      const fresh = await fetchFromGooglePlaces(apiKey);
      if (!fresh) {
        if (store.data) return store.data;
        return buildFallbackGoogleData();
      }
      store.data = fresh;
      store.fetchedAt = Date.now();
      return fresh;
    } catch (err) {
      // Nunca vazar a chave nos logs.
      console.error("[google-business] falha ao buscar Places API (New):", err?.message ?? err);
      if (store.data) return store.data;
      return buildFallbackGoogleData();
    }
  })();

  store.inFlight = task;
  task.finally(() => {
    if (store.inFlight === task) store.inFlight = null;
  });
  return task;
}
