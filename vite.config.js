import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

const pagesBase = "/WardaNaeem-Portfolio/";
const pagesUrl = "https://wardasanam.github.io/WardaNaeem-Portfolio/";

export default defineConfig(({ mode }) => {
  const base = mode === "pages" ? pagesBase : "/";
  const { PORTFOLIO_SITE_URL, VERCEL_PROJECT_PRODUCTION_URL } = loadEnv(
    mode,
    ".",
    "",
  );
  const configuredUrl =
    PORTFOLIO_SITE_URL ||
    (VERCEL_PROJECT_PRODUCTION_URL &&
      `https://${VERCEL_PROJECT_PRODUCTION_URL}/`);
  let canonical = pagesUrl;
  if (mode !== "pages" && configuredUrl) {
    const site = new URL(configuredUrl);
    if (
      !["http:", "https:"].includes(site.protocol) ||
      site.username ||
      site.password ||
      site.pathname !== "/" ||
      site.search ||
      site.hash
    ) {
      throw new Error("PORTFOLIO_SITE_URL must be an HTTP(S) origin");
    }
    canonical = `${site.origin}/`;
  }
  return {
    plugins: [
      react(),
      {
        name: "portfolio-deployment-metadata",
        transformIndexHtml(html) {
          return html.replaceAll("%PORTFOLIO_CANONICAL%", canonical);
        },
        generateBundle() {
          this.emitFile({
            type: "asset",
            fileName: "robots.txt",
            source: `User-agent: *\nAllow: /\nSitemap: ${canonical}sitemap.xml\n`,
          });
          this.emitFile({
            type: "asset",
            fileName: "sitemap.xml",
            source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${canonical}</loc></url></urlset>\n`,
          });
        },
      },
    ],
    base,
    server: { host: "127.0.0.1", port: 5173, strictPort: true },
    preview: { host: "127.0.0.1", port: 5173, strictPort: true },
  };
});
