import { createServer } from "node:http";
import assert from "node:assert/strict";
import { test } from "node:test";
import { startMeasurementPreview } from "./measurement-preview.mjs";

test("rejects an occupied port without probing or shutting down the unrelated server", async () => {
  let requests = 0;
  const unrelated = createServer((_, response) => {
    requests += 1;
    response.end("other app");
  });
  await new Promise((resolve) => unrelated.listen(0, "127.0.0.1", resolve));
  try {
    await assert.rejects(
      startMeasurementPreview({ port: unrelated.address().port }),
      /already in use/,
    );
    assert.equal(requests, 0);
    assert.equal(unrelated.listening, true);
  } finally {
    await new Promise((resolve) => unrelated.close(resolve));
  }
});

test("rejects a missing build and a build produced for a different base", async () => {
  await assert.rejects(
    startMeasurementPreview({ outDir: "never-built" }),
    /ENOENT/,
  );
  await assert.rejects(
    startMeasurementPreview({ mode: "pages" }),
    /does not match preview base/,
  );
});

test("returns the bound preview and closes its listener", async () => {
  const server = await startMeasurementPreview();
  try {
    assert.equal((await fetch(server.url)).status, 200);
  } finally {
    await server.close();
  }
  await assert.rejects(fetch(server.url));
});
