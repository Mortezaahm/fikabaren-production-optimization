import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDirectory, "..");

const sourceFile = path.join(projectRoot, "src/data/reviews.json");

const generatedDirectory = path.join(projectRoot, "src/data/generated");

const productReviewsDirectory = path.join(generatedDirectory, "reviews");

const POSITIVE = [
  "fantastisk",
  "god",
  "härlig",
  "perfekt",
  "mysig",
  "trevlig",
  "bästa",
  "underbar",
  "färsk",
  "saftig",
  "prisvärd",
  "snabb",
];

const NEGATIVE = [
  "torr",
  "dyr",
  "sur",
  "kall",
  "långsam",
  "trång",
  "bränd",
  "seg",
  "tråkig",
];

function calculateSentiment(text) {
  let sentiment = 0;

  const words = text.toLowerCase().replace(/[.,!]/g, "").split(" ");

  for (const word of words) {
    for (const positive of POSITIVE) {
      if (word.indexOf(positive) !== -1) {
        sentiment += 1;
      }
    }

    for (const negative of NEGATIVE) {
      if (word.indexOf(negative) !== -1) {
        sentiment -= 1;
      }
    }
  }

  return sentiment;
}

function sortNewestFirst(reviews) {
  return [...reviews].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}

function roundToOneDecimal(value) {
  return Math.round(value * 10) / 10;
}

async function generateReviewData() {
  const sourceContent = await readFile(sourceFile, "utf8");
  const reviews = JSON.parse(sourceContent);

  if (!Array.isArray(reviews)) {
    throw new Error("reviews.json must contain an array.");
  }

  const groupedReviews = new Map();
  const productStats = new Map();

  // Validate and process the source data in one pass.
  for (const [index, review] of reviews.entries()) {
    if (
      !review ||
      typeof review.productId !== "string" ||
      !/^[a-z0-9-]+$/.test(review.productId)
    ) {
      throw new Error(`Invalid productId at review index ${index}.`);
    }

    if (
      typeof review.text !== "string" ||
      !Number.isFinite(Number(review.rating)) ||
      typeof review.date !== "string" ||
      Number.isNaN(Date.parse(review.date))
    ) {
      throw new Error(`Invalid review data at index ${index}.`);
    }

    const productId = review.productId;

    if (!groupedReviews.has(productId)) {
      groupedReviews.set(productId, []);
      productStats.set(productId, {
        count: 0,
        ratingSum: 0,
        sentiment: 0,
      });
    }

    groupedReviews.get(productId).push(review);

    const stats = productStats.get(productId);

    stats.count += 1;
    stats.ratingSum += Number(review.rating);
    stats.sentiment += calculateSentiment(review.text);
  }

  // Recreate generated data from scratch.
  await rm(generatedDirectory, {
    recursive: true,
    force: true,
  });

  await mkdir(productReviewsDirectory, {
    recursive: true,
  });

  const homeProductStats = {};

  // Generate a separate compact file for each product.
  for (const [productId, productReviews] of groupedReviews) {
    const stats = productStats.get(productId);

    homeProductStats[productId] = stats;

    const generatedProductData = {
      count: stats.count,
      averageRating: roundToOneDecimal(stats.ratingSum / stats.count),
      reviews: sortNewestFirst(productReviews).slice(0, 5),
    };

    const outputFile = path.join(productReviewsDirectory, `${productId}.json`);

    await writeFile(
      outputFile,
      `${JSON.stringify(generatedProductData)}\n`,
      "utf8",
    );
  }

  // Generate the small dataset required by the Home page.
  const homeData = {
    totalReviews: reviews.length,
    productStats: homeProductStats,
    latestReviews: sortNewestFirst(reviews).slice(0, 3),
  };

  await writeFile(
    path.join(generatedDirectory, "reviews-home.json"),
    `${JSON.stringify(homeData)}\n`,
    "utf8",
  );

  console.log("Review data generated successfully.");
  console.log(`Total reviews: ${reviews.length}`);
  console.log(`Products processed: ${groupedReviews.size}`);
  console.log("Home reviews: 3");
  console.log("Product reviews: maximum 5 per product");
}

generateReviewData().catch((error) => {
  console.error("Review data generation failed:", error);
  process.exitCode = 1;
});
