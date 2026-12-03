import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import Sonda from "sonda/vite";

export default defineConfig(({ mode }) => {
  const isAnalyze = mode === "analyze";

  return {
    plugins: [
      ...(isAnalyze
        ? [
            Sonda({
              gzip: true,
              brotli: true,
              deep: true,
            }),
          ]
        : []),
      react(),
    ],

    build: {
      outDir: isAnalyze ? "dist-analysis" : "dist",
      minify: "oxc",
      cssMinify: "lightningcss",
      cssCodeSplit: true,
      assetsInlineLimit: 4096,

      sourcemap: isAnalyze,
    },
  };
});
