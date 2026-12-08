import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import commitizen from "commitizen";
import { it } from "vitest";

it("loads the nearest configuration from a nested directory", async () => {
  const root = await mkdtemp(join(tmpdir(), "commitizen-"));
  try {
    const nested = join(root, "project", "src");
    await mkdir(nested, { recursive: true });
    await writeFile(join(root, ".czrc"), JSON.stringify({ path: "outer-adapter" }));
    await writeFile(join(root, "project", ".czrc"), JSON.stringify({ path: "project-adapter" }));
    assert.deepEqual(commitizen.configLoader.load(null, nested), { path: "project-adapter" });
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
