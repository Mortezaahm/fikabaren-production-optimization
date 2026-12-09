import sharp from "sharp";
import fs from "fs/promises";
import path from "path";

const productDirectory = "public/images/optimized/products";
const thumbnailWidth = 400;

async function main() {
  const files = await fs.readdir(productDirectory);

  const productImages = files.filter(
    (file) => /\.webp$/i.test(file) && !/-400\.webp$/i.test(file),
  );

  console.log(`Creating thumbnails for ${productImages.length} products...`);

  for (const file of productImages) {
    const inputPath = path.join(productDirectory, file);
    const outputPath = path.join(
      productDirectory,
      `${path.parse(file).name}-400.webp`,
    );

    await sharp(inputPath)
      .resize({
        width: thumbnailWidth,
        withoutEnlargement: true,
      })
      .webp({
        quality: 80,
        effort: 6,
      })
      .toFile(outputPath);

    console.log(`Created: ${path.basename(outputPath)}`);
  }

  console.log("\nThumbnail optimization complete!");
}

main().catch((error) => {
  console.error("Thumbnail optimization failed:", error);
  process.exitCode = 1;
});
