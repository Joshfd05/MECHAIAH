import { site } from './site';

export interface ClientReview {
  /** Name the client is happy to have on the site. */
  author: string;
  /** The review in their words. Rendered as HTML text, not an image. */
  body: string;
  /** Optional score from 1 to 5. Omit it when they did not give a number. */
  rating?: number;
  /** Optional publication date, YYYY-MM-DD. */
  date?: string;
  /** Optional project name, for example "RuuWear". */
  project?: string;
}

/**
 * Published client reviews.
 *
 * Leave this array empty until a real review is ready. The site renders
 * nothing — no section, no stars, no Review JSON-LD — while it is empty.
 * Do not add a placeholder quote or a made-up rating.
 *
 * Paste the RuuWear client's review here, then rebuild:
 *
 * export const reviews: ClientReview[] = [
 *   {
 *     author: "Their name",
 *     body: "Their review, in their words.",
 *     rating: 5,
 *     date: "2026-03-01",
 *     project: "RuuWear",
 *   },
 * ];
 */
export const reviews: ClientReview[] = [
  // {
  //   author: "Their name",
  //   body: "Their review, in their words.",
  //   rating: 5,
  //   date: "2026-03-01",
  //   project: "RuuWear",
  // },
];

function ratingValue(rating: number | undefined) {
  if (typeof rating !== 'number' || !Number.isInteger(rating)) return undefined;
  if (rating < 1 || rating > 5) return undefined;
  return rating;
}

export function publishedReviews() {
  return reviews.filter((review) => review.author.trim() && review.body.trim());
}

export function reviewsJsonLd(homepage: string) {
  const items = publishedReviews();
  if (items.length === 0) return null;

  const organizationId = new URL('/#organization', homepage).href;
  const review = items.map((item) => {
    const rating = ratingValue(item.rating);
    return {
      '@type': 'Review',
      author: { '@type': 'Person', name: item.author.trim() },
      reviewBody: item.body.trim(),
      itemReviewed: { '@id': organizationId },
      ...(item.date ? { datePublished: item.date } : {}),
      ...(rating
        ? {
            reviewRating: {
              '@type': 'Rating',
              ratingValue: rating,
              bestRating: 5,
              worstRating: 1,
            },
          }
        : {}),
    };
  });

  const rated = items
    .map((item) => ratingValue(item.rating))
    .filter((rating): rating is number => rating !== undefined);

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': organizationId,
    name: site.name,
    url: homepage,
    review,
    ...(rated.length > 0
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: Math.round((rated.reduce((sum, rating) => sum + rating, 0) / rated.length) * 10) / 10,
            reviewCount: items.length,
            ratingCount: rated.length,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
  };
}
