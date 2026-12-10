import { startMeasurementPreview } from "./measurement-preview.mjs";
import { mkdirSync, writeFileSync } from "node:fs";
import process from "node:process";
import lighthouse from "lighthouse";
import desktopConfig from "lighthouse/core/config/desktop-config.js";
import { launch } from "chrome-launcher";

const server = await startMeasurementPreview({
  mode: process.argv.includes("--pages") ? "pages" : "production",
});
let chrome;
try {
  const { url } = server;
  chrome = await launch({
    chromePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
    chromeFlags: ["--headless", "--no-sandbox", "--disable-dev-shm-usage"],
  });
  mkdirSync("test-results/performance", { recursive: true });
  mkdirSync("test-results", { recursive: true });
  for (const [mode, config] of [
    ["mobile", undefined],
    ["desktop", desktopConfig],
  ]) {
    const result = await lighthouse(
      url,
      {
        port: chrome.port,
        logLevel: "error",
        output: ["html", "json"],
        onlyCategories: [
          "performance",
          "accessibility",
          "best-practices",
          "seo",
        ],
      },
      config,
    );
    if (result.lhr.runtimeError)
      throw new Error(result.lhr.runtimeError.message);
    writeFileSync(
      `test-results/performance/lighthouse-${mode}.html`,
      result.report[0].replace(/[ \t]+$/gm, ""),
    );
    writeFileSync(`test-results/lighthouse-${mode}.json`, result.report[1]);
    const summary = {
      measuredAt: result.lhr.fetchTime,
      lighthouseVersion: result.lhr.lighthouseVersion,
      browser: result.lhr.environment.hostUserAgent,
      mode,
      url: result.lhr.finalDisplayedUrl,
      scores: Object.fromEntries(
        Object.entries(result.lhr.categories).map(([key, value]) => [
          key,
          Math.round(value.score * 100),
        ]),
      ),
      metrics: Object.fromEntries(
        [
          "first-contentful-paint",
          "largest-contentful-paint",
          "speed-index",
          "total-blocking-time",
          "cumulative-layout-shift",
        ].map((key) => [
          key,
          {
            value: result.lhr.audits[key].numericValue,
            unit: result.lhr.audits[key].numericUnit,
            display: result.lhr.audits[key].displayValue,
          },
        ]),
      ),
      warnings: result.lhr.runWarnings,
      conditions:
        "One lab run per mode against the local production build. Not a field measurement or deployed GitHub Pages result.",
    };
    writeFileSync(
      `test-results/performance/${mode}-summary.json`,
      JSON.stringify(summary, null, 2) + "\n",
    );
    process.stdout.write(JSON.stringify(summary) + "\n");
  }
} finally {
  try {
    if (chrome) await chrome.kill();
  } finally {
    await server.close();
  }
}
