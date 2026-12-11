import { Buffer } from "node:buffer";
import { createHash } from "node:crypto";
import { preview } from "vite";

export function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

export async function startMeasurementPreview({
  mode,
  port = 4175,
  outDir,
  manifest,
}) {
  const base = mode === "pages" ? "/WardaNaeem-Portfolio/" : "/";
  if (manifest.base !== base)
    throw new Error(`Build does not match preview base ${base}`);
  const server = await preview({
    configFile: false,
    base,
    build: { outDir },
    preview: { host: "127.0.0.1", port, strictPort: true },
  });
  const url = `http://127.0.0.1:${server.httpServer.address().port}${base}`;
  async function verify() {
    for (const [file, hash] of Object.entries(manifest.files)) {
      const path =
        file === "index.html"
          ? ""
          : file.split("/").map(encodeURIComponent).join("/");
      const response = await fetch(new URL(path, url), {
        signal: AbortSignal.timeout(3000),
        redirect: "error",
      });
      const bytes = Buffer.from(await response.arrayBuffer());
      if (!response.ok || sha256(bytes) !== hash) {
        throw new Error(`Build verification failed for ${file}`);
      }
    }
  }
  try {
    await verify();
    return { url, verify, close: () => server.close() };
  } catch (error) {
    await server.close();
    throw error;
  }
}
