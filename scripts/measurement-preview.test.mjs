import { createServer } from "node:http";
import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { sha256, startMeasurementPreview } from "./measurement-preview.mjs";

const files = {
  "index.html":
    '<script type="module" src="/assets/entry.js"></script><link rel="stylesheet" href="/assets/style.css">',
  "assets/entry.js": 'console.log("expected entry");',
  "assets/style.css": "body { color: black; }",
};
const manifest = {
  commit: "fixture",
  base: "/",
  files: Object.fromEntries(
    Object.entries(files).map(([file, bytes]) => [file, sha256(bytes)]),
  ),
};

async function fixture(t) {
  const outDir = await mkdtemp(join(tmpdir(), "portfolio-preview-test-"));
  t.after(() => rm(outDir, { recursive: true, force: true }));
  await mkdir(join(outDir, "assets"));
  for (const [file, bytes] of Object.entries(files))
    await writeFile(join(outDir, file), bytes);
  return { outDir, manifest, port: 0 };
}

test("rejects an occupied port without probing or shutting down the unrelated server", async (t) => {
  const options = await fixture(t);
  let requests = 0;
  const unrelated = createServer((_, response) => {
    requests += 1;
    response.end("other app");
  });
  await new Promise((resolve) => unrelated.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve) => unrelated.close(resolve)));
  await assert.rejects(
    startMeasurementPreview({ ...options, port: unrelated.address().port }),
    /already in use/,
  );
  assert.equal(requests, 0);
  assert.equal(unrelated.listening, true);
});

test("rejects a missing build and a manifest for a different base", async (t) => {
  const options = await fixture(t);
  await assert.rejects(
    startMeasurementPreview({
      ...options,
      outDir: join(options.outDir, "missing"),
    }),
  );
  await assert.rejects(
    startMeasurementPreview({ ...options, mode: "pages" }),
    /does not match preview base/,
  );
});

for (const file of ["assets/entry.js", "assets/style.css"]) {
  test(`rejects substituted ${file} while HTML is unchanged`, async (t) => {
    const options = await fixture(t);
    await writeFile(join(options.outDir, file), "substituted bytes");
    await assert.rejects(startMeasurementPreview(options), {
      message: `Build verification failed for ${file}`,
    });
  });
}

test("rechecks served assets during measurement and closes its listener", async (t) => {
  const options = await fixture(t);
  const server = await startMeasurementPreview(options);
  try {
    assert.equal((await fetch(server.url)).status, 200);
    await writeFile(
      join(options.outDir, "assets", "entry.js"),
      "substituted during run",
    );
    await assert.rejects(
      server.verify(),
      /Build verification failed for assets\/entry.js/,
    );
  } finally {
    await server.close();
  }
  await assert.rejects(fetch(server.url));
});
