/**
 * Post-build fix for the static export (GitHub Pages).
 *
 * `next build` writes per-segment prefetch payloads as nested files, e.g.
 *   out/projects/pulse/__next.projects/$d$slug/__PAGE__.txt
 * but the client router requests them under a flat, dot-joined name:
 *   out/projects/pulse/__next.projects.$d$slug.__PAGE__.txt
 * A static host has no rewrites, so every prefetch 404s. This copies each
 * nested payload to the flat name the client asks for.
 */
import { copyFile, readdir, stat } from "node:fs/promises";
import path from "node:path";

const OUT = path.resolve("out");
let copied = 0;

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith("__next.")) await flatten(full, dir, entry.name);
    else if (entry.name !== "_next") await walk(full);
  }
}

/** Copies every file under `segmentDir` to `<pageDir>/<prefix>.<a>.<b>.<file>`. */
async function flatten(segmentDir, pageDir, prefix) {
  for (const entry of await readdir(segmentDir, { withFileTypes: true })) {
    const full = path.join(segmentDir, entry.name);
    const name = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) await flatten(full, pageDir, name);
    else {
      await copyFile(full, path.join(pageDir, name));
      copied++;
    }
  }
}

if (!(await stat(OUT).catch(() => null))) {
  console.error("flatten-prefetch: no out/ folder. Run next build first.");
  process.exit(1);
}
await walk(OUT);
console.log(`flatten-prefetch: copied ${copied} prefetch payloads`);
