import { orderBy } from "lodash-es";

// Product scores are now calculated from pre-generated statistics.
// The original review dataset is no longer needed in the browser.

// Räknar fram "smartaste" rekommendationerna utifrån alla recensioner
export function scoreProducts(products, productStats) {
  return orderBy(
    products.map((product) => {
      const stats = productStats[product.id] ?? {};

      const count = stats.count ?? 0;
      const average = count > 0 ? stats.ratingSum / count : 0;

      const sentiment = stats.sentiment ?? 0;

      return {
        ...product,
        avg: Math.round(average * 10) / 10,
        count,
        score: average * 10 + sentiment / 20,
      };
    }),
    ["score"],
    ["desc"],
  );
}
