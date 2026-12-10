import { Star, ExternalLink, MessageSquareQuote } from "lucide-react";
import Container from "@/components/shared/container";
import { businessConfig } from "@/config/business";
import { fetchGoogleReviews } from "@/lib/google-reviews";

function StarRow({ rating }: { rating: number }) {
  const rounded = Math.round(rating);
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-4 w-4 ${
            star <= rounded
              ? "fill-[#D97706] text-[#D97706]"
              : "fill-slate-200 text-slate-200"
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default async function GoogleReviewsSection() {
  const data = await fetchGoogleReviews();
  const hasLiveReviews = data.reviews.length > 0;

  return (
    <section
      id="reviews"
      className="scroll-mt-20 sm:scroll-mt-28 bg-white py-12 sm:py-16 border-b border-slate-200"
      aria-label="Customer reviews on Google"
    >
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#105452] mb-1.5">
              Google Business Profile
            </p>
            <h2 className="text-2xl font-black tracking-tight text-[#171B20] sm:text-3xl">
              Customer Reviews
            </h2>
            {hasLiveReviews && data.rating && data.userRatingsTotal ? (
              <div className="mt-2 flex flex-wrap items-center gap-2.5 text-sm text-slate-700">
                <StarRow rating={data.rating} />
                <span className="font-bold text-[#171B20]">{data.rating.toFixed(1)}</span>
                <span className="text-slate-500">
                  ({data.userRatingsTotal} reviews on Google)
                </span>
              </div>
            ) : (
              <p className="mt-2 text-sm text-slate-600 max-w-xl">
                Google Business Profile for {businessConfig.displayName}, {businessConfig.address.full} ({businessConfig.address.landmark}).
              </p>
            )}
          </div>

          <a
            href={data.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-md border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#171B20] shadow-2xs hover:bg-slate-50 hover:border-[#171B20] transition-colors shrink-0"
          >
            <span>Read our Google Reviews</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {hasLiveReviews ? (
          <>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {data.reviews.map((review, index) => (
                <article
                  key={`${review.authorName}-${index}`}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <StarRow rating={review.rating} />
                      {review.relativeTimeDescription && (
                        <span className="text-xs text-slate-500">
                          {review.relativeTimeDescription}
                        </span>
                      )}
                    </div>
                    {review.text ? (
                      <p className="text-sm leading-relaxed text-slate-700">
                        &ldquo;{review.text}&rdquo;
                      </p>
                    ) : (
                      <p className="text-xs italic text-slate-500">
                        Rated {review.rating} out of 5 stars on Google.
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between gap-2 text-xs">
                    {review.authorUrl ? (
                      <a
                        href={review.authorUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-[#171B20] hover:underline truncate"
                      >
                        {review.authorName}
                      </a>
                    ) : (
                      <span className="font-bold text-[#171B20] truncate">{review.authorName}</span>
                    )}
                    <span className="text-slate-500 font-medium shrink-0">Google</span>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-4 text-[11px] text-slate-500">
              Showing recent reviews returned via Google Places API.{" "}
              <a
                href={data.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#171B20] underline"
              >
                View full Google Business Profile
              </a>
              .
            </p>
          </>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between shadow-2xs">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#171B20] text-[#D87943]">
                <MessageSquareQuote className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#171B20]">
                  Verified Customer Feedback on Google
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 max-w-xl">
                  See what drivers in Moratuwa say about our battery replacements, testing, and
                  service directly on our verified Google Business Profile.
                </p>
              </div>
            </div>

            <a
              href={data.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#171B20] px-5 py-3 text-xs font-bold text-white hover:bg-[#105452] transition-colors shrink-0"
            >
              <span>Read our Google Reviews</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </Container>
    </section>
  );
}
