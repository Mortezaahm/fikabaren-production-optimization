const productReviewUrls = import.meta.glob("../data/generated/reviews/*.json", {
  query: "?url&no-inline",
  import: "default",
  eager: true,
});

const EMPTY_REVIEW_DATA = {
  count: 0,
  averageRating: 0,
  reviews: [],
};

export async function loadProductReviews(productId, signal) {
  const filePath = `../data/generated/reviews/${productId}.json`;

  const url = productReviewUrls[filePath];

  if (!url) {
    return EMPTY_REVIEW_DATA;
  }

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(
      `Could not load reviews for ${productId}: ${response.status}`,
    );
  }

  return response.json();
}
