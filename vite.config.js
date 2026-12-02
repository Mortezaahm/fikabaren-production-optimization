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
      minify: false,
      cssMinify: false,
      cssCodeSplit: false,
      assetsInlineLimit: 0,

      sourcemap: isAnalyze,

      rollupOptions: {
        output: {
          entryFileNames: "assets/[name].js",
          chunkFileNames: "assets/[name].js",
          assetFileNames: "assets/[name][extname]",
        },
      },
    },
  };
});
