import sharp from "sharp";
import path from "path";

const inputPath = "public/images/optimized/about/interior.webp";
const outputDirectory = "public/images/optimized/about";

const widths = [400, 800];

async function main() {
  for (const width of widths) {
    const outputPath = path.join(outputDirectory, `interior-${width}.webp`);

    await sharp(inputPath)
      .resize({
        width,
        withoutEnlargement: true,
      })
      .webp({
        quality: 80,
        effort: 6,
      })
      .toFile(outputPath);

    console.log(`Created: interior-${width}.webp`);
  }

  console.log("\nInterior image optimization complete!");
}

main().catch((error) => {
  console.error("Optimization failed:", error);
  process.exitCode = 1;
});
