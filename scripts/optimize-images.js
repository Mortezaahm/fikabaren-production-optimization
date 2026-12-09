// This script optimizes the images in the public/images directory. Use "node scripts/optimize-images.js" to run it.

import sharp from "sharp";
import fs from "fs/promises";
import path from "path";

const imageDirectory = "public/images";
const outputDirectory = path.join(imageDirectory, "optimized");

const imageGroups = [
  {
    folder: "",
    files: ["hero.jpg"],
    width: 1920,
  },
  {
    folder: "about",
    files: ["interior.png"],
    width: 1200,
  },
];

async function optimizeImage(inputPath, outputPath, width) {
  const originalStats = await fs.stat(inputPath);

  await fs.mkdir(path.dirname(outputPath), {
    recursive: true,
  });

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

  const optimizedStats = await fs.stat(outputPath);

  const saved = originalStats.size - optimizedStats.size;
  const reduction = (saved / originalStats.size) * 100;

  console.log(`\n${path.basename(inputPath)}`);
  console.log(`Original: ${(originalStats.size / 1024).toFixed(2)} KB`);
  console.log(`Optimized: ${(optimizedStats.size / 1024).toFixed(2)} KB`);
  console.log(`Saved: ${reduction.toFixed(1)}%`);
}

async function main() {
  let totalOriginal = 0;
  let totalOptimized = 0;

  const jobs = [];

  // Hero and interior images
  for (const group of imageGroups) {
    for (const file of group.files) {
      jobs.push({
        input: path.join(imageDirectory, group.folder, file),
        output: path.join(
          outputDirectory,
          group.folder,
          `${path.parse(file).name}.webp`,
        ),
        width: group.width,
      });
    }
  }

  // Team images
  const teamDirectory = path.join(imageDirectory, "about");
  const teamFiles = await fs.readdir(teamDirectory);

  for (const file of teamFiles.filter((file) =>
    /^team-\d+\.(png|jpe?g)$/i.test(file),
  )) {
    jobs.push({
      input: path.join(teamDirectory, file),
      output: path.join(
        outputDirectory,
        "about",
        `${path.parse(file).name}.webp`,
      ),
      width: 600,
    });
  }

  // Product images
  const productDirectory = path.join(imageDirectory, "products");
  const productFiles = await fs.readdir(productDirectory);

  for (const file of productFiles.filter((file) =>
    /\.(png|jpe?g)$/i.test(file),
  )) {
    jobs.push({
      input: path.join(productDirectory, file),
      output: path.join(
        outputDirectory,
        "products",
        `${path.parse(file).name}.webp`,
      ),
      width: 800,
    });
  }

  console.log(`Starting optimization of ${jobs.length} images...`);

  for (const job of jobs) {
    const originalStats = await fs.stat(job.input);

    await optimizeImage(job.input, job.output, job.width);

    const optimizedStats = await fs.stat(job.output);

    totalOriginal += originalStats.size;
    totalOptimized += optimizedStats.size;
  }

  // Generate smaller responsive product images
  console.log("\nGenerating smaller product images...");

  for (const file of productFiles.filter((file) =>
    /\.(png|jpe?g)$/i.test(file),
  )) {
    const name = path.parse(file).name;

    const input = path.join(outputDirectory, "products", `${name}.webp`);

    const output = path.join(outputDirectory, "products", `${name}-400.webp`);

    await sharp(input)
      .resize({
        width: 400,
        withoutEnlargement: true,
      })
      .webp({
        quality: 80,
        effort: 6,
      })
      .toFile(output);

    console.log(`Created: ${name}-400.webp`);
  }

  const totalSaved = totalOriginal - totalOptimized;
  const totalReduction = (totalSaved / totalOriginal) * 100;

  console.log("\n========== SUMMARY ==========");
  console.log(`Images processed: ${jobs.length}`);
  console.log(`Original: ${(totalOriginal / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Optimized: ${(totalOptimized / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Saved: ${(totalSaved / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Reduction: ${totalReduction.toFixed(1)}%`);
  console.log("=============================");
}

main().catch((error) => {
  console.error("Image optimization failed:", error);
  process.exitCode = 1;
});
