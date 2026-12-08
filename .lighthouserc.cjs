module.exports = {
  ci: {
    collect: {
      // Production pages measured in the original Baseline tests.
      url: [
        "https://fikabaren-3u6u.onrender.com/",
        "https://fikabaren-3u6u.onrender.com/om-oss",
        "https://fikabaren-3u6u.onrender.com/kontakt",
      ],

      // Five runs per URL. LHCI identifies the median representative run.
      numberOfRuns: 5,

      settings: {
        // Match the original Baseline configuration.
        formFactor: "mobile",
        throttlingMethod: "simulate",

        throttling: {
          rttMs: 150,
          throughputKbps: 1638.4,
          requestLatencyMs: 562.5,
          downloadThroughputKbps: 1474.56,
          uploadThroughputKbps: 675,
          cpuSlowdownMultiplier: 4,
        },

        screenEmulation: {
          mobile: true,
          width: 412,
          height: 823,
          deviceScaleFactor: 1.75,
          disabled: true,
        },

        emulatedUserAgent:
          "Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Mobile Safari/537.36",

        maxWaitForFcp: 30000,
        maxWaitForLoad: 45000,
        pauseAfterFcpMs: 1000,
        pauseAfterLoadMs: 1000,
        networkQuietThresholdMs: 1000,
        cpuQuietThresholdMs: 1000,

        clearStorageTypes: [
          "file_systems",
          "shader_cache",
          "service_workers",
          "cache_storage",
        ],

        disableStorageReset: false,
        disableFullPageScreenshot: false,
        ignoreStatusCode: true,
        locale: "en-US",

        onlyCategories: [
          "performance",
          "accessibility",
          "best-practices",
          "seo",
        ],
      },
    },

    upload: {
      target: "filesystem",

      // Can be overridden in GitHub Actions for run-specific output.
      outputDir: process.env.LHCI_OUTPUT_DIR || "./reports/lighthouse-ci",
    },
  },
};
