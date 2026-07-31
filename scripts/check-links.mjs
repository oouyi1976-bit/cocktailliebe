import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";

const distRoot = path.resolve("dist");

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map(async (entry) => {
        const absolute = path.join(directory, entry.name);
        return entry.isDirectory() ? walk(absolute) : [absolute];
      }),
    )
  ).flat();
}

function targetFile(reference) {
  const clean = reference.split("#")[0].split("?")[0];
  const decoded = decodeURIComponent(clean);
  const relative = decoded.startsWith("/") ? decoded.slice(1) : decoded;
  if (!relative || relative.endsWith("/")) return path.join(distRoot, relative, "index.html");
  if (path.extname(relative)) return path.join(distRoot, relative);
  return path.join(distRoot, relative, "index.html");
}

const htmlFiles = (await walk(distRoot)).filter((file) => file.endsWith(".html"));
const failures = [];

for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  const references = Array.from(html.matchAll(/(?:href|src)=["']([^"']+)["']/g), (match) => match[1]);
  for (const reference of references) {
    if (!reference || reference.startsWith("#") || /^(?:https?:|mailto:|tel:|data:|javascript:)/.test(reference)) continue;
    const resolved = reference.startsWith("/")
      ? targetFile(reference)
      : targetFile(`/${path.relative(distRoot, path.resolve(path.dirname(file), reference)).split(path.sep).join("/")}`);
    try {
      await access(resolved);
    } catch {
      failures.push(`${path.relative(distRoot, file)} -> ${reference}`);
    }
  }
}

if (failures.length > 0) {
  console.error(`Broken internal references (${failures.length}):\n${failures.join("\n")}`);
  process.exit(1);
}

console.log(`Checked ${htmlFiles.length} HTML files: all internal links and assets resolve.`);
