import { execFileSync } from "node:child_process";
import { cp, mkdir, mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import process from "node:process";
import { sha256 } from "./measurement-preview.mjs";

// Build from the Git object database, independently of the workspace dist.
export async function buildForMeasurement(mode) {
  const commit = execFileSync("git", ["rev-parse", "HEAD"], {
    encoding: "utf8",
  }).trim();
  const scratch = await mkdtemp(join(tmpdir(), "portfolio-lighthouse-"));
  const cleanup = () => rm(scratch, { recursive: true, force: true });
  const source = join(scratch, "source");
  const outDir = join(scratch, "served");
  try {
    await mkdir(source);
    const archive = execFileSync("git", ["archive", commit], {
      maxBuffer: 32 * 1024 * 1024,
    });
    execFileSync("tar", ["-x", "-C", source], { input: archive });
    const options = { cwd: source, stdio: "inherit", env: process.env };
    execFileSync("npm", ["ci", "--no-audit", "--no-fund"], options);
    execFileSync(
      "npm",
      ["run", mode === "pages" ? "build:pages" : "build"],
      options,
    );
    const built = join(source, "dist");
    const files = {};
    for (const entry of (
      await readdir(built, { recursive: true, withFileTypes: true })
    ).filter((entry) => entry.isFile())) {
      const relative = join(entry.parentPath, entry.name).slice(
        built.length + 1,
      );
      files[relative] = sha256(await readFile(join(built, relative)));
    }
    const base = mode === "pages" ? "/WardaNaeem-Portfolio/" : "/";
    const html = await readFile(join(built, "index.html"), "utf8");
    const entry = html.match(/<script\b[^>]*\bsrc="([^"]+\.js)"/)?.[1];
    if (
      !entry?.startsWith(`${base}assets/`) ||
      !files[entry.slice(base.length)]
    ) {
      throw new Error("Committed build did not produce the expected entry");
    }
    const manifest = { commit, mode, base, files };
    await cp(built, outDir, {
      recursive: true,
      errorOnExist: true,
      force: false,
    });
    return { outDir, manifest, cleanup };
  } catch (error) {
    await cleanup();
    throw error;
  }
}
