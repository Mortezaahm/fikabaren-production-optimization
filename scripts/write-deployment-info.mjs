import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const commit = process.env.RENDER_GIT_COMMIT;

if (!commit) {
  throw new Error(
    "RENDER_GIT_COMMIT is missing. " +
      "This script must run in the Render build environment.",
  );
}

const deploymentInfo = {
  commit,
  branch: process.env.RENDER_GIT_BRANCH ?? null,
};

await mkdir("dist", { recursive: true });

await writeFile(
  resolve("dist", "deployment-info.json"),
  `${JSON.stringify(deploymentInfo, null, 2)}\n`,
  "utf8",
);

console.log(`Deployment marker created for commit: ${commit}`);
