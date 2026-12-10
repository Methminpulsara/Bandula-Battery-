import { siteConfig } from "@/config/site";
import type { GoogleReview } from "@/types";

export interface GoogleReviewsResult {
  configured: boolean;
  error?: string;
  rating?: number;
  userRatingsTotal?: number;
  reviews: GoogleReview[];
  googleMapsUrl: string;
}

/**
 * Fetches genuine Google Business Profile reviews via the official Google Places API (New)
 * when siteConfig.googlePlaceId and server-side GOOGLE_PLACES_API_KEY are configured.
 * Never returns fabricated or placeholder reviews.
 */
export async function fetchGoogleReviews(): Promise<GoogleReviewsResult> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = siteConfig.googlePlaceId || "";
  const fallbackUrl = siteConfig.socialLinks.googleMaps || "#";

  if (!apiKey || !placeId) {
    return {
      configured: false,
      reviews: [],
      googleMapsUrl: fallbackUrl,
    };
  }

  try {
    // Official Google Places API (New)
    const endpoint = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`;
    const res = await fetch(endpoint, {
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask":
          "displayName,rating,userRatingCount,googleMapsUri,reviews",
      },
      next: { revalidate: 3600 },
    });

    if (res.ok) {
      const data = (await res.json()) as {
        rating?: number;
        userRatingCount?: number;
        googleMapsUri?: string;
        reviews?: Array<{
          rating?: number;
          relativePublishTimeDescription?: string;
          text?: { text?: string };
          originalText?: { text?: string };
          authorAttribution?: {
            displayName?: string;
            uri?: string;
            photoUri?: string;
          };
        }>;
      };

      const reviews: GoogleReview[] = (data.reviews || [])
        .filter((r) => Boolean(r.authorAttribution?.displayName && r.rating))
        .slice(0, 5)
        .map((r) => ({
          authorName: r.authorAttribution?.displayName || "Google User",
          authorPhotoUrl: r.authorAttribution?.photoUri,
          authorUrl: r.authorAttribution?.uri,
          rating: r.rating || 5,
          relativeTimeDescription: r.relativePublishTimeDescription || "",
          text: r.text?.text || r.originalText?.text || "",
        }));

      return {
        configured: true,
        rating: data.rating,
        userRatingsTotal: data.userRatingCount,
        reviews,
        googleMapsUrl: data.googleMapsUri || fallbackUrl,
      };
    }

    return {
      configured: true,
      error: `Places API returned HTTP ${res.status}`,
      reviews: [],
      googleMapsUrl: fallbackUrl,
    };
  } catch {
    return {
      configured: true,
      error: "Failed to reach Google Places API",
      reviews: [],
      googleMapsUrl: fallbackUrl,
    };
  }
}
