import { chromium, defineConfig } from "@playwright/test";
import process from "node:process";
import { existsSync } from "node:fs";

const pages = process.env.PORTFOLIO_TEST_TARGET === "pages";
const artifacts = `test-results/${pages ? "pages" : "root"}`;
const baseURL = `http://127.0.0.1:4173${pages ? "/WardaNaeem-Portfolio/" : "/"}`;
const engine = process.env.PORTFOLIO_TEST_BROWSER || "chromium";

export default defineConfig({
  outputDir: `${artifacts}/captures`,
  testDir: "./tests",
  fullyParallel: true,
  workers: 3,
  timeout: 45000,
  reporter: [
    ["list"],
    ["html", { open: "never", outputFolder: `${artifacts}/html` }],
    ["json", { outputFile: `${artifacts}/results.json` }],
  ],
  use: {
    baseURL,
    viewport: { width: 1440, height: 1000 },
    browserName: engine,
    launchOptions:
      engine === "chromium"
        ? {
            executablePath:
              process.env.CHROMIUM_PATH ||
              (existsSync("/usr/bin/chromium")
                ? "/usr/bin/chromium"
                : chromium.executablePath()),
            args: ["--no-sandbox", "--disable-dev-shm-usage"],
          }
        : {},
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  webServer: {
    command: `npm run preview${pages ? ":pages" : ""} -- --port 4173`,
    url: baseURL,
    reuseExistingServer: false,
  },
});
