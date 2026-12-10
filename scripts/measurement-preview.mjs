import { readFile } from "node:fs/promises";
import { preview } from "vite";

export async function startMeasurementPreview({
  mode = "production",
  port = 4175,
  outDir = "dist",
} = {}) {
  const expected = await readFile(
    new URL(`../${outDir}/index.html`, import.meta.url),
    "utf8",
  );
  const entry = expected.match(
    /<script\b[^>]*\bsrc="([^"]+\/assets\/[^"]+\.js|\/assets\/[^"]+\.js)"/,
  )?.[1];
  const base = mode === "pages" ? "/WardaNaeem-Portfolio/" : "/";
  if (!entry?.startsWith(`${base}assets/`)) {
    throw new Error(`Build does not match preview base ${base}`);
  }
  const server = await preview({
    mode,
    build: { outDir },
    preview: { host: "127.0.0.1", port, strictPort: true },
  });
  const url = `http://127.0.0.1:${server.httpServer.address().port}${base}`;
  try {
    const index = await fetch(url, { signal: AbortSignal.timeout(3000) });
    const asset = await fetch(new URL(entry, url), {
      signal: AbortSignal.timeout(3000),
    });
    if (
      !index.ok ||
      (await index.text()) !== expected ||
      !asset.ok ||
      !asset.headers.get("content-type")?.includes("javascript")
    ) {
      throw new Error(
        "Preview did not serve the expected build and JavaScript entry",
      );
    }
    await asset.body?.cancel();
    return { url, close: () => server.close() };
  } catch (error) {
    await server.close();
    throw error;
  }
}
